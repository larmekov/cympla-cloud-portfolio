# API Overview

## Auth

### POST /auth/register
Creates a registration flow.

### GET /auth/verify?token=...
Represents email verification.

### POST /auth/login
Returns a demo JWT.

### POST /auth/forgot
Represents requesting a password-reset email.

### POST /auth/reset
Represents applying a password reset.

## Devices

All device endpoints require a bearer token.

### POST /devices/claim
Claims a device using a claim code.

### GET /devices
Lists the user's devices.

### GET /devices/:id
Returns current device state.

### POST /devices/:id/setpoint
Updates the desired temperature setpoint.

### POST /devices/:id/boost
Enables or disables boost mode.

## Health

### GET /health
Simple service-health endpoint.
