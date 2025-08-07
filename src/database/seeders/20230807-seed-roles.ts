import { QueryInterface } from "sequelize";
import { v4 as uuidv4 } from "uuid";

export const up = async ({
  queryInterface,
}: {
  queryInterface: QueryInterface;
}) => {
  await queryInterface.bulkInsert("Roles", [
    {
      id: uuidv4(),
      role: "Asistente",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      role: "SuperAdmin",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      role: "Administrador",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      role: "Representante",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      role: "Cliente",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);
};

export const down = async ({
  queryInterface,
}: {
  queryInterface: QueryInterface;
}) => {
  await queryInterface.bulkDelete("Roles", {}, {});
};
