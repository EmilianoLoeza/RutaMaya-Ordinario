import { Router } from "express";
import { programarCorrida, asignarConductor } from "../controllers/asignaciones.controller";

const corridasRouter = Router();

corridasRouter.post("/", programarCorrida);
corridasRouter.post("/:id/asignar-conductor", asignarConductor);

export default corridasRouter;
