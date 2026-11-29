"""Google OAuth routes and account linking."""

from __future__ import annotations

from unittest.mock import patch

from tests.conftest import FakeClassifier, FakeExtractor, make_image


REGISTRATION = {"email": "owner@example.com", "password": "correct horse battery"}


def google_settings(migrated_settings):
    return migrated_settings.model_copy(
        update={
            "api_key": None,
            "google_client_id": "test-google-client-id",
            "google_client_secret": "test-google-client-secret",
            "google_oauth_frontend_url": "http://localhost:5173",
        }
    )


def test_auth_status_shows_google_enabled(make_client, migrated_settings):
    settings = google_settings(migrated_settings)
    client = make_client(settings)
    status = client.get("/api/v1/auth/status").json()
    assert status["google_enabled"] is True


def test_auth_status_shows_google_disabled_when_not_configured(make_client, migrated_settings):
    settings = migrated_settings.model_copy(update={"api_key": None})
    client = make_client(settings)
    status = client.get("/api/v1/auth/status").json()
    assert status["google_enabled"] is False


def test_google_login_redirects_to_google(make_client, migrated_settings):
    settings = google_settings(migrated_settings)
    client = make_client(settings)
    response = client.get("/api/v1/auth/google", follow_redirects=False)
    assert response.status_code == 307
    location = response.headers["location"]
    assert "accounts.google.com" in location
    assert "test-google-client-id" in location
    assert "cs_oauth_state" in response.headers.get("set-cookie", "")


def test_google_login_returns_400_when_not_configured(make_client, migrated_settings):
    settings = migrated_settings.model_copy(update={"api_key": None})
    client = make_client(settings)
    response = client.get("/api/v1/auth/google")
    assert response.status_code == 400
    assert response.json()["error"]["code"] == "bad_request"


def test_google_callback_creates_user_and_sets_cookie(make_client, migrated_settings):
    settings = google_settings(migrated_settings)
    client = make_client(settings)

    # Start the OAuth flow to get the state cookie.
    login_response = client.get("/api/v1/auth/google", follow_redirects=False)
    location = login_response.headers["location"]
    # Extract state from the redirect URL.
    import urllib.parse
    parsed = urllib.parse.urlparse(location)
    params = urllib.parse.parse_qs(parsed.query)
    state = params["state"][0]

    mock_token_response = {"access_token": "fake-access-token", "token_type": "Bearer"}
    mock_userinfo = {
        "sub": "google-uid-12345",
        "email": "newuser@gmail.com",
        "email_verified": True,
        "name": "Test User",
    }

    with (
        patch("app.api.routes.google_oauth._exchange_code", return_value=mock_token_response),
        patch("app.api.routes.google_oauth._fetch_userinfo", return_value=mock_userinfo),
    ):
        response = client.get(
            f"/api/v1/auth/google/callback?code=fake-code&state={state}",
            follow_redirects=False,
        )

    assert response.status_code == 307
    assert response.headers["location"] == "http://localhost:5173"
    assert settings.auth_cookie_name in client.cookies

    me = client.get("/api/v1/auth/me")
    assert me.status_code == 200
    assert me.json()["email"] == "newuser@gmail.com"


def test_google_callback_links_existing_email_account(make_client, migrated_settings):
    """A user who registered with email/password and then signs in with Google
    using the same email gets the Google identity linked to the existing account."""
    settings = google_settings(migrated_settings)
    client = make_client(settings)
    # Create the account with email/password first.
    reg = client.post("/api/v1/auth/register", json=REGISTRATION)
    assert reg.status_code == 201
    user_id = reg.json()["user"]["id"]
    client.post("/api/v1/auth/logout")

    # Now sign in with Google using the same email.
    login_response = client.get("/api/v1/auth/google", follow_redirects=False)
    import urllib.parse
    parsed = urllib.parse.urlparse(login_response.headers["location"])
    state = urllib.parse.parse_qs(parsed.query)["state"][0]

    mock_token = {"access_token": "fake-token", "token_type": "Bearer"}
    mock_userinfo = {
        "sub": "google-uid-99999",
        "email": "owner@example.com",
        "email_verified": True,
    }

    with (
        patch("app.api.routes.google_oauth._exchange_code", return_value=mock_token),
        patch("app.api.routes.google_oauth._fetch_userinfo", return_value=mock_userinfo),
    ):
        response = client.get(
            f"/api/v1/auth/google/callback?code=fake-code&state={state}",
            follow_redirects=False,
        )

    assert response.status_code == 307
    me = client.get("/api/v1/auth/me")
    assert me.status_code == 200
    # Same user, now with Google linked.
    assert me.json()["id"] == user_id
    assert me.json()["email"] == "owner@example.com"


def test_google_callback_rejects_unverified_email(make_client, migrated_settings):
    settings = google_settings(migrated_settings)
    client = make_client(settings)

    login_response = client.get("/api/v1/auth/google", follow_redirects=False)
    import urllib.parse
    parsed = urllib.parse.urlparse(login_response.headers["location"])
    state = urllib.parse.parse_qs(parsed.query)["state"][0]

    mock_token = {"access_token": "fake-token", "token_type": "Bearer"}
    mock_userinfo = {
        "sub": "google-uid-bad",
        "email": "unverified@example.com",
        "email_verified": False,
    }

    with (
        patch("app.api.routes.google_oauth._exchange_code", return_value=mock_token),
        patch("app.api.routes.google_oauth._fetch_userinfo", return_value=mock_userinfo),
    ):
        response = client.get(
            f"/api/v1/auth/google/callback?code=fake-code&state={state}",
            follow_redirects=False,
        )

    assert response.status_code == 307
    assert "error=google_unverified_email" in response.headers["location"]
    assert client.get("/api/v1/auth/me").status_code == 401


def test_google_callback_rejects_bad_state(make_client, migrated_settings):
    settings = google_settings(migrated_settings)
    client = make_client(settings)

    # Start a real flow to get a legit state cookie.
    client.get("/api/v1/auth/google", follow_redirects=False)

    # Then supply a different state value in the callback.
    response = client.get(
        "/api/v1/auth/google/callback?code=fake-code&state=tampered-state",
        follow_redirects=False,
    )
    assert response.status_code == 307
    assert "error=google_state_mismatch" in response.headers["location"]


def test_google_callback_handles_user_denial(make_client, migrated_settings):
    settings = google_settings(migrated_settings)
    client = make_client(settings)
    response = client.get(
        "/api/v1/auth/google/callback?error=access_denied",
        follow_redirects=False,
    )
    assert response.status_code == 307
    assert "error=google_denied" in response.headers["location"]


def test_google_callback_respects_registration_closed(make_client, migrated_settings):
    """When registration is closed, a new Google user cannot create an account."""
    settings = migrated_settings.model_copy(
        update={
            "api_key": None,
            "auth_allow_registration": False,
            "google_client_id": "test-google-client-id",
            "google_client_secret": "test-google-client-secret",
            "google_oauth_frontend_url": "http://localhost:5173",
        }
    )
    client = make_client(settings)
    # Create the first account to close registration.
    client.post("/api/v1/auth/register", json=REGISTRATION)
    client.post("/api/v1/auth/logout")

    login_response = client.get("/api/v1/auth/google", follow_redirects=False)
    import urllib.parse
    parsed = urllib.parse.urlparse(login_response.headers["location"])
    state = urllib.parse.parse_qs(parsed.query)["state"][0]

    mock_token = {"access_token": "fake-token", "token_type": "Bearer"}
    mock_userinfo = {
        "sub": "google-uid-outsider",
        "email": "outsider@gmail.com",
        "email_verified": True,
    }

    with (
        patch("app.api.routes.google_oauth._exchange_code", return_value=mock_token),
        patch("app.api.routes.google_oauth._fetch_userinfo", return_value=mock_userinfo),
    ):
        response = client.get(
            f"/api/v1/auth/google/callback?code=fake-code&state={state}",
            follow_redirects=False,
        )

    assert response.status_code == 307
    assert "error=google_account_error" in response.headers["location"]


def test_google_only_user_cannot_login_with_password(make_client, migrated_settings):
    """A user created via Google OAuth has no password and cannot sign in with the
    email/password form."""
    settings = google_settings(migrated_settings)
    client = make_client(settings)

    # Create user via Google.
    login_response = client.get("/api/v1/auth/google", follow_redirects=False)
    import urllib.parse
    parsed = urllib.parse.urlparse(login_response.headers["location"])
    state = urllib.parse.parse_qs(parsed.query)["state"][0]

    mock_token = {"access_token": "fake-token", "token_type": "Bearer"}
    mock_userinfo = {
        "sub": "google-uid-nopass",
        "email": "googleonly@gmail.com",
        "email_verified": True,
    }

    with (
        patch("app.api.routes.google_oauth._exchange_code", return_value=mock_token),
        patch("app.api.routes.google_oauth._fetch_userinfo", return_value=mock_userinfo),
    ):
        client.get(
            f"/api/v1/auth/google/callback?code=fake-code&state={state}",
            follow_redirects=False,
        )

    client.post("/api/v1/auth/logout")

    # Trying to login with any password should fail.
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "googleonly@gmail.com", "password": "any password here"},
    )
    assert response.status_code == 401


def test_google_user_first_account_claims_legacy_items(
    make_client, migrated_settings, extractor: FakeExtractor, classifier: FakeClassifier
):
    """The first Google OAuth account claims pre-auth items just like email/password."""
    settings = migrated_settings.model_copy(
        update={
            "google_client_id": "test-google-client-id",
            "google_client_secret": "test-google-client-secret",
            "google_oauth_frontend_url": "http://localhost:5173",
        }
    )
    # Upload an item through the API key.
    from fastapi.testclient import TestClient
    from app.main import create_app

    app = create_app(settings, extractor=extractor, classifier=classifier)
    key_client = TestClient(app, headers={"X-API-Key": "test-api-key"})
    upload = key_client.post("/api/v1/items", files={"file": ("a.png", make_image(), "image/png")})
    assert upload.status_code == 202
    item_id = upload.json()["id"]

    # Now sign in with Google as the first account.
    google_client = TestClient(app)
    login_response = google_client.get("/api/v1/auth/google", follow_redirects=False)
    import urllib.parse
    parsed = urllib.parse.urlparse(login_response.headers["location"])
    state = urllib.parse.parse_qs(parsed.query)["state"][0]

    mock_token = {"access_token": "fake-token", "token_type": "Bearer"}
    mock_userinfo = {
        "sub": "google-uid-first",
        "email": "first@gmail.com",
        "email_verified": True,
    }

    with (
        patch("app.api.routes.google_oauth._exchange_code", return_value=mock_token),
        patch("app.api.routes.google_oauth._fetch_userinfo", return_value=mock_userinfo),
    ):
        google_client.get(
            f"/api/v1/auth/google/callback?code=fake-code&state={state}",
            follow_redirects=False,
        )

    item = google_client.get(f"/api/v1/items/{item_id}")
    assert item.status_code == 200

    key_client.close()
    google_client.close()
