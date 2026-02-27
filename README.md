# Description

This is a project of fitness and gym services with plans management and subscriptions.

## Technologies used

-   Next.JS - "The React Framework for the Web".

-   TypeScript - a strongly typed programming language that builds on JavaScript.

-   Node.JS - free, open-source, cross-platform JavaScript runtime environment.

-   npm - package manager for the JavaScript programming language maintained by npm, Inc., a subsidiary of GitHub.

-   Tailwind CSS - a utility-first CSS framework.

-	ShadCN - "A set of beautifully designed components that you can customize, extend, and build on."

-	Clerk - a foundational JavaScript library for building user management and authentication.

-	DrizzleORM - a lightweight, type-safe TypeScript ORM designed for SQL databases.

-	Neon - an open-source, serverless PostgreSQL database platform designed for modern, AI-native applications.

## Installation

The project uses `npm` as the package manager.

```shell
npm install
```

## Running the project

Application uses Clerk to handle authentication and DrizzleORM for managing database migrations and data stored on Neon platform.

Before running the application, set up the needed environment variables as shown in `.env.example`, then run the migration script:

```shell
npm run migrate
```

To run the application in development mode:

```shell
npm run dev
```

To build the project files perform Typescript transpilation:

```shell
npm run build
```

## Features

-	Authentication: create an account or log in the existing one from the root page of the application

-	Upload documents: navigate to the upload page and send your pdf documents for processing; there is a limit to the concurently processed requests so with high usage the requests may take additional time to be fulfilled

-	Chat: ask AI question on the uploaded documents
