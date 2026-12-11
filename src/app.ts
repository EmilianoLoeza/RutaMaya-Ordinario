import express, { Request, Response } from 'express';
import corridasRouter from './routes/corridas.routes';
import { manejarErroresPostgres } from './middlewares/erroresPostgres';


const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Registro de rutas del sistema de envíos
app.use('/api/corridas', corridasRouter);


// Ruta de prueba/salud
app.get('/api/status', (req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'API funcionando correctamente' });
});

app.use(manejarErroresPostgres);

export default app;