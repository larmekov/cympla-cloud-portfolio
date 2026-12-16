# Architecture

## Goal

The system represents a cloud backend for remotely connected heating controllers.

## High-level flow

```text
User / Web Portal
      |
      v
 Fastify REST API
      |
      +---- Authentication
      |       - register
      |       - verify email
      |       - login
      |       - forgot/reset password
      |
      +---- Device Management
      |       - claim device
      |       - list devices
      |       - online/offline state
      |       - temperature
      |       - setpoint
      |       - remote setpoint / boost
      |
      v
 PostgreSQL
```

## Planned / production-oriented device communication

The broader project architecture is designed for low-bandwidth remote devices, with asynchronous device communication such as MQTT being a natural fit for telemetry and command delivery.

Example conceptual flow:

```text
Heating controller
      |
   LTE-M / NB-IoT
      |
      v
 MQTT / device gateway
      |
      v
 Cloud backend
      |
      v
 PostgreSQL + REST API + Web Portal
```

## Portfolio sanitization

This repository intentionally does not contain:

- production credentials
- `.env` files
- private repository history
- real customer/device identifiers
- production infrastructure details
- private source code copied verbatim from the original repository

It is a clean-room portfolio representation of the project's architecture and representative API flows.
