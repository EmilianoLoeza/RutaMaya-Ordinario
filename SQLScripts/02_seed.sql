-- ==========================================
-- Datos demo (RutaMaya)
-- ==========================================

INSERT INTO terminal (nombre_terminal) VALUES
  ('Terminal Mérida Centro'),
  ('Terminal Valladolid'),
  ('Terminal Playa del Carmen'),
  ('Terminal Cancún');

INSERT INTO ruta (nombre_ruta) VALUES
  ('Mérida - Cancún'),
  ('Mérida - Playa del Carmen');

INSERT INTO ruta_escala (id_ruta, id_terminal, orden_escala) VALUES
  (1, 1, 1),
  (1, 2, 2),
  (1, 4, 3),
  (2, 1, 1),
  (2, 2, 2),
  (2, 3, 3);

INSERT INTO anden (id_terminal, numero_anden, cupo_maximo) VALUES
  (1, 1, 2),
  (1, 2, 2),
  (2, 1, 1),
  (3, 1, 2),
  (4, 1, 3);

INSERT INTO autobus (numero_economico) VALUES
  ('RM-101'),
  ('RM-102');

INSERT INTO asiento (id_autobus, numero_asiento) VALUES
  (1, 1), (1, 2), (1, 3), (1, 4), (1, 5),
  (1, 6), (1, 7), (1, 8), (1, 9), (1, 10),
  (2, 1), (2, 2), (2, 3), (2, 4), (2, 5),
  (2, 6), (2, 7), (2, 8), (2, 9), (2, 10);

INSERT INTO conductor (nombre_conductor, fecha_vencimiento_licencia) VALUES
  ('Carlos Méndez Pech', '2028-06-30'),
  ('Luis Fernando Canul', '2027-11-15'),
  ('Jorge Alberto Ek', '2029-03-20');

INSERT INTO pasajero (nombre_pasajero) VALUES
  ('Ana Sofía Ramírez'),
  ('Miguel Ángel Torres'),
  ('Valeria Uc Castillo'),
  ('Diego Alejandro Ku');

INSERT INTO corrida (id_ruta, estado, fecha_hora_salida_prog, fecha_hora_llegada_prog) VALUES
  (1, 'PROGRAMADA', '2026-12-15 08:00:00', '2026-12-15 12:30:00'),
  (2, 'PROGRAMADA', '2026-12-15 10:00:00', '2026-12-15 14:45:00');

INSERT INTO asignacion_conductor (id_corrida, id_conductor, rol, estado_asignacion) VALUES
  (1, 1, 'TITULAR', 'ASIGNADA'),
  (1, 2, 'RELEVO', 'ASIGNADA'),
  (2, 3, 'TITULAR', 'ASIGNADA');

INSERT INTO asignacion_unidad (id_corrida, id_autobus, estado_asignacion) VALUES
  (1, 1, 'ASIGNADA'),
  (2, 2, 'ASIGNADA');

INSERT INTO asignacion_anden (id_corrida, id_anden, estado_ocupacion, hora_inicio_prog, hora_fin_prog) VALUES
  (1, 1, 'PROGRAMADA', '2026-12-15 07:30:00', '2026-12-15 08:05:00'),
  (2, 2, 'PROGRAMADA', '2026-12-15 09:30:00', '2026-12-15 10:05:00');

INSERT INTO boleto (id_corrida, id_asiento, id_pasajero, estado, orden_escala_origen, orden_escala_destino, fecha_cancelacion) VALUES
  (1, 1, 1, 'CONFIRMADO', 1, 3, NULL),
  (1, 2, 2, 'EMITIDO', 1, 2, NULL),
  (2, 11, 3, 'CONFIRMADO', 1, 3, NULL),
  (2, 12, 4, 'CANCELADO', 1, 2, '2026-12-11 09:15:00');

INSERT INTO equipaje (id_boleto, id_corrida, codigo_talon, estado, validado_por_talon, fecha_entrega, observacion_estado) VALUES
  (1, 1, 'TAL-0001', 'DOCUMENTADO', TRUE, NULL, 'Maleta mediana documentada en Mérida'),
  (2, 1, 'TAL-0002', 'EN_TRANSITO', TRUE, NULL, 'Mochila en compartimento lateral'),
  (3, 2, 'TAL-0003', 'DOCUMENTADO', FALSE, NULL, 'Pendiente de validación por talón');

INSERT INTO historial_equipaje (id_equipaje, estado_anterior, estado_nuevo, fecha_cambio, observacion) VALUES
  (1, NULL, 'DOCUMENTADO', '2026-12-15 07:40:00', 'Registro inicial en mostrador'),
  (2, NULL, 'DOCUMENTADO', '2026-12-15 07:45:00', 'Registro inicial en mostrador'),
  (2, 'DOCUMENTADO', 'EN_TRANSITO', '2026-12-15 08:00:00', 'Subido al autobús RM-101'),
  (3, NULL, 'DOCUMENTADO', '2026-12-15 09:40:00', 'Registro inicial en mostrador');
