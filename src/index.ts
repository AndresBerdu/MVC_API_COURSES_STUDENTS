import app from "./app.js";
import { AppDataSource } from "./db/data-source.js";

const main = async () => {
  try {
    await AppDataSource.initialize();

    console.log("Data base is on ready");

    app.listen(3000, () => {
      console.log("Server running on port: 3000");
    });
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }
  }
};

main();
