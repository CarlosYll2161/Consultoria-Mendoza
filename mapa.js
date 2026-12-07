const tramitesPorEstado = {
  "ESTADO DE MEXICO": {
    nombre: "Estado de México",
    resumen: "Cobertura directa con gestión de trámites vehiculares, validación documental y atención a flotillas.",
    tramites: [
      "Altas, bajas y cambios de propietario",
      "Reemplacamiento y verificación documental",
      "Regularización de unidades con adeudos o incidencias"
    ]
  },
  "CIUDAD DE MEXICO": {
    nombre: "Ciudad de México",
    resumen: "Gestión integral de trámites ante autoridades, control vehicular y asesoría para particulares y agencias.",
    tramites: [
      "Altas, bajas y cambios de propietario",
      "Validación documental y revisión de pagos pendientes",
      "Gestión de multas y asesoría para flotillas"
    ]
  },
  "MORELOS": {
    nombre: "Morelos",
    resumen: "Cobertura operativa para trámites vehiculares y respaldo documental.",
    tramites: [
      "Altas, bajas y cambios de propietario",
      "Verificación y validación documental",
      "Gestión de adeudos y multas"
    ]
  },
  "GUERRERO": {
    nombre: "Guerrero",
    resumen: "Atención para gestión de trámites, regularización y revisión documental.",
    tramites: [
      "Trámites vehiculares y reemplacamiento",
      "Validación documental",
      "Regularización de unidades"
    ]
  },
  "MICHOACAN": {
    nombre: "Michoacán",
    resumen: "Gestión y seguimiento documental para unidades particulares y comerciales.",
    tramites: [
      "Altas, bajas y cambios de propietario",
      "Validación documental y revisión de adeudos",
      "Asesoría para flotillas empresariales"
    ]
  },
  "OAXACA": {
    nombre: "Oaxaca",
    resumen: "Cobertura en trámites vehiculares y revisión documental.",
    tramites: [
      "Trámites vehiculares y cambios de propietario",
      "Validación documental",
      "Gestión de multas y pagos pendientes"
    ]
  },
  "CHIAPAS": {
    nombre: "Chiapas",
    resumen: "Apoyo en trámites, validación documental y regularización vehicular.",
    tramites: [
      "Altas, bajas y reemplacamiento",
      "Verificación y validación documental",
      "Regularización de unidades con adeudos"
    ]
  },
  "JALISCO": {
    nombre: "Jalisco",
    resumen: "Cobertura para gestión vehicular, control documental y atención corporativa.",
    tramites: [
      "Trámites vehiculares y cambios de propietario",
      "Validación documental y revisión de incidencias",
      "Asesoría especializada para flotillas"
    ]
  },
  "BAJA CALIFORNIA": {
    nombre: "Baja California",
    resumen: "Gestión documental y trámites vehiculares con seguimiento puntual.",
    tramites: [
      "Trámites vehiculares y validación documental",
      "Regularización y revisión de adeudos",
      "Atención a empresas y agencias"
    ]
  },
  "SONORA": {
    nombre: "Sonora",
    resumen: "Gestión y asesoría vehicular para particulares y unidades corporativas.",
    tramites: [
      "Trámites vehiculares y validación documental",
      "Regularización de unidades con adeudos",
      "Asesoría para flotillas"
    ]
  },
  "QUINTANA ROO": {
    nombre: "Quintana Roo",
    resumen: "Cobertura para gestión de trámites, validación y apoyo a flotillas.",
    tramites: [
      "Trámites vehiculares y cambios de propietario",
      "Validación documental",
      "Gestión de multas y pagos pendientes"
    ]
  }
};

const defaultInfo = {
  resumen: "Contáctanos directamente para verificar disponibilidad y tiempos de gestión en esta entidad.",
  tramites: [
    "Validación documental y revisión de antecedentes",
    "Asesoría para flotillas empresariales",
    "Consulta de viabilidad de trámite"
  ]
};

const aliasClaveEstado = {
  "DF": "CIUDAD DE MEXICO",
  "DISTRITO FEDERAL": "CIUDAD DE MEXICO",
  "NAYALIT": "NAYARIT"
};

const nombresFormales = {
  "AGUASCALIENTES": "Aguascalientes",
  "BAJA CALIFORNIA": "Baja California",
  "BAJA CALIFORNIA SUR": "Baja California Sur",
  "CAMPECHE": "Campeche",
  "CHIAPAS": "Chiapas",
  "CHIHUAHUA": "Chihuahua",
  "CIUDAD DE MEXICO": "Ciudad de México",
  "COAHUILA": "Coahuila",
  "COLIMA": "Colima",
  "DURANGO": "Durango",
  "ESTADO DE MEXICO": "Estado de México",
  "GUANAJUATO": "Guanajuato",
  "GUERRERO": "Guerrero",
  "HIDALGO": "Hidalgo",
  "JALISCO": "Jalisco",
  "MICHOACAN": "Michoacán",
  "MORELOS": "Morelos",
  "NAYARIT": "Nayarit",
  "NUEVO LEON": "Nuevo León",
  "OAXACA": "Oaxaca",
  "PUEBLA": "Puebla",
  "QUERETARO": "Querétaro",
  "QUINTANA ROO": "Quintana Roo",
  "SAN LUIS POTOSI": "San Luis Potosí",
  "SINALOA": "Sinaloa",
  "SONORA": "Sonora",
  "TABASCO": "Tabasco",
  "TAMAULIPAS": "Tamaulipas",
  "TLAXCALA": "Tlaxcala",
  "VERACRUZ": "Veracruz",
  "YUCATAN": "Yucatán",
  "ZACATECAS": "Zacatecas"
};

const nameEl = document.getElementById("state-name");
const summaryEl = document.getElementById("state-summary");
const listEl = document.getElementById("state-tramites");
const containerEl = document.getElementById("mexico-map-container");

function quitarAcentos(texto = "") {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function normalizarClaveEstado(rawId = "") {
  let limpia = quitarAcentos(rawId)
    .replace(/^_x[0-9a-fA-F]+_*/i, "")
    .replace(/^\d+[\s_-]+/, "") // quita prefijos numéricos como "8 " o "32 "
    .replace(/_\d+_?$/, "")
    .replace(/_+/g, " ")
    .trim()
    .toUpperCase();

  return aliasClaveEstado[limpia] || limpia;
}

function actualizarPanel(clave, nombreFallback) {
  const data = tramitesPorEstado[clave] || {
    nombre: nombreFallback || nombresFormales[clave] || clave,
    resumen: defaultInfo.resumen,
    tramites: defaultInfo.tramites
  };

  if (nameEl) nameEl.textContent = data.nombre;
  if (summaryEl) summaryEl.textContent = data.resumen;
  if (listEl) {
    listEl.innerHTML = data.tramites.map((item) => `<li>${item}</li>`).join("");
  }
}

async function cargarMapaVectorial() {
  if (!containerEl) return;

  try {
    const res = await fetch("./Mapa%20de%20mexico%20r.svg");
    if (!res.ok) throw new Error(`HTTP ${res.status} al cargar Mapa de mexico r.svg`);
    const svgText = await res.text();
    containerEl.innerHTML = svgText;

    const svg = containerEl.querySelector("svg");
    if (!svg) return;

    svg.removeAttribute("width");
    svg.removeAttribute("height");
    svg.style.width = "100%";
    svg.style.height = "auto";

    const fondoAzul = svg.querySelector("#FONDO_AZUL");
    if (fondoAzul) fondoAzul.style.display = "none";

    const capaAmerica = svg.querySelector("#layer2");
    if (capaAmerica) capaAmerica.style.display = "none";

    // Desactiva trazos no estatales dentro de #ESTADOS para que no pinten todo el mapa
    ["#Paises_extranjeros", "#path37", "#path36", "#path2811"].forEach((sel) => {
      const extra = svg.querySelector(sel);
      if (extra) {
        extra.style.fill = "#121318";
        extra.style.stroke = "#2c2e38";
        extra.style.pointerEvents = "none";
      }
    });

    const pathsEstados = [...svg.querySelectorAll("#ESTADOS path")].filter((p) => {
      const id = p.id || "";
      return !["Paises_extranjeros", "path37", "path36", "path2811"].includes(id) && id.startsWith("_x");
    });

    pathsEstados.forEach((path) => {
      path.removeAttribute("fill");
      path.removeAttribute("stroke");
      path.removeAttribute("stroke-width");
      path.style.fill = "";
      path.style.stroke = "";
      path.style.strokeWidth = "";

      const clave = normalizarClaveEstado(path.id);
      const nombreLegible = tramitesPorEstado[clave]?.nombre || nombresFormales[clave] || clave;

      path.classList.add("state-shape");

      if (!path.querySelector("title")) {
        const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
        title.textContent = nombreLegible;
        path.appendChild(title);
      }

      const activar = () => {
        pathsEstados.forEach((p) => p.classList.remove("is-active"));
        path.classList.add("is-active");
        actualizarPanel(clave, nombreLegible);
      };

      path.addEventListener("mouseenter", activar);
      path.addEventListener("click", activar);
    });
  } catch (err) {
    console.error("Error al cargar el mapa SVG:", err);
  }
}

cargarMapaVectorial();
const limpiarEstilosEstados = () => {
  pathsEstados.forEach((p) => {
    p.classList.remove("is-active");
    p.style.fill = "#262936";
    p.style.stroke = "#9aa0b8";
    p.style.strokeWidth = "1.25";
  });
};

// Inicializa todos los estados con borde y relleno visibles
limpiarEstilosEstados();

pathsEstados.forEach((path) => {
  path.removeAttribute("fill");
  path.removeAttribute("stroke");
  path.removeAttribute("stroke-width");

  const clave = normalizarClaveEstado(path.id);
  const claveSinAcento = quitarAcentos(clave);
  const nombreLegible =
    tramitesPorEstado[clave]?.nombre ||
    tramitesPorEstado[claveSinAcento]?.nombre ||
    nombresFormales[clave] ||
    clave;

  path.classList.add("state-shape");

  if (!path.querySelector("title")) {
    const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
    title.textContent = nombreLegible;
    path.appendChild(title);
  }

  const activar = () => {
    limpiarEstilosEstados();
    path.classList.add("is-active");
    path.style.fill = "#d91616";
    path.style.stroke = "#ffffff";
    path.style.strokeWidth = "1.6";
    actualizarPanel(clave, nombreLegible);
  };

  path.addEventListener("mouseenter", activar);
  path.addEventListener("click", activar);
});