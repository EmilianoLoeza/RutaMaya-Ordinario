import { Router } from "express";
import {
  cambiarAsiento,
  documentarEquipaje,
  emitirBoleto,
} from "../controllers/boletos.controller";

const boletosRouter = Router();

boletosRouter.post("/", emitirBoleto);
boletosRouter.patch("/:id/cambiar-asiento", cambiarAsiento);
boletosRouter.post("/:id/equipaje", documentarEquipaje);

export default boletosRouter;
