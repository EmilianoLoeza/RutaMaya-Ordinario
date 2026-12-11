import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Corrida } from "../entity/Corrida";
import { AsignacionUnidad } from "../entity/AsignacionUnidad";
import { AsignacionConductor } from "../entity/AsignacionConductor";
import { EstatusAsignacion } from "../entity/enums";

export const programarCorrida = async (req: Request, res: Response) => {
  const { id_ruta, fecha_hora_salida_prog, fecha_hora_llegada_prog, id_autobus } = req.body;

  const corridaProgramada = await AppDataSource.transaction(async (manager) => {
    const corrida = await manager.save(
      manager.create(Corrida, { id_ruta, fecha_hora_salida_prog, fecha_hora_llegada_prog })
    );

    const asignacion_unidad = await manager.save(
      manager.create(AsignacionUnidad, {
        id_corrida: corrida.id_corrida,
        id_autobus,
        estado_asignacion: EstatusAsignacion.ASIGNADA,
      })
    );

    return { corrida, asignacion_unidad };
  });

  res.status(201).json(corridaProgramada);
};

export const asignarConductor = async (req: Request<{ id: string }>, res: Response) => {
  const { id_conductor, rol } = req.body;
  const asignacionConductorRepo = AppDataSource.getRepository(AsignacionConductor);

  const asignacion = await asignacionConductorRepo.save(
    asignacionConductorRepo.create({
      id_corrida: Number(req.params.id),
      id_conductor,
      rol,
      estado_asignacion: EstatusAsignacion.ASIGNADA,
    })
  );

  res.status(201).json(asignacion);
};
