
/* =========================================
   RUTAMAYA - APLICACION PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =======================================
  // ELEMENTOS PRINCIPALES
  // =======================================

  const container = document.getElementById("view-container");
  const title = document.getElementById("page-title");
  const sidebar = document.getElementById("sidebar");

  const navLinks = document.querySelectorAll(".nav-link");

  const apiStatus = document.getElementById("api-status");
  const apiIndicator = document.getElementById("api-indicator");

  const mobileMenu = document.getElementById("mobile-menu");

  let toastRegion = document.getElementById("toast-region");

  // Comprobar que exista el contenedor principal.
  if (!container) {
    console.error("No se encontró el elemento #view-container en index.html");
    return;
  }

  // Crear la región de notificaciones si no existe.
  if (!toastRegion) {
    toastRegion = document.createElement("div");
    toastRegion.id = "toast-region";
    toastRegion.className = "toast-region";
    document.body.appendChild(toastRegion);
  }

  // =======================================
  // NOTIFICACIONES
  // =======================================

  function toast(message, type = "success") {
    const notification = document.createElement("div");

    notification.className = `toast ${type}`;
    notification.textContent = message;

    toastRegion.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 4500);
  }

  // =======================================
  // UTILIDADES
  // =======================================

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));
  }

  function setBusy(form, busy) {
    const button = form.querySelector('button[type="submit"]');

    if (!button) return;

    if (busy) {
      button.disabled = true;
      button.textContent = "Procesando...";
    } else {
      button.disabled = false;
      button.textContent = button.dataset.label || "Enviar";
    }
  }

  function getFormData(form) {
    return Object.fromEntries(new FormData(form).entries());
  }

  // =======================================
  // DEFINICION DE PAGINAS
  // =======================================

  const pages = {
    inicio: {
      title: "Panel principal",
      render: renderHome
    },

    corridas: {
      title: "Gestión de corridas",
      render: renderCorridas
    },

    conductores: {
      title: "Gestión de conductores",
      render: renderConductores
    },

    andenes: {
      title: "Gestión de andenes",
      render: renderAndenes
    },

    boletos: {
      title: "Gestión de boletos",
      render: renderBoletos
    },

    equipaje: {
      title: "Gestión de equipaje",
      render: renderEquipaje
    }
  };

  // =======================================
  // TARJETAS DEL PANEL
  // =======================================

  function card(icon, name, description, page) {
    return `
      <article
        class="module-card"
        data-page="${page}"
        tabindex="0"
        role="button"
      >
        <div class="module-icon">${icon}</div>
        <h3>${name}</h3>
        <p>${description}</p>
      </article>
    `;
  }

  // =======================================
  // PANEL PRINCIPAL
  // =======================================

  function renderHome() {
    container.innerHTML = `
      <section class="welcome">
        <div class="eyebrow">
          BIENVENIDO A TU CENTRO DE OPERACIONES
        </div>

        <h2>Todo tu viaje comienza aquí.</h2>

        <p>
          Administra corridas, personal, andenes, boletos
          y equipaje desde una sola plataforma.
        </p>
      </section>

      <div class="section-head">
        <div>
          <h2>Módulos del sistema</h2>
          <p>Selecciona el módulo que deseas administrar.</p>
        </div>
      </div>

      <div class="module-grid">
        ${card("▣", "Corridas", "Programa corridas y asigna conductores.", "corridas")}
        ${card("▤", "Boletos", "Venta de boletos y cambios de asiento.", "boletos")}
        ${card("▥", "Andenes", "Control de asignaciones y capacidad.", "andenes")}
        ${card("♙", "Conductores", "Asigna conductores a las corridas.", "conductores")}
        ${card("▧", "Equipaje", "Registra y controla el equipaje.", "equipaje")}
      </div>

      <div class="stat-grid">
        <div class="stat-card">
          <span>Estado de API</span>
          <strong id="home-api-state">Verificando...</strong>
        </div>

        <div class="stat-card">
          <span>Operaciones conectadas</span>
          <strong>8 de 8</strong>
        </div>

        <div class="stat-card">
          <span>Base de datos</span>
          <strong>PostgreSQL</strong>
        </div>
      </div>

      <div class="panel">
        <h3>Estado de integración</h3>
        <p>Todos los endpoints del backend están conectados.</p>

        <div class="endpoint-list">
          <div class="endpoint">
            <code>POST /api/corridas</code>
            <span class="method">DISPONIBLE</span>
          </div>

          <div class="endpoint">
            <code>PATCH /api/corridas/:id/cancelar</code>
            <span class="method">DISPONIBLE</span>
          </div>

          <div class="endpoint">
            <code>POST /api/corridas/:id/asignar-conductor</code>
            <span class="method">DISPONIBLE</span>
          </div>

          <div class="endpoint">
            <code>POST /api/corridas/:id/asignar-anden</code>
            <span class="method">DISPONIBLE</span>
          </div>

          <div class="endpoint">
            <code>POST /api/boletos</code>
            <span class="method">DISPONIBLE</span>
          </div>

          <div class="endpoint">
            <code>PATCH /api/boletos/:id/cambiar-asiento</code>
            <span class="method">DISPONIBLE</span>
          </div>

          <div class="endpoint">
            <code>POST /api/boletos/:id/equipaje</code>
            <span class="method">DISPONIBLE</span>
          </div>

          <div class="endpoint">
            <code>PATCH /api/equipaje/:id/estado</code>
            <span class="method">DISPONIBLE</span>
          </div>
        </div>
      </div>
    `;
  }

  // =======================================
  // MODULO DE CORRIDAS
  // =======================================

  function renderCorridas() {
    container.innerHTML = `
      <div class="module-header">
        <div>
          <h2>Programación de corridas</h2>
          <p>Registra una corrida nueva con su ruta, autobús y horario.</p>
        </div>

        <span class="tag">Endpoint disponible</span>
      </div>

      <div class="content-grid">
        <section class="form-card">
          <h3>Nueva corrida</h3>

          <p>
            Los identificadores deben existir previamente
            en los catálogos de PostgreSQL.
          </p>

          <form id="form-corrida">
            <div class="form-grid">

              <div class="field">
                <label for="id_ruta">ID de ruta</label>
                <input
                  id="id_ruta"
                  name="id_ruta"
                  type="number"
                  min="1"
                  required
                  placeholder="Ej. 1"
                >
              </div>

              <div class="field">
                <label for="id_autobus">ID de autobús</label>
                <input
                  id="id_autobus"
                  name="id_autobus"
                  type="number"
                  min="1"
                  required
                  placeholder="Ej. 1"
                >
              </div>

              <div class="field">
                <label for="salida">Salida programada</label>
                <input
                  id="salida"
                  name="fecha_hora_salida_prog"
                  type="datetime-local"
                  required
                >
              </div>

              <div class="field">
                <label for="llegada">Llegada programada</label>
                <input
                  id="llegada"
                  name="fecha_hora_llegada_prog"
                  type="datetime-local"
                  required
                >
              </div>

            </div>

            <div class="form-actions">
              <button
                class="btn primary"
                type="submit"
                data-label="Programar corrida"
              >
                Programar corrida
              </button>
            </div>
          </form>

          <div id="corrida-result" class="result-slot"></div>
        </section>

        <aside class="panel">
          <h3>Antes de registrar</h3>

          <p>
            Verifica que los datos correspondan a los
            catálogos precargados.
          </p>

          <div class="notice info">
            <strong>Operación</strong>
            POST /api/corridas
          </div>

          <div style="height:12px"></div>

          <div class="notice">
            <strong>Importante</strong>
            La versión actual solicita los IDs manualmente
            porque todavía no tenemos endpoints de consulta.
          </div>

          <div style="height:16px"></div>

          <h3>Cancelar corrida</h3>
          <p>Cambia el estado de una corrida a CANCELADA.</p>

          <form id="form-cancelar-corrida">
            <div class="form-grid">
              <div class="field full">
                <label for="cancelar-corrida-id">ID de corrida</label>
                <input
                  id="cancelar-corrida-id"
                  name="id_corrida"
                  type="number"
                  min="1"
                  required
                  placeholder="Ej. 1"
                >
              </div>
            </div>

            <div class="form-actions">
              <button
                class="btn primary"
                type="submit"
                data-label="Cancelar corrida"
              >
                Cancelar corrida
              </button>
            </div>
          </form>

          <div id="cancelar-corrida-result" class="result-slot"></div>
        </aside>
      </div>
    `;

    const form = document.getElementById("form-corrida");
    const formCancelar = document.getElementById("form-cancelar-corrida");

    form.addEventListener("submit", async event => {
      event.preventDefault();

      const values = getFormData(form);

      const salida = new Date(values.fecha_hora_salida_prog);
      const llegada = new Date(values.fecha_hora_llegada_prog);

      if (llegada <= salida) {
        toast("La llegada debe ser posterior a la salida.", "error");
        return;
      }

      const payload = {
        id_ruta: Number(values.id_ruta),
        id_autobus: Number(values.id_autobus),
        fecha_hora_salida_prog: values.fecha_hora_salida_prog,
        fecha_hora_llegada_prog: values.fecha_hora_llegada_prog
      };

      setBusy(form, true);

      try {
        const result = await window.api.programarCorrida(payload);

        document.getElementById("corrida-result").innerHTML = `
          <div class="notice success">
            <strong>Corrida registrada correctamente</strong>
            <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
          </div>
        `;

        toast("La corrida se programó correctamente.");
        form.reset();

      } catch (error) {
        document.getElementById("corrida-result").innerHTML = `
          <div class="notice error">
            <strong>No se pudo programar la corrida</strong>
            ${escapeHtml(error.message)}
          </div>
        `;

        toast(error.message, "error");

      } finally {
        setBusy(form, false);
      }
    });

    formCancelar.addEventListener("submit", async event => {
      event.preventDefault();

      const values = getFormData(formCancelar);
      const idCorrida = Number(values.id_corrida);

      if (!idCorrida || idCorrida <= 0) {
        toast("El ID de corrida debe ser mayor que cero.", "error");
        return;
      }

      setBusy(formCancelar, true);

      try {
        const result = await window.api.cancelarCorrida(idCorrida);

        document.getElementById("cancelar-corrida-result").innerHTML = `
          <div class="notice success">
            <strong>Corrida cancelada correctamente</strong>
            <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
          </div>
        `;

        toast("La corrida fue cancelada.");
        formCancelar.reset();
      } catch (error) {
        document.getElementById("cancelar-corrida-result").innerHTML = `
          <div class="notice error">
            <strong>No se pudo cancelar la corrida</strong>
            ${escapeHtml(error.message)}
          </div>
        `;

        toast(error.message, "error");
      } finally {
        setBusy(formCancelar, false);
      }
    });
  }

  // =======================================
  // MODULO DE CONDUCTORES
  // =======================================

  function renderConductores() {
    container.innerHTML = `
      <div class="module-header">
        <div>
          <h2>Asignación de conductores</h2>
          <p>Asigna un conductor titular o de relevo a una corrida.</p>
        </div>

        <span class="tag">Endpoint disponible</span>
      </div>

      <div class="content-grid">
        <section class="form-card">
          <h3>Nueva asignación</h3>

          <form id="form-conductor">
            <div class="form-grid">

              <div class="field">
                <label for="id_corrida_conductor">ID de corrida</label>
                <input
                  id="id_corrida_conductor"
                  name="id_corrida"
                  type="number"
                  min="1"
                  required
                  placeholder="Ej. 1"
                >
              </div>

              <div class="field">
                <label for="id_conductor">ID de conductor</label>
                <input
                  id="id_conductor"
                  name="id_conductor"
                  type="number"
                  min="1"
                  required
                  placeholder="Ej. 1"
                >
              </div>

              <div class="field full">
                <label for="rol">Rol del conductor</label>

                <select id="rol" name="rol" required>
                  <option value="">Selecciona un rol</option>
                  <option value="TITULAR">Titular</option>
                  <option value="RELEVO">Relevo</option>
                </select>
              </div>

            </div>

            <div class="form-actions">
              <button
                class="btn primary"
                type="submit"
                data-label="Asignar conductor"
              >
                Asignar conductor
              </button>
            </div>
          </form>

          <div id="conductor-result" class="result-slot"></div>
        </section>

        <aside class="panel">
          <h3>Reglas de asignación</h3>

          <p>
            La validación definitiva corresponde al backend.
          </p>

          <div class="notice info">
            <strong>Endpoint</strong>
            POST /api/corridas/{id}/asignar-conductor
          </div>

          <div style="height:12px"></div>

          <div class="notice">
            <strong>Validaciones</strong>
            Licencia vigente, ausencia de traslapes y
            descanso entre servicios.
          </div>
        </aside>
      </div>
    `;

    const form = document.getElementById("form-conductor");

    form.addEventListener("submit", async event => {
      event.preventDefault();

      const values = getFormData(form);

      const idCorrida = Number(values.id_corrida);

      const payload = {
        id_conductor: Number(values.id_conductor),
        rol: values.rol
      };

      setBusy(form, true);

      try {
        const result = await window.api.asignarConductor(
          idCorrida,
          payload
        );

        document.getElementById("conductor-result").innerHTML = `
          <div class="notice success">
            <strong>Conductor asignado correctamente</strong>
            <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
          </div>
        `;

        toast("La asignación se registró correctamente.");
        form.reset();

      } catch (error) {
        document.getElementById("conductor-result").innerHTML = `
          <div class="notice error">
            <strong>No se pudo asignar el conductor</strong>
            ${escapeHtml(error.message)}
          </div>
        `;

        toast(error.message, "error");

      } finally {
        setBusy(form, false);
      }
    });

    formCancelar.addEventListener("submit", async event => {
      event.preventDefault();

      const values = getFormData(formCancelar);
      const idCorrida = Number(values.id_corrida);

      if (!idCorrida || idCorrida <= 0) {
        toast("El ID de corrida debe ser mayor que cero.", "error");
        return;
      }

      setBusy(formCancelar, true);

      try {
        const result = await window.api.cancelarCorrida(idCorrida);

        document.getElementById("cancelar-corrida-result").innerHTML = `
          <div class="notice success">
            <strong>Corrida cancelada correctamente</strong>
            <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
          </div>
        `;

        toast("La corrida fue cancelada.");
        formCancelar.reset();
      } catch (error) {
        document.getElementById("cancelar-corrida-result").innerHTML = `
          <div class="notice error">
            <strong>No se pudo cancelar la corrida</strong>
            ${escapeHtml(error.message)}
          </div>
        `;

        toast(error.message, "error");
      } finally {
        setBusy(formCancelar, false);
      }
    });
  }

  // =======================================
  // MODULO DE ANDENES
  // =======================================

  
function renderAndenes() {
  container.innerHTML = `
    <div class="module-header">
      <div>
        <h2>Administración de andenes</h2>
        <p>Programa la ocupación de andenes según el horario de cada corrida.</p>
      </div>
      <span class="tag">Endpoint disponible</span>
    </div>

    <div class="content-grid">
      <section class="form-card">
        <h3>Programar asignación</h3>
        <p>Captura la corrida, el andén y su ventana de ocupación.</p>

        <form id="form-anden">
          <div class="form-grid">
            <div class="field">
              <label for="anden-corrida">ID de corrida</label>
              <input id="anden-corrida" name="id_corrida"
                type="number" min="1" placeholder="Ej. 1" required>
            </div>

            <div class="field">
              <label for="anden-id">ID de andén</label>
              <input id="anden-id" name="id_anden"
                type="number" min="1" placeholder="Ej. 1" required>
            </div>

            <div class="field">
              <label for="anden-inicio">Inicio programado</label>
              <input id="anden-inicio" name="hora_inicio_prog"
                type="datetime-local" required>
            </div>

            <div class="field">
              <label for="anden-fin">Fin programado</label>
              <input id="anden-fin" name="hora_fin_prog"
                type="datetime-local" required>
            </div>
          </div>

          <div class="form-actions">
            <button class="btn primary" type="submit" data-label="Asignar andén">
              Asignar andén
            </button>
          </div>
        </form>

        <div id="anden-result" class="result-slot"></div>
      </section>

      <section class="panel">
        <h3>Reglas de asignación</h3>
        <div class="anden-rule">
          <span class="anden-rule-icon">01</span>
          <div>
            <strong>Ventana de ocupación</strong>
            <p>La hora de fin debe ser posterior a la hora de inicio.</p>
          </div>
        </div>

        <div class="anden-rule">
          <span class="anden-rule-icon">02</span>
          <div>
            <strong>Capacidad máxima</strong>
            <p>El sistema debe comprobar cuántas asignaciones se cruzan en el mismo horario.</p>
          </div>
        </div>

        <div class="anden-rule">
          <span class="anden-rule-icon">03</span>
          <div>
            <strong>Validación del servidor</strong>
            <p>La disponibilidad real depende de las asignaciones existentes y del cupo configurado para cada andén.</p>
          </div>
        </div>

        <div class="notice info">
          <strong>Importante</strong>
          Esta pantalla no consulta la disponibilidad real ni reserva un andén.
          La validación definitiva corresponde al backend.
        </div>
      </section>
    </div>
  `;

  const form = document.getElementById("form-anden");

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const values = getFormData(form);
    const inicio = new Date(values.hora_inicio_prog);
    const fin = new Date(values.hora_fin_prog);

    if (Number(values.id_corrida) <= 0 || Number(values.id_anden) <= 0) {
      toast("Los identificadores deben ser mayores que cero.", "error");
      return;
    }

    if (Number.isNaN(inicio.getTime()) || Number.isNaN(fin.getTime())) {
      toast("Verifica las fechas y horas capturadas.", "error");
      return;
    }

    if (fin <= inicio) {
      toast("La hora de fin debe ser posterior al inicio.", "error");
      return;
    }

    const payload = {
      id_anden: Number(values.id_anden),
      hora_inicio_prog: values.hora_inicio_prog,
      hora_fin_prog: values.hora_fin_prog
    };

    setBusy(form, true);

    try {
      const result = await window.api.asignarAnden(Number(values.id_corrida), payload);

      document.getElementById("anden-result").innerHTML = `
        <div class="notice success">
          <strong>Andén asignado correctamente</strong>
          <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
        </div>
      `;

      toast("El andén se asignó correctamente.");
      form.reset();
    } catch (error) {
      document.getElementById("anden-result").innerHTML = `
        <div class="notice error">
          <strong>No se pudo asignar el andén</strong>
          ${escapeHtml(error.message)}
        </div>
      `;

      toast(error.message, "error");
    } finally {
      setBusy(form, false);
    }
  });
}


  // =======================================
  // MODULO DE BOLETOS
  // =======================================

  
function renderBoletos() {
  let asientoSeleccionado = null;

  const asientos = Array.from({ length: 20 }, (_, index) => {
    const numero = index + 1;

    return `
      <button
        type="button"
        class="seat"
        data-seat="${numero}"
        aria-label="Seleccionar asiento ${numero}"
        aria-pressed="false"
      >
        ${numero}
      </button>
    `;
  }).join("");

  container.innerHTML = `
    <div class="module-header">
      <div>
        <h2>Venta de boletos</h2>
        <p>Registra pasajeros y selecciona sus asientos por tramo.</p>
      </div>
      <span class="tag">Endpoints disponibles</span>
    </div>

    <div class="ticket-layout">

      <section class="form-card">
        <h3>Datos del boleto</h3>
        <p>Captura los datos del viaje y selecciona un asiento.</p>

        <form id="form-boleto">

          <div class="form-grid">

            <div class="field">
              <label for="boleto-corrida">ID de corrida</label>
              <input
                id="boleto-corrida"
                name="id_corrida"
                type="number"
                min="1"
                placeholder="Ej. 1"
                required
              >
            </div>

            <div class="field">
              <label for="boleto-pasajero">ID del pasajero</label>
              <input
                id="boleto-pasajero"
                name="id_pasajero"
                type="number"
                min="1"
                placeholder="Ej. 1"
                required
              >
            </div>

            <div class="field">
              <label for="boleto-origen">Orden escala origen</label>
              <input
                id="boleto-origen"
                name="orden_escala_origen"
                type="number"
                min="1"
                placeholder="Ej. 1"
                required
              >
            </div>

            <div class="field">
              <label for="boleto-destino">Orden escala destino</label>
              <input
                id="boleto-destino"
                name="orden_escala_destino"
                type="number"
                min="1"
                placeholder="Ej. 3"
                required
              >
            </div>

            <div class="field full">
              <label>Asiento seleccionado</label>
              <input
                id="boleto-asiento"
                name="id_asiento"
                type="text"
                placeholder="Selecciona un asiento del mapa"
                readonly
                required
              >
            </div>

          </div>

          <div class="form-actions">
            <button
              class="btn primary"
              type="submit"
              data-label="Registrar boleto"
            >
              Registrar boleto
            </button>
          </div>

        </form>

        <div id="boleto-result" class="result-slot"></div>

        <hr style="margin:20px 0;border:none;border-top:1px solid var(--border, #e2e8f0)">

        <h3>Cambiar asiento o tramo</h3>
        <p>Reubica un boleto existente hacia otro asiento o tramo.</p>

        <form id="form-cambiar-asiento">
          <div class="form-grid">
            <div class="field">
              <label for="cambio-boleto-id">ID del boleto</label>
              <input
                id="cambio-boleto-id"
                name="id_boleto"
                type="number"
                min="1"
                placeholder="Ej. 1"
                required
              >
            </div>

            <div class="field">
              <label for="cambio-asiento-id">Nuevo ID de asiento</label>
              <input
                id="cambio-asiento-id"
                name="id_asiento"
                type="number"
                min="1"
                placeholder="Ej. 5"
              >
            </div>

            <div class="field">
              <label for="cambio-origen">Nueva escala origen</label>
              <input
                id="cambio-origen"
                name="orden_escala_origen"
                type="number"
                min="1"
                placeholder="Opcional"
              >
            </div>

            <div class="field">
              <label for="cambio-destino">Nueva escala destino</label>
              <input
                id="cambio-destino"
                name="orden_escala_destino"
                type="number"
                min="1"
                placeholder="Opcional"
              >
            </div>
          </div>

          <div class="form-actions">
            <button
              class="btn primary"
              type="submit"
              data-label="Cambiar asiento"
            >
              Cambiar asiento
            </button>
          </div>
        </form>

        <div id="cambio-asiento-result" class="result-slot"></div>
      </section>

      <section class="panel seat-panel">
        <h3>Mapa de asientos</h3>
        <p>Selecciona el asiento que deseas asignar.</p>

        <div class="seat-legend">
          <span><i class="legend-seat available"></i> Disponible visualmente</span>
          <span><i class="legend-seat selected"></i> Seleccionado</span>
          <span><i class="legend-seat unavailable"></i> No disponible (pendiente de API)</span>
        </div>

        <div class="bus-map">
          <div class="bus-front">
            <span>FRENTE DEL AUTOBÚS</span>
            <span>CONDUCTOR</span>
          </div>

          <div class="seat-grid">
            ${asientos}
          </div>

          <div class="bus-rear">
            PARTE TRASERA
          </div>
        </div>

        <div class="notice info">
          <strong>Disponibilidad de asientos</strong>
          Este mapa es una representación visual para desarrollar
          la interfaz. No indica disponibilidad real: el backend
          deberá validar los asientos según el tramo seleccionado.
        </div>
      </section>

    </div>

    <section class="panel ticket-rules">
      <h3>Reglas de ocupación por tramo</h3>
      <p>
        Un asiento puede utilizarse en distintos segmentos
        siempre que sus intervalos no se traslapen.
      </p>

      <div class="segment-examples">
        <div class="segment-example valid">
          <strong>Ejemplo permitido</strong>
          <span>Asiento 5 · Tramo 1 → 2</span>
          <span>Asiento 5 · Tramo 2 → 4</span>
          <small>Los segmentos no se traslapan.</small>
        </div>

        <div class="segment-example invalid">
          <strong>Ejemplo rechazado</strong>
          <span>Asiento 5 · Tramo 1 → 3</span>
          <small>Se cruza con el intervalo 1 → 2.</small>
        </div>
      </div>
    </section>
  `;

  // Selección visual de asiento.
  const seatButtons = container.querySelectorAll(".seat");
  const seatInput = document.getElementById("boleto-asiento");

  seatButtons.forEach(button => {
    button.addEventListener("click", () => {
      seatButtons.forEach(seat => {
        seat.classList.remove("selected");
        seat.setAttribute("aria-pressed", "false");
      });

      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");

      asientoSeleccionado = Number(button.dataset.seat);
      seatInput.value = `Asiento ${asientoSeleccionado}`;
    });
  });

  // Envío del formulario de venta de boleto.
  const form = document.getElementById("form-boleto");
  const formCambio = document.getElementById("form-cambiar-asiento");

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const values = getFormData(form);

    const origen = Number(values.orden_escala_origen);
    const destino = Number(values.orden_escala_destino);

    if (!asientoSeleccionado) {
      toast("Primero selecciona un asiento.", "error");
      return;
    }

    if (destino <= origen) {
      toast(
        "La parada de destino debe ser posterior al origen.",
        "error"
      );
      return;
    }

    const payload = {
      id_corrida: Number(values.id_corrida),
      id_asiento: asientoSeleccionado,
      id_pasajero: Number(values.id_pasajero),
      orden_escala_origen: origen,
      orden_escala_destino: destino
    };

    setBusy(form, true);

    try {
      const result = await window.api.emitirBoleto(payload);

      document.getElementById("boleto-result").innerHTML = `
        <div class="notice success">
          <strong>Boleto registrado correctamente</strong>
          <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
        </div>
      `;

      toast("El boleto se registró correctamente.");
      form.reset();
      asientoSeleccionado = null;
      seatButtons.forEach(seat => {
        seat.classList.remove("selected");
        seat.setAttribute("aria-pressed", "false");
      });
    } catch (error) {
      document.getElementById("boleto-result").innerHTML = `
        <div class="notice error">
          <strong>No se pudo registrar el boleto</strong>
          ${escapeHtml(error.message)}
        </div>
      `;

      toast(error.message, "error");
    } finally {
      setBusy(form, false);
    }
  });

  formCambio.addEventListener("submit", async event => {
    event.preventDefault();

    const values = getFormData(formCambio);
    const idBoleto = Number(values.id_boleto);
    const payload = {};

    if (values.id_asiento) payload.id_asiento = Number(values.id_asiento);
    if (values.orden_escala_origen) payload.orden_escala_origen = Number(values.orden_escala_origen);
    if (values.orden_escala_destino) payload.orden_escala_destino = Number(values.orden_escala_destino);

    if (Object.keys(payload).length === 0) {
      toast("Indica al menos el nuevo asiento o tramo.", "error");
      return;
    }

    setBusy(formCambio, true);

    try {
      const result = await window.api.cambiarAsiento(idBoleto, payload);

      document.getElementById("cambio-asiento-result").innerHTML = `
        <div class="notice success">
          <strong>Asiento/tramo actualizado</strong>
          <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
        </div>
      `;

      toast("El boleto fue actualizado.");
      formCambio.reset();
    } catch (error) {
      document.getElementById("cambio-asiento-result").innerHTML = `
        <div class="notice error">
          <strong>No se pudo actualizar el boleto</strong>
          ${escapeHtml(error.message)}
        </div>
      `;

      toast(error.message, "error");
    } finally {
      setBusy(formCambio, false);
    }
  });
}


  // =======================================
  // MODULO DE EQUIPAJE
  // =======================================

  
function renderEquipaje() {
  container.innerHTML = `
    <div class="module-header">
      <div>
        <h2>Gestión de equipaje</h2>
        <p>Documenta piezas de equipaje y registra su entrega al pasajero.</p>
      </div>
      <span class="tag">Endpoints disponibles</span>
    </div>

    <div class="content-grid luggage-layout">
      <section class="form-card">
        <h3><span>01.</span> Documentar equipaje</h3>
        <p>Registra una pieza vinculada a un boleto.</p>

        <form id="form-equipaje">
          <div class="form-grid">
            <div class="field">
              <label for="equipaje-boleto">ID del boleto</label>
              <input id="equipaje-boleto" name="id_boleto"
                type="number" min="1" placeholder="Ej. 15" required>
            </div>

            <div class="field">
              <label for="equipaje-talon">Código de talón</label>
              <input id="equipaje-talon" name="codigo_talon"
                type="text" placeholder="Ej. RM-0001" required>
            </div>

            <div class="field full">
              <label for="equipaje-descripcion">Descripción de la pieza</label>
              <input id="equipaje-descripcion" name="descripcion"
                type="text" placeholder="Ej. Maleta negra mediana" required>
            </div>
          </div>

          <div class="form-actions">
            <button class="btn primary" type="submit">
              Documentar equipaje
            </button>
          </div>
        </form>

        <div id="equipaje-registro-result" class="result-slot"></div>
      </section>

      <section class="form-card">
        <h3><span>02.</span> Actualizar estado / entrega</h3>
        <p>Actualiza el estado de una pieza previamente documentada.</p>

        <form id="form-entrega">
          <div class="form-grid">
            <div class="field">
              <label for="entrega-id">ID del equipaje</label>
              <input id="entrega-id" name="id_equipaje"
                type="number" min="1" placeholder="Ej. 1" required>
            </div>

            <div class="field">
              <label for="entrega-estado">Nuevo estado</label>
              <select id="entrega-estado" name="estado" required>
                <option value="ENTREGADO">ENTREGADO</option>
                <option value="EN_TRANSITO">EN_TRANSITO</option>
                <option value="DESCARGADO">DESCARGADO</option>
                <option value="DOCUMENTADO">DOCUMENTADO</option>
                <option value="DEVOLUCION_PENDIENTE">DEVOLUCION_PENDIENTE</option>
              </select>
            </div>

            <div class="field full">
              <label for="entrega-talon">Código de talón / observación</label>
              <input id="entrega-talon" name="codigo_talon"
                type="text" placeholder="Código de talón u observación" required>
            </div>

            <div class="field full">
              <label for="entrega-fecha">Fecha y hora de entrega (obligatoria si es ENTREGADO)</label>
              <input id="entrega-fecha" name="fecha_entrega"
                type="datetime-local">
            </div>

            <div class="field full">
              <label class="checkbox-field">
                <input type="checkbox" id="entrega-validado" name="validado_por_talon">
                Confirmo que el talón fue validado.
              </label>
            </div>
          </div>

          <div class="form-actions">
            <button class="btn primary" type="submit" data-label="Actualizar estado">
              Actualizar estado
            </button>
          </div>
        </form>

        <div id="equipaje-entrega-result" class="result-slot"></div>
      </section>
    </div>

    <section class="panel luggage-status">
      <h3>Estados del equipaje</h3>
      <p>Estados contemplados en la base de datos y su auditoría automática.</p>

      <div class="luggage-status-grid">
        <div class="luggage-status-card documented">
          <div class="luggage-status-icon">🧳</div>
          <strong>DOCUMENTADO</strong>
          <p>Estado inicial al registrar una pieza de equipaje.</p>
        </div>

        <div class="luggage-status-card">
          <div class="luggage-status-icon">🚌</div>
          <strong>EN_TRANSITO</strong>
          <p>Equipaje cargado en la unidad durante el recorrido.</p>
        </div>

        <div class="luggage-status-card">
          <div class="luggage-status-icon">📦</div>
          <strong>DESCARGADO</strong>
          <p>Equipaje bajado en terminal para entrega.</p>
        </div>

        <div class="luggage-status-card delivered">
          <div class="luggage-status-icon">✓</div>
          <strong>ENTREGADO</strong>
          <p>Requiere validar el talón y registrar fecha y hora.</p>
        </div>

        <div class="luggage-status-card">
          <div class="luggage-status-icon">↩</div>
          <strong>DEVOLUCION_PENDIENTE</strong>
          <p>Marcado automáticamente al cancelar una corrida.</p>
        </div>
      </div>

      <div style="height:16px"></div>

      <h3>Historial de cambios</h3>
      <p>Consulta las transiciones registradas por el trigger en <code>historial_equipaje</code>.</p>

      <form id="form-historial-equipaje">
        <div class="form-grid">
          <div class="field">
            <label for="historial-equipaje-id">ID del equipaje</label>
            <input id="historial-equipaje-id" name="id_equipaje"
              type="number" min="1" placeholder="Ej. 1" required>
          </div>
        </div>
        <div class="form-actions">
          <button class="btn primary" type="submit" data-label="Consultar historial">
            Consultar historial
          </button>
        </div>
      </form>

      <div id="equipaje-historial-result" class="result-slot"></div>
    </section>
  `;

  const formRegistro = document.getElementById("form-equipaje");
  const formEntrega = document.getElementById("form-entrega");
  const formHistorial = document.getElementById("form-historial-equipaje");

  formRegistro.addEventListener("submit", async event => {
    event.preventDefault();

    const values = getFormData(formRegistro);
    const idBoleto = Number(values.id_boleto);

    const payload = {
      codigo_talon: values.codigo_talon.trim(),
      observacion_estado: values.descripcion.trim()
    };

    setBusy(formRegistro, true);

    try {
      const result = await window.api.documentarEquipaje(idBoleto, payload);

      document.getElementById("equipaje-registro-result").innerHTML = `
        <div class="notice success">
          <strong>Equipaje documentado correctamente</strong>
          <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
        </div>
      `;

      toast("Equipaje documentado correctamente.");
      formRegistro.reset();
    } catch (error) {
      document.getElementById("equipaje-registro-result").innerHTML = `
        <div class="notice error">
          <strong>No se pudo documentar el equipaje</strong>
          ${escapeHtml(error.message)}
        </div>
      `;

      toast(error.message, "error");
    } finally {
      setBusy(formRegistro, false);
    }
  });

  formEntrega.addEventListener("submit", async event => {
    event.preventDefault();

    const values = getFormData(formEntrega);
    const estado = values.estado;
    const validado = document.getElementById("entrega-validado").checked;
    const fecha = values.fecha_entrega;

    if (estado === "ENTREGADO" && !validado) {
      toast("Para marcar ENTREGADO debes confirmar la validación del talón.", "error");
      return;
    }

    if (estado === "ENTREGADO" && !fecha) {
      toast("Para marcar ENTREGADO debes registrar la fecha y hora de entrega.", "error");
      return;
    }

    const idEquipaje = Number(values.id_equipaje);
    const payload = {
      estado,
      validado_por_talon: validado,
      fecha_entrega: fecha || null,
      observacion_estado: values.codigo_talon.trim()
    };

    setBusy(formEntrega, true);

    try {
      const result = await window.api.actualizarEstadoEquipaje(idEquipaje, payload);

      document.getElementById("equipaje-entrega-result").innerHTML = `
        <div class="notice success">
          <strong>Estado actualizado correctamente</strong>
          <pre>${escapeHtml(JSON.stringify(result, null, 2))}</pre>
        </div>
      `;

      toast("Estado de equipaje actualizado.");
      formEntrega.reset();
    } catch (error) {
      document.getElementById("equipaje-entrega-result").innerHTML = `
        <div class="notice error">
          <strong>No se pudo actualizar el equipaje</strong>
          ${escapeHtml(error.message)}
        </div>
      `;

      toast(error.message, "error");
    } finally {
      setBusy(formEntrega, false);
    }
  });

  formHistorial.addEventListener("submit", async event => {
    event.preventDefault();

    const values = getFormData(formHistorial);
    const idEquipaje = Number(values.id_equipaje);

    setBusy(formHistorial, true);

    try {
      const result = await window.api.obtenerHistorialEquipaje(idEquipaje);
      const filas = result.historial.length
        ? result.historial.map(item => `
            <div class="endpoint">
              <div>
                <strong>${escapeHtml(item.estado_anterior || "INICIO")} → ${escapeHtml(item.estado_nuevo)}</strong>
                <div><small>${escapeHtml(item.observacion || "")}</small></div>
              </div>
              <span class="method">${escapeHtml(new Date(item.fecha_cambio).toLocaleString())}</span>
            </div>
          `).join("")
        : `<p>No hay transiciones registradas en el historial para este equipaje.</p>`;

      document.getElementById("equipaje-historial-result").innerHTML = `
        <div class="notice success">
          <strong>Equipaje #${escapeHtml(result.equipaje.id_equipaje)} · Talón ${escapeHtml(result.equipaje.codigo_talon)} (${escapeHtml(result.equipaje.estado)})</strong>
          <div class="endpoint-list" style="margin-top:10px">
            ${filas}
          </div>
        </div>
      `;

      toast("Historial consultado.");
    } catch (error) {
      document.getElementById("equipaje-historial-result").innerHTML = `
        <div class="notice error">
          <strong>No se pudo consultar el historial</strong>
          ${escapeHtml(error.message)}
        </div>
      `;

      toast(error.message, "error");
    } finally {
      setBusy(formHistorial, false);
    }
  });
}


  // =======================================
  // MODULOS PENDIENTES
  // =======================================

  function renderPending(name, description, endpoints) {
    container.innerHTML = `
      <div class="module-header">
        <div>
          <h2>${name}</h2>
          <p>Panel de administración del módulo.</p>
        </div>

        <span class="tag pending">Backend pendiente</span>
      </div>

      <div class="panel">
        <div class="empty-state">
          <strong>Este módulo está pendiente de integración.</strong>
          ${escapeHtml(description)}
        </div>

        <div class="section-head">
          <div>
            <h2>Operaciones previstas</h2>
            <p>Se habilitarán cuando estén disponibles sus endpoints.</p>
          </div>
        </div>

        <div class="endpoint-list">
          ${endpoints.map(endpoint => `
            <div class="endpoint">
              <code>${escapeHtml(endpoint)}</code>
              <span class="method patch">PENDIENTE</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // =======================================
  // NAVEGACION
  // =======================================

  function navigate(page) {
    const selected = pages[page] ? page : "inicio";

    if (title) {
      title.textContent = pages[selected].title;
    }

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.dataset.page === selected
      );
    });

    pages[selected].render();

    if (sidebar) {
      sidebar.classList.remove("open");
    }
  }

  // Botones del menú lateral.
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navigate(link.dataset.page);
    });
  });

  // Tarjetas del panel principal.
  container.addEventListener("click", event => {
    const selectedCard = event.target.closest("[data-page]");

    if (selectedCard) {
      navigate(selectedCard.dataset.page);
    }
  });

  // Navegación con teclado.
  container.addEventListener("keydown", event => {
    const selectedCard = event.target.closest(
      "[data-page][role='button']"
    );

    if (
      selectedCard &&
      (event.key === "Enter" || event.key === " ")
    ) {
      event.preventDefault();
      navigate(selectedCard.dataset.page);
    }
  });

  // Menú móvil: el botón es opcional.
  if (mobileMenu && sidebar) {
    mobileMenu.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  // =======================================
  // ESTADO DE LA API
  // =======================================

  async function checkApi() {
    try {
      await window.api.status();

      if (apiStatus) {
        apiStatus.textContent = "API conectada";
      }

      if (apiIndicator) {
        apiIndicator.classList.remove("offline");
      }

      const homeState = document.getElementById("home-api-state");

      if (homeState) {
        homeState.textContent = "Conectada";
      }

    } catch (error) {
      if (apiStatus) {
        apiStatus.textContent = "API sin conexión";
      }

      if (apiIndicator) {
        apiIndicator.classList.add("offline");
      }

      const homeState = document.getElementById("home-api-state");

      if (homeState) {
        homeState.textContent = "Sin conexión";
      }

      console.warn(
        "La API no está disponible. La interfaz seguirá funcionando.",
        error.message
      );
    }
  }

  // =======================================
  // INICIALIZACION
  // =======================================

  navigate("inicio");

  // Comprobar API sin bloquear la navegación.
  if (window.api && typeof window.api.status === "function") {
    checkApi();
  } else {
    console.error(
      "No se encontró window.api. Revisa que api.js se cargue antes que app.js."
    );

    if (apiStatus) {
      apiStatus.textContent = "API no configurada";
    }
  }

});
