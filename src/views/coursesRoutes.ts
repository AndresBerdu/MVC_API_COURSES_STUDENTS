import express from "express";
import CoursesController from "../controllers/coursesController.js";

const coursesRouter = express.Router();
const coursesController = new CoursesController();

coursesRouter.get("/", coursesController.get.bind(coursesController));

coursesRouter.post("/", coursesController.insert.bind(coursesController));
coursesRouter.post(
  "/link_student",
  coursesController.linkStudent.bind(coursesController),
);

coursesRouter
  .route("/:id")
  .get(coursesController.getDetail.bind(coursesController))
  .put(coursesController.update.bind(coursesController))
  .delete(coursesController.delete.bind(coursesController));

export { coursesRouter };
