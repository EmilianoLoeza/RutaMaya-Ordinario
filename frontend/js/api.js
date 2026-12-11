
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
    }
  };

})();
