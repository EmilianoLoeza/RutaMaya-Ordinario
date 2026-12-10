
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { EstatusEquipaje } from "./enums";
import { Equipaje } from "./Equipaje";

@Entity({ name: "historial_equipaje" })
export class HistorialEquipaje {
  @PrimaryGeneratedColumn({ name: "id_historial_equipaje" })
  id_historial_equipaje!: number;

  @Column({ name: "id_equipaje", type: "integer" })
  id_equipaje!: number;

  @Column({
    name: "estado_anterior",
    type: "enum",
    enum: EstatusEquipaje,
    enumName: "estatus_equipaje",
    nullable: true,
  })
  estado_anterior!: EstatusEquipaje | null;

  @Column({
    name: "estado_nuevo",
    type: "enum",
    enum: EstatusEquipaje,
    enumName: "estatus_equipaje",
  })
  estado_nuevo!: EstatusEquipaje;

  @Column({ name: "fecha_cambio", type: "timestamp" })
  fecha_cambio!: Date;

  @Column({ name: "observacion", type: "varchar", length: 200, nullable: true })
  observacion!: string | null;

  @ManyToOne(() => Equipaje)
  @JoinColumn({ name: "id_equipaje" })
  equipaje!: Equipaje;
}
