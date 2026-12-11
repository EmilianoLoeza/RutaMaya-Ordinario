import { Router } from "express";
import {
  actualizarEstadoEquipaje,
  obtenerHistorialEquipaje,
} from "../controllers/equipaje.controller";

const equipajeRouter = Router();

equipajeRouter.patch("/:id/estado", actualizarEstadoEquipaje);
equipajeRouter.get("/:id/historial", obtenerHistorialEquipaje);

export default equipajeRouter;
