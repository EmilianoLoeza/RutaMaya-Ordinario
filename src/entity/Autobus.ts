import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "autobus" })
export class Autobus {
  @PrimaryGeneratedColumn({ name: "id_autobus" })
  id_autobus!: number;

  @Column({ name: "numero_economico", type: "varchar", length: 20 })
  numero_economico!: string;
}

