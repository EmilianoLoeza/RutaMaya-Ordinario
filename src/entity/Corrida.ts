import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { EstatusCorrida } from "./enums";
import { Ruta } from "./Ruta";

@Entity({ name: "corrida" })
export class Corrida {
  @PrimaryGeneratedColumn({ name: "id_corrida" })
  id_corrida!: number;

  @Column({ name: "id_ruta", type: "integer" })
  id_ruta!: number;

  @Column({
    name: "estado",
    type: "enum",
    enum: EstatusCorrida,
    enumName: "estatus_corrida",
    default: EstatusCorrida.PROGRAMADA,
  })
  estado!: EstatusCorrida;

  @Column({ name: "fecha_hora_salida_prog", type: "timestamp" })
  fecha_hora_salida_prog!: Date;

  @Column({ name: "fecha_hora_llegada_prog", type: "timestamp" })
  fecha_hora_llegada_prog!: Date;

  @ManyToOne(() => Ruta)
  @JoinColumn({ name: "id_ruta" })
  ruta!: Ruta;
}

