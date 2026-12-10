import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Ruta } from "./Ruta";

@Entity({ name: "ruta_escala" })
export class RutaEscala {
  @PrimaryGeneratedColumn({ name: "id_ruta_escala" })
  id_ruta_escala!: number;

  @Column({ name: "id_ruta", type: "integer" })
  id_ruta!: number;

  @Column({ name: "id_terminal", type: "integer" })
  id_terminal!: number;

  @Column({ name: "orden_escala", type: "integer" })
  orden_escala!: number;

  @ManyToOne(() => Ruta)
  @JoinColumn({ name: "id_ruta" })
  ruta!: Ruta;
}
