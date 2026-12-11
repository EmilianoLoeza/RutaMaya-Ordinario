import { AppDataSource } from "../config/data-source";
import { Boleto } from "../entity/Boleto";
import { EstatusBoleto } from "../entity/enums";

export interface CrearBoletoInput {
  id_corrida: number;
  id_asiento: number;
  id_pasajero: number;
  orden_escala_origen: number;
  orden_escala_destino: number;
}

export interface CambiarAsientoInput {
  id_asiento?: number;
  orden_escala_origen?: number;
  orden_escala_destino?: number;
}

export const crearBoleto = async (data: CrearBoletoInput) => {
  const repo = AppDataSource.getRepository(Boleto);
  const boleto = repo.create({
    id_corrida: data.id_corrida,
    id_asiento: data.id_asiento,
    id_pasajero: data.id_pasajero,
    estado: EstatusBoleto.EMITIDO,
    orden_escala_origen: data.orden_escala_origen,
    orden_escala_destino: data.orden_escala_destino,
  });
  return repo.save(boleto);
};

export const cambiarAsientoBoleto = async (id_boleto: number, data: CambiarAsientoInput) => {
  const repo = AppDataSource.getRepository(Boleto);
  const boleto = await repo.findOneBy({ id_boleto });
  if (!boleto) return null;

  if (data.id_asiento !== undefined) boleto.id_asiento = data.id_asiento;
  if (data.orden_escala_origen !== undefined) boleto.orden_escala_origen = data.orden_escala_origen;
  if (data.orden_escala_destino !== undefined) boleto.orden_escala_destino = data.orden_escala_destino;

  return repo.save(boleto);
};
