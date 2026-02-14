import type { Request, Response } from "express";
import { AppDataSource } from "../db/data-source.js";
import { Teacher } from "../models/teacherModel.js";

class TeacherController {
  private get teacherRpository() {
    return AppDataSource.getRepository(Teacher);
  }

  constructor() {}

  async get(req: Request, res: Response) {
    try {
      const data = await this.teacherRpository.find();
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
      const data = await this.teacherRpository.findOneBy({ id: Number(id) });

      if (!data) {
        throw new Error("student cannot by finded");
      }

      res.status(200).json(data);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }

  async insert(req: Request, res: Response) {
    try {
      await this.teacherRpository.save(req.body);
      res.status(201).json("Teacher created");
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const register = await this.teacherRpository.findOneBy({
        id: Number(id),
      });

      if (!register) {
        throw new Error("Student cannot by finded");
      }

      await this.teacherRpository.update({ id: Number(id) }, req.body);
      const registerUpdated = await this.teacherRpository.findOneBy({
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

      await this.teacherRpository.delete({ id: Number(id) });

      res.status(204).send("Teacher deleted");
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).send(error.message);
      }
    }
  }
}

export default TeacherController;
