import { Request, Response } from "express";
import { actualizarEstadoEquipajePorId } from "../repository/equipaje.repository";

export const actualizarEstadoEquipaje = async (req: Request<{ id: string }>, res: Response) => {
  const id_equipaje = Number(req.params.id);
  const { estado, validado_por_talon, fecha_entrega, observacion_estado } = req.body;

  if (Number.isNaN(id_equipaje) || !estado) {
    res.status(400).json({ error: "id de equipaje y estado son obligatorios" });
    return;
  }

  const equipaje = await actualizarEstadoEquipajePorId(id_equipaje, {
    estado,
    validado_por_talon,
    fecha_entrega,
    observacion_estado,
  });

  if (!equipaje) {
    res.status(404).json({ error: "Equipaje no encontrado" });
    return;
  }

  res.json(equipaje);
};
