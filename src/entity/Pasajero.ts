import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "pasajero" })
export class Pasajero {
  @PrimaryGeneratedColumn({ name: "id_pasajero" })
  id_pasajero!: number;

  @Column({ name: "nombre_pasajero", type: "varchar", length: 120 })
  nombre_pasajero!: string;
}

