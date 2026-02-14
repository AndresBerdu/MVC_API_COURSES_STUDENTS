import express from "express";
import TeacherController from "../controllers/techersController.js";

const teacherRouter = express.Router();
const teachersController = new TeacherController();

teacherRouter.get("/", teachersController.get.bind(teachersController));

teacherRouter.post("/", teachersController.insert.bind(teachersController));

teacherRouter
  .route("/:id")
  .get(teachersController.getDetail.bind(teachersController))
  .put(teachersController.update.bind(teachersController))
  .delete(teachersController.delete.bind(teachersController));

export { teacherRouter };
