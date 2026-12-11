import { Router } from "express";
import { actualizarEstadoEquipaje } from "../controllers/equipaje.controller";

const equipajeRouter = Router();

equipajeRouter.patch("/:id/estado", actualizarEstadoEquipaje);

export default equipajeRouter;
