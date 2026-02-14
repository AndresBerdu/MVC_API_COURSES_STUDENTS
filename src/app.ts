import express from "express";
import cors from "cors";
import morgan from "morgan";
import { studentsRouter } from "./views/studentsRoutes.js";
import { teacherRouter } from "./views/teachersRoutes.js";
import { coursesRouter } from "./views/coursesRoutes.js";

const app = express();

app.use(morgan("dev"));
app.use(express.json())
app.use(cors());

app.get("/", (req, res) => {
    res.send("Api students")
})

app.use("/students", studentsRouter);
app.use("/teachers", teacherRouter);
app.use("/courses", coursesRouter);

export default app;