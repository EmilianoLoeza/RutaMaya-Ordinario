import { Router } from "express";
import {
  asignarAnden,
  asignarConductor,
  cancelarCorrida,
  programarCorrida,
} from "../controllers/asignaciones.controller";

const corridasRouter = Router();

corridasRouter.post("/", programarCorrida);
corridasRouter.patch("/:id/cancelar", cancelarCorrida);
corridasRouter.post("/:id/asignar-conductor", asignarConductor);
corridasRouter.post("/:id/asignar-anden", asignarAnden);

export default corridasRouter;
