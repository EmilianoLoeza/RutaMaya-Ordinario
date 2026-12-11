import { NextFunction, Request, Response } from "express";

const ESTATUS_POR_CODIGO_PG: Record<string, number> = {
  P0001: 409,
  "23503": 404,
  "23505": 409,
  "22P02": 400,
  "23514": 400,
};

export const manejarErroresPostgres = (err: any, _req: Request, res: Response, next: NextFunction) => {
  const estatus = ESTATUS_POR_CODIGO_PG[err?.code];
  if (!estatus) return next(err);

  res.status(estatus).json({ error: err.message });
};
