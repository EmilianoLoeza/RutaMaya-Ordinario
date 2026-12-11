import { Request, Response } from "express";
import { cambiarAsientoBoleto, crearBoleto } from "../repository/boletos.repository";
import { documentarEquipajePorBoleto } from "../repository/equipaje.repository";

export const emitirBoleto = async (req: Request, res: Response) => {
  const { id_corrida, id_asiento, id_pasajero, orden_escala_origen, orden_escala_destino } = req.body;

  if (
    !id_corrida ||
    !id_asiento ||
    !id_pasajero ||
    orden_escala_origen === undefined ||
    orden_escala_destino === undefined
  ) {
    res.status(400).json({
      error:
        "id_corrida, id_asiento, id_pasajero, orden_escala_origen y orden_escala_destino son obligatorios",
    });
    return;
  }

  const boleto = await crearBoleto({
    id_corrida: Number(id_corrida),
    id_asiento: Number(id_asiento),
    id_pasajero: Number(id_pasajero),
    orden_escala_origen: Number(orden_escala_origen),
    orden_escala_destino: Number(orden_escala_destino),
  });

  res.status(201).json(boleto);
};

export const cambiarAsiento = async (req: Request<{ id: string }>, res: Response) => {
  const id_boleto = Number(req.params.id);
  const { id_asiento, orden_escala_origen, orden_escala_destino } = req.body;

  if (
    Number.isNaN(id_boleto) ||
    (id_asiento === undefined &&
      orden_escala_origen === undefined &&
      orden_escala_destino === undefined)
  ) {
    res.status(400).json({
      error: "Debes enviar un id válido y al menos id_asiento o el nuevo tramo",
    });
    return;
  }

  const boleto = await cambiarAsientoBoleto(id_boleto, {
    id_asiento: id_asiento !== undefined ? Number(id_asiento) : undefined,
    orden_escala_origen:
      orden_escala_origen !== undefined ? Number(orden_escala_origen) : undefined,
    orden_escala_destino:
      orden_escala_destino !== undefined ? Number(orden_escala_destino) : undefined,
  });

  if (!boleto) {
    res.status(404).json({ error: "Boleto no encontrado" });
    return;
  }

  res.json(boleto);
};

export const documentarEquipaje = async (req: Request<{ id: string }>, res: Response) => {
  const id_boleto = Number(req.params.id);
  const { codigo_talon, observacion_estado } = req.body;

  if (Number.isNaN(id_boleto) || !codigo_talon) {
    res.status(400).json({ error: "id de boleto y codigo_talon son obligatorios" });
    return;
  }

  const equipaje = await documentarEquipajePorBoleto(id_boleto, {
    codigo_talon,
    observacion_estado,
  });

  if (!equipaje) {
    res.status(404).json({ error: "Boleto no encontrado" });
    return;
  }

  res.status(201).json(equipaje);
};
