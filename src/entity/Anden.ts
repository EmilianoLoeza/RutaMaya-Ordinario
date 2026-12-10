import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "anden" })
export class Anden {
  @PrimaryGeneratedColumn({ name: "id_anden" })
  id_anden!: number;

  @Column({ name: "id_terminal", type: "integer" })
  id_terminal!: number;

  @Column({ name: "numero_anden", type: "integer" })
  numero_anden!: number;

  @Column({ name: "cupo_maximo", type: "integer" })
  cupo_maximo!: number;
}
