"""Safety tests for the local development server entrypoint.

No database is required: every test covers loopback enforcement, the
explicitly injected console OTP sender, or the refusal paths.
"""

import sys

import pytest

from backend import local_dev_server as lds
from backend.app.postgres_auth import AuthDatabase, PostgresOtpProvider


def test_console_sender_prints_code_and_is_ready(capsys):
    sender = lds.ConsoleOtpSender()
    assert sender.ready() is True
    sender.send('9876543210', '123456')
    out = capsys.readouterr().out
    assert '9876543210' in out
    assert '123456' in out


def test_require_loopback_accepts_local_hosts():
    urls = (
        'postgresql://user:pass@127.0.0.1:5432/km_local_dev',
        'postgresql://user:pass@localhost:5432/km_local_dev',
        'postgresql://user:pass@[::1]:5432/km_local_dev',
        'postgres://user:pass@127.0.0.1:5432/km_local_dev',
    )
    for url in urls:
        lds._require_loopback('DATABASE_URL', url)


def test_require_loopback_rejects_remote_and_invalid():
    for url in (
        '',
        'postgresql://user:pass@db.internal.example:5432/km_local_dev',
        'postgresql://user:pass@203.0.113.9:5432/km_local_dev',
        'mysql://user:pass@127.0.0.1:3306/km_local_dev',
        'not-a-url',
    ):
        with pytest.raises(ValueError):
            lds._require_loopback('DATABASE_URL', url)


def test_build_app_refuses_non_loopback(monkeypatch):
    monkeypatch.setenv('DATABASE_URL', 'postgresql://km_api_login:pw@203.0.113.9:5432/km_local_dev')
    monkeypatch.setenv('AUTH_DATABASE_URL', 'postgresql://km_auth_login:pw@127.0.0.1:5432/km_local_dev')
    with pytest.raises(ValueError, match='DATABASE_URL must be a PostgreSQL URL on a loopback host'):
        lds.build_app()


def test_build_app_refuses_missing_pepper(monkeypatch):
    monkeypatch.setenv('DATABASE_URL', 'postgresql://km_api_login:pw@127.0.0.1:5432/km_local_dev')
    monkeypatch.setenv('AUTH_DATABASE_URL', 'postgresql://km_auth_login:pw@127.0.0.1:5432/km_local_dev')
    monkeypatch.delenv('OTP_PEPPER', raising=False)
    with pytest.raises(ValueError, match='OTP_PEPPER'):
        lds.build_app()


def test_build_app_wires_console_otp_sender(monkeypatch):
    monkeypatch.setenv('DATABASE_URL', 'postgresql://km_api_login:pw@127.0.0.1:5432/km_local_dev')
    monkeypatch.setenv('AUTH_DATABASE_URL', 'postgresql://km_auth_login:pw@127.0.0.1:5432/km_local_dev')
    monkeypatch.setenv('OTP_PEPPER', 'p' * 32)
    captured = {}

    def fake_create_app(**kwargs):
        captured.update(kwargs)
        return 'app-instance'

    monkeypatch.setattr(lds, 'create_app', fake_create_app)
    result = lds.build_app()
    assert result == 'app-instance'
    otp = captured['otp_provider']
    assert isinstance(otp, PostgresOtpProvider)
    assert isinstance(otp.sender, lds.ConsoleOtpSender)
    assert isinstance(otp.database_url, AuthDatabase)


def test_main_refuses_remote_database_and_exits(monkeypatch):
    monkeypatch.setenv('DATABASE_URL', 'postgresql://km_api_login:pw@db.example.com:5432/km_local_dev')
    monkeypatch.setenv('AUTH_DATABASE_URL', 'postgresql://km_auth_login:pw@db.example.com:5432/km_local_dev')
    monkeypatch.setattr(sys, 'argv', ['backend.local_dev_server'])
    with pytest.raises(SystemExit):
        lds.main()


def test_production_entrypoint_is_untouched():
    import backend.app.main as main_module

    source = open(main_module.__file__, encoding='utf-8').read()
    assert 'local_dev_server' not in source
    assert 'ConsoleOtpSender' not in source
