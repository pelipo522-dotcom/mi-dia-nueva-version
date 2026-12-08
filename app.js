
"use strict";

// MI DÍA - Gestión local de la aplicación

const MiDia = (() => {

  const STORAGE_KEY = "mi-dia-data-v1";

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {
        tasks: [],
        notes: [],
        events: [],
        memories: [],
        classes: [],
        settings: {}
      };
    } catch (error) {
      console.error("No se pudieron cargar los datos:", error);
      return null;
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );
      return true;
    } catch (error) {
      console.error("No se pudieron guardar los datos:", error);
      return false;
    }
  }

  function getData() {
    return loadData();
  }

  function updateSection(section, items) {
    const data = loadData();

    if (!data || !Array.isArray(data[section])) {
      return false;
    }

    data[section] = items;
    return saveData(data);
  }

  return {
    getData,
    saveData,
    updateSection
  };

})();

// Disponible para los módulos de Mi Día
window.MiDia = MiDia;
