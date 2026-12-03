"""Local development API server with an explicitly injected console OTP sender.

Production never starts this module. The deployment entrypoint remains
``backend.app.main:app``, which keeps the fail-closed
``UnavailableOtpProvider`` unless a caller injects something else.

Safety properties:
- The console OTP sender activates only when this module is started directly.
- The server refuses to start unless both database URLs point at loopback
  hosts, and it binds to 127.0.0.1 only.
- OTP codes are printed to this process's stdout only (never to files,
  databases, or remote endpoints).
"""

from __future__ import annotations

import argparse
import os
import sys
from urllib.parse import urlsplit

from backend.app.main import create_app
from backend.app.postgres_auth import AuthDatabase, PostgresOtpProvider

LOOPBACK_HOSTS = frozenset({'localhost', '127.0.0.1', '::1'})


class ConsoleOtpSender:
    """Development OtpSender: writes one-time codes to local stdout."""

    def send(self, mobile: str, code: str) -> None:
        print(f'[LOCAL DEV OTP] mobile={mobile} code={code}', flush=True)

    def ready(self) -> bool:
        return True


def _require_loopback(label: str, url: str) -> None:
    if not url:
        raise ValueError(f'{label} is required for the local development server')
    parts = urlsplit(url)
    if parts.scheme not in ('postgresql', 'postgres') or parts.hostname not in LOOPBACK_HOSTS:
        raise ValueError(
            f'{label} must be a PostgreSQL URL on a loopback host for the local development server'
        )


def build_app():
    api_url = os.getenv('DATABASE_URL', '')
    auth_url = os.getenv('AUTH_DATABASE_URL', '')
    _require_loopback('DATABASE_URL', api_url)
    _require_loopback('AUTH_DATABASE_URL', auth_url)
    auth_database = AuthDatabase(auth_url, api_url)
    otp = PostgresOtpProvider(auth_database, os.getenv('OTP_PEPPER', ''), ConsoleOtpSender())
    return create_app(otp_provider=otp)


def main() -> None:
    parser = argparse.ArgumentParser(description='Kisan Mitra local development API server')
    parser.add_argument('--port', type=int, default=8000)
    args = parser.parse_args()
    try:
        app = build_app()
    except ValueError as exc:
        print(f'local development server refused to start: {exc}', file=sys.stderr)
        raise SystemExit(1) from exc
    import uvicorn

    uvicorn.run(app, host='127.0.0.1', port=args.port, log_level='info')


if __name__ == '__main__':
    main()
