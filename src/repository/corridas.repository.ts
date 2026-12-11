import { AppDataSource } from "../config/data-source";
import { Corrida } from "../entity/Corrida";
import { AsignacionUnidad } from "../entity/AsignacionUnidad";
import { AsignacionConductor } from "../entity/AsignacionConductor";
import { AsignacionAnden } from "../entity/AsignacionAnden";
import {
  EstatusAsignacion,
  EstatusCorrida,
  EstatusOcupacionAnden,
  RolOperador,
} from "../entity/enums";

export interface CrearCorridaInput {
  id_ruta: number;
  fecha_hora_salida_prog: Date;
  fecha_hora_llegada_prog: Date;
  id_autobus: number;
}

export interface AsignarConductorInput {
  id_corrida: number;
  id_conductor: number;
  rol: RolOperador;
}

export interface AsignarAndenInput {
  id_corrida: number;
  id_anden: number;
  hora_inicio_prog: Date;
  hora_fin_prog: Date;
}

export const crearCorridaConUnidad = async (data: CrearCorridaInput) => {
  return AppDataSource.transaction(async (manager) => {
    const corrida = await manager.save(
      manager.create(Corrida, {
        id_ruta: data.id_ruta,
        fecha_hora_salida_prog: data.fecha_hora_salida_prog,
        fecha_hora_llegada_prog: data.fecha_hora_llegada_prog,
      })
    );

    const asignacion_unidad = await manager.save(
      manager.create(AsignacionUnidad, {
        id_corrida: corrida.id_corrida,
        id_autobus: data.id_autobus,
        estado_asignacion: EstatusAsignacion.ASIGNADA,
      })
    );

    return { corrida, asignacion_unidad };
  });
};

export const cancelarCorridaPorId = async (id_corrida: number) => {
  const corridaRepo = AppDataSource.getRepository(Corrida);
  const corrida = await corridaRepo.findOneBy({ id_corrida });
  if (!corrida) return null;

  corrida.estado = EstatusCorrida.CANCELADA;
  return corridaRepo.save(corrida);
};

export const asignarConductorACorrida = async (data: AsignarConductorInput) => {
  const repo = AppDataSource.getRepository(AsignacionConductor);
  const asignacion = repo.create({
    id_corrida: data.id_corrida,
    id_conductor: data.id_conductor,
    rol: data.rol,
    estado_asignacion: EstatusAsignacion.ASIGNADA,
  });
  return repo.save(asignacion);
};

export const asignarAndenACorrida = async (data: AsignarAndenInput) => {
  const repo = AppDataSource.getRepository(AsignacionAnden);
  const asignacion = repo.create({
    id_corrida: data.id_corrida,
    id_anden: data.id_anden,
    estado_ocupacion: EstatusOcupacionAnden.PROGRAMADA,
    hora_inicio_prog: data.hora_inicio_prog,
    hora_fin_prog: data.hora_fin_prog,
  });
  return repo.save(asignacion);
};
