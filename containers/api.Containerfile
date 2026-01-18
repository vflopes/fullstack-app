FROM debian:bookworm-slim AS build-env

RUN apt-get update && apt-get install -y openssl

RUN openssl req -x509 -newkey rsa:2048 -nodes -keyout server.key -out server.crt -days 365 -subj "/CN=localhost"

FROM python:3.14-slim-bookworm

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

COPY . /app

ENV UV_NO_DEV=1

WORKDIR /app
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --locked

ENV PATH="/app/.venv/bin:$PATH"

COPY --from=build-env /server.crt /server.key /app/

RUN chmod 644 /app/server.crt /app/server.key

CMD ["hypercorn", "--bind", "0.0.0.0:8000", "--certfile", "server.crt", "--keyfile", "server.key", "backend:app"]