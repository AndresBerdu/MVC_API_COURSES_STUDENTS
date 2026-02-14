import type { Request, Response } from "express";
import { AppDataSource } from "../db/data-source.js";
import { Course } from "../models/courseModel.js";
import { Teacher } from "../models/teacherModel.js";
import { register } from "node:module";
import { Student } from "../models/studentModel.js";

class CoursesController {
  private get courseRepository() {
    return AppDataSource.getRepository(Course);
  }

  private get teacherRepository() {
    return AppDataSource.getRepository(Teacher);
  }

  private get studentRepository() {
    return AppDataSource.getRepository(Student);
  }

  constructor() {}

  async get(req: Request, res: Response) {
    try {
      const data = await this.courseRepository.find({
        relations: { teacher: true, students: true },
      });
      res.status(200).json(data);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }

  async getDetail(req: Request, res: Response) {
    const { id } = req.params;

    try {
      const data = await this.courseRepository.findOne({
        where: { id: Number(id) },
        relations: { teacher: true, students: true },
      });

      if (!data) {
        throw new Error("Course cannot by finded");
      }

      res.status(200).send(data);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }

  async insert(req: Request, res: Response) {
    try {
      const { teacher } = req.body;

      const teacher_finded = await this.teacherRepository.findOneBy({
        id: Number(teacher),
      });

      if (!teacher_finded) {
        throw new Error(`There aren't teacher with id ${teacher}`);
      }

      const data = await this.courseRepository.save(req.body);

      res.status(201).send(data);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { teacher } = req.body;

      const teacher_finded = await this.teacherRepository.findOneBy({
        id: Number(teacher),
      });

      if (!teacher_finded) {
        throw new Error(`There aren't teacher with id ${teacher}`);
      }

      const register = await this.courseRepository.findOneBy({
        id: Number(id),
      });

      if (!register) {
        throw new Error("course cannot by finded");
      }

      await this.courseRepository.update({ id: Number(id) }, req.body);

      const data = await this.courseRepository.findOne({
        where: { id: Number(id) },
        relations: { teacher: true, students: true },
      });

      res.status(200).send(data);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const register = await this.courseRepository.findOneBy({
        id: Number(id),
      });

      if (!register) {
        throw new Error("course cannot by finded");
      }

      await this.courseRepository.delete({ id: Number(id) });
      res.status(204).send("Course Delete");
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }

  async linkStudent(req: Request, res: Response) {
    try {
      const { course_id, student_id } = req.body;

      const course = await this.courseRepository.findOne({
        where: { id: Number(course_id) },
        relations: ["students"],
      });

      const student = await this.studentRepository.findOneBy({
        id: Number(student_id),
      });

      if (!course) {
        return res.status(404).send("Course id cannot by finded");
      }

      if (!student) {
        return res.status(404).send("Course id cannot by finded");
      }

      course.students = course.students || [];
      course.students.push(student);

      const register = await this.courseRepository.save(course);

      res.status(201).send(register);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }
}

export default CoursesController;
