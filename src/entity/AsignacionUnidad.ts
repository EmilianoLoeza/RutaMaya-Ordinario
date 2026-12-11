import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { EstatusAsignacion } from "./enums";
import { Corrida } from "./Corrida";
import { Autobus } from "./Autobus";

@Entity({ name: "asignacion_unidad" })
export class AsignacionUnidad {
  @PrimaryGeneratedColumn({ name: "id_asignacion_unidad" })
  id_asignacion_unidad!: number;

  @Column({ name: "id_corrida", type: "integer" })
  id_corrida!: number;

  @Column({ name: "id_autobus", type: "integer" })
  id_autobus!: number;

  @Column({
    name: "estado_asignacion",
    type: "enum",
    enum: EstatusAsignacion,
    enumName: "estatus_asignacion",
    default: EstatusAsignacion.ASIGNADA,
  })
  estado_asignacion!: EstatusAsignacion;

  @ManyToOne(() => Corrida)
  @JoinColumn({ name: "id_corrida" })
  corrida!: Corrida;

  @ManyToOne(() => Autobus)
  @JoinColumn({ name: "id_autobus" })
  autobus!: Autobus;
}
