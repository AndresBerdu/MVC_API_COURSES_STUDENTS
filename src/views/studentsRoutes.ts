import express from "express";
import StudentsController from "../controllers/studentsController.js";

const studentsRouter = express.Router();
const studentsController = new StudentsController();

studentsRouter.get("/", studentsController.get.bind(studentsController));

studentsRouter.post("/", studentsController.insert.bind(studentsController));

studentsRouter
  .route("/:id")
  .get(studentsController.getDetail.bind(studentsController))
  .put(studentsController.update.bind(studentsController))
  .delete(studentsController.delete.bind(studentsController));

export { studentsRouter };
