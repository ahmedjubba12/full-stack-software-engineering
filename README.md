# Full Stack Software Engineering — Cohort

This repository contains my weekly Full Stack Software Engineering cohort assignments.

## Week 0: Join the Cohort

The file `cohort/ahmedjubba12.ts` defines the `CohortMember` interface, creates my cohort member object, implements `introduce()`, and prints the introduction.

## Week 1: Design Document and Communities Module

Week 1 adds a NestJS API and an in-memory Communities module. The design document is in `docs/design.md`.

### Requirements

- Node.js 20 or later
- npm

### Install dependencies

```bash
npm install
```

### Run the API

```bash
npm start
```

The API listens on port 3000 by default. Set the `PORT` environment variable to use another port.

### Test the API endpoints

In a second terminal, run:

```bash
npm test
```

The integration tests start the NestJS application and check creating, listing, searching for, and retrieving communities, including 400 and 404 error responses.

### Build

```bash
npm run build
```

### Communities API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/communities` | List all communities |
| GET | `/api/communities?search=music` | Search community names (case-insensitive substring match) |
| GET | `/api/communities/:id` | Get one community; returns 404 when missing |
| POST | `/api/communities` | Create a community; returns 201 |

Example request body:

```json
{
  "name": "Dadaab Developers",
  "description": "A community for people learning software development.",
  "type": "public"
}
```

Communities are stored in an array inside `CommunitiesService`. Data is intentionally temporary and is reset when the server restarts. The controller depends on the service, so the storage implementation can be replaced with MongoDB in a later week without changing the HTTP routes.
