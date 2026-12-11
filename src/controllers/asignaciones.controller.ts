import { Request, Response } from "express";
import {
  asignarAndenACorrida,
  asignarConductorACorrida,
  cancelarCorridaPorId,
  crearCorridaConUnidad,
} from "../repository/corridas.repository";

export const programarCorrida = async (req: Request, res: Response) => {
  const { id_ruta, fecha_hora_salida_prog, fecha_hora_llegada_prog, id_autobus } = req.body;

  if (!id_ruta || !fecha_hora_salida_prog || !fecha_hora_llegada_prog || !id_autobus) {
    res.status(400).json({
      error: "id_ruta, fecha_hora_salida_prog, fecha_hora_llegada_prog e id_autobus son obligatorios",
    });
    return;
  }

  const corridaProgramada = await crearCorridaConUnidad({
    id_ruta: Number(id_ruta),
    fecha_hora_salida_prog,
    fecha_hora_llegada_prog,
    id_autobus: Number(id_autobus),
  });

  res.status(201).json(corridaProgramada);
};

export const cancelarCorrida = async (req: Request<{ id: string }>, res: Response) => {
  const id_corrida = Number(req.params.id);
  if (Number.isNaN(id_corrida)) {
    res.status(400).json({ error: "ID de corrida inválido" });
    return;
  }

  const corrida = await cancelarCorridaPorId(id_corrida);
  if (!corrida) {
    res.status(404).json({ error: "Corrida no encontrada" });
    return;
  }

  res.json(corrida);
};

export const asignarConductor = async (req: Request<{ id: string }>, res: Response) => {
  const id_corrida = Number(req.params.id);
  const { id_conductor, rol } = req.body;

  if (Number.isNaN(id_corrida) || !id_conductor || !rol) {
    res.status(400).json({ error: "id de corrida, id_conductor y rol son obligatorios" });
    return;
  }

  const asignacion = await asignarConductorACorrida({
    id_corrida,
    id_conductor: Number(id_conductor),
    rol,
  });

  res.status(201).json(asignacion);
};

export const asignarAnden = async (req: Request<{ id: string }>, res: Response) => {
  const id_corrida = Number(req.params.id);
  const { id_anden, hora_inicio_prog, hora_fin_prog } = req.body;

  if (Number.isNaN(id_corrida) || !id_anden || !hora_inicio_prog || !hora_fin_prog) {
    res.status(400).json({
      error: "id de corrida, id_anden, hora_inicio_prog y hora_fin_prog son obligatorios",
    });
    return;
  }

  const asignacion = await asignarAndenACorrida({
    id_corrida,
    id_anden: Number(id_anden),
    hora_inicio_prog,
    hora_fin_prog,
  });

  res.status(201).json(asignacion);
};
