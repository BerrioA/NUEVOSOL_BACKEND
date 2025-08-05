import assert from "assert";

// Validación de variables obligatorias
assert(process.env.HOST, "HOST es requerido");
assert(process.env.DB_NAME, "DB_NAME es requerido");
assert(process.env.DB_USER, "DB_USER es requerido");
assert(process.env.DB_PASSWORD, "DB_PASSWORD es requerido");
assert(process.env.DB_DIALECT, "DB_DIALECT es requerido");

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT || "3000", 10),
  dialect: process.env.DB_DIALECT || "postgres",

  db: {
    host: process.env.HOST,
    port: parseInt(process.env.DB_PORT || "5432", 10),
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    pass: process.env.DB_PASSWORD,
  },

  jwt: {
    secret: process.env.JWT_SECRET || "fallback-secret",
    expiresIn: "1d",
  },
};
