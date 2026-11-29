"""Add Google OAuth support: google_id on users, make password_hash nullable."""

from alembic import op
import sqlalchemy as sa


revision = "0008_google_oauth"
down_revision = "0007_remove_clerk_user_mapping"
branch_labels = None
depends_on = None


def upgrade() -> None:
    with op.batch_alter_table("users") as batch_op:
        batch_op.add_column(sa.Column("google_id", sa.String(length=128), nullable=True))
        batch_op.create_index("ix_users_google_id", ["google_id"], unique=True)
        batch_op.alter_column("password_hash", existing_type=sa.String(256), nullable=True)


def downgrade() -> None:
    with op.batch_alter_table("users") as batch_op:
        batch_op.alter_column("password_hash", existing_type=sa.String(256), nullable=False)
        batch_op.drop_index("ix_users_google_id")
        batch_op.drop_column("google_id")
