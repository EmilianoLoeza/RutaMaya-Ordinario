import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { EstatusAsignacion, RolOperador } from "./enums";
import { Corrida } from "./Corrida";
import { Conductor } from "./Conductor";

@Entity({ name: "asignacion_conductor" })
export class AsignacionConductor {
  @PrimaryGeneratedColumn({ name: "id_asignacion_conductor" })
  id_asignacion_conductor!: number;

  @Column({ name: "id_corrida", type: "integer" })
  id_corrida!: number;

  @Column({ name: "id_conductor", type: "integer" })
  id_conductor!: number;

  @Column({
    name: "rol",
    type: "enum",
    enum: RolOperador,
    enumName: "rol_operador",
  })
  rol!: RolOperador;

  @Column({
    name: "estado_asignacion",
    type: "enum",
    enum: EstatusAsignacion,
    enumName: "estatus_asignacion",
    default: EstatusAsignacion.ASIGNADA,
  })
  estado_asignacion!: EstatusAsignacion;

  @Column({ name: "fecha_liberacion", type: "timestamp", nullable: true })
  fecha_liberacion!: Date | null;

  @ManyToOne(() => Corrida)
  @JoinColumn({ name: "id_corrida" })
  corrida!: Corrida;

  @ManyToOne(() => Conductor)
  @JoinColumn({ name: "id_conductor" })
  conductor!: Conductor;
}
