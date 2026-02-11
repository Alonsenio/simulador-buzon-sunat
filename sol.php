<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SUNAT - Operaciones en Línea</title>
  <link
    href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Poppins:wght@300;400;500;700;800&display=swap"
    rel="stylesheet" />
  <link rel="stylesheet" href="css/sol.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <script src="https://cdn.tailwindcss.com"></script>

  <style>
    /* Estilos de Bloqueio e Modal baseados nos teus ficheiros */
    body.modal-active {
      overflow: hidden;
      /* Impede o scroll */
    }

    /* Bloqueia eventos na página principal enquanto o modal está ativo */
    body.modal-active #mainWrapper {
      pointer-events: none;

      user-select: none;
    }

    #legalScreen {
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: rgb(255 255 255 / 80%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "Poppins", sans-serif;
    }

    .scroll-custom::-webkit-scrollbar {
      width: 8px;
    }

    .scroll-custom::-webkit-scrollbar-track {
      background: #f1f5f9;
    }

    .scroll-custom::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 4px;
    }

    .scroll-custom::-webkit-scrollbar-thumb:hover {
      background: #94a3b8;
    }

    .legal-container {
      animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .bg-blue-700 {
      background-color: #0e2b6d !important;
    }

    .text-blue-100 {
      color: #fff !important;
    }

    .text-blue-200 {
      color: #fff !important;
    }

    .text-gray-800 {
      color: #0e2b6d !important;
    }

    .text-gray-600 {
      color: #424242 !important;
    }

    #btnEnter {
      background: #18a74f !important;
    }

    .text-blue-600 {
      color: #fff !important;
    }

    .text-yellow-800 {
      background-color: rgba(24, 167, 79, 0.15) !important;
      border: none !important;
      color: #424242 !important;
    }

    .bg-blue-100 {
      background-color: #18a74f !important;
    }

    @keyframes slideUp {
      from {
        transform: translateY(20px);
        opacity: 0;
      }

      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
  </style>
</head>

<body class="modal-active">
  <div id="legalScreen" class="flex-grow flex items-center justify-center p-4 md:p-8">
    <div
      class="legal-container w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[90vh] md:h-[80vh]">
      <!-- Columna Izquierda: Identidad -->
      <div class="md:w-1/3 bg-blue-700 p-8 text-white flex flex-col justify-between">
        <div>
          <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <i class="fas fa-balance-scale text-3xl"></i>
          </div>
          <h1 class="text-3xl font-bold leading-tight">
            Acuerdo de
            <span style="color: #0cc754 !important">Uso Académico</span>
          </h1>
          <p class="text-blue-100 mt-4 text-sm leading-relaxed">
            Para acceder al simulador SUNAT, por favor revise y acepte las
            condiciones de uso diseñadas para proteger su aprendizaje y la
            integridad institucional.
          </p>
        </div>

        <div class="space-y-4">
          <div class="flex items-center space-x-3 text-xs uppercase tracking-widest text-blue-200 font-semibold">
            <span>Versión Educativa 2026</span>
          </div>
        </div>
      </div>

      <!-- Columna Derecha: El Texto Grande -->
      <div class="md:w-2/3 flex flex-col bg-white">
        <div class="p-8 border-b border-gray-100 flex justify-between items-center">
          <h2 class="text-xl font-bold text-gray-800">
            Términos y Condiciones de Uso
          </h2>
          <span class="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full">Lectura Obligatoria</span>
        </div>

        <!-- Zona de scroll con el texto largo -->
        <div class="flex-grow overflow-y-auto p-8 scroll-custom space-y-8">
          <!-- Sección 1 -->
          <section>
            <div class="flex items-center space-x-3 mb-3">
              <span
                class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">01</span>
              <h3 class="font-bold text-gray-800 uppercase tracking-wide text-sm">
                Naturaleza del Servicio
              </h3>
            </div>
            <p class="text-gray-600 leading-relaxed text-sm mb-3">
              El presente software, denominado Simulador SUNAT, es una
              herramienta con fines estrictamente educativos y académicos. Su
              objetivo es facilitar el aprendizaje y la práctica sobre el
              llenado de formularios y declaraciones en un entorno que emula
              la plataforma de la SUNAT.
            </p>
            <ul class="text-sm text-gray-600 space-y-2 pl-4 border-l-2 border-blue-100">
              <li>
                <strong class="text-gray-800">Sin Validez Legal:</strong> Los
                cálculos, reportes, constancias o archivos generados por el
                Simulador SUNAT no tienen validez legal ni tributaria ante la
                Superintendencia Nacional de Aduanas y de Administración
                Tributaria (SUNAT) u otros organismos públicos.
              </li>
              <li>
                <strong class="text-gray-800">No Conectividad:</strong> Este
                sistema opera de manera aislada y no está conectado a las
                bases de datos reales ni a los servidores de la administración
                tributaria.
              </li>
            </ul>
          </section>

          <!-- Sección 2 -->
          <section>
            <div class="flex items-center space-x-3 mb-3">
              <span
                class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">02</span>
              <h3 class="font-bold text-gray-800 uppercase tracking-wide text-sm">
                Responsabilidad del Usuario (Alumno)
              </h3>
            </div>
            <p class="text-gray-600 leading-relaxed text-sm mb-2">
              El usuario reconoce y acepta que:
            </p>
            <ul class="list-disc pl-5 text-sm text-gray-600 space-y-2 mb-3">
              <li>
                Es el único responsable por la veracidad, coherencia y origen
                de los datos ingresados para sus ejercicios prácticos dentro
                del Simulador SUNAT.
              </li>
              <li>
                El uso de la herramienta debe ser exclusivamente para fines de
                formación y entrenamiento académico.
              </li>
            </ul>
            <div class="bg-yellow-50 p-3 rounded-lg border border-yellow-100 text-sm text-yellow-800">
              <strong>Exención de Responsabilidad:</strong> El desarrollador o
              la institución educativa no se hacen responsables por errores de
              interpretación, decisiones financieras, multas o intentos de
              presentación real basados en los resultados obtenidos en este
              simulador.
            </div>
          </section>

          <!-- Sección 3 -->
          <section>
            <div class="flex items-center space-x-3 mb-3">
              <span
                class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">03</span>
              <h3 class="font-bold text-gray-800 uppercase tracking-wide text-sm">
                Propiedad Intelectual y Uso Exclusivo
              </h3>
            </div>
            <p class="text-gray-600 leading-relaxed text-sm">
              El Simulador SUNAT ha sido diseñado para uso exclusivo en
              entornos de educación. Queda estrictamente prohibida su
              comercialización, alquiler, reproducción total o parcial, así
              como su uso por parte de estudios contables, empresas o terceros
              para fines de declaración real de impuestos o gestión tributaria
              comercial.
            </p>
          </section>

          <!-- Sección 4 -->
          <section>
            <div class="flex items-center space-x-3 mb-3">
              <span
                class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">04</span>
              <h3 class="font-bold text-gray-800 uppercase tracking-wide text-sm">
                Limitación de Garantía
              </h3>
            </div>
            <p class="text-gray-600 leading-relaxed text-sm">
              Aunque el Simulador SUNAT busca replicar fielmente la interfaz y
              estructura de los sistemas oficiales, no se garantiza que las
              tasas impositivas, coeficientes, cronogramas o normativas estén
              actualizadas en tiempo real. Dado que la normativa tributaria es
              cambiante, el alumno tiene el deber de contrastar los resultados
              con la legislación vigente (Ley del IGV, Impuesto a la Renta,
              Código Tributario, etc.).
            </p>
          </section>

          <!-- Sección 5 -->
          <section>
            <div class="flex items-center space-x-3 mb-3">
              <span
                class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">05</span>
              <h3 class="font-bold text-gray-800 uppercase tracking-wide text-sm">
                Aceptación de los Términos
              </h3>
            </div>
            <p class="text-gray-600 leading-relaxed text-sm">
              Al ingresar y utilizar el Simulador SUNAT, el usuario declara
              haber leído, entendido y aceptado estos términos en su
              totalidad, reconociendo el carácter académico y no oficial de la
              herramienta.
            </p>
          </section>
        </div>

        <!-- Footer de Acción -->
        <div class="p-8 bg-gray-50 border-t border-gray-100">
          <div class="flex flex-col space-y-4">
            <label class="flex items-start space-x-3 cursor-pointer group">
              <div class="relative flex items-center mt-1">
                <input type="checkbox" id="mainCheck"
                  class="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-300 checked:bg-blue-600 checked:border-blue-600 transition-all" />
                <span
                  class="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor"
                    stroke="currentColor" stroke-width="1">
                    <path fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"></path>
                  </svg>
                </span>
              </div>
              <span class="text-sm text-gray-600 font-medium group-hover:text-gray-800 transition-colors">
                Confirmo que he leído los términos y entiendo que este es un
                simulador exclusivo para fines de educación.
              </span>
            </label>

            <button id="btnEnter" disabled
              class="w-full py-4 bg-blue-700 text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 transition-all transform hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-40 disabled:hover:translate-y-0 disabled:active:scale-100">
              ENTRAR AL SIMULADOR
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div id="mainWrapper">
    <header class="header-gob">
      <div class="header-content">
        <div class="gob-logo">
          <img src="img/escudo.png" alt="Escudo Perú"
            onerror="this.outerHTML='<i class=\'fas fa-shield-alt\' style=\'font-size:28px;color:#fff\'></i>'" />
          <span class="gob-text">gob.pe</span>
          <span class="gob-separator">|</span>
          <span class="gob-title">Plataforma digital única<br />del Estado Peruano</span>
        </div>
        <div class="search-box">
          <input type="text" placeholder="Buscar en gob.pe" />
          <button class="search-btn"><i class="fas fa-search"></i></button>
        </div>
      </div>
    </header>

    <!-- Contenido Principal -->
    <main class="main-content">
      <!-- Sidebar izquierdo -->
      <div class="sidebar">
        <a href="#" class="back-link">
          <i class="fas fa-arrow-left"></i>
          regresar
        </a>
        <p class="sidebar-text">
          Selecciona<br />
          una opción<br />
          para ingresar<br />
          con tu<br />
          <span class="clave-sol">clave SOL</span>
        </p>
      </div>

      <!-- Área de contenido -->
      <div class="content-area">
        <!-- Logo SUNAT con SIMULADOR -->
        <div class="sunat-logo-area" style="display: flex; align-items: center; gap: 12px;">
          <img src="img/sunat.png" alt="SUNAT" class="sunat-logo"
            onerror="this.outerHTML='<span class=\'logo-text-sunat\'><i class=\'fas fa-landmark\'></i> SUNAT</span>'" />
          <span style="color: #ccc; font-size: 28px; font-weight: 300;">|</span>
          <div style="display: flex; flex-direction: column;">
            <span style="font-size: 18px; font-weight: 700; color: #1565c0;">SIMULADOR</span>
            <span style="font-size: 10px; color: #666;">Entorno de Pruebas</span>
          </div>
        </div>

        <!-- Sección MIS DECLARACIONES Y PAGOS -->
        <div class="sections-container">
          <div class="section-group main-section">
            <h2 class="section-title">MIS DECLARACIONES Y PAGOS</h2>
            <div class="section-card">
              <p class="card-description">
                Declaración y pago de IGV - <br />
                Renta mensual, Agentes de <br />retención y percepción.<br />
                Pago y consulta de pago <br />
                de detracciones.
              </p>
              <a href="login.php?redirect=index" class="btn-ingresar">Ingresar <i class="fas fa-chevron-right"></i></a>
            </div>
          </div>

          <div class="section-group side-section">
            <h2 class="section-title">MIS TRAMITES Y CONSULTAS</h2>
            <div class="section-card">
              <p class="card-description">
                Acceso a trámites y consultas virtuales para Personas,
                Empresas y Operadores de Comercio Exterior.
              </p>
              <a href="login.php?redirect=menu-sol" class="btn-ingresar">Ingresar <i
                  class="fas fa-chevron-right"></i></a></a>
            </div>
          </div>
        </div>

        <!-- DECLARA RENTA ANUAL -->
        <div class="renta-anual-section">
          <div class="renta-anual-banner">
            <span class="renta-text">DECLARA RENTA</span>
            <span class="renta-text">ANUAL EJERCICIOS:</span>
            <span class="renta-years">2019 - 2024</span>
            <i class="fas fa-chevron-right"></i>
          </div>

          <div class="renta-cards">
            <div class="renta-card">
              <h3>Personas</h3>
              <p>
                Declaración y pago del Impuesto a la Renta Anual para Personas
                Naturales.
              </p>
              <a href="login.php?redirect=index" class="btn-ingresar">Ingresar <i class="fas fa-chevron-right"></i></a>
            </div>
            <div class="renta-card">
              <h3>Empresas</h3>
              <p>
                Declaración y pago del Impuesto a la Renta Anual para
                <br />Empresas.
              </p>
              <a href="login.php?redirect=index" class="btn-ingresar">Ingresar <i class="fas fa-chevron-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </main>

    <main class="main-content">
      <!-- Sidebar izquierdo -->
      <div class="sidebar">
        <p class="sidebar-text">
          Selecciona <br />una opción <br />
          para ingresar <br />
          <span class="clave-sol">clave SOL</span>
        </p>
      </div>

      <!-- Área de contenido -->
      <div class="content-area">
        <!-- Sección Pagos sin clave SOL -->
        <div class="sections-container">
          <div class="section-group main-section">
            <h2 class="section-title">Pagos sin clave SOL</h2>
            <div class="section-card">
              <p class="card-description">
                Boleta de pago otros,<br />
                Regimenes especiales de <br />
                la ONP, Boleta de pagos <br />varios, Pago NPS.
              </p>
              <a href="login.php?redirect=index" class="btn-ingresar">Ingresar <i class="fas fa-chevron-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </main>


    <!-- Footer Académico -->
    <footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
      <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es
        responsable por el uso de la plataforma.</p>
      <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
        <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
        <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de Privacidad</a>
      </div>
    </footer>
  </div>

  <script>
    document.addEventListener("DOMContentLoaded", function () {
      const check = document.getElementById("mainCheck");
      const btn = document.getElementById("btnEnter");
      const modal = document.getElementById("legalScreen");
      const body = document.body;

      // Ativa/Desativa botão com base no checkbox
      check.addEventListener("change", function () {
        btn.disabled = !this.checked;
        btn.style.opacity = this.checked ? "1" : "0.4";
      });

      // Ação ao clicar em Entrar
      btn.addEventListener("click", function () {
        modal.style.opacity = "0";
        modal.style.transition = "opacity 0.4s ease";

        setTimeout(() => {
          modal.style.display = "none"; // Esconde o modal
          body.classList.remove("modal-active"); // Libera a página de fundo
        }, 400);
      });
    });
  </script>
</body>

</html>