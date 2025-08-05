import app from "./src/app.js";
import { env } from "./src/config/env.js";
import { sequelize } from "./src/config/database.js";


const main = async () => {
  try {
    await sequelize.sync({ alter: true });

    console.log("✅ Conexión con la base de datos exitosa.");

    app.listen(env.port, () => {
      console.info(
        `Servidor corriendo con exito en http://localhost:${env.port}`
      );
    });
  } catch (error) {
    console.error("❌ Fallo la conexión con la base de datos: ", error);
  }
};

main();
