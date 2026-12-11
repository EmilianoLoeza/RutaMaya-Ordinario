import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { Ruta } from "../entity/Ruta";
import { RutaEscala } from "../entity/RutaEscala";
import { Anden } from "../entity/Anden";
import { Autobus } from "../entity/Autobus";
import { Asiento } from "../entity/Asiento";
import { Conductor } from "../entity/Conductor";
import { Pasajero } from "../entity/Pasajero";
import { Corrida } from "../entity/Corrida";
import { Boleto } from "../entity/Boleto";
import { Equipaje } from "../entity/Equipaje";
import { HistorialEquipaje } from "../entity/HistorialEquipaje";
import { AsignacionConductor } from "../entity/AsignacionConductor";
import { AsignacionUnidad } from "../entity/AsignacionUnidad";
import { AsignacionAnden } from "../entity/AsignacionAnden";


export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.POSTGRES_HOST || "localhost",
    port: Number(process.env.POSTGRES_PORT) || 5432,
    username: process.env.POSTGRES_USER || "rutamaya",
    password: process.env.POSTGRES_PASSWORD || "rutamaya_pass",
    database: process.env.POSTGRES_DB || "rutamaya_db",
    synchronize: false,
    logging: true,
    entities: [
        Ruta,
        RutaEscala,
        Anden,
        Autobus,
        Asiento,
        Conductor,
        Pasajero,
        Corrida,
        Boleto,
        Equipaje,
        HistorialEquipaje,
        AsignacionConductor,
        AsignacionUnidad,
        AsignacionAnden,

    ],
    subscribers: [],
    migrations: [],
});
