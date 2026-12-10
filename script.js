document.addEventListener("DOMContentLoaded", () => {
  /* =====================================================================
     NAVEGACIÓN ENTRE LOS 3 SEGMENTOS
     ===================================================================== */
  const navTabs = document.querySelectorAll(".nav-tab");
  const screens = {
    intercambia: document.getElementById("screen-intercambia"),
    "busca-para-ti": document.getElementById("screen-busca-para-ti"),
    "busca-para-mas": document.getElementById("screen-busca-para-mas")
  };
  const brandLink = document.getElementById("brand-link");

  function switchScreen(targetKey) {
    Object.entries(screens).forEach(([key, section]) => {
      const active = key === targetKey;
      section.hidden = !active;
      section.classList.toggle("is-active", active);
    });

    navTabs.forEach((tab) => {
      const active = tab.dataset.screen === targetKey;
      tab.classList.toggle("is-active", active);
      if (active) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    });
  }

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchScreen(tab.dataset.screen));
  });

  brandLink.addEventListener("click", (event) => {
    event.preventDefault();
    switchScreen("intercambia");
  });

  function showFeedback(el, msg) {
    el.textContent = msg;
    el.hidden = false;
  }

  /* =====================================================================
     ILUSTRACIONES SVG LOCALES (SIN DEPENDENCIAS EXTERNAS)
     ===================================================================== */
  function getObjectSvg(tipo, material = "Madera") {
    const colorMap = {
      Madera: "#9c6b43",
      Plástico: "#2f7a5b",
      Metal: "#5d7182"
    };
    const fill = colorMap[material] || "#9c6b43";

    if (tipo === "Ropa") {
      return `<svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M30 22 L42 16 Q50 24 58 16 L70 22 L86 38 L74 48 L66 40 L66 82 L34 82 L34 40 L26 48 L14 38 Z" fill="${fill}" stroke="#19334b" stroke-width="3" stroke-linejoin="round"/>
      </svg>`;
    }
    if (tipo === "Juguete" || tipo === "bicicleta") {
      return `<svg viewBox="0 0 100 100" aria-hidden="true">
        <rect x="24" y="28" width="52" height="48" rx="10" fill="${fill}" stroke="#19334b" stroke-width="3"/>
        <circle cx="38" cy="46" r="5" fill="#ffffff"/>
        <circle cx="62" cy="46" r="5" fill="#ffffff"/>
        <path d="M38 62 Q50 70 62 62" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round"/>
      </svg>`;
    }
    if (tipo === "silla") {
      return `<svg viewBox="0 0 100 100" aria-hidden="true">
        <rect x="30" y="16" width="40" height="32" rx="4" fill="${fill}" stroke="#19334b" stroke-width="3"/>
        <rect x="26" y="48" width="48" height="10" rx="3" fill="${fill}" stroke="#19334b" stroke-width="3"/>
        <line x1="32" y1="58" x2="32" y2="86" stroke="#19334b" stroke-width="4"/>
        <line x1="68" y1="58" x2="68" y2="86" stroke="#19334b" stroke-width="4"/>
      </svg>`;
    }
    if (tipo === "estante") {
      return `<svg viewBox="0 0 100 100" aria-hidden="true">
        <rect x="24" y="16" width="52" height="68" rx="4" fill="none" stroke="#19334b" stroke-width="4"/>
        <line x1="24" y1="38" x2="76" y2="38" stroke="${fill}" stroke-width="5"/>
        <line x1="24" y1="60" x2="76" y2="60" stroke="${fill}" stroke-width="5"/>
      </svg>`;
    }
    // Mesa / Mueble por defecto
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="16" y="34" width="68" height="12" rx="3" fill="${fill}" stroke="#19334b" stroke-width="3"/>
      <line x1="24" y1="46" x2="24" y2="82" stroke="#19334b" stroke-width="5" stroke-linecap="round"/>
      <line x1="76" y1="46" x2="76" y2="82" stroke="#19334b" stroke-width="5" stroke-linecap="round"/>
      <line x1="36" y1="46" x2="36" y2="72" stroke="#19334b" stroke-width="3" stroke-linecap="round"/>
      <line x1="64" y1="46" x2="64" y2="72" stroke="#19334b" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }

  /* =====================================================================
     PANTALLA 1: INTERCAMBIA · CAMBIA OBJETOS
     ===================================================================== */
  const feedbackIntercambia = document.getElementById("feedback-intercambia");
  const previewSvgP1 = document.getElementById("preview-svg-p1");
  const previewCaptionP1 = document.getElementById("preview-caption-p1");
  const featureInputs = document.querySelectorAll('#screen-intercambia input[type="checkbox"]');

  function getCheckedValues(name) {
    return Array.from(
      document.querySelectorAll(`#screen-intercambia input[name="${name}"]:checked`)
    ).map((el) => el.value);
  }

  function renderPreviewP1() {
    const tipos = getCheckedValues("tipo");
    const materiales = getCheckedValues("material");
    const estados = getCheckedValues("estado");

    const tipoPrincipal = tipos[0] || "Mueble";
    const materialPrincipal = materiales[0] || "Madera";

    previewSvgP1.innerHTML = getObjectSvg(tipoPrincipal, materialPrincipal);
    const resumen = [
      tipos.join("/") || "Sin tipo",
      materiales.join("/") || "Sin material",
      estados.join("/") || "Sin estado"
    ].join(" · ");
    previewCaptionP1.textContent = resumen;
  }

  featureInputs.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      renderPreviewP1();
      showFeedback(
        feedbackIntercambia,
        `Características actualizadas: ${previewCaptionP1.textContent}.`
      );
    });
  });

  // Línea de tiempo de 4 puntos + botón ACTUALIZAR
  const timelineSteps = document.querySelectorAll("#timeline-steps .timeline-step");
  const btnActualizarEstado = document.getElementById("btn-actualizar-estado");
  const nombresEtapas = ["1. Definición", "2. Proceso", "3. Regateo", "4. Confirmación"];
  let etapaActual = 0;

  function renderTimeline() {
    timelineSteps.forEach((step, idx) => {
      step.classList.toggle("is-active", idx === etapaActual);
      step.classList.toggle("is-completed", idx < etapaActual);
    });
  }

  btnActualizarEstado.addEventListener("click", () => {
    etapaActual = (etapaActual + 1) % timelineSteps.length;
    renderTimeline();
    showFeedback(
      feedbackIntercambia,
      `Estado y seguimiento actualizado a: ${nombresEtapas[etapaActual]}.`
    );
  });

  // Contador hora militar (0 a 24)
  const inputHoraMilitar = document.getElementById("input-hora-militar");
  const btnHoraMenos = document.getElementById("btn-hora-menos");
  const btnHoraMas = document.getElementById("btn-hora-mas");

  function setHoraMilitar(valor) {
    const num = Math.max(0, Math.min(24, Number(valor) || 0));
    inputHoraMilitar.value = num;
    showFeedback(
      feedbackIntercambia,
      `Hora militar definida: ${String(num).padStart(2, "0")}:00 h (formato 24 horas).`
    );
  }

  btnHoraMenos.addEventListener("click", () => {
    setHoraMilitar(Number(inputHoraMilitar.value) - 1);
  });

  btnHoraMas.addEventListener("click", () => {
    setHoraMilitar(Number(inputHoraMilitar.value) + 1);
  });

  inputHoraMilitar.addEventListener("change", () => {
    setHoraMilitar(inputHoraMilitar.value);
  });

  // Panel IA Pantalla 1: Sugerencia por IA de CARACTERÍSTICAS + MOSTRAR
  const btnMostrarIaP1 = document.getElementById("btn-mostrar-ia-p1");
  const iaDetalleP1 = document.getElementById("ia-detalle-p1");
  const btnOcultarIaP1 = document.getElementById("btn-ocultar-ia-p1");

  btnMostrarIaP1.addEventListener("click", () => {
    featureInputs.forEach((cb) => {
      cb.checked = ["Mueble", "Madera", "Nuevo"].includes(cb.value);
    });
    renderPreviewP1();
    iaDetalleP1.hidden = false;
    btnMostrarIaP1.setAttribute("aria-expanded", "true");
    showFeedback(
      feedbackIntercambia,
      "Sugerencia de IA aplicada: Mueble, Madera y Nuevo."
    );
  });

  btnOcultarIaP1.addEventListener("click", () => {
    iaDetalleP1.hidden = true;
    btnMostrarIaP1.setAttribute("aria-expanded", "false");
    btnMostrarIaP1.focus();
  });

  /* =====================================================================
     PANTALLA 2: BUSCA PARA TI · ENCUENTRA OBJETOS
     ===================================================================== */
  const objetosCatalogoP2 = {
    mesa: {
      nombre: "Mesa",
      svgTipo: "Mueble",
      material: "Madera",
      specs: ["50 x 50 cm", "Grosor: 5 cm", "Alto: 30 cm", "Peso: 5 kg"],
      disponible: true,
      similares: [
        { id: "silla", nombre: "Silla de madera", nota: "45 x 45 cm · Alto: 80 cm" },
        { id: "estante", nombre: "Estante organizador", nota: "60 x 30 cm · Alto: 90 cm" }
      ]
    },
    silla: {
      nombre: "Silla de madera",
      svgTipo: "silla",
      material: "Madera",
      specs: ["45 x 45 cm", "Grosor: 4 cm", "Alto: 80 cm", "Peso: 4 kg"],
      disponible: true,
      similares: [
        { id: "mesa", nombre: "Mesa", nota: "50 x 50 cm · Alto: 30 cm" },
        { id: "estante", nombre: "Estante organizador", nota: "60 x 30 cm · Alto: 90 cm" }
      ]
    },
    estante: {
      nombre: "Estante organizador",
      svgTipo: "estante",
      material: "Metal",
      specs: ["60 x 30 cm", "Grosor: 3 cm", "Alto: 90 cm", "Peso: 7 kg"],
      disponible: true,
      similares: [
        { id: "mesa", nombre: "Mesa", nota: "50 x 50 cm · Alto: 30 cm" },
        { id: "silla", nombre: "Silla de madera", nota: "45 x 45 cm · Alto: 80 cm" }
      ]
    },
    bicicleta: {
      nombre: "Bicicleta urbana",
      svgTipo: "bicicleta",
      material: "Metal",
      specs: ["150 x 60 cm", "Grosor: 8 cm", "Alto: 95 cm", "Peso: 12 kg"],
      disponible: true,
      similares: [
        { id: "estante", nombre: "Estante organizador", nota: "60 x 30 cm · Alto: 90 cm" },
        { id: "mesa", nombre: "Mesa", nota: "50 x 50 cm · Alto: 30 cm" }
      ]
    }
  };

  const selectObjetoP2 = document.getElementById("select-objeto-p2");
  const objetoDetalleTitulo = document.getElementById("objeto-detalle-titulo");
  const listaEspecificacionesP2 = document.getElementById("lista-especificaciones-p2");
  const previewSvgP2 = document.getElementById("preview-svg-p2");
  const feedbackBuscaParaTi = document.getElementById("feedback-busca-para-ti");

  const btnVerSimilares = document.getElementById("btn-ver-similares");
  const panelSimilaresP2 = document.getElementById("panel-similares-p2");
  const listaSimilaresP2 = document.getElementById("lista-similares-p2");
  const btnCerrarSimilares = document.getElementById("btn-cerrar-similares");

  const btnReproducirIa = document.getElementById("btn-reproducir-ia");
  const panelLecturaIa = document.getElementById("panel-lectura-ia");
  const audioBarFill = document.getElementById("audio-bar-fill");
  const textoLecturaIa = document.getElementById("texto-lectura-ia");
  const btnDetenerLectura = document.getElementById("btn-detener-lectura");
  let lecturaTimer = null;

  function detenerSimulacionLectura() {
    if (lecturaTimer) {
      clearInterval(lecturaTimer);
      lecturaTimer = null;
    }
    audioBarFill.style.width = "0%";
    panelLecturaIa.hidden = true;
    btnReproducirIa.setAttribute("aria-expanded", "false");
  }

  function renderObjetoP2(key) {
    const obj = objetosCatalogoP2[key] || objetosCatalogoP2.mesa;
    objetoDetalleTitulo.textContent = `Descripción de "${obj.nombre}":`;
    listaEspecificacionesP2.innerHTML = obj.specs.map((s) => `<li>${s}</li>`).join("");
    previewSvgP2.innerHTML = getObjectSvg(obj.svgTipo, obj.material);

    listaSimilaresP2.innerHTML = obj.similares
      .map(
        (sim) => `
        <button type="button" class="similar-card-btn" data-select-sim="${sim.id}">
          <strong>${sim.nombre}</strong><br>
          <span>${sim.nota} · Disponible ✓</span>
        </button>
      `
      )
      .join("");
  }

  selectObjetoP2.addEventListener("change", () => {
    detenerSimulacionLectura();
    renderObjetoP2(selectObjetoP2.value);
    const actual = objetosCatalogoP2[selectObjetoP2.value];
    showFeedback(feedbackBuscaParaTi, `Mostrando descripción de "${actual.nombre}".`);
  });

  btnVerSimilares.addEventListener("click", () => {
    const abierto = !panelSimilaresP2.hidden;
    panelSimilaresP2.hidden = abierto;
    btnVerSimilares.setAttribute("aria-expanded", String(!abierto));
  });

  btnCerrarSimilares.addEventListener("click", () => {
    panelSimilaresP2.hidden = true;
    btnVerSimilares.setAttribute("aria-expanded", "false");
    btnVerSimilares.focus();
  });

  listaSimilaresP2.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-select-sim]");
    if (!btn) return;
    const targetId = btn.dataset.selectSim;
    selectObjetoP2.value = targetId;
    detenerSimulacionLectura();
    renderObjetoP2(targetId);
    panelSimilaresP2.hidden = true;
    btnVerSimilares.setAttribute("aria-expanded", "false");
    showFeedback(
      feedbackBuscaParaTi,
      `Cambiado a objeto similar: "${objetosCatalogoP2[targetId].nombre}".`
    );
  });

  btnReproducirIa.addEventListener("click", () => {
    const actual = objetosCatalogoP2[selectObjetoP2.value];
    detenerSimulacionLectura();

    textoLecturaIa.textContent = `«${actual.nombre}: ${actual.specs.join(", ")}. Estado: Disponible.»`;
    panelLecturaIa.hidden = false;
    btnReproducirIa.setAttribute("aria-expanded", "true");
    showFeedback(feedbackBuscaParaTi, `Simulación de IA leyendo descripción de "${actual.nombre}".`);

    let progreso = 10;
    audioBarFill.style.width = `${progreso}%`;
    lecturaTimer = setInterval(() => {
      progreso += 18;
      if (progreso >= 100) {
        audioBarFill.style.width = "100%";
        clearInterval(lecturaTimer);
        lecturaTimer = null;
      } else {
        audioBarFill.style.width = `${progreso}%`;
      }
    }, 450);
  });

  btnDetenerLectura.addEventListener("click", () => {
    detenerSimulacionLectura();
    showFeedback(feedbackBuscaParaTi, "Lectura de descripción detenida.");
    btnReproducirIa.focus();
  });

  /* =====================================================================
     PANTALLA 3: BUSCA PARA MÁS · ENCUENTRA PARA MÁS
     ===================================================================== */
  const registroInicialP3 = [
    {
      id: "camisas",
      texto: "x20 camisas - CONSEGUIDO ✓",
      estadoOk: true,
      etiqueta: "x5 gratis",
      etiquetaVerde: true,
      categoria: "Ropa",
      porIa: false
    },
    {
      id: "shorts",
      texto: "x30 shorts - 18 restantes",
      estadoOk: false,
      etiqueta: "INTERCAMBIO",
      etiquetaVerde: false,
      categoria: "Ropa",
      porIa: false
    },
    {
      id: "medias",
      texto: "x50 medias - CONSEGUIDO ✓",
      estadoOk: true,
      etiqueta: "SOLO POR VENTA",
      etiquetaVerde: false,
      categoria: "Ropa",
      porIa: false
    },
    {
      id: "pelotas",
      texto: "x12 pelotas - CONSEGUIDO ✓",
      estadoOk: true,
      etiqueta: "x3 gratis",
      etiquetaVerde: true,
      categoria: "Juguetes",
      porIa: false
    },
    {
      id: "mochilas",
      texto: "x25 mochilas - 10 restantes",
      estadoOk: false,
      etiqueta: "INTERCAMBIO",
      etiquetaVerde: false,
      categoria: "Accesorios",
      porIa: false
    }
  ];

  const stateP3 = {
    items: [...registroInicialP3],
    filtrosActivos: ["Ropa"],
    ultimoItemIaId: null
  };

  const listaCantidadesP3 = document.getElementById("lista-cantidades-p3");
  const selectFiltroP3 = document.getElementById("select-filtro-p3");
  const filtroChecks = document.querySelectorAll(".filtro-cat-check");
  const chipsFiltrosActivos = document.getElementById("chips-filtros-activos");
  const btnConfirmarFiltros = document.getElementById("btn-confirmar-filtros");
  const feedbackBuscaParaMas = document.getElementById("feedback-busca-para-mas");

  const inputIaCantidades = document.getElementById("input-ia-cantidades");
  const btnComenzarIaP3 = document.getElementById("btn-comenzar-ia-p3");
  const iaResultadoP3 = document.getElementById("ia-resultado-p3");
  const iaResultadoTextoP3 = document.getElementById("ia-resultado-texto-p3");
  const btnDeshacerIaP3 = document.getElementById("btn-deshacer-ia-p3");

  function syncChecksConFiltros() {
    filtroChecks.forEach((cb) => {
      cb.checked = stateP3.filtrosActivos.includes(cb.value);
    });

    chipsFiltrosActivos.innerHTML = stateP3.filtrosActivos
      .map(
        (cat) => `
        <span class="filter-chip">
          <span>✓ ${cat}</span>
          <button type="button" data-remove-cat="${cat}" aria-label="Quitar filtro ${cat}">×</button>
        </span>
      `
      )
      .join("");
  }

  function renderListaCantidadesP3() {
    const filtrados =
      stateP3.filtrosActivos.length === 0
        ? stateP3.items
        : stateP3.items.filter((item) => stateP3.filtrosActivos.includes(item.categoria));

    listaCantidadesP3.innerHTML = filtrados
      .map(
        (item) => `
        <li class="inventory-item">
          <div class="inventory-main-line ${item.estadoOk ? "status-ok" : "status-pending"}">
            <span>${item.texto}</span>
          </div>
          <span class="tag-notice ${item.etiquetaVerde ? "tag-green" : ""}">${item.etiqueta}</span>
        </li>
      `
      )
      .join("");
  }

  selectFiltroP3.addEventListener("change", () => {
    const val = selectFiltroP3.value;
    if (!stateP3.filtrosActivos.includes(val)) {
      stateP3.filtrosActivos.push(val);
      syncChecksConFiltros();
    }
  });

  filtroChecks.forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked && !stateP3.filtrosActivos.includes(cb.value)) {
        stateP3.filtrosActivos.push(cb.value);
      } else if (!cb.checked) {
        stateP3.filtrosActivos = stateP3.filtrosActivos.filter((c) => c !== cb.value);
      }
      syncChecksConFiltros();
    });
  });

  chipsFiltrosActivos.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-remove-cat]");
    if (!btn) return;
    const cat = btn.dataset.removeCat;
    stateP3.filtrosActivos = stateP3.filtrosActivos.filter((c) => c !== cat);
    syncChecksConFiltros();
  });

  btnConfirmarFiltros.addEventListener("click", () => {
    renderListaCantidadesP3();
    const resumen =
      stateP3.filtrosActivos.length > 0
        ? stateP3.filtrosActivos.join(", ")
        : "todas las categorías";
    showFeedback(feedbackBuscaParaMas, `Filtros confirmados: ${resumen}.`);
  });

  // Panel IA Pantalla 3: Registrar cantidades automáticamente
  btnComenzarIaP3.addEventListener("click", () => {
    const textoUsuario = inputIaCantidades.value.trim();
    const categoriaActual = selectFiltroP3.value || "Ropa";
    const nuevoId = `ia-${Date.now()}`;

    const textoRegistro = textoUsuario
      ? `${textoUsuario} - 12 restantes`
      : `x15 gorras (${categoriaActual.toLowerCase()}) - 15 restantes`;

    stateP3.items.unshift({
      id: nuevoId,
      texto: textoRegistro,
      estadoOk: false,
      etiqueta: "INTERCAMBIO · IA",
      etiquetaVerde: true,
      categoria: categoriaActual,
      porIa: true
    });
    stateP3.ultimoItemIaId = nuevoId;

    if (!stateP3.filtrosActivos.includes(categoriaActual)) {
      stateP3.filtrosActivos.push(categoriaActual);
      syncChecksConFiltros();
    }

    renderListaCantidadesP3();
    iaResultadoTextoP3.textContent = `Registrado automáticamente en ${categoriaActual}: ${textoRegistro}.`;
    iaResultadoP3.hidden = false;
    showFeedback(feedbackBuscaParaMas, `IA registró cantidades: ${textoRegistro}.`);
  });

  btnDeshacerIaP3.addEventListener("click", () => {
    if (!stateP3.ultimoItemIaId) return;
    stateP3.items = stateP3.items.filter((i) => i.id !== stateP3.ultimoItemIaId);
    stateP3.ultimoItemIaId = null;
    renderListaCantidadesP3();
    iaResultadoP3.hidden = true;
    showFeedback(feedbackBuscaParaMas, "Registro automático de IA deshecho.");
    btnComenzarIaP3.focus();
  });

  /* =====================================================================
     INICIALIZACIÓN
     ===================================================================== */
  renderPreviewP1();
  renderTimeline();
  renderObjetoP2("mesa");
  syncChecksConFiltros();
  renderListaCantidadesP3();
});
