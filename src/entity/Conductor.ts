import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "conductor" })
export class Conductor {
  @PrimaryGeneratedColumn({ name: "id_conductor" })
  id_conductor!: number;

  @Column({ name: "nombre_conductor", type: "varchar", length: 120 })
  nombre_conductor!: string;

  @Column({ name: "fecha_vencimiento_licencia", type: "date" })
  fecha_vencimiento_licencia!: string;
}

