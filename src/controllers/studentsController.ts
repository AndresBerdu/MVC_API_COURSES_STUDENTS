import type { Request, Response } from "express";
import { AppDataSource } from "../db/data-source.js";
import { Student } from "../models/studentModel.js";

class StudentsController {
  private get studentRepository() {
    return AppDataSource.getRepository(Student);
  }

  constructor() {}

  async get(req: Request, res: Response) {
    try {
      const data = await this.studentRepository.find();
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
      const data = await this.studentRepository.findOneBy({ id: Number(id) });

      if (!data) {
        throw new Error("student cannot by finded");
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
      const data = await this.studentRepository.save(req.body);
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

      const register = await this.studentRepository.findOneBy({
        id: Number(id),
      });

      if (!register) {
        throw new Error("student cannot by finded");
      }

      await this.studentRepository.update({ id: Number(id) }, req.body);
      const registerUpdated = await this.studentRepository.findOneBy({
        id: Number(id),
      });

      res.status(200).send(registerUpdated);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const register = await this.studentRepository.findOneBy({
        id: Number(id),
      });

      if (!register) {
        throw new Error("student cannot by finded");
      }

      await this.studentRepository.delete({ id: Number(id) });
      res.status(204).send("Student Delete");
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }
}

export default StudentsController;
