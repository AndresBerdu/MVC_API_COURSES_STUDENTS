import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Teacher } from "./teacherModel.js";
import { Student } from "./studentModel.js";

@Entity("courses")
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar")
  course_name: String;

  @Column("text")
  descripotion: String;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  update_at: Date;

  @ManyToOne(() => Teacher, (teacher) => teacher.courses)
  @JoinColumn({ name: "teacher_id" })
  teacher: Teacher;

  @ManyToMany(() => Student)
  @JoinTable({
    name: "courses_students",
    joinColumn: { name: "course_id" },
    inverseJoinColumn: { name: "student_id" },
  })
  students: Student[];
}
