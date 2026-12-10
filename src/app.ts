import express, { Request, Response } from 'express';


const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Registro de rutas del sistema de envíos


// Ruta de prueba/salud
app.get('/api/status', (req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'API funcionando correctamente' });
});

export default app;