import { AppDataSource } from "../config/data-source";
import { Boleto } from "../entity/Boleto";
import { Equipaje } from "../entity/Equipaje";
import { HistorialEquipaje } from "../entity/HistorialEquipaje";
import { EstatusEquipaje } from "../entity/enums";

export interface DocumentarEquipajeInput {
  codigo_talon: string;
  observacion_estado?: string | null;
}

export interface ActualizarEstadoEquipajeInput {
  estado: EstatusEquipaje;
  validado_por_talon?: boolean;
  fecha_entrega?: Date | null;
  observacion_estado?: string | null;
}

export const documentarEquipajePorBoleto = async (
  id_boleto: number,
  data: DocumentarEquipajeInput
) => {
  const boletoRepo = AppDataSource.getRepository(Boleto);
  const boleto = await boletoRepo.findOneBy({ id_boleto });
  if (!boleto) return null;

  const equipajeRepo = AppDataSource.getRepository(Equipaje);
  const equipaje = equipajeRepo.create({
    id_boleto: boleto.id_boleto,
    id_corrida: boleto.id_corrida,
    codigo_talon: data.codigo_talon,
    estado: EstatusEquipaje.DOCUMENTADO,
    validado_por_talon: false,
    observacion_estado: data.observacion_estado ?? null,
  });
  return equipajeRepo.save(equipaje);
};

export const actualizarEstadoEquipajePorId = async (
  id_equipaje: number,
  data: ActualizarEstadoEquipajeInput
) => {
  const equipajeRepo = AppDataSource.getRepository(Equipaje);
  const equipaje = await equipajeRepo.findOneBy({ id_equipaje });
  if (!equipaje) return null;

  equipaje.estado = data.estado;
  if (data.validado_por_talon !== undefined) {
    equipaje.validado_por_talon = data.validado_por_talon;
  }
  if (data.fecha_entrega !== undefined) {
    equipaje.fecha_entrega = data.fecha_entrega;
  }
  if (data.observacion_estado !== undefined) {
    equipaje.observacion_estado = data.observacion_estado;
  }

  return equipajeRepo.save(equipaje);
};

export const obtenerHistorialEquipajePorId = async (id_equipaje: number) => {
  const equipajeRepo = AppDataSource.getRepository(Equipaje);
  const equipaje = await equipajeRepo.findOneBy({ id_equipaje });
  if (!equipaje) return null;

  const historialRepo = AppDataSource.getRepository(HistorialEquipaje);
  const historial = await historialRepo.find({
    where: { id_equipaje },
    order: { fecha_cambio: "DESC", id_historial_equipaje: "DESC" },
  });

  return { equipaje, historial };
};
