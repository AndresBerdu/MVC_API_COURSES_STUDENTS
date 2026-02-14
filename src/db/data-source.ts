import { DataSource } from "typeorm";
import { Student } from "../models/studentModel.js";
import { Teacher } from "../models/teacherModel.js";
import { Course } from "../models/courseModel.js";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "127.0.0.1",
  port: 3306,
  username: "root",
  password: "root",
  database: "school",
  synchronize: false,
  logging: true,
  entities: [Student, Teacher, Course],
  subscribers: [],
  migrations: [],
});
