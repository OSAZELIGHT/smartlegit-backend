import app from "./app";
import { db } from "./config/db";

const PORT = process.env.PORT || 5000;

db.sync().then(() => {
  console.log(" Database synced");
  app.listen(PORT, () => console.log(` SmartLegit running on ${PORT}`));
});
