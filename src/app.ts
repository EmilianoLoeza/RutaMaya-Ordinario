import express, { NextFunction, Request, Response } from 'express';
import corridasRouter from './routes/corridas.routes';
import boletosRouter from './routes/boletos.routes';
import equipajeRouter from './routes/equipaje.routes';
import { manejarErroresPostgres } from './middlewares/erroresPostgres';

const app = express();

// Habilitar CORS para permitir peticiones desde cualquier puerto del frontend
app.use((req: Request, res: Response, next: NextFunction) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

// Middleware para parsear JSON
app.use(express.json());

// Registro de rutas del sistema RutaMaya
app.use('/api/corridas', corridasRouter);
app.use('/api/boletos', boletosRouter);
app.use('/api/equipaje', equipajeRouter);

// Ruta de prueba/salud
app.get('/api/status', (_req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'API funcionando correctamente' });
});

app.use(manejarErroresPostgres);

export default app;
