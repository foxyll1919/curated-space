"""Google OAuth 2.0 routes.

The flow is server-side: the browser visits ``/auth/google`` which redirects to
Google's consent screen, and Google redirects back to ``/auth/google/callback``
with an authorization code. The backend exchanges the code for tokens, reads
the verified user profile, creates or links an account, issues a session cookie
and redirects the browser back to the frontend. No token or user data ever
appears in the frontend's JavaScript.
"""

from __future__ import annotations

import hashlib
import logging
import secrets
from typing import Annotated
from urllib.parse import urlencode

import httpx
from fastapi import APIRouter, Depends, Query, Request
from fastapi.responses import RedirectResponse

from app.api.deps import SessionDep, get_settings_dep
from app.api.routes.auth import set_session_cookie
from app.core.config import Settings
from app.core.errors import BadRequestError
from app.services.auth import create_session, find_or_create_google_user
from app.services.rate_limit import enforce_rate_limit

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/auth", tags=["auth"])

SettingsDep = Annotated[Settings, Depends(get_settings_dep)]

GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token"
GOOGLE_USERINFO_URL = "https://www.googleapis.com/oauth2/v3/userinfo"


def _callback_uri(request: Request, settings: Settings) -> str:
    """Build the OAuth callback URI.

    In production the frontend (e.g. Vercel) proxies ``/api`` requests to the
    backend (e.g. Render).  Google must redirect the browser back through the
    proxy so the state cookie — set on the frontend origin — travels with the
    request.  ``google_oauth_frontend_url`` is therefore the authority for the
    callback, not the backend's own host.
    """
    frontend = settings.google_oauth_frontend_url.rstrip("/")
    return f"{frontend}/api/v1/auth/google/callback"


def _require_google_configured(settings: Settings) -> None:
    if not settings.google_client_id or not settings.google_client_secret:
        raise BadRequestError("Google sign-in is not configured.")


@router.get("/google")
def google_login(request: Request, settings: SettingsDep) -> RedirectResponse:
    """Redirect the browser to Google's consent screen.

    A random ``state`` token is set as an httpOnly cookie and sent to Google so
    the callback can verify it, preventing CSRF on the OAuth redirect.
    """
    _require_google_configured(settings)
    enforce_rate_limit(request, "login")

    state = secrets.token_urlsafe(32)
    params = {
        "client_id": settings.google_client_id,
        "redirect_uri": _callback_uri(request, settings),
        "response_type": "code",
        "scope": "openid email profile",
        "access_type": "online",
        "state": state,
        "prompt": "select_account",
    }
    response = RedirectResponse(url=f"{GOOGLE_AUTH_URL}?{urlencode(params)}")
    is_secure = settings.auth_cookie_secure or settings.environment.lower() in {
        "production",
        "prod",
    }
    response.set_cookie(
        key="cs_oauth_state",
        value=hashlib.sha256(state.encode()).hexdigest(),
        max_age=600,
        path="/",
        httponly=True,
        samesite="lax",
        secure=is_secure,
    )
    return response


@router.get("/google/callback")
def google_callback(
    request: Request,
    session: SessionDep,
    settings: SettingsDep,
    code: Annotated[str | None, Query()] = None,
    state: Annotated[str | None, Query()] = None,
    error: Annotated[str | None, Query()] = None,
) -> RedirectResponse:
    """Exchange the Google authorization code for a session cookie.

    After the exchange, the browser is redirected to the frontend with the
    session cookie set. All error paths redirect to the login page with an
    ``error`` query parameter so the frontend can show a message.
    """
    _require_google_configured(settings)
    frontend_url = settings.google_oauth_frontend_url.rstrip("/")
    login_url = f"{frontend_url}/login"

    if error:
        logger.warning("google_oauth_denied", extra={"stage": "auth", "error": error})
        return RedirectResponse(url=f"{login_url}?error=google_denied")

    if not code or not state:
        return RedirectResponse(url=f"{login_url}?error=google_missing_params")

    stored_hash = request.cookies.get("cs_oauth_state")
    expected_hash = hashlib.sha256(state.encode()).hexdigest()
    if not stored_hash or stored_hash != expected_hash:
        logger.warning("google_oauth_state_mismatch", extra={"stage": "auth"})
        return RedirectResponse(url=f"{login_url}?error=google_state_mismatch")

    try:
        token_data = _exchange_code(settings, code, _callback_uri(request, settings))
        userinfo = _fetch_userinfo(token_data["access_token"])
    except Exception:
        logger.exception("google_oauth_exchange_failed", extra={"stage": "auth"})
        return RedirectResponse(url=f"{login_url}?error=google_exchange_failed")

    google_id = userinfo.get("sub")
    email = userinfo.get("email")
    email_verified = userinfo.get("email_verified", False)

    if not google_id or not email or not email_verified:
        logger.warning(
            "google_oauth_unverified",
            extra={"stage": "auth", "has_email": bool(email), "verified": email_verified},
        )
        return RedirectResponse(url=f"{login_url}?error=google_unverified_email")

    try:
        user = find_or_create_google_user(session, settings, google_id=google_id, email=email)
    except Exception:
        logger.exception("google_oauth_user_failed", extra={"stage": "auth"})
        return RedirectResponse(url=f"{login_url}?error=google_account_error")

    token, _row = create_session(session, settings, user)

    response = RedirectResponse(url=frontend_url)
    set_session_cookie(response, settings, token)
    response.delete_cookie(
        key="cs_oauth_state",
        path="/",
    )
    return response


def _exchange_code(settings: Settings, code: str, redirect_uri: str) -> dict:
    """Exchange the authorization code for tokens at Google's token endpoint."""
    assert settings.google_client_secret is not None
    with httpx.Client(timeout=10.0) as client:
        resp = client.post(
            GOOGLE_TOKEN_URL,
            data={
                "code": code,
                "client_id": settings.google_client_id,
                "client_secret": settings.google_client_secret.get_secret_value(),
                "redirect_uri": redirect_uri,
                "grant_type": "authorization_code",
            },
        )
    resp.raise_for_status()
    return resp.json()


def _fetch_userinfo(access_token: str) -> dict:
    """Fetch the authenticated user's profile from Google."""
    with httpx.Client(timeout=10.0) as client:
        resp = client.get(
            GOOGLE_USERINFO_URL,
            headers={"Authorization": f"Bearer {access_token}"},
        )
    resp.raise_for_status()
    return resp.json()
