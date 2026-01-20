import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id_user: number;

  @Column()
  fn_name: string;

  @Column()
  ln_name: string;

  @Column()
  phone_user: string;

  @Column()
  email_user: string;
}
