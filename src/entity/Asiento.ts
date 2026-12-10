import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Autobus } from "./Autobus";

@Entity({ name: "asiento" })
export class Asiento {
  @PrimaryGeneratedColumn({ name: "id_asiento" })
  id_asiento!: number;

  @Column({ name: "id_autobus", type: "integer" })
  id_autobus!: number;

  @Column({ name: "numero_asiento", type: "integer" })
  numero_asiento!: number;

  @ManyToOne(() => Autobus)
  @JoinColumn({ name: "id_autobus" })
  autobus!: Autobus;
}

