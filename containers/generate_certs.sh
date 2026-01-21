#!/bin/sh

if [ -f "/certs/key.pem" ] && [ -f "/certs/cert.pem" ]; then
  echo "Certificates already exist. Exiting."
  exit 0
fi

openssl req -x509 -newkey rsa:2048 -nodes -keyout /certs/key.pem -out /certs/cert.pem -days 365 -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost, IP:127.0.0.1"
chmod 644 ./certs/key.pem ./certs/cert.pem

echo "Self-signed certificates generated at ./certs/key.pem and ./certs/cert.pem"
exit 0