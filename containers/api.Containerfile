FROM python:3.14-slim-bookworm

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

COPY . /app

ENV UV_NO_DEV=1

WORKDIR /app

RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --locked

ENV PATH="/app/.venv/bin:$PATH"

CMD ["hypercorn", "--bind", "0.0.0.0:8000", "--certfile", "/app/certs/cert.pem", "--keyfile", "/app/certs/key.pem", "backend:app"]