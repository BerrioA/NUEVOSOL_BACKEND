import { Sequelize } from "sequelize-typescript";
import { env } from "./env.ts";
import { Role, Tour, User } from "../database/models/index.ts";

export const sequelize = new Sequelize(env.db.name, env.db.user, env.db.pass, {
  host: env.db.host,
  port: env.db.port,
  dialect: env.dialect,
  logging: false,
  models: [Role, User, Tour],
});
