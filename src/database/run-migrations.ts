import { migrator } from "../utils/migration.ts";

migrator
  .up()
  .then(() => {
    console.log("✅ Migraciones ejecutadas correctamente");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Error al ejecutar migraciones:", err);
    process.exit(1);
  });
