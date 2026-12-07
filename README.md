# golb-api

Node.js & GraphQL API for a blog application.

## Dependencies

- [Node.js](https://nodejs.org/en/) 22.18 or later. The API runs as native ES modules, and Node strips the types of the generated Prisma client on the fly (no build step, no Babel).
- [Prisma](https://www.prisma.io/) 7 for handling communication with the database (Postgres), through the `pg` driver adapter.
- [GraphQL](https://graphql.org/) through [Apollo Server](https://www.apollographql.com/docs/apollo-server/) 5 and its [Express integration](https://www.apollographql.com/docs/apollo-server/api/express-middleware).

## Prerequisites

- Install Node.js using [NVM](https://github.com/nvm-sh/nvm)
- Install [Docker CE](https://docs.docker.com/engine/install/) and [Docker Compose](https://docs.docker.com/compose/install/) (It is recommended to use a Linux distributions OS)

## Usage

```bash
npm install                 # also generates the Prisma client (postinstall)
cp .env.example .env        # database URL and JWT secret
docker compose up -d        # start Postgres
npm run migrate             # apply the migrations
npm run start:dev           # start the API, restarting on changes
```

Open http://localhost:3000/graphql and start sending GraphQL queries!

## Scripts

| Command             | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `npm start`         | Start the API                                         |
| `npm run start:dev` | Start the API, restarting on changes                  |
| `npm run generate`  | Regenerate the Prisma client after editing the schema |
| `npm run migrate`   | Create and apply a migration (`prisma migrate dev`)   |
| `npm run format`    | Format the code with Prettier                         |

## Configuration

| Variable       | Description                             | Default            |
| -------------- | --------------------------------------- | ------------------ |
| `DATABASE_URL` | Postgres connection string (required)   |                    |
| `APP_SECRET`   | Secret used to sign the JSON Web Tokens | built-in dev value |
| `HTTP_PORT`    | Port of the HTTP server                 | `3000`             |

Set `APP_SECRET` to a long random value outside of local development.
