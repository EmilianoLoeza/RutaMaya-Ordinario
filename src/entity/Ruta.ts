import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "ruta" })
export class Ruta {
  @PrimaryGeneratedColumn({ name: "id_ruta" })
  id_ruta!: number;

  @Column({ name: "nombre_ruta", type: "varchar", length: 120 })
  nombre_ruta!: string;
}

