import fastify from "fastify";
import type { FastifyError } from "fastify";
import cookie from "@fastify/cookie";
import { ZodError, z } from "zod";

import { env } from "./env/index.js";
import { knex } from "./database.js";
import { transactionsRoutes } from "./routes/transactions.js";

export const app = fastify();

app.register(cookie);

app.register(transactionsRoutes, {
  prefix: "/transactions",
});

app.addHook("onClose", async () => {
  await knex.destroy();
});

app.setErrorHandler((error: FastifyError, _request, reply) => {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      error: "Validation error.",
      issues: z.flattenError(error),
    });
  }

  // erros que o proprio fastify ja classificou (body invalido, 401, etc)
  if (error.statusCode && error.statusCode < 500) {
    return reply.status(error.statusCode).send({
      error: error.message,
    });
  }

  if (env.NODE_ENV !== "production") {
    console.error(error);
  }

  return reply.status(500).send({
    error: "Internal server error.",
  });
});
