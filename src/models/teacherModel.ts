import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Course } from "./courseModel.js";

@Entity("teacher")
export class Teacher {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar")
  dni: String;

  @Column("varchar")
  first_name: String;

  @Column("varchar")
  last_name: String;

  @Column("varchar")
  email: String;

  @Column("varchar")
  profession: String;

  @Column("varchar")
  phone: String;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  update_at: Date;

  @OneToMany(() => Course, (course) => course.teacher)
  courses: Course[];
}
