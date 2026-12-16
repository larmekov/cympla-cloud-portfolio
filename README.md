# Cympla Cloud — Portfolio Demo

A sanitized portfolio version of a remote device management backend for connected heating controllers.

## What this demo shows

- Node.js + Fastify REST API
- PostgreSQL-backed account/device model
- Registration / login flow
- Email verification and password-reset flow structure
- Device claiming and device listing
- Online/offline state and basic telemetry fields
- Remote setpoint and boost endpoints
- Environment-variable based configuration
- Clear separation between public portfolio code and production secrets

## Context

The original project repository is private. This public repository is a cleaned portfolio/demo implementation that documents the architecture and reproduces representative backend flows without exposing private production code, credentials, infrastructure secrets, or customer data.

## Main API routes

### Authentication
- `POST /auth/register`
- `GET /auth/verify`
- `POST /auth/login`
- `POST /auth/forgot`
- `POST /auth/reset`

### Devices
- `POST /devices/claim`
- `GET /devices`
- `GET /devices/:id`
- `POST /devices/:id/setpoint`
- `POST /devices/:id/boost`

### System
- `GET /health`

## Local development

1. Copy `.env.example` to `.env`
2. Create a PostgreSQL database
3. Run `npm install`
4. Run `npm run dev`

This repository intentionally contains no real API keys, passwords, production hostnames, or private infrastructure configuration.

## Architecture

See [`docs/architecture.md`](docs/architecture.md).

## Security note

Do not commit `.env` files, API keys, database passwords, production URLs, device secrets, or customer data.
