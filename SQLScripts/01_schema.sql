-- ==========================================
-- Enums
-- ==========================================

CREATE TYPE estatus_corrida AS ENUM (
  'PROGRAMADA',
  'CANCELADA'
);

CREATE TYPE estatus_boleto AS ENUM (
  'EMITIDO',
  'CONFIRMADO',
  'CANCELADO'
);

CREATE TYPE estatus_asignacion AS ENUM (
  'ASIGNADA',
  'LIBERADO'
);

CREATE TYPE rol_operador AS ENUM (
  'TITULAR',
  'RELEVO'
);

CREATE TYPE estatus_ocupacion_anden AS ENUM (
  'PROGRAMADA',
  'OCUPADA',
  'CANCELADA'
);

CREATE TYPE estatus_equipaje AS ENUM (
  'DOCUMENTADO',
  'EN_TRANSITO',
  'DESCARGADO',
  'ENTREGADO',
  'DEVOLUCION_PENDIENTE'
);

-- ==========================================
-- Tablas
-- ==========================================

CREATE TABLE terminal (
  id_terminal SERIAL PRIMARY KEY,
  nombre_terminal VARCHAR(80) NOT NULL
);

CREATE TABLE ruta (
  id_ruta SERIAL PRIMARY KEY,
  nombre_ruta VARCHAR(120) NOT NULL
);

CREATE TABLE ruta_escala (
  id_ruta_escala SERIAL PRIMARY KEY,
  id_ruta INTEGER NOT NULL,
  id_terminal INTEGER NOT NULL,
  orden_escala INTEGER NOT NULL,
  CONSTRAINT fk_escala_ruta FOREIGN KEY (id_ruta) REFERENCES ruta(id_ruta),
  CONSTRAINT fk_escala_terminal FOREIGN KEY (id_terminal) REFERENCES terminal(id_terminal)
);

CREATE TABLE anden (
  id_anden SERIAL PRIMARY KEY,
  id_terminal INTEGER NOT NULL,
  numero_anden INTEGER NOT NULL,
  cupo_maximo INTEGER NOT NULL,
  CONSTRAINT fk_anden_terminal FOREIGN KEY (id_terminal) REFERENCES terminal(id_terminal)
);

CREATE TABLE autobus (
  id_autobus SERIAL PRIMARY KEY,
  numero_economico VARCHAR(20) NOT NULL
);

CREATE TABLE asiento (
  id_asiento SERIAL PRIMARY KEY,
  id_autobus INTEGER NOT NULL,
  numero_asiento INTEGER NOT NULL,
  CONSTRAINT fk_asiento_autobus FOREIGN KEY (id_autobus) REFERENCES autobus(id_autobus)
);

CREATE TABLE conductor (
  id_conductor SERIAL PRIMARY KEY,
  nombre_conductor VARCHAR(120) NOT NULL,
  fecha_vencimiento_licencia DATE NOT NULL
);

CREATE TABLE pasajero (
  id_pasajero SERIAL PRIMARY KEY,
  nombre_pasajero VARCHAR(120) NOT NULL
);

CREATE TABLE corrida (
  id_corrida SERIAL PRIMARY KEY,
  id_ruta INTEGER NOT NULL,
  estado estatus_corrida NOT NULL DEFAULT 'PROGRAMADA',
  fecha_hora_salida_prog TIMESTAMP NOT NULL,
  fecha_hora_llegada_prog TIMESTAMP NOT NULL,
  CONSTRAINT fk_corrida_ruta FOREIGN KEY (id_ruta) REFERENCES ruta(id_ruta)
);

CREATE TABLE asignacion_conductor (
  id_asignacion_conductor SERIAL PRIMARY KEY,
  id_corrida INTEGER NOT NULL,
  id_conductor INTEGER NOT NULL,
  rol rol_operador NOT NULL,
  estado_asignacion estatus_asignacion NOT NULL DEFAULT 'ASIGNADA',
  fecha_liberacion TIMESTAMP,
  CONSTRAINT fk_asig_conductor_corrida FOREIGN KEY (id_corrida) REFERENCES corrida(id_corrida),
  CONSTRAINT fk_asig_conductor_conductor FOREIGN KEY (id_conductor) REFERENCES conductor(id_conductor)
);

CREATE TABLE asignacion_unidad (
  id_asignacion_unidad SERIAL PRIMARY KEY,
  id_corrida INTEGER NOT NULL,
  id_autobus INTEGER NOT NULL,
  estado_asignacion estatus_asignacion NOT NULL DEFAULT 'ASIGNADA',
  CONSTRAINT fk_asig_unidad_corrida FOREIGN KEY (id_corrida) REFERENCES corrida(id_corrida),
  CONSTRAINT fk_asig_unidad_autobus FOREIGN KEY (id_autobus) REFERENCES autobus(id_autobus)
);

CREATE TABLE asignacion_anden (
  id_asignacion_anden SERIAL PRIMARY KEY,
  id_corrida INTEGER NOT NULL,
  id_anden INTEGER NOT NULL,
  estado_ocupacion estatus_ocupacion_anden NOT NULL DEFAULT 'PROGRAMADA',
  hora_inicio_prog TIMESTAMP NOT NULL,
  hora_fin_prog TIMESTAMP NOT NULL,
  CONSTRAINT fk_asig_anden_corrida FOREIGN KEY (id_corrida) REFERENCES corrida(id_corrida),
  CONSTRAINT fk_asig_anden_anden FOREIGN KEY (id_anden) REFERENCES anden(id_anden)
);

CREATE TABLE boleto (
  id_boleto SERIAL PRIMARY KEY,
  id_corrida INTEGER NOT NULL,
  id_asiento INTEGER NOT NULL,
  id_pasajero INTEGER NOT NULL,
  estado estatus_boleto NOT NULL DEFAULT 'EMITIDO',
  orden_escala_origen INTEGER NOT NULL,
  orden_escala_destino INTEGER NOT NULL,
  fecha_cancelacion TIMESTAMP,
  CONSTRAINT fk_boleto_corrida FOREIGN KEY (id_corrida) REFERENCES corrida(id_corrida),
  CONSTRAINT fk_boleto_asiento FOREIGN KEY (id_asiento) REFERENCES asiento(id_asiento),
  CONSTRAINT fk_boleto_pasajero FOREIGN KEY (id_pasajero) REFERENCES pasajero(id_pasajero)
);

CREATE TABLE equipaje (
  id_equipaje SERIAL PRIMARY KEY,
  id_boleto INTEGER NOT NULL,
  id_corrida INTEGER NOT NULL,
  codigo_talon VARCHAR(30) NOT NULL UNIQUE,
  estado estatus_equipaje NOT NULL DEFAULT 'DOCUMENTADO',
  validado_por_talon BOOLEAN NOT NULL DEFAULT FALSE,
  fecha_entrega TIMESTAMP,
  observacion_estado VARCHAR(200),
  CONSTRAINT fk_equipaje_boleto FOREIGN KEY (id_boleto) REFERENCES boleto(id_boleto),
  CONSTRAINT fk_equipaje_corrida FOREIGN KEY (id_corrida) REFERENCES corrida(id_corrida)
);

CREATE TABLE historial_equipaje (
  id_historial_equipaje SERIAL PRIMARY KEY,
  id_equipaje INTEGER NOT NULL,
  estado_anterior estatus_equipaje,
  estado_nuevo estatus_equipaje NOT NULL,
  fecha_cambio TIMESTAMP NOT NULL,
  observacion VARCHAR(200),
  CONSTRAINT fk_historial_equipaje FOREIGN KEY (id_equipaje) REFERENCES equipaje(id_equipaje)
);
