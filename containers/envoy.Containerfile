FROM debian:bookworm-slim AS build-env

RUN apt-get update && apt-get install -y openssl

RUN openssl req -x509 -newkey rsa:2048 -nodes -keyout server.key -out server.crt -days 365 -subj "/CN=localhost"

FROM envoyproxy/envoy:v1.36-latest

COPY --from=build-env /server.crt /server.key /etc/envoy/

RUN chmod 644 /etc/envoy/server.crt /etc/envoy/server.key

CMD ["envoy", "-c", "/etc/envoy/envoy.yaml", "--log-level", "info"]