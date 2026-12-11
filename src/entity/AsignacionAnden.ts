import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { EstatusOcupacionAnden } from "./enums";
import { Corrida } from "./Corrida";
import { Anden } from "./Anden";

@Entity({ name: "asignacion_anden" })
export class AsignacionAnden {
  @PrimaryGeneratedColumn({ name: "id_asignacion_anden" })
  id_asignacion_anden!: number;

  @Column({ name: "id_corrida", type: "integer" })
  id_corrida!: number;

  @Column({ name: "id_anden", type: "integer" })
  id_anden!: number;

  @Column({
    name: "estado_ocupacion",
    type: "enum",
    enum: EstatusOcupacionAnden,
    enumName: "estatus_ocupacion_anden",
    default: EstatusOcupacionAnden.PROGRAMADA,
  })
  estado_ocupacion!: EstatusOcupacionAnden;

  @Column({ name: "hora_inicio_prog", type: "timestamp" })
  hora_inicio_prog!: Date;

  @Column({ name: "hora_fin_prog", type: "timestamp" })
  hora_fin_prog!: Date;

  @ManyToOne(() => Corrida)
  @JoinColumn({ name: "id_corrida" })
  corrida!: Corrida;

  @ManyToOne(() => Anden)
  @JoinColumn({ name: "id_anden" })
  anden!: Anden;
}
