import { seeder } from "../utils/migration.ts";

seeder
  .up()
  .then(() => {
    console.log("✅ Seeders ejecutados correctamente");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Error al ejecutar seeders:", err);
    process.exit(1);
  });
