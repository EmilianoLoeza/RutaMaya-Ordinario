
/* =========================================
   RUTAMAYA - CONEXION CON LA API
========================================= */

(() => {
  // Dirección del backend.
  // Si utilizas Live Server, normalmente será localhost:3000.
  const API_URL = "http://localhost:3000/api";

  async function apiRequest(endpoint, options = {}) {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
          ...(options.body ? { "Content-Type": "application/json" } : {}),
          ...options.headers
        }
      });

      const raw = await response.text();

      let data = null;

      try {
        data = raw ? JSON.parse(raw) : null;
      } catch {
        data = raw ? { message: raw } : null;
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
          data?.error ||
          `Error HTTP ${response.status}`
        );
      }

      return data;

    } catch (error) {
      console.error("Error de conexión con RutaMaya:", error);
      throw error;
    }
  }

  // Funciones disponibles para app.js.
  window.api = {
    status() {
      return apiRequest("/status");
    },

    programarCorrida(datos) {
      return apiRequest("/corridas", {
        method: "POST",
        body: JSON.stringify(datos)
      });
    },

    asignarConductor(idCorrida, datos) {
      return apiRequest(
        `/corridas/${encodeURIComponent(idCorrida)}/asignar-conductor`,
        {
          method: "POST",
          body: JSON.stringify(datos)
        }
      );
    },

    cancelarCorrida(idCorrida) {
      return apiRequest(
        `/corridas/${encodeURIComponent(idCorrida)}/cancelar`,
        {
          method: "PATCH"
        }
      );
    },

    asignarAnden(idCorrida, datos) {
      return apiRequest(
        `/corridas/${encodeURIComponent(idCorrida)}/asignar-anden`,
        {
          method: "POST",
          body: JSON.stringify(datos)
        }
      );
    },

    emitirBoleto(datos) {
      return apiRequest("/boletos", {
        method: "POST",
        body: JSON.stringify(datos)
      });
    },

    cambiarAsiento(idBoleto, datos) {
      return apiRequest(
        `/boletos/${encodeURIComponent(idBoleto)}/cambiar-asiento`,
        {
          method: "PATCH",
          body: JSON.stringify(datos)
        }
      );
    },

    documentarEquipaje(idBoleto, datos) {
      return apiRequest(
        `/boletos/${encodeURIComponent(idBoleto)}/equipaje`,
        {
          method: "POST",
          body: JSON.stringify(datos)
        }
      );
    },

    actualizarEstadoEquipaje(idEquipaje, datos) {
      return apiRequest(
        `/equipaje/${encodeURIComponent(idEquipaje)}/estado`,
        {
          method: "PATCH",
          body: JSON.stringify(datos)
        }
      );
    },

    obtenerHistorialEquipaje(idEquipaje) {
      return apiRequest(`/equipaje/${encodeURIComponent(idEquipaje)}/historial`);
    }
  };

})();
