import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("student")
export class Student {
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

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  update_at: Date;
}
