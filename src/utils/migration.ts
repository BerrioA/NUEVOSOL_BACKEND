import { Umzug, SequelizeStorage } from "umzug";
import { sequelize } from "../config/database.ts";
import { pathToFileURL } from "url";

export const migrator = new Umzug({
  migrations: {
    glob: "src/database/migrations/*.ts",
    resolve: ({ name, path: filePath, context }) => {
      if (!filePath) {
        throw new Error(
          `El archivo de migración '${name}' no tiene una ruta válida.`
        );
      }

      return {
        name,
        up: async () => {
          const migration = await import(pathToFileURL(filePath).href);
          return migration.up(context);
        },
        down: async () => {
          const migration = await import(pathToFileURL(filePath).href);
          return migration.down?.(context);
        },
      };
    },
  },
  context: {
    queryInterface: sequelize.getQueryInterface(),
    sequelize,
  },
  storage: new SequelizeStorage({
    sequelize,
    modelName: "MigrationMeta",
  }),
  logger: console,
});

export const seeder = new Umzug({
  migrations: {
    glob: "src/database/seeders/*.ts",
    resolve: ({ name, path: filePath, context }) => {
      if (!filePath) {
        throw new Error(
          `El archivo de migración '${name}' no tiene una ruta válida.`
        );
      }

      return {
        name,
        up: async () => {
          const migration = await import(pathToFileURL(filePath).href);
          return migration.up(context);
        },
        down: async () => {
          const migration = await import(pathToFileURL(filePath).href);
          return migration.down?.(context);
        },
      };
    },
  },
  context: {
    queryInterface: sequelize.getQueryInterface(),
    sequelize,
  },
  storage: new SequelizeStorage({
    sequelize,
    modelName: "SeederMeta",
  }),
  logger: console,
});
