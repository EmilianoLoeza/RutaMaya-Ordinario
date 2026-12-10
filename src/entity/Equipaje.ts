
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { EstatusEquipaje } from "./enums";
import { Boleto } from "./Boleto";
import { Corrida } from "./Corrida";

@Entity({ name: "equipaje" })
export class Equipaje {
  @PrimaryGeneratedColumn({ name: "id_equipaje" })
  id_equipaje!: number;

  @Column({ name: "id_boleto", type: "integer" })
  id_boleto!: number;

  @Column({ name: "id_corrida", type: "integer" })
  id_corrida!: number;

  @Column({ name: "codigo_talon", type: "varchar", length: 30, unique: true })
  codigo_talon!: string;

  @Column({
    name: "estado",
    type: "enum",
    enum: EstatusEquipaje,
    enumName: "estatus_equipaje",
    default: EstatusEquipaje.DOCUMENTADO,
  })
  estado!: EstatusEquipaje;

  @Column({ name: "validado_por_talon", type: "boolean", default: false })
  validado_por_talon!: boolean;

  @Column({ name: "fecha_entrega", type: "timestamp", nullable: true })
  fecha_entrega!: Date | null;

  @Column({ name: "observacion_estado", type: "varchar", length: 200, nullable: true })
  observacion_estado!: string | null;

  @ManyToOne(() => Boleto)
  @JoinColumn({ name: "id_boleto" })
  boleto!: Boleto;

  @ManyToOne(() => Corrida)
  @JoinColumn({ name: "id_corrida" })
  corrida!: Corrida;
}
