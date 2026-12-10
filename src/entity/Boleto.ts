import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { EstatusBoleto } from "./enums";
import { Corrida } from "./Corrida";
import { Asiento } from "./Asiento";
import { Pasajero } from "./Pasajero";

@Entity({ name: "boleto" })
export class Boleto {
  @PrimaryGeneratedColumn({ name: "id_boleto" })
  id_boleto!: number;

  @Column({ name: "id_corrida", type: "integer" })
  id_corrida!: number;

  @Column({ name: "id_asiento", type: "integer" })
  id_asiento!: number;

  @Column({ name: "id_pasajero", type: "integer" })
  id_pasajero!: number;

  @Column({
    name: "estado",
    type: "enum",
    enum: EstatusBoleto,
    enumName: "estatus_boleto",
    default: EstatusBoleto.EMITIDO,
  })
  estado!: EstatusBoleto;

  @Column({ name: "orden_escala_origen", type: "integer" })
  orden_escala_origen!: number;

  @Column({ name: "orden_escala_destino", type: "integer" })
  orden_escala_destino!: number;

  @Column({ name: "fecha_cancelacion", type: "timestamp", nullable: true })
  fecha_cancelacion!: Date | null;

  @ManyToOne(() => Corrida)
  @JoinColumn({ name: "id_corrida" })
  corrida!: Corrida;

  @ManyToOne(() => Asiento)
  @JoinColumn({ name: "id_asiento" })
  asiento!: Asiento;

  @ManyToOne(() => Pasajero)
  @JoinColumn({ name: "id_pasajero" })
  pasajero!: Pasajero;
}

