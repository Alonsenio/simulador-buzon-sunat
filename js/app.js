/**
 * SIMULADOR SUNAT - JavaScript Principal
 * Formulario 621 - IGV Renta Mensual
 * Funcionalidad completa de los 4 pasos
 * 
 * MEJORAS IMPLEMENTADAS:
 * - Casillas vacías por defecto (como SUNAT real)
 * - Tipo declaración "Original" por defecto al seleccionar período
 * - Declaración sin movimiento bloquea todos los campos de montos
 * - Casilla 301 vacía por defecto (no se copia de cas100)
 * - Determinación de deuda completa con todas las funciones SUNAT
 */

// ========== VARIABLES GLOBALES ==========
let datosUsuario = null;
let pasoActual = 1;
let pasosCompletados = {
    1: false,
    2: false,
    3: false,
    4: false
};
let formularioAgregadoBandeja = false;
let declaracionPresentada = false;
let esSinMovimiento = false;
let formulariosBandeja = [];
let metodoPagoSeleccionado = null; // Variable para guardar el método de pago seleccionado (nps, bcp, etc.)
// ========== CONSTANTES ==========
const TASA_IGV_18 = 0.18;
const TASA_IGV_10 = 0.10;
const TASA_RENTA_MYPE = 0.01;

// ========== OBTENER TASA IGV DINÁMICA ==========
// Retorna la tasa de IGV según la selección del usuario (18% o 10%)
function obtenerTasaIGV() {
    const checkbox10 = document.getElementById('igvTasa10');
    const checkbox18 = document.querySelector('input[name="igvTasa18"]');

    // Si está marcada la tasa 10% y NO la de 18%, usar 10%
    if (checkbox10 && checkbox10.checked && (!checkbox18 || !checkbox18.checked)) {
        return TASA_IGV_10;
    }
    // Por defecto usar 18%
    return TASA_IGV_18;
}

// ========== VALIDAR SELECCIÓN DE TASA IGV ==========
// Valida que se haya seleccionado al menos una tasa y que si es 10%, las preguntas estén respondidas
function validarTasaIGV() {
    const checkbox10 = document.getElementById('igvTasa10');
    const checkbox18 = document.querySelector('input[name="igvTasa18"]');

    // Verificar que al menos una tasa esté seleccionada
    const tasa18Checked = checkbox18 && checkbox18.checked;
    const tasa10Checked = checkbox10 && checkbox10.checked;

    if (!tasa18Checked && !tasa10Checked) {
        return {
            valido: false,
            mensaje: 'Debe seleccionar al menos una tasa de IGV (18% o 10%).'
        };
    }

    // Si se seleccionó la tasa 10%, validar que todas las preguntas estén respondidas
    if (tasa10Checked) {
        const pregunta1 = document.querySelector('input[name="pregunta1Tasa10"]:checked');
        const pregunta2 = document.querySelector('input[name="pregunta2Tasa10"]:checked');
        const pregunta3 = document.querySelector('input[name="pregunta3Tasa10"]:checked');
        const pregunta4 = document.querySelector('input[name="pregunta4Tasa10"]:checked');

        if (!pregunta1 || !pregunta2 || !pregunta3 || !pregunta4) {
            return {
                valido: false,
                mensaje: 'Ha seleccionado la tasa especial del 10%. Debe responder todas las preguntas de validación para continuar.'
            };
        }

        // Validar que todas las respuestas sean "Sí" para poder usar la tasa 10%
        if (pregunta1.value !== 'si' || pregunta2.value !== 'si' ||
            pregunta3.value !== 'si' || pregunta4.value !== 'si') {
            return {
                valido: false,
                mensaje: 'Para aplicar la tasa especial del 10%, debe cumplir con TODOS los requisitos (responder "Sí" a todas las preguntas).'
            };
        }
    }

    return { valido: true, mensaje: '' };
}

// ========== OBTENER TEXTO DE TASA IGV SELECCIONADA ==========
function obtenerTextoTasaIGV() {
    const tasa = obtenerTasaIGV();
    return tasa === TASA_IGV_10 ? '10%' : '18%';
}

// ========== VALIDAR SELECCIÓN DE IGV (alias para uso en agregarABandeja) ==========
function validarSeleccionIGV() {
    return validarTasaIGV();
}

const TASA_INTERES_MORATORIO_DIARIO = 0.00033; // 0.033% diario = ~1% mensual (TIM SUNAT)

// Cronograma de vencimientos SUNAT 2025
const CRONOGRAMA_SUNAT_2025 = {
    '2025-01': { 0: '2025-02-14', 1: '2025-02-17', 2: '2025-02-18', 3: '2025-02-18', 4: '2025-02-19', 5: '2025-02-19', 6: '2025-02-20', 7: '2025-02-20', 8: '2025-02-21', 9: '2025-02-21' },
    '2025-02': { 0: '2025-03-14', 1: '2025-03-17', 2: '2025-03-18', 3: '2025-03-18', 4: '2025-03-19', 5: '2025-03-19', 6: '2025-03-20', 7: '2025-03-20', 8: '2025-03-21', 9: '2025-03-21' },
    '2025-03': { 0: '2025-04-14', 1: '2025-04-15', 2: '2025-04-16', 3: '2025-04-16', 4: '2025-04-21', 5: '2025-04-21', 6: '2025-04-22', 7: '2025-04-22', 8: '2025-04-23', 9: '2025-04-23' },
    '2025-04': { 0: '2025-05-15', 1: '2025-05-16', 2: '2025-05-19', 3: '2025-05-19', 4: '2025-05-20', 5: '2025-05-20', 6: '2025-05-21', 7: '2025-05-21', 8: '2025-05-22', 9: '2025-05-22' },
    '2025-05': { 0: '2025-06-13', 1: '2025-06-16', 2: '2025-06-17', 3: '2025-06-17', 4: '2025-06-18', 5: '2025-06-18', 6: '2025-06-19', 7: '2025-06-19', 8: '2025-06-20', 9: '2025-06-20' },
    '2025-06': { 0: '2025-07-14', 1: '2025-07-15', 2: '2025-07-16', 3: '2025-07-16', 4: '2025-07-17', 5: '2025-07-17', 6: '2025-07-18', 7: '2025-07-18', 8: '2025-07-21', 9: '2025-07-21' },
    '2025-07': { 0: '2025-08-15', 1: '2025-08-18', 2: '2025-08-19', 3: '2025-08-19', 4: '2025-08-20', 5: '2025-08-20', 6: '2025-08-21', 7: '2025-08-21', 8: '2025-08-22', 9: '2025-08-22' },
    '2025-08': { 0: '2025-09-12', 1: '2025-09-15', 2: '2025-09-16', 3: '2025-09-16', 4: '2025-09-17', 5: '2025-09-17', 6: '2025-09-18', 7: '2025-09-18', 8: '2025-09-19', 9: '2025-09-19' },
    '2025-09': { 0: '2025-10-15', 1: '2025-10-16', 2: '2025-10-17', 3: '2025-10-17', 4: '2025-10-20', 5: '2025-10-20', 6: '2025-10-21', 7: '2025-10-21', 8: '2025-10-22', 9: '2025-10-22' },
    '2025-10': { 0: '2025-11-14', 1: '2025-11-17', 2: '2025-11-18', 3: '2025-11-18', 4: '2025-11-19', 5: '2025-11-19', 6: '2025-11-20', 7: '2025-11-20', 8: '2025-11-21', 9: '2025-11-21' },
    '2025-11': { 0: '2025-12-16', 1: '2025-12-17', 2: '2025-12-18', 3: '2025-12-18', 4: '2025-12-19', 5: '2025-12-19', 6: '2025-12-22', 7: '2025-12-22', 8: '2025-12-23', 9: '2025-12-23' },
    '2025-12': { 0: '2026-01-15', 1: '2026-01-16', 2: '2026-01-19', 3: '2026-01-19', 4: '2026-01-20', 5: '2026-01-20', 6: '2026-01-21', 7: '2026-01-21', 8: '2026-01-22', 9: '2026-01-22' }
};

// Lista de casillas editables de montos (para bloquear en sin movimiento)
const CASILLAS_MONTOS = [
    // VENTAS
    'cas100', 'cas102', 'cas106', 'cas127', 'cas112',
    'cas105', 'cas109', 'cas183', 'cas186',
    // Asistente casilla 105
    'cas228', 'cas229', 'cas230', 'cas231', 'cas232',
    // Asistente casilla 109
    'cas233', 'cas234', 'cas235', 'cas236', 'cas237',
    // COMPRAS
    'cas107', 'cas156', 'cas113', 'cas114', 'cas120', 'cas122',
    'cas110', 'cas116', 'cas119', // Compras para ventas grav y no grav
    // RENTA Y DETERMINACIÓN
    'cas301', 'cas303', 'cas171', 'cas168', 'cas179', 'cas169',
    'cas305', 'cas328', 'cas336', 'cas145', 'cas185', 'cas187',
    'cas317', 'cas319', 'cas326', 'cas189', 'cas307'
];

// ========== VARIABLE PARA VISTA ACTUAL ==========
let vistaActual = 'formulario621'; // 'formulario621' | 'consultaDeclaraciones'

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    verificarSesion();
    actualizarFecha();
    setInterval(actualizarFecha, 60000);

    // Verificar si es nueva sesión y limpiar datos
    verificarNuevaSesion();

    inicializarEventos();

    // Inicializar navegación del menú
    inicializarMenuNavegacion();

    // ========== GUARDADO AUTOMÁTICO CADA 30 SEGUNDOS ==========
    setInterval(function () {
        guardarDatosFormulario();
    }, 30000);

    // ========== GUARDAR DATOS ANTES DE CERRAR/REFRESCAR PÁGINA ==========
    window.addEventListener('beforeunload', function (e) {
        guardarDatosFormulario();
    });

    // Cerrar bandeja al hacer click fuera
    document.addEventListener('click', function (e) {
        const bandeja = document.getElementById('bandejaDropdown');
        const btnBandeja = document.querySelector('.header-btn.bandeja');

        if (bandeja && btnBandeja && !bandeja.contains(e.target) && !btnBandeja.contains(e.target)) {
            cerrarBandeja();
        }
    });
    // Establecer período actual por defecto (formato yyyy-MM para input type="month")
    document.getElementById('periodo').value = '';

    // Establecer tipo de declaración como ORIGINAL por defecto
    document.getElementById('tipoDeclaracion').value = 'original';

    // Verificar si hay datos del SIRE disponibles
    verificarDatosSIRE();

    // Marcar paso 1 como completado automáticamente
    pasosCompletados[1] = true;

    // Ir directamente al paso 2 (Complete)
    irAPaso(2);

    // Ir a la pestaña Información General
    cambiarTab('info-general');

    // Mostrar modal de aviso sobre libros electrónicos SOLO si es Régimen Especial y NO presentó SIRE
    setTimeout(function () {
        const datosSire = sessionStorage.getItem('sire_traslado_621');
        const esRegimenEspecial = datosUsuario && datosUsuario.regimen === 'REGIMEN ESPECIAL';

        if (esRegimenEspecial && !datosSire) {
            // Régimen Especial SIN SIRE: mostrar modal simplificado + vista simplificada
            mostrarModalLibrosElectronicos();
            aplicarVistaSimplificadaRER();
        } else {
            // Otros regímenes o SIRE presentado: vista completa, saltar al modal de cargando
            aplicarVistaCompletaRER();
            mostrarModalCargandoDatos();
        }
    }, 500);
});

// ========== MODAL LIBROS ELECTRÓNICOS ==========
function mostrarModalLibrosElectronicos() {
    let modal = document.getElementById('modalLibrosElectronicos');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalLibrosElectronicos';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat">
                <div class="modal-body-info">
                    <p>Sr. Contribuyente al no haber presentado sus Libros Electrónicos por el período a declarar, o al haberlos presentado sin movimiento, se le mostrará la declaración simplificada. Si la declaración que se muestra no tuviera las casillas que requiere deberá utilizar el Formulario 621 del Aplicativo PC.</p>
                </div>
                <div class="modal-footer-info">
                    <button class="btn-modal-aceptar" onclick="cerrarModalLibrosElectronicos()">Aceptar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.add('active');
}

function cerrarModalLibrosElectronicos() {
    const modal = document.getElementById('modalLibrosElectronicos');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(function () {
            mostrarModalCargandoDatos();
        }, 300);
    }
}

// ========== MODAL CARGANDO DATOS ==========
function mostrarModalCargandoDatos() {
    let modal = document.getElementById('modalCargandoDatos');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalCargandoDatos';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat modal-loading">
                <div class="modal-body-loading">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Cargando datos, espere un momento...</p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.add('active');

    setTimeout(function () {
        cerrarModalCargandoDatos();
    }, 2000);
}

function cerrarModalCargandoDatos() {
    const modal = document.getElementById('modalCargandoDatos');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(function () {
            mostrarModalGuardadoAutomatico();
        }, 500);
    }
}

// ========== MODAL GUARDADO AUTOMÁTICO ==========
function mostrarModalGuardadoAutomatico() {
    let modal = document.getElementById('modalGuardadoAutomatico');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalGuardadoAutomatico';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat">
                <div class="modal-body-info">
                    <p>Sr. Contribuyente se guardará automáticamente la declaración jurada cada 60 segundos, la misma que podrá recuperar en caso de salir del aplicativo sin haber terminado el proceso de envío de la declaración.</p>
                </div>
                <div class="modal-footer-info">
                    <button class="btn-modal-aceptar" onclick="cerrarModalGuardadoAutomatico()">Aceptar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.add('active');
}

function cerrarModalGuardadoAutomatico() {
    const modal = document.getElementById('modalGuardadoAutomatico');
    if (modal) {
        modal.classList.remove('active');
    }
}

// ========== VERIFICAR NUEVA SESIÓN ==========
// MEJORADO: Usa localStorage para persistir datos incluso con Ctrl+F5
function verificarNuevaSesion() {
    const formularioIniciado = localStorage.getItem('sunat_formulario_621');
    const usuarioActual = sessionStorage.getItem('sunat_usuario');

    // Si hay usuario logueado y hay formulario guardado, cargar datos
    if (usuarioActual && formularioIniciado) {
        cargarDatosGuardados();
    } else if (usuarioActual && !formularioIniciado) {
        // Nueva sesión con usuario logueado
        limpiarFormularioCompleto();
        localStorage.setItem('sunat_formulario_621', 'iniciado');
    } else {
        // Sin usuario, limpiar todo
        limpiarFormularioCompleto();
    }
}

// ========== LIMPIAR FORMULARIO COMPLETO ==========
// MODIFICADO: Ahora deja las casillas vacías como en SUNAT real
function limpiarFormularioCompleto() {
    // Valores especiales que deben mantenerse
    const valoresEspeciales = {
        'cas315': '1.0',
        'cas380': '0.0000',
        'cas894': '0.0100'
    };

    // Limpiar TODOS los campos de casilla - VACÍOS como en SUNAT real
    document.querySelectorAll('.casilla-input').forEach(input => {
        if (valoresEspeciales[input.id]) {
            input.value = valoresEspeciales[input.id];
        } else {
            input.value = ''; // VACÍO, no 0
        }
        // Resetear el estado de inicialización para casillas editables
        if (input.dataset.initialized) {
            delete input.dataset.initialized;
        }
        if (input.dataset.userModified) {
            delete input.dataset.userModified;
        }
    });

    // Resetear tipo de declaración a Original
    const tipoDeclaracion = document.getElementById('tipoDeclaracion');
    if (tipoDeclaracion) tipoDeclaracion.value = 'original';

    // Resetear sin movimiento a "No"
    const sinMovimientoNo = document.querySelector('input[name="sinMovimiento"][value="no"]');
    if (sinMovimientoNo) {
        sinMovimientoNo.checked = true;
        toggleSinMovimiento(false);
    }

    // ========== RESETEAR OPCIONES DE TASA IGV ==========
    // Marcar tasa 18% por defecto
    const checkTasa18 = document.querySelector('input[name="igvTasa18"]');
    if (checkTasa18) checkTasa18.checked = true;

    // Desmarcar tasa 10%
    const checkTasa10 = document.getElementById('igvTasa10');
    if (checkTasa10) checkTasa10.checked = false;

    // Ocultar las preguntas de tasa 10%
    const preguntasDiv = document.getElementById('preguntasTasa10');
    if (preguntasDiv) preguntasDiv.style.display = 'none';

    // Limpiar todas las respuestas de las preguntas de tasa 10%
    document.querySelectorAll('input[name^="pregunta"][name$="Tasa10"]').forEach(input => {
        input.checked = false;
    });

    // Resetear badge
    formulariosBandeja = [];
    actualizarBandeja();

    // Resetear importe total
    const importeTotal = document.getElementById('importeTotal');
    if (importeTotal) importeTotal.textContent = '0';

    // Variable global
    esSinMovimiento = false;
    metodoPagoSeleccionado = null; // Resetear método de pago
}

// ========== GUARDAR DATOS DEL FORMULARIO ==========
// MEJORADO: Usa localStorage para persistir datos con Ctrl+F5
function guardarDatosFormulario() {
    // Verificar si ventas no gravadas está habilitado
    const ventasNoGravadasRadio = document.querySelector('input[name="ventasNoGravadas"]:checked');
    const ventasNoGravadasHabilitado = ventasNoGravadasRadio ? ventasNoGravadasRadio.value === 'si' : false;

    const datos = {
        // VENTAS
        cas100: document.getElementById('cas100')?.value || '',
        cas102: document.getElementById('cas102')?.value || '',
        cas105: document.getElementById('cas105')?.value || '', // Ventas no gravadas
        cas106: document.getElementById('cas106')?.value || '',
        cas109: document.getElementById('cas109')?.value || '', // Ventas no gravadas sin efecto ratio
        cas112: document.getElementById('cas112')?.value || '',
        cas127: document.getElementById('cas127')?.value || '', // Exportaciones embarcadas
        // Asistente casilla 105
        cas228: document.getElementById('cas228')?.value || '',
        cas229: document.getElementById('cas229')?.value || '',
        cas230: document.getElementById('cas230')?.value || '',
        cas231: document.getElementById('cas231')?.value || '',
        cas232: document.getElementById('cas232')?.value || '',
        // Asistente casilla 109
        cas233: document.getElementById('cas233')?.value || '',
        cas234: document.getElementById('cas234')?.value || '',
        cas235: document.getElementById('cas235')?.value || '',
        cas236: document.getElementById('cas236')?.value || '',
        cas237: document.getElementById('cas237')?.value || '',
        // Asistente casilla 127
        cas183: document.getElementById('cas183')?.value || '', // Export bienes
        cas186: document.getElementById('cas186')?.value || '', // Export servicios
        // COMPRAS
        cas107: document.getElementById('cas107')?.value || '',
        cas110: document.getElementById('cas110')?.value || '', // Compras grav y no grav Nacional
        cas113: document.getElementById('cas113')?.value || '',
        cas114: document.getElementById('cas114')?.value || '',
        cas116: document.getElementById('cas116')?.value || '', // Compras grav y no grav Import
        cas119: document.getElementById('cas119')?.value || '', // Compras Importadas a no gravadas
        cas120: document.getElementById('cas120')?.value || '',
        cas122: document.getElementById('cas122')?.value || '',
        cas156: document.getElementById('cas156')?.value || '',
        cas173: document.getElementById('cas173')?.value || '', // Coeficiente
        // RENTA Y DETERMINACIÓN
        cas145: document.getElementById('cas145')?.value || '',
        cas185: document.getElementById('cas185')?.value || '',
        cas187: document.getElementById('cas187')?.value || '',
        cas301: document.getElementById('cas301')?.value || '',
        cas303: document.getElementById('cas303')?.value || '',
        cas317: document.getElementById('cas317')?.value || '',
        cas319: document.getElementById('cas319')?.value || '',
        cas315: document.getElementById('cas315')?.value || '1.0',
        cas336: document.getElementById('cas336')?.value || '',
        // CONFIGURACIÓN
        periodo: document.getElementById('periodo')?.value || '',
        tipoDeclaracion: document.getElementById('tipoDeclaracion')?.value || 'original',
        sinMovimiento: esSinMovimiento,
        ventasNoGravadasHabilitado: ventasNoGravadasHabilitado,
        datosCoeficiente173: datosCoeficiente173, // Datos del asistente de coeficiente
        // Guardar estado de pasos
        pasosCompletados: pasosCompletados,
        formularioAgregadoBandeja: formularioAgregadoBandeja
    };
    localStorage.setItem('sunat_formulario_datos', JSON.stringify(datos));

    // También guardar la bandeja si tiene datos
    if (formulariosBandeja.length > 0) {
        localStorage.setItem('sunat_bandeja_datos', JSON.stringify(formulariosBandeja));
    }
}

// ========== CARGAR DATOS GUARDADOS ==========
// MEJORADO: Usa localStorage para recuperar datos después de Ctrl+F5
function cargarDatosGuardados() {
    const datosStr = localStorage.getItem('sunat_formulario_datos');
    const bandejaStr = localStorage.getItem('sunat_bandeja_datos');

    if (datosStr) {
        try {
            const datos = JSON.parse(datosStr);

            // Restaurar campos del formulario
            Object.keys(datos).forEach(key => {
                if (key === 'sinMovimiento') {
                    esSinMovimiento = datos[key];
                    if (esSinMovimiento) {
                        const sinMovimientoSi = document.querySelector('input[name="sinMovimiento"][value="si"]');
                        if (sinMovimientoSi) sinMovimientoSi.checked = true;
                        toggleSinMovimiento(true);
                    }
                } else if (key === 'ventasNoGravadasHabilitado') {
                    // Restaurar estado de ventas no gravadas
                    if (datos[key]) {
                        const ventasNoGravadasSi = document.querySelector('input[name="ventasNoGravadas"][value="si"]');
                        if (ventasNoGravadasSi) {
                            ventasNoGravadasSi.checked = true;
                            toggleCasilla173(true);
                        }
                    }
                } else if (key === 'datosCoeficiente173') {
                    // Restaurar datos del asistente de coeficiente
                    if (datos[key]) {
                        datosCoeficiente173 = datos[key];
                    }
                } else if (key === 'pasosCompletados') {
                    pasosCompletados = datos[key];
                } else if (key === 'formularioAgregadoBandeja') {
                    formularioAgregadoBandeja = datos[key];
                } else {
                    const elemento = document.getElementById(key);
                    if (elemento) elemento.value = datos[key];
                }
            });

            // Recalcular totales después de cargar
            setTimeout(() => {
                // Resetear el flag userModified de casillas 189 y 307 
                // para que se sincronicen con 188 y 324 respectivamente
                const cas189 = document.getElementById('cas189');
                const cas307 = document.getElementById('cas307');
                if (cas189) delete cas189.dataset.userModified;
                if (cas307) delete cas307.dataset.userModified;

                calcularTotales();
            }, 100);

        } catch (e) {
            console.error('Error al cargar datos:', e);
            limpiarFormularioCompleto();
        }
    }

    // Restaurar bandeja si existe
    if (bandejaStr) {
        try {
            formulariosBandeja = JSON.parse(bandejaStr);
            actualizarBandeja();
        } catch (e) {
            console.error('Error al cargar bandeja:', e);
            formulariosBandeja = [];
        }
    }
}

// ========== VERIFICAR SESIÓN ==========
function verificarSesion() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php';
        return;
    }

    datosUsuario = JSON.parse(usuario);
    document.getElementById('nombreUsuario').textContent = datosUsuario.razonSocial || datosUsuario.usuario;
    document.getElementById('estadoDomicilio').textContent = datosUsuario.condicionDomicilio || 'Habido';

    // Configurar porcentaje de renta según régimen
    configurarPorcentajeRentaSegunRegimen();

    // Preseleccionar régimen de renta desde el inicio
    preseleccionarRegimenRenta();
}

// ========== PRESELECCIONAR RÉGIMEN DE RENTA DESDE EL INICIO ==========
function preseleccionarRegimenRenta() {
    if (!datosUsuario) return;

    const regimen = datosUsuario.regimen;

    // Mapear el régimen del usuario al valor del radio button
    let valorRadio = 'mype'; // Por defecto MYPE
    if (regimen === 'REGIMEN ESPECIAL') {
        valorRadio = 'especial';
    } else if (regimen === 'REGIMEN GENERAL') {
        valorRadio = 'general';
    } else if (regimen === 'MYPE TRIBUTARIO') {
        valorRadio = 'mype';
    }

    // Desmarcar todos y marcar el correcto
    document.querySelectorAll('input[name="regimenRenta"]').forEach(radio => {
        radio.checked = (radio.value === valorRadio);
    });
}

// ========== CONFIGURAR PORCENTAJE DE RENTA SEGÚN RÉGIMEN ==========
function configurarPorcentajeRentaSegunRegimen() {
    if (!datosUsuario) return;

    const cas315 = document.getElementById('cas315');
    if (cas315) {
        // Establecer el porcentaje según el régimen del usuario
        if (datosUsuario.porcentajeRenta) {
            cas315.value = datosUsuario.porcentajeRenta.toFixed(1);
        } else if (datosUsuario.regimen === 'REGIMEN ESPECIAL') {
            cas315.value = '1.5';
        } else if (datosUsuario.regimen === 'MYPE TRIBUTARIO') {
            cas315.value = '1.0';
        } else if (datosUsuario.regimen === 'REGIMEN GENERAL') {
            cas315.value = '1.5';
        }
    }
}

// ========== CERRAR SESIÓN ==========
function cerrarSesion() {
    // Limpiar sessionStorage (usuario)
    sessionStorage.removeItem('sunat_usuario');

    // Limpiar localStorage (datos del formulario)
    localStorage.removeItem('sunat_formulario_621');
    localStorage.removeItem('sunat_formulario_datos');
    localStorage.removeItem('sunat_bandeja_datos');

    window.location.href = 'login.php';
}

// ========== ACTUALIZAR FECHA ==========
function actualizarFecha() {
    const ahora = new Date();
    const opciones = {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    document.getElementById('fechaActual').textContent = ahora.toLocaleDateString('es-PE', opciones).replace(',', '');
}

// ========== TOGGLE SIN MOVIMIENTO ==========
// FUNCIÓN COMPLETA: Bloquea/desbloquea todos los campos de montos
// Esta función se llama desde el HTML (onchange)
function toggleSinMovimiento(esSi) {
    if (esSi) {
        // Si marca SÍ, no aplicamos cambios todavía, mostramos el modal
        mostrarModalSinMovimiento();
    } else {
        // Si marca NO, aplicamos cambios directamente (desbloquear)
        aplicarSinMovimiento(false);
    }
}

// Función interna que realmente hace el trabajo (Bloquear/Desbloquear)
function aplicarSinMovimiento(activar) {
    esSinMovimiento = activar;

    const inputs = [
        document.getElementById('cas100'),
        document.getElementById('cas107'),
        document.getElementById('cas301'),
        document.getElementById('cas188'),
        document.getElementById('cas324')
    ];

    if (esSinMovimiento) {
        // Llenar inputs principales con '0' y bloquear
        inputs.forEach(input => {
            if (input) {
                input.value = '0';
                input.disabled = true;
                input.classList.remove('invalid');
                input.classList.add('valid');
            }
        });

        // IMPORTANTE: Forzar los totales visuales a 0
        const totalVentas = document.getElementById('cas131');
        const totalCompras = document.getElementById('cas178');
        if (totalVentas) totalVentas.value = '0';
        if (totalCompras) totalCompras.value = '0';

        // Bloquear resto de casillas
        if (typeof CASILLAS_MONTOS !== 'undefined') {
            CASILLAS_MONTOS.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.value = '0';
                    el.disabled = true;
                }
            });
        }

        // Calcular para actualizar deuda interna a 0
        calcularTotales();

    } else {
        // Desbloquear
        inputs.forEach(input => {
            if (input) {
                input.disabled = false;
                if (input.value === '0') input.value = '';
            }
        });

        // Limpiar totales visuales para que se recalculen
        const totalVentas = document.getElementById('cas131');
        const totalCompras = document.getElementById('cas178');
        if (totalVentas && totalVentas.value === '0') totalVentas.value = '';
        if (totalCompras && totalCompras.value === '0') totalCompras.value = '';

        if (typeof CASILLAS_MONTOS !== 'undefined') {
            CASILLAS_MONTOS.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.disabled = false;
                    if (el.value === '0') el.value = '';
                }
            });
        }
    }
}

// ========== INICIALIZAR EVENTOS ==========
function inicializarEventos() {
    // Eventos para inputs de casillas (excepto 301)
    document.querySelectorAll('.casilla-input:not([readonly]):not(#cas301)').forEach(input => {
        input.addEventListener('input', function () {
            formatearNumero(this);
            calcularTotales();
            guardarDatosFormulario();
        });
        input.addEventListener('blur', function () {
            formatearNumero(this);
            calcularTotales();
            guardarDatosFormulario();
        });
    });

    // Evento especial para casilla 301 - AHORA ES INDEPENDIENTE
    const cas301 = document.getElementById('cas301');
    if (cas301) {
        cas301.addEventListener('input', function () {
            formatearNumero(this);
            recalcularSoloRenta();
        });
        cas301.addEventListener('blur', function () {
            formatearNumero(this);
            recalcularSoloRenta();
        });
    }

    // Evento para casilla 315
    const cas315 = document.getElementById('cas315');
    if (cas315) {
        cas315.addEventListener('input', function () {
            recalcularSoloRenta();
            guardarDatosFormulario();
        });
        cas315.addEventListener('change', function () {
            recalcularSoloRenta();
            guardarDatosFormulario();
        });
    }

    // ========== EVENTOS PARA TASAS DE IGV ==========
    // Evento para checkbox de tasa 18%
    const checkTasa18 = document.querySelector('input[name="igvTasa18"]');
    if (checkTasa18) {
        checkTasa18.addEventListener('change', onChangeTasa18);
    }

    // Evento para checkbox de tasa 10% (ya tiene onchange en el HTML, pero agregamos listener)
    const checkTasa10 = document.getElementById('igvTasa10');
    if (checkTasa10) {
        checkTasa10.addEventListener('change', function () {
            togglePreguntasTasa10();
        });
    }

    // Eventos para las preguntas de tasa 10% - recalcular al responder
    document.querySelectorAll('input[name^="pregunta"][name$="Tasa10"]').forEach(input => {
        input.addEventListener('change', function () {
            // Verificar si todas las preguntas están respondidas
            const validacion = validarPreguntasTasa10();
            if (validacion.valido) {
                // Si todas están respondidas con "Sí", recalcular
                calcularTotales();
            }
        });
    });

    // Evento para cambio de período - establece tipo declaración Original
    // Evento para cambio de período - establece tipo declaración Original y ajusta vista
    const periodoInput = document.getElementById('periodo');
    if (periodoInput) {
        periodoInput.addEventListener('change', function () {
            // Establecer tipo declaración como ORIGINAL por defecto
            document.getElementById('tipoDeclaracion').value = 'original';

            // Ajustar la vista según el régimen del usuario
            ajustarVistaSegunRegimen();

            guardarDatosFormulario();
            // Cargar datos del SIRE si existen
            setTimeout(cargarDatosSIREAutomatico, 200);
        });
    }

    // Guardar tipo de declaración
    const tipoDeclaracion = document.getElementById('tipoDeclaracion');
    if (tipoDeclaracion) {
        tipoDeclaracion.addEventListener('change', guardarDatosFormulario);
    }

    // ========== EVENTOS ESPECIALES PARA CASILLAS 189 Y 307 (IMPORTE A PAGAR) ==========
    // Estas casillas son EDITABLES y permiten al usuario pagar un monto diferente al calculado
    const cas189 = document.getElementById('cas189');
    if (cas189) {
        cas189.addEventListener('input', function () {
            this.dataset.userModified = 'true'; // Marcar como modificado por usuario
            formatearNumero(this);
            actualizarTotalAPagar();
            guardarDatosFormulario();
        });
        cas189.addEventListener('blur', function () {
            formatearNumero(this);
            actualizarTotalAPagar();
            guardarDatosFormulario();
        });
    }

    const cas307 = document.getElementById('cas307');
    if (cas307) {
        cas307.addEventListener('input', function () {
            this.dataset.userModified = 'true'; // Marcar como modificado por usuario
            formatearNumero(this);
            actualizarTotalAPagar();
            guardarDatosFormulario();
        });
        cas307.addEventListener('blur', function () {
            formatearNumero(this);
            actualizarTotalAPagar();
            guardarDatosFormulario();
        });
    }

    // Cerrar modal con ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') cerrarModal();
    });
}

// ========== FORMATEAR NÚMEROS ==========
function formatearNumero(input) {
    let valor = input.value.replace(/[^0-9.-]/g, '');
    if (valor === '' || valor === '-') return;

    let numero = parseFloat(valor);
    if (!isNaN(numero)) {
        if (input.id === 'cas315' || input.id === 'cas380' || input.id === 'cas894') {
            input.value = numero.toFixed(4);
        } else {
            input.value = formatearConComas(Math.round(numero));
        }
    }
}

function formatearConComas(numero) {
    return numero.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function parsearNumero(valor) {
    if (!valor || valor === '') return 0;
    return parseFloat(valor.toString().replace(/,/g, '')) || 0;
}

// ========== CAMBIAR TABS ==========
function cambiarTab(tabId) {
    document.querySelectorAll('.form-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.querySelector(`.form-tab[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById('tab-' + tabId).classList.add('active');

    // Al ir a Detalle de Declaración, activar IGV y Ventas
    if (tabId === 'detalle') {
        cambiarSubTab('igv');
        cambiarSubSubTab('ventas');
    }
}

function cambiarSubTab(subtabId) {
    document.querySelectorAll('.sub-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.subtab-content').forEach(content => content.classList.remove('active'));
    document.querySelector(`.sub-tab[data-subtab="${subtabId}"]`).classList.add('active');
    document.getElementById('subtab-' + subtabId).classList.add('active');
}

function cambiarSubSubTab(subsubtabId) {
    document.querySelectorAll('.sub-sub-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.subsubtab-content').forEach(content => content.classList.remove('active'));
    document.querySelector(`.sub-sub-tab[data-subsubtab="${subsubtabId}"]`).classList.add('active');
    document.getElementById('subsubtab-' + subsubtabId).classList.add('active');
}

// ========== IR A PASO ==========
function irAPaso(paso) {
    if (!puedeIrAPaso(paso)) {
        return;
    }

    document.querySelectorAll('.step-content').forEach(content => content.classList.add('hidden'));
    document.getElementById('step' + paso + 'Content').classList.remove('hidden');

    document.querySelectorAll('.step-tab').forEach(tab => {
        tab.classList.remove('active');
        const tabPaso = parseInt(tab.dataset.step);
        if (tabPaso < paso) tab.classList.add('completed');
        else tab.classList.remove('completed');
    });
    document.querySelector(`.step-tab[data-step="${paso}"]`).classList.add('active');

    pasoActual = paso;
    if (paso === 3) actualizarImportePago();
}

function irAPasoAnterior() {
    if (pasoActual > 1) {
        irAPaso(pasoActual - 1);
    }
}

function puedeIrAPaso(paso) {
    if (paso === 1) return true;

    if (paso === 2) {
        if (!pasosCompletados[1]) {
            mostrarMensajeError('Debe seleccionar un formulario primero.');
            return false;
        }
        return true;
    }

    if (paso === 3) {
        if (!pasosCompletados[1]) {
            mostrarMensajeError('Debe completar el Paso 1 primero.');
            return false;
        }
        if (!formularioAgregadoBandeja) {
            mostrarMensajeError('Debe agregar el formulario a la bandeja antes de continuar.\n\nComplete los datos requeridos y presione "Agregar a bandeja".');
            return false;
        }

        // Si el monto a pagar es 0, no permitir ir al paso 3 (no hay nada que pagar)
        const montoTotal = formulariosBandeja.reduce((acc, form) => acc + parseFloat(form.monto || 0), 0);
        if (montoTotal === 0) {
            mostrarMensajeError('El importe a pagar es S/ 0.\n\nNo es necesario seleccionar un método de pago.\nPresione "Presentar/Pagar" para continuar directamente.');
            return false;
        }

        return true;
    }

    if (paso === 4) {
        if (!declaracionPresentada) {
            mostrarMensajeError('Debe presentar/pagar la declaración primero.');
            return false;
        }
        return true;
    }

    return false;
}

// ========== MOSTRAR MENSAJE DE ERROR ==========
function mostrarMensajeError(mensaje) {
    let modal = document.getElementById('modalError');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalError';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-error">
                <div class="modal-header-error">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>Aviso</span>
                    <button class="modal-close-x" onclick="cerrarModalError()">&times;</button>
                </div>
                <div class="modal-body-error">
                    <p id="mensajeError"></p>
                </div>
                <div class="modal-footer-error">
                    <button class="btn-modal-error" onclick="cerrarModalError()">Aceptar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    document.getElementById('mensajeError').textContent = mensaje;
    modal.classList.add('active');
}

function cerrarModalError() {
    document.getElementById('modalError').classList.remove('active');
}

// ========== COMPLETAR PASO 1 ==========
function completarPaso1() {
    const formularioSeleccionado = document.querySelector('input[name="formulario"]:checked');
    if (!formularioSeleccionado) {
        mostrarMensajeError('Debe seleccionar un formulario.');
        return;
    }
    pasosCompletados[1] = true;
    irAPaso(2);
}

// ========== CALCULAR TOTALES ==========
// MODIFICADO: Ya NO copia el valor de cas100 a cas301
// MODIFICADO: Usa tasa IGV dinámica (18% o 10%) según selección del usuario
function calcularTotales() {
    // Si es sin movimiento, no calcular nada
    if (esSinMovimiento) {
        document.getElementById('importeTotal').textContent = '0';
        return;
    }

    // Obtener la tasa IGV actual (18% o 10%)
    const TASA_IGV = obtenerTasaIGV();

    // Obtener datos del SIRE si existen
    const periodoInput = document.getElementById('periodo');
    const periodo = periodoInput ? periodoInput.value : '';
    const propuestaSire = periodo ? sessionStorage.getItem('sire_propuesta_' + periodo) : null;
    const datosSire = propuestaSire ? JSON.parse(propuestaSire) : null;

    // ========== VENTAS ==========
    const ventasNetas = parsearNumero(document.getElementById('cas100').value);

    // IGV de Ventas - USAR TASA DINÁMICA
    let igvVentas;
    if (datosSire && datosSire.igvVentas !== undefined) {
        // Si hay datos SIRE, recalcular con la tasa seleccionada
        igvVentas = Math.round(ventasNetas * TASA_IGV);
    } else {
        igvVentas = Math.round(ventasNetas * TASA_IGV);
    }
    document.getElementById('cas101').value = (ventasNetas > 0 || document.getElementById('cas100').value === '0') ? formatearConComas(igvVentas) : '';

    const descuentos = parsearNumero(document.getElementById('cas102').value);
    let igvDescuentos;
    // Calcular IGV de descuentos con tasa dinámica
    igvDescuentos = Math.round(descuentos * TASA_IGV);
    document.getElementById('cas103').value = descuentos > 0 ? formatearConComas(igvDescuentos) : '';

    const igvResultante = parsearNumero(document.getElementById('cas127').value);

    // Total Débito Fiscal
    const totalDebitoFiscal = igvVentas - igvDescuentos + igvResultante;
    document.getElementById('cas131').value = (totalDebitoFiscal > 0 || ventasNetas === 0) ? formatearConComas(totalDebitoFiscal) : '';

    // ========== COMPRAS ==========
    const comprasGravadas = parsearNumero(document.getElementById('cas107').value);

    // IGV de compras - USAR TASA DINÁMICA
    let igvComprasGravadas;
    igvComprasGravadas = Math.round(comprasGravadas * TASA_IGV);
    document.getElementById('cas108').value = comprasGravadas > 0 ? formatearConComas(igvComprasGravadas) : '';

    // Casilla 156/157 siempre usa 10% (es específica para compras con tasa especial)
    const comprasTasa10 = parsearNumero(document.getElementById('cas156').value);
    const igvComprasTasa10 = Math.round(comprasTasa10 * 0.10);
    document.getElementById('cas157').value = comprasTasa10 > 0 ? formatearConComas(igvComprasTasa10) : '';

    // Casilla 110 y 111 - Compras Netas Destinadas a vtas. grav y no grav (NACIONALES)
    const comprasGravNoGravNac = parsearNumero(document.getElementById('cas110')?.value || '0');
    const igvComprasGravNoGravNac = Math.round(comprasGravNoGravNac * TASA_IGV);
    const cas111 = document.getElementById('cas111');
    if (cas111) {
        cas111.value = comprasGravNoGravNac > 0 ? formatearConComas(igvComprasGravNoGravNac) : '';
    }

    // Casilla 114/115 - Compras importadas - USAR TASA DINÁMICA
    const comprasImportadas = parsearNumero(document.getElementById('cas114').value);
    const igvComprasImportadas = Math.round(comprasImportadas * TASA_IGV);
    document.getElementById('cas115').value = comprasImportadas > 0 ? formatearConComas(igvComprasImportadas) : '';

    // Casilla 116 y 117 - Compras Netas Destin vtas grav y no grav - Import (IMPORTACIONES)
    const comprasGravNoGravImport = parsearNumero(document.getElementById('cas116')?.value || '0');
    const igvComprasGravNoGravImport = Math.round(comprasGravNoGravImport * TASA_IGV);
    const cas117 = document.getElementById('cas117');
    if (cas117) {
        cas117.value = comprasGravNoGravImport > 0 ? formatearConComas(igvComprasGravNoGravImport) : '';
    }

    // ========== CÁLCULO DEL CRÉDITO FISCAL SEGÚN SUNAT REAL ==========
    // Obtener coeficiente 173 si existe
    const coeficiente173 = parseFloat(document.getElementById('cas173')?.value || 0);

    // IGV que se usa al 100% (destinado SOLO a ventas gravadas):
    const igvSinCoeficiente = igvComprasGravadas + igvComprasImportadas + igvComprasTasa10;

    // IGV que se multiplica por coeficiente (destinado a ventas gravadas Y no gravadas):
    const igvConCoeficiente = igvComprasGravNoGravNac + igvComprasGravNoGravImport;

    // Total Crédito Fiscal
    let totalCreditoFiscal;
    if (coeficiente173 > 0 && coeficiente173 <= 1) {
        // Aplicar coeficiente SOLO a las casillas 111 y 117
        totalCreditoFiscal = Math.round(igvSinCoeficiente + (igvConCoeficiente * coeficiente173));
    } else {
        // Sin coeficiente, usar todo al 100%
        totalCreditoFiscal = igvSinCoeficiente + igvConCoeficiente;
    }

    document.getElementById('cas178').value = (totalCreditoFiscal > 0 || comprasGravadas === 0) ? formatearConComas(totalCreditoFiscal) : '';


    // ========== RENTA ==========
    // IMPORTANTE: cas301 ya NO se calcula desde ventasNetas
    // El usuario debe ingresarlo manualmente según recomendación del asesor contable
    const ingresosNetos = parsearNumero(document.getElementById('cas301').value);

    const porcentaje = parseFloat(document.getElementById('cas315').value) || 1.0;
    const coeficiente = porcentaje / 100;
    document.getElementById('cas894').value = coeficiente.toFixed(4);

    const pagoRenta = Math.round(ingresosNetos * coeficiente);
    document.getElementById('cas312').value = pagoRenta > 0 ? formatearConComas(pagoRenta) : '';

    calcularDeterminacionDeuda(totalDebitoFiscal, totalCreditoFiscal, pagoRenta);
}

// ========== RECALCULAR SOLO RENTA ==========
function recalcularSoloRenta() {
    if (esSinMovimiento) return;

    const ingresosNetos = parsearNumero(document.getElementById('cas301').value);
    const porcentaje = parseFloat(document.getElementById('cas315').value) || 1.0;
    const coeficiente = porcentaje / 100;
    document.getElementById('cas894').value = coeficiente.toFixed(4);

    const pagoRenta = Math.round(ingresosNetos * coeficiente);
    document.getElementById('cas312').value = pagoRenta > 0 ? formatearConComas(pagoRenta) : '';

    const totalDebitoFiscal = parsearNumero(document.getElementById('cas131').value);
    const totalCreditoFiscal = parsearNumero(document.getElementById('cas178').value);
    calcularDeterminacionDeuda(totalDebitoFiscal, totalCreditoFiscal, pagoRenta);

    guardarDatosFormulario();
}

// ========== CALCULAR DETERMINACIÓN DE DEUDA ==========
// MEJORADO: Incluye todas las funciones como en SUNAT real
function calcularDeterminacionDeuda(totalDebitoFiscal, totalCreditoFiscal, pagoRenta) {
    // ========== IGV ==========
    // Impuesto resultante del período
    const impuestoIGV = totalDebitoFiscal - totalCreditoFiscal;
    document.getElementById('cas140').value = impuestoIGV !== 0 ? formatearConComas(impuestoIGV) : '';

    // Saldos a favor de períodos anteriores (casilla 145)
    const saldoAnteriorIGV = parsearNumero(document.getElementById('cas145').value);

    // Percepciones del período (casilla 171)
    const percepcionesPeriodo = parsearNumero(document.getElementById('cas171').value);

    // Saldos de percepciones anteriores (casilla 168)
    const saldoPercepcionesAnt = parsearNumero(document.getElementById('cas168').value);

    // Retenciones del período (casilla 179)
    const retencionesPeriodo = parsearNumero(document.getElementById('cas179').value);

    // Saldos de retenciones anteriores (casilla 169)
    const saldoRetencionesAnt = parsearNumero(document.getElementById('cas169').value);

    // Compensación saldo a favor exportador (casilla 305)
    const compSaldoExportador = parsearNumero(document.getElementById('cas305').value);

    // Total deducciones IGV
    const totalDeduccionesIGV = saldoAnteriorIGV + percepcionesPeriodo + saldoPercepcionesAnt +
        retencionesPeriodo + saldoRetencionesAnt + compSaldoExportador;

    // Tributo a pagar o saldo a favor (casilla 184)
    const tributoIGV = impuestoIGV - totalDeduccionesIGV;
    document.getElementById('cas184').value = tributoIGV !== 0 ? formatearConComas(tributoIGV) : '';

    // Calcular saldos no aplicados
    if (tributoIGV < 0) {
        // Hay saldo a favor - calcular percepciones y retenciones no aplicadas
        const saldoNoAplicado = Math.abs(tributoIGV);

        // Percepciones no aplicadas (casilla 164)
        const totalPercepciones = percepcionesPeriodo + saldoPercepcionesAnt;
        const percepcionesUsadas = Math.min(totalPercepciones, Math.max(0, impuestoIGV - saldoAnteriorIGV));
        const percepcionesNoAplicadas = totalPercepciones - percepcionesUsadas;
        document.getElementById('cas164').value = percepcionesNoAplicadas > 0 ? formatearConComas(percepcionesNoAplicadas) : '';

        // Retenciones no aplicadas (casilla 165)
        const totalRetenciones = retencionesPeriodo + saldoRetencionesAnt;
        const retencionesUsadas = Math.min(totalRetenciones, Math.max(0, impuestoIGV - saldoAnteriorIGV - totalPercepciones));
        const retencionesNoAplicadas = totalRetenciones - retencionesUsadas;
        document.getElementById('cas165').value = retencionesNoAplicadas > 0 ? formatearConComas(retencionesNoAplicadas) : '';
    } else {
        document.getElementById('cas164').value = '';
        document.getElementById('cas165').value = '';
    }

    // Sub total IGV (casilla 681) - 0 si tributo es negativo o cero
    let subtotalIGV = 0;
    if (tributoIGV > 0) {
        subtotalIGV = tributoIGV;
        document.getElementById('cas681').value = formatearConComas(subtotalIGV);
    } else {
        document.getElementById('cas681').value = '0';
    }

    // Pagos previos IGV (casilla 185)
    const pagosPreviosIGV = parsearNumero(document.getElementById('cas185').value);

    // Interés moratorio IGV (casilla 187)
    const interesIGV = parsearNumero(document.getElementById('cas187').value);

    // Total Deuda Tributaria IGV (casilla 188) - 0 si no hay deuda
    let totalDeudaIGV = 0;
    if (subtotalIGV > 0) {
        totalDeudaIGV = Math.max(0, subtotalIGV - pagosPreviosIGV + interesIGV);
        document.getElementById('cas188').value = totalDeudaIGV > 0 ? formatearConComas(totalDeudaIGV) : '0';
    } else {
        document.getElementById('cas188').value = '0';
    }

    // Importe a pagar IGV (casilla 189) - EDITABLE por el usuario
    // Inicialmente debe ser igual al Total Deuda Tributaria (188)
    // Solo preservar el valor si el usuario lo modificó manualmente en ESTA sesión
    const importePagarIGVInput = document.getElementById('cas189');
    if (importePagarIGVInput) {
        // Si el usuario ya modificó el valor manualmente EN ESTA SESIÓN, NO sobrescribir
        if (importePagarIGVInput.dataset.userModified === 'true') {
            // Mantener el valor que el usuario ingresó
        } else {
            // Sincronizar con el Total Deuda Tributaria (casilla 188)
            importePagarIGVInput.value = totalDeudaIGV > 0 ? formatearConComas(totalDeudaIGV) : '0';
        }
    }

    // ========== RENTA ==========
    // Pago a cuenta calculado (casilla 302)
    document.getElementById('cas302').value = pagoRenta > 0 ? formatearConComas(pagoRenta) : '';

    // Saldo a favor del período anterior (casilla 303)
    const saldoAnteriorRenta = parsearNumero(document.getElementById('cas303').value);

    // Retenciones de renta (casilla 326)
    const retencionesRenta = parsearNumero(document.getElementById('cas326').value);

    // ITAN (casilla 328)
    const itan = parsearNumero(document.getElementById('cas328').value);

    // Pagos a cuenta en exceso (casilla 336)
    const pagosExceso = parsearNumero(document.getElementById('cas336').value);

    // Total deducciones renta
    const totalDeduccionesRenta = saldoAnteriorRenta + retencionesRenta + itan + pagosExceso;

    // Tributo a pagar o saldo a favor (casilla 304)
    const tributoRenta = pagoRenta - totalDeduccionesRenta;
    document.getElementById('cas304').value = tributoRenta !== 0 ? formatearConComas(tributoRenta) : '';

    // Subtotal Renta (casilla 682)
    let subtotalRenta = 0;
    if (tributoRenta > 0) {
        subtotalRenta = tributoRenta;
        document.getElementById('cas682').value = formatearConComas(subtotalRenta);
    } else {
        document.getElementById('cas682').value = '0';
    }
    // Pagos previos Renta (casilla 317)
    const pagosPreviosRenta = parsearNumero(document.getElementById('cas317').value);

    // Interés moratorio Renta (casilla 319)
    const interesRenta = parsearNumero(document.getElementById('cas319').value);

    // Total Deuda Tributaria Renta (casilla 324)
    // Total Deuda Tributaria Renta (casilla 324) - 0 si no hay deuda
    let totalDeudaRenta = 0;
    if (subtotalRenta > 0) {
        totalDeudaRenta = Math.max(0, subtotalRenta - pagosPreviosRenta + interesRenta);
        document.getElementById('cas324').value = totalDeudaRenta > 0 ? formatearConComas(totalDeudaRenta) : '0';
    } else {
        document.getElementById('cas324').value = '0';
    }

    // Importe a pagar Renta (casilla 307) - EDITABLE por el usuario
    // Inicialmente debe ser igual al Total Deuda Tributaria Renta (324)
    // Solo preservar el valor si el usuario lo modificó manualmente en ESTA sesión
    const importePagarRentaInput = document.getElementById('cas307');
    if (importePagarRentaInput) {
        // Si el usuario ya modificó el valor manualmente EN ESTA SESIÓN, NO sobrescribir
        if (importePagarRentaInput.dataset.userModified === 'true') {
            // Mantener el valor que el usuario ingresó
        } else {
            // Sincronizar con el Total Deuda Tributaria Renta (casilla 324)
            importePagarRentaInput.value = totalDeudaRenta > 0 ? formatearConComas(totalDeudaRenta) : '0';
        }
    }

    // ========== TOTAL ==========
    // Usar los valores de las casillas editables 189 y 307 para el total
    actualizarTotalAPagar();
}

// ========== ACTUALIZAR TOTAL A PAGAR ==========
// Esta función calcula el total usando los valores editables de las casillas 189 y 307
// Permite al usuario declarar sin pagar (monto 0) o pagar parcialmente
function actualizarTotalAPagar() {
    const importeIGV = parsearNumero(document.getElementById('cas189')?.value || '0');
    const importeRenta = parsearNumero(document.getElementById('cas307')?.value || '0');
    const totalPagar = importeIGV + importeRenta;

    document.getElementById('importeTotal').textContent = formatearConComas(totalPagar);
    document.getElementById('badgeBandeja').textContent = totalPagar > 0 ? '1' : '0';

    // Actualizar también en la bandeja si hay formularios
    if (formulariosBandeja.length > 0) {
        formulariosBandeja[0].monto = totalPagar;
        actualizarBandeja();
    }
}

// ========== SELECCIONAR FORMULARIO ==========
function seleccionarFormulario(element) {
    document.querySelectorAll('.formulario-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    element.querySelector('input[type="radio"]').checked = true;
}

// ========== AGREGAR A BANDEJA ==========
function agregarABandeja() {
    const periodo = document.getElementById('periodo').value;
    const tipoDeclaracion = document.getElementById('tipoDeclaracion').value;

    // Validar período
    if (!periodo) {
        mostrarMensajeError('Debe seleccionar el período tributario.');
        cambiarTab('info-general');
        return;
    }

    // Validar tipo de declaración
    if (!tipoDeclaracion) {
        mostrarMensajeError('Debe seleccionar el tipo de declaración.');
        cambiarTab('info-general');
        return;
    }

    // ========== VALIDAR SELECCIÓN DE TASA IGV ==========
    const validacionIGV = validarSeleccionIGV();
    if (!validacionIGV.valido) {
        mostrarMensajeError(validacionIGV.mensaje);
        cambiarTab('info-general');
        return;
    }

    if (!formularioAgregadoBandeja) {
        formularioAgregadoBandeja = true;
        pasosCompletados[2] = true;
        document.getElementById('badgeBandeja').textContent = '1';
    }

    agregarFormularioBandeja();
    mostrarModalAgregadoBandeja();
}
// ========== MODAL AGREGADO A BANDEJA ==========
function mostrarModalAgregadoBandeja() {
    let modal = document.getElementById('modalAgregadoBandeja');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalAgregadoBandeja';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat modal-bandeja">
                <div class="modal-body-bandeja">
                    <p>Usted añadió un formulario a la bandeja de pagos. Para continuar seleccione:</p>
                    <div class="modal-buttons-bandeja">
                        <button class="btn-ver-preliminar" onclick="verPreliminar()">Ver preliminar</button>
                        <button class="btn-otro-formulario" onclick="otroFormulario()">Otro formulario</button>
                        <button class="btn-presentar-pagar" onclick="presentarPagar()">Presentar/Pagar</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.add('active');
}

function cerrarModalAgregadoBandeja() {
    const modal = document.getElementById('modalAgregadoBandeja');
    if (modal) {
        modal.classList.remove('active');
    }
}

function verPreliminar() {
    cerrarModalAgregadoBandeja();
    mostrarVistaPreliminar();
}

function mostrarVistaPreliminar() {
    // Crear modal con vista preliminar del formulario
    let modal = document.getElementById('modalPreliminar');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalPreliminar';
        modal.className = 'modal-overlay';
    }

    const periodo = document.getElementById('periodo').value;
    const tipoDeclaracion = document.getElementById('tipoDeclaracion').value;

    modal.innerHTML = `
        <div class="modal-content modal-preliminar">
            <div class="modal-header-preliminar">
                <span>Vista Preliminar - Formulario 621</span>
                <button class="modal-close-x" onclick="cerrarModalPreliminar()">&times;</button>
            </div>
            <div class="modal-body-preliminar">
                <h4>Datos Generales</h4>
                <p><strong>RUC:</strong> ${datosUsuario?.ruc || '---'}</p>
                <p><strong>Razón Social:</strong> ${datosUsuario?.razonSocial || '---'}</p>
                <p><strong>Período:</strong> ${periodo}</p>
                <p><strong>Tipo Declaración:</strong> ${tipoDeclaracion?.toUpperCase() || 'ORIGINAL'}</p>
                <p><strong>Sin Movimiento:</strong> ${esSinMovimiento ? 'SÍ' : 'NO'}</p>
                
                <h4>Resumen de Tributos</h4>
                <table class="tabla-preliminar">
                    <tr>
                        <th>Tributo</th>
                        <th>Importe</th>
                    </tr>
                    <tr>
                        <td>IGV - Cuenta Propia</td>
                        <td>S/ ${document.getElementById('cas188')?.value || '0'}</td>
                    </tr>
                    <tr>
                        <td>Renta - Régimen MYPE</td>
                        <td>S/ ${document.getElementById('cas324')?.value || '0'}</td>
                    </tr>
                    <tr class="total-row">
                        <td><strong>TOTAL A PAGAR</strong></td>
                        <td><strong>S/ ${document.getElementById('importeTotal')?.textContent || '0'}</strong></td>
                    </tr>
                </table>
            </div>
            <div class="modal-footer-info">
                <button class="btn-modal-aceptar" onclick="cerrarModalPreliminar()">Cerrar</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    modal.classList.add('active');
}

function cerrarModalPreliminar() {
    const modal = document.getElementById('modalPreliminar');
    if (modal) {
        modal.classList.remove('active');
    }
}

function otroFormulario() {
    cerrarModalAgregadoBandeja();
    formulariosBandeja = [];
    actualizarBandeja();
    formularioAgregadoBandeja = false;
    pasosCompletados = { 1: true, 2: false, 3: false, 4: false };
    document.getElementById('badgeBandeja').textContent = '0';

    limpiarFormularioCompleto();

    document.querySelectorAll('.step-tab').forEach(tab => {
        tab.classList.remove('active', 'completed');
    });
    document.querySelector('.step-tab[data-step="1"]').classList.add('completed');
    document.querySelector('.step-tab[data-step="2"]').classList.add('active');

    irAPaso(2);
    cambiarTab('info-general');

    setTimeout(function () {
        mostrarModalLibrosElectronicos();
    }, 500);
}

function presentarPagar() {
    // Cerrar el modal de bandeja primero
    cerrarModalAgregadoBandeja();

    if (formulariosBandeja.length === 0) {
        alert("No hay formularios en la bandeja para presentar.");
        return;
    }

    // Calcular deuda total
    const montoTotalPagar = formulariosBandeja.reduce((acc, form) => acc + parseFloat(form.monto || 0), 0);

    // Si el monto es 0 (Sin Movimiento o ceros manuales) -> directo a constancia (Paso 4)
    // No hay pago, por lo tanto no hay método de pago - Aplica tanto para MYPE como Régimen Especial
    if (montoTotalPagar === 0) {
        metodoPagoSeleccionado = null; // Sin método de pago porque no hay nada que pagar
        procesarDeclaracionSinPago(); // Función específica para declaración sin pago
    } else {
        // Si hay monto a pagar -> ir al Paso 3 (selección de método de pago)
        // Aplica tanto para MYPE como para Régimen Especial
        pasosCompletados[2] = true;
        irAPaso(3);
    }
}

// ========== MOSTRAR MENSAJE DE ÉXITO ==========
function mostrarMensajeExito(mensaje) {
    let modal = document.getElementById('modalExito');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalExito';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-exito">
                <div class="modal-header-exito">
                    <i class="fas fa-check-circle"></i>
                    <span>Información</span>
                    <button class="modal-close-x" onclick="cerrarModalExito()">&times;</button>
                </div>
                <div class="modal-body-exito">
                    <p id="mensajeExito"></p>
                </div>
                <div class="modal-footer-exito">
                    <button class="btn-modal-exito" onclick="cerrarModalExito()">Aceptar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    document.getElementById('mensajeExito').textContent = mensaje;
    modal.classList.add('active');
}

function cerrarModalExito() {
    document.getElementById('modalExito').classList.remove('active');
}

// ========== VALIDAR FORMULARIO ==========
function validarFormulario() {
    const periodo = document.getElementById('periodo').value;
    const tipoDeclaracion = document.getElementById('tipoDeclaracion').value;

    if (!periodo) {
        mostrarMensajeError('Debe seleccionar el período tributario.');
        cambiarTab('info-general');
        return;
    }

    if (!tipoDeclaracion) {
        mostrarMensajeError('Debe seleccionar el tipo de declaración.');
        cambiarTab('info-general');
        return;
    }

    // NOTA: Se permite declarar con ventas=0 y compras=0 (declaración sin movimiento implícita)
    // La SUNAT real permite esto

    if (!formularioAgregadoBandeja) {
        formularioAgregadoBandeja = true;
        pasosCompletados[2] = true;
        document.getElementById('badgeBandeja').textContent = '1';
    }

    mostrarModalCasillasCorrectas();
}

// ========== MODAL CASILLAS LLENADAS CORRECTAMENTE ==========
function mostrarModalCasillasCorrectas() {
    let modal = document.getElementById('modalCasillasCorrectas');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalCasillasCorrectas';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat">
                <div class="modal-body-info">
                    <p>Casillas llenadas Correctamente</p>
                </div>
                <div class="modal-footer-info">
                    <button class="btn-modal-aceptar" onclick="cerrarModalCasillasCorrectas()">Aceptar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.add('active');
}

function cerrarModalCasillasCorrectas() {
    const modal = document.getElementById('modalCasillasCorrectas');
    if (modal) {
        modal.classList.remove('active');
    }
}
// ========== ACTUALIZAR IMPORTE PAGO ==========
function actualizarImportePago() {
    const importeTotalPago = document.getElementById('importeTotalPago');
    if (importeTotalPago) {
        importeTotalPago.textContent = document.getElementById('importeTotal').textContent;
    }
}

// ========== TOGGLE SECCIÓN DE PAGO ==========
function togglePagoSection(header) {
    const section = header.parentElement;
    const body = section.querySelector('.pago-body');
    const icon = header.querySelector('i');

    if (body.style.display === 'none' || !body.style.display) {
        body.style.display = 'block';
        icon.className = 'fas fa-minus';
    } else {
        body.style.display = 'none';
        icon.className = 'fas fa-plus';
    }
}

// ========== CONFIRMAR PRESENTACIÓN ==========
function confirmarPresentacion() {
    const metodoPago = document.querySelector('input[name="metodoPago"]:checked');
    if (!metodoPago) {
        alert('Debe seleccionar un medio de pago');
        return;
    }

    mostrarModalConfirmacionPago(metodoPago.value);
}

// ========== MODAL CONFIRMACIÓN DE PAGO ==========
function mostrarModalConfirmacionPago(metodoPago) {
    let modal = document.getElementById('modalConfirmacionPago');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalConfirmacionPago';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat modal-confirmacion-pago">
                <div class="modal-body-info">
                    <p>Sr. Contribuyente, una vez que se confirme el(los) pago(s) con su entidad bancaria se le estará generando una boleta de pago por cada tributo pagado, excepto si usted elige como medio de pago NPS. ¿Confirma que desea presentar/pagar los formularios?</p>
                </div>
                <div class="modal-footer-confirmacion">
                    <button class="btn-modal-si" onclick="confirmarPagoFinal()">Sí</button>
                    <button class="btn-modal-no" onclick="cerrarModalConfirmacionPago()">No</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.add('active');
}

function cerrarModalConfirmacionPago() {
    const modal = document.getElementById('modalConfirmacionPago');
    if (modal) {
        modal.classList.remove('active');
    }
}

function confirmarPagoFinal() {
    cerrarModalConfirmacionPago();

    const metodoPago = document.querySelector('input[name="metodoPago"]:checked');

    // Guardar el método de pago seleccionado en la variable global
    metodoPagoSeleccionado = metodoPago ? metodoPago.value : null;

    const metodosNombres = {
        'bcp': 'Cargo en Cuenta BCP',
        'scotiabank': 'Cargo en Cuenta Scotiabank',
        'interbank': 'Cargo en Cuenta Interbank',
        'bbva': 'Cargo en Cuenta BBVA',
        'citibank': 'Cargo en Cuenta Citibank',
        'banbif': 'Cargo en Cuenta BanBif',
        'santander': 'Cargo en Cuenta Santander',
        'comercio': 'Cargo en Cuenta Banco de Comercio',
        'pichincha': 'Cargo en Cuenta Banco Pichincha',
        'gnb': 'Cargo en Cuenta Banco GNB',
        'nacion': 'Cargo en Cuenta de Detracciones',
        'tarjeta': 'Tarjeta de Crédito o Débito',
        'nps': 'NPS'
    };

    document.getElementById('modalMetodoPago').textContent = metodosNombres[metodoPago.value] || metodoPago.value;
    document.getElementById('modalMontoPagar').textContent = document.getElementById('importeTotal').textContent;
    document.getElementById('modalConfirmacion').classList.add('active');
}

// ========== CERRAR MODAL ==========
function cerrarModal() {
    document.getElementById('modalConfirmacion').classList.remove('active');
}

// ========== PROCESAR PAGO ==========
function procesarPago() {
    cerrarModal();

    const btnPresentar = document.querySelector('.btn-presentar');
    const textoOriginal = btnPresentar.innerHTML;
    btnPresentar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
    btnPresentar.disabled = true;

    setTimeout(() => {
        btnPresentar.innerHTML = textoOriginal;
        btnPresentar.disabled = false;

        declaracionPresentada = true;
        pasosCompletados[3] = true;
        pasosCompletados[4] = true;

        generarConstancia();
        irAPaso(4);
    }, 2000);
}

// ========== PROCESAR DECLARACIÓN SIN PAGO (MONTO = 0) ==========
// Esta función se usa cuando el monto a pagar es 0 (sin movimiento o declaración sin deuda)
// Salta directamente al Paso 4 sin pasar por el Paso 3 (selección de método de pago)
function procesarDeclaracionSinPago() {
    // Mostrar indicador de procesamiento (sin botón porque no estamos en paso 3)
    const loadingModal = document.createElement('div');
    loadingModal.id = 'modalProcesandoDeclaracion';
    loadingModal.className = 'modal-overlay';
    loadingModal.innerHTML = `
        <div class="modal-content modal-info-sunat">
            <div class="modal-body-info" style="text-align: center; padding: 30px;">
                <i class="fas fa-spinner fa-spin" style="font-size: 32px; color: #1a5276; margin-bottom: 15px;"></i>
                <p>Procesando declaración...</p>
            </div>
        </div>
    `;
    document.body.appendChild(loadingModal);
    loadingModal.classList.add('active');

    setTimeout(() => {
        // Remover modal de carga
        loadingModal.remove();

        declaracionPresentada = true;
        pasosCompletados[2] = true;
        pasosCompletados[3] = true; // Se marca como completado aunque se saltó
        pasosCompletados[4] = true;

        generarConstancia();
        irAPaso(4);
    }, 1500);
}

// ========== GENERAR CONSTANCIA ==========
function generarConstancia() {
    const ahora = new Date();
    const periodo = document.getElementById('periodo').value;

    // IMPORTANTE: Usar las casillas 189 y 307 (Importe a Pagar) directamente
    // No confiar en importeTotal que puede estar desactualizado
    const importeIGV = parsearNumero(document.getElementById('cas189')?.value || '0');
    const importeRenta = parsearNumero(document.getElementById('cas307')?.value || '0');
    const totalPagarBase = importeIGV + importeRenta;

    // Actualizar el importeTotal para que esté sincronizado
    document.getElementById('importeTotal').textContent = formatearConComas(totalPagarBase);

    const numOrden = Math.floor(Math.random() * 900000000000) + 100000000000;
    const npsNumero = '000' + Math.floor(Math.random() * 9000000000000) + 1000000000000;

    const ruc = datosUsuario?.ruc || '20000000001';
    const ultimoDigitoRUC = parseInt(ruc.charAt(ruc.length - 1));

    const fechaVencimiento = obtenerFechaVencimiento(periodo, ultimoDigitoRUC);

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const diasAtraso = Math.max(0, Math.floor((hoy - fechaVencimiento) / (1000 * 60 * 60 * 24)));

    const dia1 = new Date(ahora);
    const dia2 = new Date(ahora); dia2.setDate(dia2.getDate() + 1);
    const dia3 = new Date(ahora); dia3.setDate(dia3.getDate() + 2);

    const fechaLimiteNPS = new Date(ahora);
    fechaLimiteNPS.setDate(fechaLimiteNPS.getDate() + 14);

    const diasAtrasoDia1 = diasAtraso;
    const diasAtrasoDia2 = diasAtraso + 1;
    const diasAtrasoDia3 = diasAtraso + 2;

    const montoDia1 = calcularMontoConIntereses(totalPagarBase, diasAtrasoDia1);
    const montoDia2 = calcularMontoConIntereses(totalPagarBase, diasAtrasoDia2);
    const montoDia3 = calcularMontoConIntereses(totalPagarBase, diasAtrasoDia3);

    const formatearFecha = (fecha) => fecha.toLocaleDateString('es-PE');

    // ========== CONTROL DE PESTAÑAS SEGÚN MÉTODO DE PAGO ==========
    // Regla: Solo mostrar Constancia NPS si el método de pago es NPS Y hay monto > 0
    const tabNPS = document.querySelector('.constancia-tab[data-consttab="nps"]');
    const tabResumen = document.querySelector('.constancia-tab[data-consttab="resumen"]');
    const contentNPS = document.getElementById('constancia-nps');
    const contentResumen = document.getElementById('constancia-resumen');

    // Mostrar NPS solo si: hay monto a pagar Y el método de pago es NPS
    const mostrarNPS = totalPagarBase > 0 && metodoPagoSeleccionado === 'nps';

    console.log('Control de pestañas:', {
        totalPagarBase,
        metodoPagoSeleccionado,
        mostrarNPS,
        tabNPS: tabNPS ? 'encontrado' : 'NO encontrado',
        tabResumen: tabResumen ? 'encontrado' : 'NO encontrado'
    });

    if (mostrarNPS) {
        // PAGO CON NPS: Mostrar AMBAS pestañas (Constancia NPS y Resumen de Transacciones)
        if (tabNPS) {
            tabNPS.style.setProperty('display', 'inline-block', 'important');
            tabNPS.classList.add('active');
        }
        if (tabResumen) {
            tabResumen.style.setProperty('display', 'inline-block', 'important');
            tabResumen.classList.remove('active');
        }
        if (contentNPS) {
            contentNPS.classList.add('active');
            contentNPS.style.setProperty('display', 'block', 'important');
        }
        if (contentResumen) {
            contentResumen.classList.remove('active');
            contentResumen.style.setProperty('display', 'none', 'important');
        }
    } else {
        // NO ES NPS (banco, tarjeta, monto 0): Ocultar tab NPS, mostrar SOLO Resumen de Transacciones
        if (tabNPS) {
            tabNPS.style.setProperty('display', 'none', 'important');
            tabNPS.classList.remove('active');
        }
        if (tabResumen) {
            tabResumen.style.setProperty('display', 'inline-block', 'important');
            tabResumen.classList.add('active');
        }
        if (contentNPS) {
            contentNPS.classList.remove('active');
            contentNPS.style.setProperty('display', 'none', 'important');
        }
        if (contentResumen) {
            contentResumen.classList.add('active');
            contentResumen.style.setProperty('display', 'block', 'important');
        }
    }

    // Tab Constancia NPS
    document.getElementById('npsNumero').textContent = npsNumero;
    document.getElementById('npsFechaLimite').textContent = formatearFecha(fechaLimiteNPS);

    document.getElementById('npsDia1Fecha').textContent = formatearFecha(dia1);
    document.getElementById('npsDia2Fecha').textContent = formatearFecha(dia2);
    document.getElementById('npsDia3Fecha').textContent = formatearFecha(dia3);

    document.getElementById('npsDia1Monto').textContent = 'S/ ' + formatearConComas(montoDia1);
    document.getElementById('npsDia2Monto').textContent = 'S/ ' + formatearConComas(montoDia2);
    document.getElementById('npsDia3Monto').textContent = 'S/ ' + formatearConComas(montoDia3);

    document.getElementById('npsPagoFecha1').textContent = formatearFecha(dia1);
    document.getElementById('npsPagoFecha2').textContent = formatearFecha(dia2);
    document.getElementById('npsPagoFecha3').textContent = formatearFecha(dia3);

    const periodoFormateado = periodo.replace('-', '');
    document.getElementById('npsPeriodoTributo').textContent = periodoFormateado;

    document.getElementById('npsTributoMonto1').textContent = 'S/ ' + formatearConComas(montoDia1);
    document.getElementById('npsTributoMonto2').textContent = 'S/ ' + formatearConComas(montoDia2);
    document.getElementById('npsTributoMonto3').textContent = 'S/ ' + formatearConComas(montoDia3);

    document.getElementById('npsTotal1').textContent = 'S/ ' + formatearConComas(montoDia1);
    document.getElementById('npsTotal2').textContent = 'S/ ' + formatearConComas(montoDia2);
    document.getElementById('npsTotal3').textContent = 'S/ ' + formatearConComas(montoDia3);

    // Tab Resumen de Transacciones
    document.getElementById('resumenRuc').textContent = datosUsuario.ruc;
    document.getElementById('resumenRazonSocial').textContent = datosUsuario.razonSocial;
    document.getElementById('resumenFechaPresentacion').textContent = ahora.toLocaleString('es-PE');
    document.getElementById('resumenNumOrden').textContent = numOrden;
    document.getElementById('resumenPeriodo').textContent = periodoFormateado;

    // Guardar declaración en historial (sessionStorage)
    guardarDeclaracionEnHistorial({
        id: Date.now(),
        periodo: periodoFormateado,
        nroFormulario: '0621',
        descripcion: 'PDT IGV-RENTA MENSUAL-IEV',
        nroOrden: numOrden.toString(),
        fechaPresentacion: ahora.toLocaleDateString('es-PE'),
        banco: '',
        importePagado: 0,
        tipo: 'declaracion',
        npsNumero: npsNumero,
        igvDeuda: parsearNumero(document.getElementById('cas188')?.value || '0'),
        rentaDeuda: parsearNumero(document.getElementById('cas324')?.value || '0'),
        totalDeuda: totalPagarBase,
        tipoDeclaracion: document.getElementById('tipoDeclaracion')?.value || 'original',
        // Guardar todas las casillas para el detalle
        casillas: {
            // IGV VENTAS
            cas100: document.getElementById('cas100')?.value || '0',
            cas101: document.getElementById('cas101')?.value || '0',
            cas102: document.getElementById('cas102')?.value || '0',
            cas103: document.getElementById('cas103')?.value || '0',
            cas106: document.getElementById('cas106')?.value || '0',
            cas127: document.getElementById('cas127')?.value || '0',
            cas105: document.getElementById('cas105')?.value || '0',
            cas112: document.getElementById('cas112')?.value || '0',
            cas131: document.getElementById('cas131')?.value || '0',
            // IGV COMPRAS
            cas107: document.getElementById('cas107')?.value || '0',
            cas108: document.getElementById('cas108')?.value || '0',
            cas110: document.getElementById('cas110')?.value || '0',
            cas111: document.getElementById('cas111')?.value || '0',
            cas113: document.getElementById('cas113')?.value || '0',
            cas114: document.getElementById('cas114')?.value || '0',
            cas115: document.getElementById('cas115')?.value || '0',
            cas116: document.getElementById('cas116')?.value || '0',
            cas117: document.getElementById('cas117')?.value || '0',
            cas119: document.getElementById('cas119')?.value || '0',
            cas120: document.getElementById('cas120')?.value || '0',
            cas122: document.getElementById('cas122')?.value || '0',
            cas178: document.getElementById('cas178')?.value || '0',
            cas172: document.getElementById('cas172')?.value || '0',
            cas173: document.getElementById('cas173')?.value || '0',
            // RENTA
            cas301: document.getElementById('cas301')?.value || '0',
            cas312: document.getElementById('cas312')?.value || '0',
            cas315: document.getElementById('cas315')?.value || '1.0',
            cas380: document.getElementById('cas380')?.value || '0',
            cas336: document.getElementById('cas336')?.value || '0',
            // DETERMINACION DE LA DEUDA
            cas140: document.getElementById('cas140')?.value || '0',
            cas145: document.getElementById('cas145')?.value || '0',
            cas184: document.getElementById('cas184')?.value || '0',
            cas171: document.getElementById('cas171')?.value || '0',
            cas168: document.getElementById('cas168')?.value || '0',
            cas164: document.getElementById('cas164')?.value || '0',
            cas179: document.getElementById('cas179')?.value || '0',
            cas176: document.getElementById('cas176')?.value || '0',
            cas165: document.getElementById('cas165')?.value || '0',
            cas305: document.getElementById('cas305')?.value || '0',
            cas328: document.getElementById('cas328')?.value || '0',
            cas681: document.getElementById('cas681')?.value || '0',
            cas185: document.getElementById('cas185')?.value || '0',
            cas187: document.getElementById('cas187')?.value || '0',
            cas188: document.getElementById('cas188')?.value || '0',
            cas302: document.getElementById('cas302')?.value || '0',
            cas303: document.getElementById('cas303')?.value || '0',
            cas304: document.getElementById('cas304')?.value || '0',
            cas326: document.getElementById('cas326')?.value || '0',
            cas682: document.getElementById('cas682')?.value || '0',
            cas317: document.getElementById('cas317')?.value || '0',
            cas319: document.getElementById('cas319')?.value || '0',
            cas324: document.getElementById('cas324')?.value || '0'
        }
    });

    // NOTA: El control de pestañas (NPS vs Resumen) ya se hizo arriba basado en metodoPagoSeleccionado
    // NO llamar a configurarPestañasConstanciaSegunRegimen() porque interfiere con la lógica correcta
}

// ========== OBTENER FECHA DE VENCIMIENTO SEGÚN CRONOGRAMA ==========
function obtenerFechaVencimiento(periodo, ultimoDigitoRUC) {
    const cronogramaPeriodo = CRONOGRAMA_SUNAT_2025[periodo];

    if (cronogramaPeriodo && cronogramaPeriodo[ultimoDigitoRUC]) {
        return new Date(cronogramaPeriodo[ultimoDigitoRUC] + 'T00:00:00');
    }

    const [year, month] = periodo.split('-').map(Number);
    let mesVencimiento = month + 1;
    let anioVencimiento = year;

    if (mesVencimiento > 12) {
        mesVencimiento = 1;
        anioVencimiento++;
    }

    const diasPorDigito = { 0: 15, 1: 16, 2: 17, 3: 17, 4: 18, 5: 18, 6: 19, 7: 19, 8: 20, 9: 20 };
    const diaVencimiento = diasPorDigito[ultimoDigitoRUC] || 17;

    return new Date(anioVencimiento, mesVencimiento - 1, diaVencimiento);
}

// ========== CALCULAR MONTO CON INTERESES MORATORIOS ==========
function calcularMontoConIntereses(montoBase, diasAtraso) {
    if (diasAtraso <= 0) return montoBase;

    const interesMoratorio = montoBase * TASA_INTERES_MORATORIO_DIARIO * diasAtraso;
    return Math.round(montoBase + interesMoratorio);
}

// ========== NUEVA DECLARACIÓN ==========
function nuevaDeclaracion() {
    formularioAgregadoBandeja = false;
    declaracionPresentada = false;
    pasosCompletados = { 1: true, 2: false, 3: false, 4: false };

    document.getElementById('badgeBandeja').textContent = '0';

    limpiarFormularioCompleto();

    // Establecer período actual
    document.getElementById('periodo').value = '';
    // Establecer tipo declaración Original
    document.getElementById('tipoDeclaracion').value = 'original';

    document.querySelectorAll('.step-tab').forEach(tab => {
        tab.classList.remove('active', 'completed');
    });
    document.querySelector('.step-tab[data-step="1"]').classList.add('completed');
    document.querySelector('.step-tab[data-step="2"]').classList.add('active');

    irAPaso(2);
    cambiarTab('info-general');

    setTimeout(function () {
        mostrarModalLibrosElectronicos();
    }, 500);
}

// ========== CAMBIAR TAB CONSTANCIA ==========
function cambiarConstanciaTab(tabId) {
    // Remover active de todos los tabs y contenidos
    document.querySelectorAll('.constancia-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.constancia-tab-content').forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none';
    });

    // Activar el tab seleccionado
    const selectedTab = document.querySelector(`.constancia-tab[data-consttab="${tabId}"]`);
    const selectedContent = document.getElementById('constancia-' + tabId);

    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    if (selectedContent) {
        selectedContent.classList.add('active');
        selectedContent.style.display = 'block';
    }
}

// ========== MOSTRAR DETALLE DECLARACIÓN ==========
function mostrarDetalleDeclaracion() {
    // Datos del contribuyente
    document.getElementById('detalleRuc').textContent = datosUsuario?.ruc || '-----------';
    document.getElementById('detalleRazonSocial').textContent = datosUsuario?.razonSocial || '-----------------';

    const periodo = document.getElementById('periodo')?.value || '------';
    document.getElementById('detallePeriodo').textContent = periodo.replace('-', '');

    const numOrden = document.getElementById('resumenNumOrden')?.textContent || '----------';
    document.getElementById('detalleNumOrden').textContent = numOrden;

    const fechaActual = new Date().toLocaleDateString('es-PE');
    document.getElementById('detalleFechaPres').textContent = fechaActual;

    const tipoDecl = document.getElementById('tipoDeclaracion')?.value || 'original';
    document.getElementById('detalleTipoDecl').textContent = tipoDecl.charAt(0).toUpperCase() + tipoDecl.slice(1);

    // IGV VENTAS
    llenarCasillaDetalle('det100', 'cas100');
    llenarCasillaDetalle('det101', 'cas101');
    llenarCasillaDetalle('det102', 'cas102');
    llenarCasillaDetalle('det103', 'cas103');
    llenarCasillaDetalle('det106', 'cas106');
    llenarCasillaDetalle('det127', 'cas127');
    llenarCasillaDetalle('det105', 'cas105');
    llenarCasillaDetalle('det112', 'cas112');
    llenarCasillaDetalle('det131', 'cas131');

    // IGV COMPRAS
    llenarCasillaDetalle('det107', 'cas107');
    llenarCasillaDetalle('det108', 'cas108');
    llenarCasillaDetalle('det110', 'cas110');
    llenarCasillaDetalle('det111', 'cas111');
    llenarCasillaDetalle('det113', 'cas113');
    llenarCasillaDetalle('det114', 'cas114');
    llenarCasillaDetalle('det115', 'cas115');
    llenarCasillaDetalle('det116', 'cas116');
    llenarCasillaDetalle('det117', 'cas117');
    llenarCasillaDetalle('det119', 'cas119');
    llenarCasillaDetalle('det120', 'cas120');
    llenarCasillaDetalle('det122', 'cas122');
    llenarCasillaDetalle('det178', 'cas178');

    // RENTA
    llenarCasillaDetalle('det301', 'cas301');
    llenarCasillaDetalle('det312', 'cas312');
    llenarCasillaDetalle('det315', 'cas315');
    llenarCasillaDetalle('det336', 'cas336');

    // DETERMINACION DE LA DEUDA - IGV
    llenarCasillaDetalle('det140', 'cas140');
    llenarCasillaDetalle('det145', 'cas145');
    llenarCasillaDetalle('det184', 'cas184');
    llenarCasillaDetalle('det171', 'cas171');
    llenarCasillaDetalle('det168', 'cas168');
    llenarCasillaDetalle('det164', 'cas164');
    llenarCasillaDetalle('det179', 'cas179');
    llenarCasillaDetalle('det176', 'cas176');
    llenarCasillaDetalle('det165', 'cas165');
    llenarCasillaDetalle('det305', 'cas305');
    llenarCasillaDetalle('det328', 'cas328');
    llenarCasillaDetalle('det681', 'cas681');
    llenarCasillaDetalle('det185', 'cas185');
    llenarCasillaDetalle('det187', 'cas187');
    llenarCasillaDetalle('det188', 'cas188');

    // DETERMINACION DE LA DEUDA - RENTA
    llenarCasillaDetalle('det302', 'cas302');
    llenarCasillaDetalle('det303', 'cas303');
    llenarCasillaDetalle('det304', 'cas304');
    llenarCasillaDetalle('det326', 'cas326');
    llenarCasillaDetalle('det682', 'cas682');
    llenarCasillaDetalle('det317', 'cas317');
    llenarCasillaDetalle('det319', 'cas319');
    llenarCasillaDetalle('det324', 'cas324');

    document.getElementById('modalDetalle').classList.add('active');
}

// Función auxiliar para llenar casillas del detalle
function llenarCasillaDetalle(idDetalle, idCasilla) {
    const elemento = document.getElementById(idDetalle);
    const casilla = document.getElementById(idCasilla);
    if (elemento) {
        elemento.textContent = casilla?.value || '0.00';
    }
}

// ========== CERRAR MODAL DETALLE ==========
function cerrarModalDetalle() {
    document.getElementById('modalDetalle').classList.remove('active');
}

// ========== FUNCIONES DEL MODAL DETALLE ==========
function guardarDetalle() {
    const contenido = document.getElementById('detalleContenido').innerHTML;
    const periodo = document.getElementById('detallePeriodo')?.textContent || 'periodo';

    const blob = new Blob([`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Detalle Declaración 0621 - ${periodo}</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 11px; padding: 20px; position: relative; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
                th, td { border: 1px solid #ddd; padding: 4px 6px; }
                th { background: #f5f5f5; }
                h3 { background: #f0f0f0; padding: 5px 10px; border-left: 3px solid #333; font-size: 12px; }
                .detalle-header-box { display: flex; border: 2px solid #333; margin-bottom: 20px; }
                .detalle-logo-section { width: 100px; padding: 10px; border-right: 1px solid #333; text-align: center; }
                .sunat-title { font-size: 20px; font-weight: bold; color: #c00; }
                .sunat-form-number { font-size: 24px; font-weight: bold; }
                .cas-num { width: 35px; text-align: center; background: #f9f9f9; font-weight: bold; }
                .cas-valor { width: 60px; text-align: right; }
                .fila-total, .fila-subtotal { background: #e8f4fd; }
                .fila-total-deuda { background: #fff3cd; }
                /* Marca de agua en gris */
                .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-35deg); font-size: 52px; font-weight: bold; color: rgba(100, 100, 100, 0.12); white-space: nowrap; pointer-events: none; z-index: 1000; letter-spacing: 4px; }
                .warning-banner { background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%); border: 2px solid #666; border-radius: 5px; padding: 10px 15px; margin-bottom: 15px; text-align: center; font-size: 11px; color: #444; font-weight: bold; }
                .footer-disclaimer { margin-top: 20px; font-size: 9px; color: #666; text-align: center; border-top: 1px dashed #999; padding-top: 10px; }
                @media print { .watermark { color: rgba(100, 100, 100, 0.15) !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } }
            </style>
        </head>
        <body>
            <div class="watermark">SIMULADOR - DOCUMENTO NO VÁLIDO</div>
            <div class="warning-banner">⚠️ DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS ⚠️</div>
            ${contenido}
            <div class="footer-disclaimer">Este documento fue generado por un SIMULADOR con fines educativos y NO tiene validez legal ni tributaria.</div>
        </body>
        </html>
    `], { type: 'text/html' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Detalle_0621_' + periodo + '.html';
    link.click();
    URL.revokeObjectURL(link.href);


}

function imprimirDetalle() {
    const contenido = document.getElementById('detalleContenido').innerHTML;
    const ventana = window.open('', '_blank');
    ventana.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Detalle Declaración 0621</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 10px; padding: 15px; position: relative; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
                th, td { border: 1px solid #ddd; padding: 3px 5px; }
                th { background: #f5f5f5; }
                h3 { font-size: 11px; background: #f0f0f0; padding: 4px 8px; border-left: 3px solid #333; margin: 10px 0 5px; }
                .detalle-header-box { display: flex; border: 2px solid #333; margin-bottom: 15px; }
                .detalle-logo-section { width: 80px; padding: 8px; border-right: 1px solid #333; text-align: center; }
                .sunat-title { font-size: 16px; font-weight: bold; color: #c00; }
                .sunat-form-number { font-size: 20px; font-weight: bold; }
                .detalle-title-section { flex: 1; display: flex; align-items: center; justify-content: center; padding: 8px; border-right: 1px solid #333; }
                .detalle-copia-section { width: 100px; padding: 8px; text-align: center; font-size: 9px; }
                .cas-num { width: 30px; text-align: center; background: #f9f9f9; font-weight: bold; }
                .cas-valor { width: 55px; text-align: right; }
                .label-cell { background: #f5f5f5; font-weight: bold; }
                .fila-total, .fila-subtotal { background: #e8f4fd; }
                .fila-total-deuda { background: #fff3cd; }
                /* Marca de agua en gris */
                .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-35deg); font-size: 52px; font-weight: bold; color: rgba(100, 100, 100, 0.12); white-space: nowrap; pointer-events: none; z-index: 1000; letter-spacing: 4px; }
                .warning-banner { background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%); border: 2px solid #666; border-radius: 5px; padding: 8px 12px; margin-bottom: 12px; text-align: center; font-size: 10px; color: #444; font-weight: bold; }
                .footer-disclaimer { margin-top: 15px; font-size: 8px; color: #666; text-align: center; border-top: 1px dashed #999; padding-top: 8px; }
                @media print { 
                    body { margin: 0; } 
                    .watermark { color: rgba(100, 100, 100, 0.15) !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    .warning-banner { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                }
            </style>
        </head>
        <body>
            <div class="watermark">SIMULADOR - DOCUMENTO NO VÁLIDO</div>
            <div class="warning-banner">⚠️ DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS ⚠️</div>
            ${contenido}
            <div class="footer-disclaimer">Este documento fue generado por un SIMULADOR con fines educativos y NO tiene validez legal ni tributaria.</div>
        </body>
        </html>
    `);
    ventana.document.close();
    ventana.print();
}

function enviarDetalle() {
    alert('Funcionalidad de envío por correo en desarrollo.');
}

// ========== FUNCIONES SIRE ==========
function verificarDatosSIRE() {
    const datosSire = sessionStorage.getItem('sire_traslado_621');
    const avisoSire = document.getElementById('avisoSire');

    if (datosSire && avisoSire) {
        const datos = JSON.parse(datosSire);

        if (!datos.cargadoEn621) {
            avisoSire.style.display = 'block';
        }
    }
}

function cargarDatosSIRE() {
    const datosSire = sessionStorage.getItem('sire_traslado_621');

    if (!datosSire) {
        alert('No hay datos del SIRE disponibles.');
        return;
    }

    const datos = JSON.parse(datosSire);

    if (datos.ventasNetas) {
        document.getElementById('cas100').value = Math.round(datos.ventasNetas);
    }

    if (datos.descuentos) {
        document.getElementById('cas102').value = Math.round(datos.descuentos);
    }

    if (datos.comprasNetas) {
        document.getElementById('cas107').value = Math.round(datos.comprasNetas);
    }

    if (datos.periodo) {
        document.getElementById('periodo').value = datos.periodo;
    }

    datos.cargadoEn621 = true;
    datos.fechaCarga = new Date().toISOString();
    sessionStorage.setItem('sire_traslado_621', JSON.stringify(datos));

    if (datos.periodo) {
        const propuesta = {
            periodo: datos.periodo,
            ventasNetas: datos.ventasNetas,
            comprasNetas: datos.comprasNetas,
            igvVentas: datos.igvVentas,
            igvCompras: datos.igvCompras,
            descuentos: datos.descuentos || 0
        };
        sessionStorage.setItem('sire_propuesta_' + datos.periodo, JSON.stringify(propuesta));
    }

    document.getElementById('avisoSire').style.display = 'none';

    calcularTotales();

    alert('Datos del SIRE cargados correctamente:\n\n' +
        '• Ventas Netas: S/ ' + formatearMonto(datos.ventasNetas) + '\n' +
        '• IGV Ventas: S/ ' + formatearMonto(datos.igvVentas || 0) + '\n' +
        '• Compras Netas: S/ ' + formatearMonto(datos.comprasNetas) + '\n' +
        '• IGV Compras: S/ ' + formatearMonto(datos.igvCompras || 0) + '\n' +
        '• Período: ' + datos.periodo);
}

function formatearMonto(monto) {
    return monto.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ========== DATOS SIRE PARA CARGA AUTOMÁTICA ==========
const DATOS_SIRE_621 = {};

function cargarDatosSIREAutomatico() {
    const periodoInput = document.getElementById('periodo');
    if (!periodoInput) return;

    const periodo = periodoInput.value;
    if (!periodo) return;

    const propuestaGuardada = sessionStorage.getItem('sire_propuesta_' + periodo);

    if (propuestaGuardada) {
        const datos = JSON.parse(propuestaGuardada);

        const cas100 = document.getElementById('cas100');
        if (cas100 && datos.ventasNetas !== undefined) {
            cas100.value = Math.round(datos.ventasNetas);
            formatearCampoNumerico(cas100);
        }

        const cas102 = document.getElementById('cas102');
        if (cas102 && datos.descuentos !== undefined) {
            cas102.value = Math.round(datos.descuentos);
            formatearCampoNumerico(cas102);
        }

        const cas107 = document.getElementById('cas107');
        if (cas107 && datos.comprasNetas !== undefined) {
            cas107.value = Math.round(datos.comprasNetas);
            formatearCampoNumerico(cas107);
        }

        if (typeof calcularTotales === 'function') {
            calcularTotales();
        }

        console.log('Datos SIRE cargados para período:', periodo);
    }
}

function formatearCampoNumerico(input) {
    if (!input) return;

    let valor = input.value.replace(/[^\d]/g, '');
    if (valor) {
        valor = parseInt(valor, 10);
        input.value = valor.toLocaleString('es-PE');
    }
}

// ========== FUNCIONES DE BANDEJA ==========

function toggleBandeja() {
    const dropdown = document.getElementById('bandejaDropdown');

    if (dropdown.classList.contains('active')) {
        cerrarBandeja();
    } else {
        dropdown.classList.add('active');
    }
}

function cerrarBandeja() {
    const dropdown = document.getElementById('bandejaDropdown');
    if (dropdown) dropdown.classList.remove('active');
}

function actualizarBandeja() {
    const bandejaBody = document.getElementById('bandejaBody');
    const badge = document.getElementById('badgeBandeja');
    const montoTotal = document.getElementById('bandejaMontoTotal');
    const itemsCount = document.getElementById('bandejaItemsCount');
    const btnPresentar = document.getElementById('btnBandejaPresentar');

    if (formulariosBandeja.length === 0) {
        bandejaBody.innerHTML = `
            <div class="bandeja-empty">
                <i class="fas fa-inbox"></i>
                <p>No hay formularios en la bandeja</p>
            </div>
        `;
        badge.textContent = '0';
        montoTotal.textContent = '0';
        itemsCount.textContent = '0';
        btnPresentar.disabled = true;
        return;
    }

    let html = '';
    let total = 0;

    formulariosBandeja.forEach((form, index) => {
        total += form.monto;
        const montoFormateado = form.monto > 0 ? `S/. ${formatearConComas(form.monto)}` : 'S/. 0.00';
        html += `
            <div class="bandeja-item">
                <div class="bandeja-item-left">
                    <input type="checkbox" class="bandeja-item-checkbox" checked>
                    <div class="bandeja-item-info">
                        <div class="bandeja-item-title">${form.nombre}</div>
                    </div>
                </div>
                <div class="bandeja-item-right">
                    <span class="bandeja-item-monto">${montoFormateado}</span>
                    <div class="bandeja-item-actions">
                        <button class="btn-bandeja-editar" onclick="editarFormularioBandeja(${index})" title="Editar">
                            <i class="fas fa-pencil-alt"></i>
                        </button>
                        <button class="btn-bandeja-eliminar" onclick="eliminarDeBandeja(${index})" title="Eliminar">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    bandejaBody.innerHTML = html;
    badge.textContent = formulariosBandeja.length.toString();
    montoTotal.textContent = formatearConComas(total);
    itemsCount.textContent = formulariosBandeja.length.toString();
    btnPresentar.disabled = false;
}

function agregarFormularioBandeja() {
    const periodo = document.getElementById('periodo').value;
    const tipoDeclaracion = document.getElementById('tipoDeclaracion').value;

    // IMPORTANTE: Usar las casillas 189 y 307 (Importe a Pagar) que son editables
    // No usar 188 y 324 (Total Deuda Tributaria) que son solo lectura
    const importeIGV = parsearNumero(document.getElementById('cas189')?.value || '0');
    const importeRenta = parsearNumero(document.getElementById('cas307')?.value || '0');
    const montoTotal = importeIGV + importeRenta;

    // Crear objeto formulario
    const formulario = {
        id: Date.now(),
        nombre: '0621 IGV Renta Mensual',
        periodo: periodo,
        tipo: tipoDeclaracion,
        sinMovimiento: esSinMovimiento,
        monto: montoTotal,
        datos: {
            cas100: document.getElementById('cas100')?.value || '',
            cas107: document.getElementById('cas107')?.value || '',
            cas301: document.getElementById('cas301')?.value || '',
            cas188: document.getElementById('cas188')?.value || '',
            cas189: document.getElementById('cas189')?.value || '',
            cas324: document.getElementById('cas324')?.value || '',
            cas307: document.getElementById('cas307')?.value || ''
        }
    };

    // Limpiar bandeja antes de agregar (solo puede haber 1 formulario a la vez en este simulador)
    formulariosBandeja = [formulario];

    actualizarBandeja();
    formularioAgregadoBandeja = true;
    pasosCompletados[2] = true;

    // Actualizar importe total
    document.getElementById('importeTotal').textContent = formatearConComas(montoTotal);

    // Guardar en localStorage para persistencia con Ctrl+F5
    localStorage.setItem('sunat_bandeja_datos', JSON.stringify(formulariosBandeja));
    guardarDatosFormulario();
}

// Agrega esto en cualquier parte de tu app.js (por ejemplo, al final)

function eliminarDeBandeja(index) {
    // 1. Preguntar confirmación para evitar borrados accidentales
    if (!confirm('¿Estás seguro de eliminar este formulario? Se perderán los datos ingresados.')) {
        return;
    }

    // 2. Eliminar el ítem específico de la lista
    formulariosBandeja.splice(index, 1);

    // 3. Verificar si la bandeja quedó vacía
    if (formulariosBandeja.length === 0) {
        // Cerrar el dropdown primero
        cerrarBandeja();

        // Limpiar formulario completo
        limpiarFormularioCompleto();

        // Resetear el badge de la bandeja (mostrar con 0)
        const badge = document.getElementById('badgeBandeja');
        if (badge) {
            badge.style.display = '';
            badge.textContent = '0';
        }

        // Resetear estados
        formularioAgregadoBandeja = false;
        pasosCompletados = { 1: true, 2: false, 3: false, 4: false };

        // Actualizar visualización de los pasos (tabs)
        document.querySelectorAll('.step-tab').forEach(tab => {
            tab.classList.remove('active', 'completed');
        });
        document.querySelector('.step-tab[data-step="1"]').classList.add('completed');
        document.querySelector('.step-tab[data-step="2"]').classList.add('active');

        // ========== CORRECCIÓN: IR AL PASO 2 (Complete) ==========
        irAPaso(2);

        // ========== CORRECCIÓN: IR A LA PESTAÑA INFORMACIÓN GENERAL ==========
        cambiarTab('info-general');

        // Limpiar datos guardados en localStorage
        localStorage.removeItem('sunat_formulario_datos');
        localStorage.removeItem('sunat_bandeja_datos');

        // Mostrar mensaje informativo
        mostrarMensajeExito('Formulario eliminado. Puede iniciar una nueva declaración.');

        // Mostrar modal de libros electrónicos después de un breve delay (como hace SUNAT)
        setTimeout(function () {
            mostrarModalLibrosElectronicos();
        }, 1500);

    } else {
        // Si aún quedan otros elementos, solo actualizamos la lista
        actualizarBandeja();
    }
}

// ========== MODAL SIN MOVIMIENTO (NUEVO) ==========
function mostrarModalSinMovimiento() {
    let modal = document.getElementById('modalSinMovimiento');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalSinMovimiento';
        modal.className = 'modal-overlay';
        // Estructura idéntica a los otros modales de SUNAT en tu app
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat">
                <div class="modal-header-info">
                    <span>Mensaje</span>
                    <button class="modal-close-x" onclick="cancelarSinMovimiento()">&times;</button>
                </div>
                <div class="modal-body-info">
                    <p style="text-align: justify;">
                        Estimado contribuyente, al seleccionar la opción SI en la casilla de 'Presenta declaración sin movimiento' se consignará importe cero en las casillas de la declaración correspondientes a los tributos declarados. De estar de acuerdo sírvase continuar con el registro de la información, caso contrario seleccione la opción NO en la referida casilla.
                    </p>
                </div>
                <div class="modal-footer-confirmacion">
                    <button class="btn-modal-aceptar" onclick="confirmarSinMovimiento()">Continuar</button>
                    <button class="btn-modal-no" onclick="cancelarSinMovimiento()">Cancelar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.add('active');
}

function cerrarModalSinMovimiento() {
    const modal = document.getElementById('modalSinMovimiento');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Acción al dar click en "Continuar"
function confirmarSinMovimiento() {
    cerrarModalSinMovimiento();
    aplicarSinMovimiento(true); // Aplicamos los cambios (ceros y bloqueo)
}

// Acción al dar click en "Cancelar"
function cancelarSinMovimiento() {
    cerrarModalSinMovimiento();
    // Regresamos el radio button a "NO"
    const radioNo = document.querySelector('input[name="sinMovimiento"][value="no"]');
    if (radioNo) radioNo.checked = true;
    aplicarSinMovimiento(false); // Desbloqueamos los campos
}

// Busca donde validas los campos (ej. dentro de agregarBandeja o validarPaso2)
function validarCamposConCeros() {
    // Si es sin movimiento, todo OK
    if (esSinMovimiento) return true;

    // Si NO es sin movimiento, pero el usuario puso 0, permitimos pasar
    const cas100 = document.getElementById('cas100');
    const cas107 = document.getElementById('cas107');

    // Validamos que NO estén vacíos, pero "0" es válido
    let valido = true;

    if (!cas100.value.trim()) {
        cas100.classList.add('invalid');
        valido = false;
    } else {
        cas100.classList.remove('invalid');
    }

    if (!cas107.value.trim()) {
        cas107.classList.add('invalid');
        valido = false;
    } else {
        cas107.classList.remove('invalid');
    }

    return valido;
}

// ========== NAVEGACIÓN ENTRE TABS (FUNCIONES AUXILIARES) ==========

// Ir de Renta hacia atrás (a IGV > Compras)
function irDeRentaACompras() {
    cambiarSubTab('igv');
    cambiarSubSubTab('compras');
}

// Ir de Determinación hacia atrás (a Detalle > Renta)
function irDeDeterminacionARenta() {
    cambiarTab('detalle');
    cambiarSubTab('renta');
}
// ========== FUNCIONES DE CONSTANCIA NPS - GUARDAR, IMPRIMIR, ENVIAR ==========

// Función para generar el contenido HTML de la Constancia NPS para impresión/PDF
function generarHTMLConstanciaNPS() {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toLocaleDateString('es-PE') + ' ' + fechaActual.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const npsNumero = document.getElementById('npsNumero')?.textContent || '0000000000000';
    const npsFechaLimite = document.getElementById('npsFechaLimite')?.textContent || '--/--/----';

    const npsDia1Fecha = document.getElementById('npsDia1Fecha')?.textContent || '--/--/----';
    const npsDia2Fecha = document.getElementById('npsDia2Fecha')?.textContent || '--/--/----';
    const npsDia3Fecha = document.getElementById('npsDia3Fecha')?.textContent || '--/--/----';

    const npsDia1Monto = document.getElementById('npsDia1Monto')?.textContent || 'S/ 0';
    const npsDia2Monto = document.getElementById('npsDia2Monto')?.textContent || 'S/ 0';
    const npsDia3Monto = document.getElementById('npsDia3Monto')?.textContent || 'S/ 0';

    const periodo = document.getElementById('periodo')?.value || '------';
    const periodoFormateado = periodo.replace('-', '');

    const ruc = datosUsuario?.ruc || '-----------';
    const razonSocial = datosUsuario?.razonSocial || '-----------------';

    return `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Constancia NPS - SUNAT</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            body {
                font-family: Arial, sans-serif;
                font-size: 11px;
                padding: 20px;
                background: white;
            }
            .header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: linear-gradient(135deg, #0d6ebd, #0a4a7c);
                color: white;
                padding: 10px 20px;
                margin-bottom: 15px;
            }
            .header h1 {
                font-size: 18px;
                font-weight: bold;
            }
            .header .fecha {
                font-size: 11px;
            }
            .info-box {
                border: 1px solid #333;
                padding: 15px;
                margin-bottom: 15px;
            }
            .nps-numero {
                font-size: 13px;
                margin-bottom: 10px;
            }
            .instruccion {
                margin-bottom: 15px;
            }
            table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 15px;
            }
            table th, table td {
                border: 1px solid #333;
                padding: 8px;
                text-align: center;
            }
            table th {
                background: #5ba4d4;
                color: white;
            }
            .bancos-info {
                border: 1px solid #333;
                padding: 10px;
                margin-bottom: 15px;
                font-size: 10px;
            }
            .importante {
                margin-top: 10px;
                font-weight: bold;
            }
            .tributos-table th {
                background: #5ba4d4;
                color: white;
            }
            .tributos-table .subheader th {
                background: #7ec8f0;
                color: #333;
                font-size: 10px;
            }
            .nps-footer {
                border: 1px solid #333;
                padding: 10px;
                margin-top: 15px;
                font-size: 10px;
            }
            .vigencia-info {
                border: 1px solid #333;
                padding: 10px;
                margin-bottom: 15px;
                font-size: 10px;
            }
            .datos-contribuyente {
                margin-top: 10px;
            }
            .datos-contribuyente p {
                margin: 3px 0;
            }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>Constancia NPS</h1>
            <div class="fecha">Fecha: ${fechaFormateada}</div>
        </div>
        
        <div class="info-box">
            <p class="nps-numero"><strong>Número de Pago SUNAT :</strong> ${npsNumero}</p>
            <p class="instruccion">Usted puede realizar el pago hasta el <strong>${npsFechaLimite}</strong>. Se muestra el importe a pagar, actualizado durante los 3 primeros días:</p>
            
            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th>DIA 1</th>
                        <th>DIA 2</th>
                        <th>DIA 3</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Fecha de Pago</td>
                        <td>${npsDia1Fecha}</td>
                        <td>${npsDia2Fecha}</td>
                        <td>${npsDia3Fecha}</td>
                    </tr>
                    <tr>
                        <td>Monto Proyectado</td>
                        <td>${npsDia1Monto}</td>
                        <td>${npsDia2Monto}</td>
                        <td>${npsDia3Monto}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="bancos-info">
            <p>Pague en cualquier oficina de los bancos de Scotiabank, Interbank, BBVA, BCP, Nación y Banbif. También está disponible el pago en los agentes BCP y agentes MultiRed del Banco de la Nación y en los portales web bancarios del Scotiabank y BCP.</p>
            <p class="importante">IMPORTANTE: El presente documento no es una constancia de pago.</p>
        </div>
        
        <table class="tributos-table">
            <thead>
                <tr>
                    <th>Período</th>
                    <th>Tributo</th>
                    <th>Tributo Asociado</th>
                    <th>Nro. Documento</th>
                    <th colspan="3">Pago</th>
                </tr>
                <tr class="subheader">
                    <th></th>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th>${npsDia1Fecha}</th>
                    <th>${npsDia2Fecha}</th>
                    <th>${npsDia3Fecha}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>${periodoFormateado}</td>
                    <td>3111-RENTA - REGIMEN ESPECIAL</td>
                    <td>-</td>
                    <td></td>
                    <td>${npsDia1Monto}</td>
                    <td>${npsDia2Monto}</td>
                    <td>${npsDia3Monto}</td>
                </tr>
            </tbody>
            <tfoot>
                <tr>
                    <td colspan="4"><strong>Total</strong></td>
                    <td>${npsDia1Monto}</td>
                    <td>${npsDia2Monto}</td>
                    <td>${npsDia3Monto}</td>
                </tr>
            </tfoot>
        </table>
        
        <div class="vigencia-info">
            <p>El NPS tendrá vigencia durante 15 días calendario o hasta que se emita la Orden de Pago.</p>
            <p>En el detalle sólo se muestra la deuda actualizada con sus intereses durante los 3 primeros días.</p>
            <p>La vigencia del NPS, no amplía el plazo de pago de la deuda, ni posterga la emisión de las órdenes de pago.</p>
            <p>Para pagar la Orden de Pago utilice el Formulario 1668-Pago de Valor.</p>
        </div>
        
        <div class="nps-footer">
            <div class="datos-contribuyente">
                <p><strong>RUC</strong> : ${ruc}</p>
                <p><strong>Nombre o Razón Social</strong> : ${razonSocial}</p>
            </div>
        </div>
    </body>
    </html>
    `;
}

// Función para generar HTML del modal de detalle (Resumen de Transacciones)
function generarHTMLResumenTransacciones() {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toLocaleDateString('es-PE') + ' ' + fechaActual.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const ruc = datosUsuario?.ruc || '-----------';
    const razonSocial = datosUsuario?.razonSocial || '-----------------';
    const periodo = document.getElementById('periodo')?.value || '------';
    const periodoFormateado = periodo.replace('-', '');
    const tipoDeclaracion = document.getElementById('tipoDeclaracion')?.value?.toUpperCase() || 'ORIGINAL';

    const igvDeuda = document.getElementById('cas188')?.value || '0';
    const rentaDeuda = document.getElementById('cas324')?.value || '0';
    const totalDeuda = parsearNumero(igvDeuda) + parsearNumero(rentaDeuda);

    // Obtener código de tributo y régimen del usuario
    const codigoTributo = datosUsuario?.codigoTributo || '3121';
    const regimenNombre = datosUsuario?.regimen || 'MYPE TRIBUTARIO';
    const tributoLabel = `${codigoTributo} RENTA - ${regimenNombre}`;

    return `
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Resumen de Transacciones - SUNAT</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            body {
                font-family: Arial, sans-serif;
                font-size: 12px;
                padding: 30px;
                background: white;
                position: relative;
            }
            .header-buttons {
                display: flex;
                gap: 10px;
                margin-bottom: 20px;
            }
            .btn {
                background: #1a5276;
                color: white;
                border: none;
                padding: 8px 15px;
                cursor: pointer;
                font-size: 11px;
            }
            fieldset {
                border: 1px solid #999;
                padding: 15px;
                margin-bottom: 20px;
            }
            legend {
                font-weight: bold;
                padding: 0 10px;
            }
            fieldset p {
                margin: 5px 0;
            }
            table {
                width: 100%;
                border-collapse: collapse;
            }
            table th, table td {
                border: 1px solid #ccc;
                padding: 10px;
                text-align: left;
            }
            table th {
                background: #f5f5f5;
            }
            tfoot td {
                font-weight: bold;
            }
            /* Marca de agua en gris */
            .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-35deg); font-size: 48px; font-weight: bold; color: rgba(100, 100, 100, 0.15); white-space: nowrap; pointer-events: none; z-index: 1000; letter-spacing: 3px; }
            .warning-banner { background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%); border: 2px solid #666; border-radius: 5px; padding: 10px 15px; margin-bottom: 15px; text-align: center; font-size: 11px; color: #444; font-weight: bold; }
            .footer-disclaimer { margin-top: 20px; font-size: 9px; color: #666; text-align: center; border-top: 1px dashed #999; padding-top: 10px; }
            @media print { 
                .watermark { color: rgba(100, 100, 100, 0.18) !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                .warning-banner { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            }
        </style>
    </head>
    <body>
        <div class="watermark">SIMULADOR - DOCUMENTO NO VÁLIDO</div>
        <div class="warning-banner">⚠️ DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS ⚠️</div>
        <fieldset>
            <legend>Datos de la Declaración</legend>
            <p><strong>RUC:</strong> ${ruc}</p>
            <p><strong>Nombre o Razón Social:</strong> ${razonSocial}</p>
            <p><strong>Período:</strong> ${periodoFormateado}</p>
            <p><strong>Semana:</strong> 0</p>
            <p><strong>Tipo de Declaración:</strong> ${tipoDeclaracion}</p>
        </fieldset>
        
        <fieldset>
            <legend>Detalle de Tributos</legend>
            <table>
                <thead>
                    <tr>
                        <th>Tributos</th>
                        <th>Total Deuda</th>
                        <th>Monto Pago</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1011 IGV - OPER. INT. - CTA. PROPIA</td>
                        <td>S/ ${igvDeuda}</td>
                        <td>S/ 0</td>
                    </tr>
                    <tr>
                        <td>${tributoLabel}</td>
                        <td>S/ ${rentaDeuda}</td>
                        <td>S/ 0</td>
                    </tr>
                </tbody>
                <tfoot>
                    <tr>
                        <td>Total a pagar</td>
                        <td>S/ ${formatearConComas(totalDeuda)}</td>
                        <td>S/ 0</td>
                    </tr>
                </tfoot>
            </table>
        </fieldset>
        <div class="footer-disclaimer">Este documento fue generado por un SIMULADOR con fines educativos y NO tiene validez legal ni tributaria.</div>
    </body>
    </html>
    `;
}

// ========== GUARDAR CONSTANCIA NPS COMO PDF ==========
function guardarConstanciaNPS() {
    const contenidoHTML = generarHTMLConstanciaNPS();

    // Crear un Blob con el HTML
    const blob = new Blob([contenidoHTML], { type: 'text/html' });

    // Crear URL temporal
    const url = URL.createObjectURL(blob);

    // Crear enlace de descarga
    const link = document.createElement('a');
    const npsNumero = document.getElementById('npsNumero')?.textContent || 'NPS';
    link.href = url;
    link.download = `Constancia_NPS_${npsNumero}.html`;

    // Ejecutar descarga
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Liberar URL
    URL.revokeObjectURL(url);
}

// ========== IMPRIMIR CONSTANCIA NPS ==========
function imprimirConstanciaNPS() {
    const contenidoHTML = generarHTMLConstanciaNPS();

    // Abrir ventana de impresión
    const ventanaImpresion = window.open('', '_blank', 'width=800,height=600');
    ventanaImpresion.document.write(contenidoHTML);
    ventanaImpresion.document.close();

    // Esperar a que cargue y luego imprimir
    ventanaImpresion.onload = function () {
        ventanaImpresion.print();
    };

    // Fallback si onload no funciona
    setTimeout(function () {
        ventanaImpresion.print();
    }, 500);
}

// ========== GUARDAR RESUMEN DE TRANSACCIONES ==========
function guardarResumenTransacciones() {
    const contenidoHTML = generarHTMLResumenTransacciones();

    const blob = new Blob([contenidoHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    const periodo = document.getElementById('periodo')?.value || 'periodo';
    link.href = url;
    link.download = `Resumen_Transacciones_${periodo}.php`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}

// ========== IMPRIMIR RESUMEN DE TRANSACCIONES ==========
function imprimirResumenTransacciones() {
    const contenidoHTML = generarHTMLResumenTransacciones();

    const ventanaImpresion = window.open('', '_blank', 'width=800,height=600');
    ventanaImpresion.document.write(contenidoHTML);
    ventanaImpresion.document.close();

    ventanaImpresion.onload = function () {
        ventanaImpresion.print();
    };

    setTimeout(function () {
        ventanaImpresion.print();
    }, 500);
}

// ========== ENVIAR POR CORREO ==========
function enviarConstanciaPorCorreo() {
    const npsNumero = document.getElementById('npsNumero')?.textContent || 'NPS';
    const periodo = document.getElementById('periodo')?.value || '';

    // Crear enlace mailto
    const asunto = encodeURIComponent(`Constancia NPS - ${npsNumero} - Período ${periodo}`);
    const cuerpo = encodeURIComponent(`Estimado(a),\n\nAdjunto la Constancia NPS número ${npsNumero} correspondiente al período ${periodo}.\n\nSaludos cordiales.`);

    window.location.href = `mailto:?subject=${asunto}&body=${cuerpo}`;
}

// ========== FUNCIONES UNIFICADAS PARA BOTONES ==========
function guardarConstancia() {
    // Detectar qué tab está activo
    const tabNPS = document.getElementById('constancia-nps');
    if (tabNPS && tabNPS.classList.contains('active')) {
        guardarConstanciaNPS();
    } else {
        guardarResumenTransacciones();
    }
}

function imprimirConstancia() {
    const tabNPS = document.getElementById('constancia-nps');
    if (tabNPS && tabNPS.classList.contains('active')) {
        imprimirConstanciaNPS();
    } else {
        imprimirResumenTransacciones();
    }
}

function enviarConstancia() {
    enviarConstanciaPorCorreo();
}

// ========== FUNCIONES PARA EL MODAL DE DETALLE ==========
function guardarModalDetalle() {
    guardarResumenTransacciones();
}

function imprimirModalDetalle() {
    imprimirResumenTransacciones();
}

function enviarModalDetalle() {
    enviarConstanciaPorCorreo();
}

// ========== VER CONSTANCIA - SIMPLIFICADO ========== 
function verConstancia() {
    // Datos básicos
    const numOrden = document.getElementById('resumenNumOrden')?.textContent || '----------';
    const fechaActual = new Date().toLocaleDateString('es-PE');
    const periodo = document.getElementById('periodo')?.value || '------';
    const tipoDecl = document.getElementById('tipoDeclaracion')?.value || 'original';

    /*
    // Identificación de la Transacción
    document.getElementById('constNumFormulario').textContent = '0621';
    document.getElementById('constNumOrden').textContent = numOrden;
    document.getElementById('constFechaPresentacion').textContent = fechaActual;
    */

    // Datos de la Declaración
    document.getElementById('constRuc').textContent = datosUsuario?.ruc || '-----------';
    document.getElementById('constRazonSocial').textContent = datosUsuario?.razonSocial || '-----------------';
    document.getElementById('constPeriodo').textContent = periodo.replace('-', '');
    document.getElementById('constTipoDeclaracion').textContent = tipoDecl.charAt(0).toUpperCase() + tipoDecl.slice(1);

    // Obtener código de tributo y régimen del usuario
    const codigoTributo = datosUsuario?.codigoTributo || '3121';
    const regimenNombre = datosUsuario?.regimen || 'MYPE TRIBUTARIO';
    const tributoLabel = `${codigoTributo} - RENTA - ${regimenNombre}`;

    // Actualizar etiquetas de tributo según régimen del usuario
    const constTributoLabel = document.getElementById('constTributoRentaLabel');
    const constTributoResumen = document.getElementById('constTributoRentaResumen');
    if (constTributoLabel) constTributoLabel.textContent = tributoLabel;
    if (constTributoResumen) constTributoResumen.textContent = tributoLabel;

    // Detalle de Tributos
    const igvDeuda = parsearNumero(document.getElementById('cas188')?.value || '0');
    const rentaDeuda = parsearNumero(document.getElementById('cas324')?.value || '0');
    const totalDeuda = igvDeuda + rentaDeuda;

    document.getElementById('constIgvDeuda').textContent = 'S/ ' + formatearConComas(igvDeuda);
    document.getElementById('constRentaDeuda').textContent = 'S/ ' + formatearConComas(rentaDeuda);
    document.getElementById('constTotalDeuda').innerHTML = '<strong>S/ ' + formatearConComas(totalDeuda) + '</strong>';

    // Resumen adicional
    document.getElementById('constPeriodoResumen').textContent = periodo.replace('-', '');
    document.getElementById('constRentaResumen').textContent = 'S/ ' + formatearConComas(rentaDeuda);

    // Mostrar modal
    document.getElementById('modalConstancia').classList.add('active');
}

// ========== FUNCIONES DEL MODAL CONSTANCIA ==========
function cerrarModalConstancia() {
    document.getElementById('modalConstancia').classList.remove('active');
}

function guardarConstanciaModal() {
    const periodo = document.getElementById('constPeriodo')?.textContent || 'periodo';
    const numOrden = document.getElementById('constNumOrden')?.textContent || '0000';
    const ruc = document.getElementById('constRuc')?.textContent || 'RUC';
    const razonSocial = document.getElementById('constRazonSocial')?.textContent || '';
    const fecha = document.getElementById('constFechaPresentacion')?.textContent || '';
    const tipoDecl = document.getElementById('constTipoDeclaracion')?.textContent || 'Original';
    const igvDeuda = document.getElementById('constIgvDeuda')?.textContent || 'S/ 0';
    const rentaDeuda = document.getElementById('constRentaDeuda')?.textContent || 'S/ 0';
    const totalDeuda = document.getElementById('constTotalDeuda')?.textContent || 'S/ 0';

    // Obtener régimen y código de tributo del usuario
    const usuarioStr = sessionStorage.getItem('sunat_usuario');
    const usuario = usuarioStr ? JSON.parse(usuarioStr) : null;
    const codigoTributo = usuario?.codigoTributo || '3121';
    const regimenNombre = usuario?.regimen || 'MYPE TRIBUTARIO';
    const tributoLabel = `${codigoTributo} - RENTA - ${regimenNombre}`;

    const contenido = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Constancia 0621 - Período ${periodo}</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 12px; padding: 20px; position: relative; }
                fieldset { border: 1px solid #ccc; padding: 15px; margin-bottom: 15px; }
                legend { font-weight: bold; padding: 0 10px; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background: #f5f5f5; }
                tfoot td { background: #fff3cd; font-weight: bold; }
                .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-35deg); font-size: 48px; font-weight: bold; color: rgba(100, 100, 100, 0.15); white-space: nowrap; pointer-events: none; z-index: 1000; }
                .warning-banner { background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%); border: 2px solid #666; border-radius: 5px; padding: 10px 15px; margin-bottom: 15px; text-align: center; font-size: 11px; color: #444; font-weight: bold; }
                @media print { .watermark { color: rgba(100, 100, 100, 0.18) !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } }
            </style>
        </head>
        <body>
            <div class="watermark">SIMULADOR - DOCUMENTO NO VÁLIDO</div>
            <div class="warning-banner">⚠️ DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS ⚠️</div>
            <fieldset>
                <legend>Identificación de la Transacción:</legend>
                <p><strong>Número de Formulario:</strong> 0621</p>
                <p><strong>Número de Orden:</strong> ${numOrden}</p>
                <p><strong>Fecha de presentación:</strong> ${fecha}</p>
            </fieldset>
            <fieldset>
                <legend>Datos de la Declaración:</legend>
                <p><strong>RUC:</strong> ${ruc}</p>
                <p><strong>Nombre o Razón Social:</strong> ${razonSocial}</p>
                <p><strong>Período:</strong> ${periodo}</p>
                <p><strong>Semana:</strong> 0</p>
                <p><strong>Tipo de Declaración:</strong> ${tipoDecl}</p>
            </fieldset>
            <fieldset>
                <legend>Detalle de Tributos:</legend>
                <table>
                    <thead>
                        <tr><th>Tributos</th><th>Total Deuda</th><th>Monto Pago</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>1011 - IGV - OPER. INT. - CTA. PROPIA</td><td>${igvDeuda}</td><td>S/ 0</td></tr>
                        <tr><td>${tributoLabel}</td><td>${rentaDeuda}</td><td>S/ 0</td></tr>
                    </tbody>
                    <tfoot>
                        <tr><td><strong>Total a pagar</strong></td><td>${totalDeuda}</td><td>S/ 0</td></tr>
                    </tfoot>
                </table>
            </fieldset>
            <div style="margin-top: 20px; font-size: 9px; color: #999; text-align: center; border-top: 1px dashed #ccc; padding-top: 10px;">
                Este documento fue generado por un SIMULADOR con fines educativos y NO tiene validez legal ni tributaria.
            </div>
        </body>
        </html>
    `;

    const blob = new Blob([contenido], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Constancia_0621_' + periodo + '.html';
    link.click();
    URL.revokeObjectURL(link.href);


}

function imprimirConstanciaModal() {
    const contenido = document.querySelector('.modal-body-constancia-simple').innerHTML;
    const ventana = window.open('', '_blank');
    ventana.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Constancia 0621</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 12px; padding: 20px; position: relative; }
                fieldset { border: 1px solid #ccc; padding: 15px; margin-bottom: 15px; }
                legend { font-weight: bold; padding: 0 10px; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background: #f5f5f5; }
                tfoot td { background: #fff3cd; font-weight: bold; }
                /* Marca de agua en gris */
                .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-35deg); font-size: 48px; font-weight: bold; color: rgba(100, 100, 100, 0.15); white-space: nowrap; pointer-events: none; z-index: 1000; letter-spacing: 3px; }
                .warning-banner { background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%); border: 2px solid #666; border-radius: 5px; padding: 10px 15px; margin-bottom: 15px; text-align: center; font-size: 11px; color: #444; font-weight: bold; }
                .footer-disclaimer { margin-top: 20px; font-size: 9px; color: #666; text-align: center; border-top: 1px dashed #999; padding-top: 10px; }
                @media print { 
                    .watermark { color: rgba(100, 100, 100, 0.18) !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    .warning-banner { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                }
            </style>
        </head>
        <body>
            <div class="watermark">SIMULADOR - DOCUMENTO NO VÁLIDO</div>
            <div class="warning-banner">⚠️ DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS ⚠️</div>
            ${contenido}
            <div class="footer-disclaimer">Este documento fue generado por un SIMULADOR con fines educativos y NO tiene validez legal ni tributaria.</div>
        </body>
        </html>
    `);
    ventana.document.close();
    ventana.print();
}

function enviarConstanciaModal() {
    const npsNumero = document.getElementById('constNumOrden')?.textContent || 'NPS';
    const periodo = document.getElementById('constPeriodo')?.textContent || '';

    const asunto = encodeURIComponent(`Constancia Formulario 0621 - Período ${periodo}`);
    const cuerpo = encodeURIComponent(`Estimado(a),\n\nAdjunto la Constancia del Formulario 0621 correspondiente al período ${periodo}.\n\nNúmero de Orden: ${npsNumero}\n\nSaludos cordiales.`);

    window.location.href = `mailto:?subject=${asunto}&body=${cuerpo}`;
}

function cerrarModalConstanciaNPS() {
    document.getElementById('modalConstanciaNPS').classList.remove('active');
}
// ========== PRESENTAR DESDE DROPDOWN DE BANDEJA ==========
function presentarDesdeDropdown() {
    // Cerrar el dropdown de la bandeja
    cerrarBandeja();

    if (formulariosBandeja.length === 0) {
        alert("No hay formularios en la bandeja para presentar.");
        return;
    }

    // Calcular deuda total
    const montoTotalPagar = formulariosBandeja.reduce((acc, form) => acc + parseFloat(form.monto || 0), 0);

    // Si el monto es 0 (Sin Movimiento o ceros manuales) -> directo a constancia (Paso 4)
    // No hay pago, por lo tanto no hay método de pago - Aplica tanto para MYPE como Régimen Especial
    if (montoTotalPagar === 0) {
        metodoPagoSeleccionado = null; // Sin método de pago porque no hay nada que pagar
        procesarDeclaracionSinPago(); // Función específica para declaración sin pago
    } else {
        // Si hay monto a pagar -> ir al Paso 3 (selección de método de pago)
        // Aplica tanto para MYPE como para Régimen Especial
        pasosCompletados[2] = true;
        irAPaso(3);
    }
}

// ========== EDITAR FORMULARIO DE LA BANDEJA ==========
function editarFormularioBandeja(index) {
    // Cerrar el dropdown
    cerrarBandeja();

    // Ir al paso 2 para editar
    irAPaso(2);
    cambiarTab('info-general');

    // Mostrar mensaje
    mostrarMensajeExito('Puede editar los datos del formulario. Recuerde agregar nuevamente a la bandeja cuando termine.');
}

// ========== AJUSTAR VISTA SEGÚN RÉGIMEN ==========
function ajustarVistaSegunRegimen() {
    const periodo = document.getElementById('periodo').value;

    // MODO EDUCATIVO: Siempre mostrar todas las opciones
    // independientemente del período seleccionado
    mostrarTodasLasOpciones();

    // Solo preseleccionar el régimen del usuario si hay período
    if (periodo) {
        const usuarioStr = sessionStorage.getItem('sunat_usuario');
        const usuario = usuarioStr ? JSON.parse(usuarioStr) : null;
        const regimenUsuario = usuario?.regimen || 'MYPE TRIBUTARIO';

        // Preseleccionar régimen según usuario (sin ocultar otros)
        preseleccionarRegimenSinOcultar(regimenUsuario);

        // Aplicar vista simplificada si es Régimen Especial sin SIRE
        const datosSire = sessionStorage.getItem('sire_traslado_621');
        if (regimenUsuario === 'REGIMEN ESPECIAL' && !datosSire) {
            aplicarVistaSimplificadaRER();
        } else {
            aplicarVistaCompletaRER();
        }
    }
}

// ========== VISTA SIMPLIFICADA PARA RÉGIMEN ESPECIAL SIN SIRE ==========
// Muestra Ventas y Compras JUNTAS en una sola vista (sin sub-sub-tabs separados)
function aplicarVistaSimplificadaRER() {
    // 1. Ocultar los sub-sub-tabs (Ventas / Compras / Reporte de inconsistencias)
    const subSubTabs = document.querySelector('#subtab-igv .sub-sub-tabs');
    if (subSubTabs) subSubTabs.style.display = 'none';

    // 2. Mostrar AMBOS contenidos (Ventas y Compras) al mismo tiempo
    const ventasContent = document.getElementById('subsubtab-ventas');
    const comprasContent = document.getElementById('subsubtab-compras');
    const reporteContent = document.getElementById('subsubtab-reporte');

    if (ventasContent) {
        ventasContent.style.display = 'block';
        ventasContent.classList.add('active');
    }
    if (comprasContent) {
        comprasContent.style.display = 'block';
        comprasContent.classList.add('active');
    }
    // Ocultar reporte de inconsistencias
    if (reporteContent) {
        reporteContent.style.display = 'none';
        reporteContent.classList.remove('active');
    }

    // 3. Ocultar los botones de navegación DENTRO de Ventas y Compras
    //    (Anterior/Siguiente entre sub-sub-tabs)
    if (ventasContent) {
        const navBtnsVentas = ventasContent.querySelector('.nav-buttons');
        if (navBtnsVentas) navBtnsVentas.style.display = 'none';
    }
    if (comprasContent) {
        const navBtnsCompras = comprasContent.querySelector('.nav-buttons');
        if (navBtnsCompras) navBtnsCompras.style.display = 'none';
    }

    // 4. Ocultar el sub-tab IVAP (no aplica para simplificada)
    const ivapTab = document.querySelector('.sub-tab[data-subtab="ivap"]');
    if (ivapTab) ivapTab.style.display = 'none';

    // 5. VENTAS: Ocultar TODAS las filas primero, luego mostrar solo las necesarias
    if (ventasContent) {
        const filasVentas = ventasContent.querySelectorAll('.casilla-row');
        filasVentas.forEach(row => row.style.display = 'none');

        // Mostrar solo: 100, 101, 131 (Total Ventas)
        mostrarFilaCasilla('cas100');
        mostrarFilaCasilla('cas101');
        mostrarFilaCasilla('cas131'); // Total Ventas
    }

    // 6. COMPRAS: Ocultar TODAS las filas primero, luego mostrar solo las necesarias
    if (comprasContent) {
        const filasCompras = comprasContent.querySelectorAll('.casilla-row');
        filasCompras.forEach(row => row.style.display = 'none');

        // Mostrar solo: 107, 108, 156, 157, 178 (Total Compras)
        mostrarFilaCasilla('cas107');
        mostrarFilaCasilla('cas108');
        mostrarFilaCasilla('cas156');
        mostrarFilaCasilla('cas157');
        mostrarFilaCasilla('cas178'); // Total Compras
    }

    // 7. Agregar etiquetas de sección "Ventas" y "Compras" si no existen
    if (ventasContent && !document.getElementById('label-seccion-ventas')) {
        const labelVentas = document.createElement('div');
        labelVentas.id = 'label-seccion-ventas';
        labelVentas.className = 'seccion-label-simplificada';
        labelVentas.innerHTML = '<span>Ventas</span>';
        labelVentas.style.cssText = 'padding: 8px 15px; font-size: 14px; font-weight: bold; color: #666; border-bottom: 2px solid #ddd; margin-bottom: 15px;';
        ventasContent.insertBefore(labelVentas, ventasContent.firstChild);
    }
    if (comprasContent && !document.getElementById('label-seccion-compras')) {
        const labelCompras = document.createElement('div');
        labelCompras.id = 'label-seccion-compras';
        labelCompras.className = 'seccion-label-simplificada';
        labelCompras.innerHTML = '<span>Compras</span>';
        labelCompras.style.cssText = 'padding: 8px 15px; font-size: 14px; font-weight: bold; color: #666; border-bottom: 2px solid #ddd; margin-bottom: 15px; margin-top: 30px;';
        comprasContent.insertBefore(labelCompras, comprasContent.firstChild);
    }

    // 8. Agregar botones Anterior/Siguiente al final de la vista combinada
    if (comprasContent && !document.getElementById('nav-buttons-simplificada')) {
        const navButtons = document.createElement('div');
        navButtons.id = 'nav-buttons-simplificada';
        navButtons.className = 'nav-buttons';
        navButtons.innerHTML = `
            <button class="btn-nav" onclick="cambiarTab('info-general')">
                <i class="fas fa-chevron-left"></i> Anterior
            </button>
            <button class="btn-nav primary" onclick="cambiarSubTab('renta')">
                Siguiente <i class="fas fa-chevron-right"></i>
            </button>
        `;
        comprasContent.appendChild(navButtons);
    }

    console.log('Vista simplificada RER aplicada (Ventas + Compras juntas, sin SIRE, campos específicos)');
}

// ========== VISTA COMPLETA (CUANDO SIRE FUE PRESENTADO) ==========
function aplicarVistaCompletaRER() {
    // 1. Restaurar sub-sub-tabs
    const subSubTabs = document.querySelector('#subtab-igv .sub-sub-tabs');
    if (subSubTabs) subSubTabs.style.display = '';

    // 2. Restaurar comportamiento normal de sub-sub-tabs (solo uno visible)
    const ventasContent = document.getElementById('subsubtab-ventas');
    const comprasContent = document.getElementById('subsubtab-compras');
    const reporteContent = document.getElementById('subsubtab-reporte');

    // Solo ventas activo por defecto
    if (ventasContent) {
        ventasContent.style.display = '';
        ventasContent.classList.add('active');
    }
    if (comprasContent) {
        comprasContent.style.display = '';
        comprasContent.classList.remove('active');
    }
    if (reporteContent) {
        reporteContent.style.display = '';
        reporteContent.classList.remove('active');
    }

    // 3. Restaurar botones de navegación internos
    if (ventasContent) {
        const navBtnsVentas = ventasContent.querySelector('.nav-buttons');
        if (navBtnsVentas) navBtnsVentas.style.display = '';
    }
    if (comprasContent) {
        const navBtnsCompras = comprasContent.querySelector('.nav-buttons');
        if (navBtnsCompras) navBtnsCompras.style.display = '';
    }

    // 4. Restaurar sub-tab IVAP
    const ivapTab = document.querySelector('.sub-tab[data-subtab="ivap"]');
    if (ivapTab) ivapTab.style.display = '';

    // 5. Restaurar TODAS las filas de Ventas y Compras
    if (ventasContent) {
        const filasVentas = ventasContent.querySelectorAll('.casilla-row');
        filasVentas.forEach(row => row.style.display = '');

        // Mantener ocultas las que vienen ocultas por defecto (ventas no gravadas, etc)
        // Esto podría requerir lógica más compleja, pero por ahora restauramos y luego ocultamos las específicas si es necesario
        // O mejor, invocar una función de reset si existiera. Como no existe, confiamos en el estado inicial
        // o llamamos a mostrarTodasLasOpciones() si fuera apropiado, pero eso es para selects.

        // Estrategia: Restaurar todas y luego ocultar las que sabemos que vienen ocultas
        // Las filas: casilla127-row, casilla110-row, etc.
        const ocultasPorDefecto = ['casilla110-row', 'casilla116-row', 'casilla119-row', 'casilla173-row'];
        ocultasPorDefecto.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
        });
    }

    if (comprasContent) {
        const filasCompras = comprasContent.querySelectorAll('.casilla-row');
        filasCompras.forEach(row => {
            // Restaurar display excepto si es una de las ocultas por defecto
            if (!row.id || !['casilla110-row', 'casilla116-row', 'casilla119-row', 'casilla173-row'].includes(row.id)) {
                row.style.display = '';
            }
        });
    }

    // 7. Eliminar etiquetas y botones de la vista simplificada
    const labelVentas = document.getElementById('label-seccion-ventas');
    if (labelVentas) labelVentas.remove();
    const labelCompras = document.getElementById('label-seccion-compras');
    if (labelCompras) labelCompras.remove();
    const navSimplificada = document.getElementById('nav-buttons-simplificada');
    if (navSimplificada) navSimplificada.remove();
}

// ========== HELPERS PARA OCULTAR/MOSTRAR FILAS DE CASILLAS ==========
function ocultarFilaCasilla(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        const row = input.closest('.casilla-row');
        if (row) row.style.display = 'none';
    }
}

function mostrarFilaCasilla(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        const row = input.closest('.casilla-row');
        if (row) {
            row.style.display = ''; // Restaurar display original (flex)
        }
    }
}


// Nueva función: Preseleccionar régimen sin ocultar otras opciones (MODO EDUCATIVO)
function preseleccionarRegimenSinOcultar(regimenUsuario) {
    const regimenGeneral = document.querySelector('input[name="regimenRenta"][value="general"]');
    const regimenEspecial = document.querySelector('input[name="regimenRenta"][value="especial"]');
    const regimenMype = document.querySelector('input[name="regimenRenta"][value="mype"]');

    // Seleccionar el régimen según el usuario logueado (sin ocultar otros)
    if (regimenUsuario === 'REGIMEN ESPECIAL' && regimenEspecial) {
        regimenEspecial.checked = true;
    } else if (regimenUsuario === 'REGIMEN GENERAL' && regimenGeneral) {
        regimenGeneral.checked = true;
    } else if (regimenMype) {
        regimenMype.checked = true;
    }

    // Marcar IGV cuenta propia y Tasa 18% por defecto
    const igvCuentaPropia = document.querySelector('input[name="igvCuentaPropia"]');
    const igvTasa18 = document.querySelector('input[name="igvTasa18"]');
    if (igvCuentaPropia) igvCuentaPropia.checked = true;
    if (igvTasa18) igvTasa18.checked = true;

    // Configurar el porcentaje de renta según el régimen del usuario
    configurarPorcentajeRentaSegunRegimen();
}

// Mostrar todas las opciones (vista inicial)
function mostrarTodasLasOpciones() {
    // Mostrar todos los checkboxes de IGV
    document.querySelectorAll('input[name="igvCuentaPropia"], input[name="igvTasa18"], input[name="igvTasa10"], input[name="igvEstabilidad"]').forEach(input => {
        if (input && input.closest('.checkbox-item')) {
            input.closest('.checkbox-item').style.display = 'flex';
        }
    });

    // Mostrar IVAP
    const ivapCheckbox = document.querySelector('input[name="ivap"]');
    if (ivapCheckbox && ivapCheckbox.closest('.checkbox-item')) {
        ivapCheckbox.closest('.checkbox-item').style.display = 'flex';
    }

    // Mostrar sección IVAP
    const labels = document.querySelectorAll('.subsection-label');
    labels.forEach(label => {
        if (label.textContent.includes('arroz Pilado')) {
            label.style.display = 'block';
            if (label.nextElementSibling) {
                label.nextElementSibling.style.display = 'block';
            }
        }
    });

    // Mostrar todos los regímenes de renta
    document.querySelectorAll('input[name="regimenRenta"]').forEach(input => {
        if (input && input.closest('.radio-item')) {
            input.closest('.radio-item').style.display = 'flex';
        }
    });

    // Mostrar pregunta de ventas no gravadas
    const ventasNoGravadas = document.querySelector('input[name="ventasNoGravadas"]');
    if (ventasNoGravadas) {
        const container = ventasNoGravadas.closest('div[style*="margin-top"]');
        if (container) {
            container.style.display = 'block';
        }
    }
}

// Mostrar solo opciones básicas (después de seleccionar período)
// Ahora acepta el régimen del usuario para preseleccionarlo
function mostrarOpcionesBasicas(regimenUsuario) {
    // IGV - Solo mostrar las 3 básicas
    const igvCuentaPropia = document.querySelector('input[name="igvCuentaPropia"]');
    const igvTasa18 = document.querySelector('input[name="igvTasa18"]');
    const igvTasa10 = document.querySelector('input[name="igvTasa10"]');
    const igvEstabilidad = document.querySelector('input[name="igvEstabilidad"]');

    if (igvCuentaPropia) {
        igvCuentaPropia.checked = true;
        igvCuentaPropia.closest('.checkbox-item').style.display = 'flex';
    }
    if (igvTasa18) {
        igvTasa18.checked = true;
        igvTasa18.closest('.checkbox-item').style.display = 'flex';
    }
    if (igvTasa10) {
        igvTasa10.checked = false;
        igvTasa10.closest('.checkbox-item').style.display = 'flex';
    }

    // Ocultar "Con convenio de estabilidad"
    if (igvEstabilidad) {
        igvEstabilidad.closest('.checkbox-item').style.display = 'none';
    }

    // Ocultar toda la sección IVAP
    const labels = document.querySelectorAll('.subsection-label');
    labels.forEach(label => {
        if (label.textContent.includes('arroz Pilado')) {
            label.style.display = 'none';
            if (label.nextElementSibling) {
                label.nextElementSibling.style.display = 'none';
            }
        }
    });

    // Renta - Solo mostrar las 3 básicas
    const regimenGeneral = document.querySelector('input[name="regimenRenta"][value="general"]');
    const regimenEspecial = document.querySelector('input[name="regimenRenta"][value="especial"]');
    const regimenMype = document.querySelector('input[name="regimenRenta"][value="mype"]');
    const regimenAmazonia = document.querySelector('input[name="regimenRenta"][value="amazonia"]');
    const regimenEstabilidad = document.querySelector('input[name="regimenRenta"][value="estabilidad"]');
    const regimenAgrario = document.querySelector('input[name="regimenRenta"][value="agrario"]');
    const regimenAcuicultura = document.querySelector('input[name="regimenRenta"][value="acuicultura"]');

    // Mostrar solo Régimen General, Especial y MYPE
    if (regimenGeneral) regimenGeneral.closest('.radio-item').style.display = 'flex';
    if (regimenEspecial) regimenEspecial.closest('.radio-item').style.display = 'flex';
    if (regimenMype) regimenMype.closest('.radio-item').style.display = 'flex';

    // Seleccionar el régimen según el usuario logueado
    if (regimenUsuario === 'REGIMEN ESPECIAL' && regimenEspecial) {
        regimenEspecial.checked = true;
        if (regimenMype) regimenMype.checked = false;
        if (regimenGeneral) regimenGeneral.checked = false;
    } else if (regimenUsuario === 'REGIMEN GENERAL' && regimenGeneral) {
        regimenGeneral.checked = true;
        if (regimenMype) regimenMype.checked = false;
        if (regimenEspecial) regimenEspecial.checked = false;
    } else if (regimenMype) {
        // MYPE por defecto
        regimenMype.checked = true;
        if (regimenEspecial) regimenEspecial.checked = false;
        if (regimenGeneral) regimenGeneral.checked = false;
    }

    // Ocultar los demás regímenes
    if (regimenAmazonia) regimenAmazonia.closest('.radio-item').style.display = 'none';
    if (regimenEstabilidad) regimenEstabilidad.closest('.radio-item').style.display = 'none';
    if (regimenAgrario) regimenAgrario.closest('.radio-item').style.display = 'none';
    if (regimenAcuicultura) regimenAcuicultura.closest('.radio-item').style.display = 'none';

    // Ocultar pregunta de ventas no gravadas
    const ventasNoGravadas = document.querySelector('input[name="ventasNoGravadas"]');
    if (ventasNoGravadas) {
        const container = ventasNoGravadas.closest('div[style*="margin-top"]');
        if (container) {
            container.style.display = 'none';
        }
    }

    // Configurar el porcentaje de renta (cas315) según el régimen del usuario
    configurarPorcentajeRentaSegunRegimen();
}

// ========== TOGGLE PREGUNTAS TASA ESPECIAL 10% ==========
function togglePreguntasTasa10() {
    const checkbox = document.getElementById('igvTasa10');
    const preguntasDiv = document.getElementById('preguntasTasa10');
    const checkTasa18 = document.querySelector('input[name="igvTasa18"]');

    if (checkbox && preguntasDiv) {
        if (checkbox.checked) {
            preguntasDiv.style.display = 'block';
            // Desmarcar tasa 18% si se marca tasa 10% (son excluyentes)
            if (checkTasa18) {
                checkTasa18.checked = false;
            }
            // Mostrar indicador visual de tasa activa
            mostrarIndicadorTasaIGV(10);
        } else {
            preguntasDiv.style.display = 'none';
            // Limpiar respuestas al desmarcar
            document.querySelectorAll('input[name^="pregunta"][name$="Tasa10"]').forEach(input => {
                input.checked = false;
            });
            // Si se desmarca tasa 10%, marcar tasa 18% por defecto
            if (checkTasa18 && !checkTasa18.checked) {
                checkTasa18.checked = true;
            }
            mostrarIndicadorTasaIGV(18);
        }
        // Recalcular totales con la nueva tasa
        calcularTotales();
    }
}

// ========== EVENTO PARA CAMBIO DE TASA 18% ==========
function onChangeTasa18() {
    const checkTasa18 = document.querySelector('input[name="igvTasa18"]');
    const checkTasa10 = document.getElementById('igvTasa10');
    const preguntasDiv = document.getElementById('preguntasTasa10');

    if (checkTasa18 && checkTasa18.checked) {
        // Desmarcar tasa 10% si se marca tasa 18%
        if (checkTasa10) {
            checkTasa10.checked = false;
        }
        // Ocultar preguntas de tasa 10%
        if (preguntasDiv) {
            preguntasDiv.style.display = 'none';
        }
        // Limpiar respuestas
        document.querySelectorAll('input[name^="pregunta"][name$="Tasa10"]').forEach(input => {
            input.checked = false;
        });
        mostrarIndicadorTasaIGV(18);
    }
    // Recalcular totales
    calcularTotales();
}

// ========== MOSTRAR INDICADOR VISUAL DE TASA IGV ACTIVA ==========
function mostrarIndicadorTasaIGV(tasa) {
    // Crear o actualizar indicador de tasa
    let indicador = document.getElementById('indicadorTasaIGV');
    if (!indicador) {
        indicador = document.createElement('div');
        indicador.id = 'indicadorTasaIGV';
        indicador.style.cssText = 'position: fixed; bottom: 20px; right: 20px; padding: 10px 20px; border-radius: 8px; font-weight: bold; z-index: 9999; box-shadow: 0 2px 10px rgba(0,0,0,0.2);';
        document.body.appendChild(indicador);
    }

    if (tasa === 10) {
        indicador.style.backgroundColor = '#4caf50';
        indicador.style.color = 'white';
        indicador.innerHTML = '<i class="fas fa-percent"></i> Tasa IGV: 10%';
    } else {
        indicador.style.backgroundColor = '#2196f3';
        indicador.style.color = 'white';
        indicador.innerHTML = '<i class="fas fa-percent"></i> Tasa IGV: 18%';
    }

    // Ocultar después de 3 segundos
    setTimeout(() => {
        indicador.style.transition = 'opacity 0.5s';
        indicador.style.opacity = '0';
        setTimeout(() => {
            if (indicador.parentNode) {
                indicador.parentNode.removeChild(indicador);
            }
        }, 500);
    }, 3000);
}

// ========== MODAL ASISTENTE CASILLA 171 - PERCEPCIONES DEL PERÍODO ==========
// Variables para almacenar datos de percepciones
// ========== MODAL ASISTENTE CASILLA 171 - PERCEPCIONES DEL PERÍODO ==========
// Variables para almacenar datos de percepciones
let datosPercepcionesImportadas = [];
let totalPercepcionesCas684 = 0;
let totalPercepcionesCas685 = 0;

// Abrir modal del asistente de la casilla 171
function abrirModalCasilla171() {
    const modal = document.getElementById('modalCasilla171');
    if (modal) {
        // Cargar valores actuales si existen
        const cas684 = document.getElementById('cas684');
        const cas685 = document.getElementById('cas685');

        if (cas684) {
            cas684.value = totalPercepcionesCas684 > 0 ? formatearConComas(totalPercepcionesCas684) : '';
        }
        if (cas685) {
            cas685.value = totalPercepcionesCas685 > 0 ? formatearConComas(totalPercepcionesCas685) : '';
        }

        modal.classList.add('active');

        // Enfocar el primer input
        setTimeout(() => {
            if (cas684) cas684.focus();
        }, 100);
    }
}

// Cerrar modal del asistente de la casilla 171
function cerrarModalCasilla171() {
    const modal = document.getElementById('modalCasilla171');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Aceptar y guardar valores del modal de casilla 171
function aceptarModalCasilla171() {
    const cas684Input = document.getElementById('cas684');
    const cas685Input = document.getElementById('cas685');
    const cas171Input = document.getElementById('cas171');

    // Obtener valores
    const valorCas684 = parsearNumero(cas684Input?.value || '0');
    const valorCas685 = parsearNumero(cas685Input?.value || '0');

    // Guardar en variables globales
    totalPercepcionesCas684 = valorCas684;
    totalPercepcionesCas685 = valorCas685;

    // Si se usa casilla 685, casilla 684 debe ser 0 (según SUNAT)
    let valorFinalCas171 = 0;
    if (valorCas685 > 0) {
        valorFinalCas171 = valorCas685;
        totalPercepcionesCas684 = 0;
        if (cas684Input) cas684Input.value = '';
    } else {
        valorFinalCas171 = valorCas684;
    }

    // Actualizar casilla 171
    if (cas171Input) {
        cas171Input.value = valorFinalCas171 > 0 ? formatearConComas(valorFinalCas171) : '';
    }

    // Recalcular determinación de deuda
    calcularTotales();
    guardarDatosFormulario();

    // Cerrar modal
    cerrarModalCasilla171();
}

// ========== MODAL IMPORTACIÓN PERCEPCIONES ==========
// Abrir modal de importación
function abrirModalImportacion() {
    const modal = document.getElementById('modalImportacionPercepciones');
    if (modal) {
        modal.classList.add('active');

        // Esperar a que el modal esté visible antes de resetear
        setTimeout(() => {
            // Resetear formulario
            const rutaInput = document.getElementById('rutaArchivoImportar');
            if (rutaInput) rutaInput.value = '';

            // Resetear file input para permitir cargar el mismo archivo
            const fileInput = document.getElementById('fileInputPercepciones');
            if (fileInput) fileInput.value = '';

            const cargados = document.getElementById('registrosCargados');
            if (cargados) {
                cargados.textContent = '0';
                console.log('Contador cargados reseteado a 0');
            } else {
                console.error('No se encontró elemento registrosCargados al abrir modal');
            }

            const rechazados = document.getElementById('registrosRechazados');
            if (rechazados) {
                rechazados.textContent = '0';
                console.log('Contador rechazados reseteado a 0');
            } else {
                console.error('No se encontró elemento registrosRechazados al abrir modal');
            }

            const tbody = document.getElementById('tbodyRechazados');
            if (tbody) {
                tbody.innerHTML = '';
                console.log('Tabla de rechazados limpiada');
            }

            datosPercepcionesImportadas = [];
            window.totalImporteImportado = 0;
        }, 50);
    }
}

// Cerrar modal de importación
function cerrarModalImportacion() {
    const modal = document.getElementById('modalImportacionPercepciones');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Examinar archivo
function examinarArchivo() {
    const fileInput = document.getElementById('fileInputPercepciones');
    if (fileInput) {
        fileInput.click();
    }
}

// Archivo seleccionado
function archivoSeleccionado(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        document.getElementById('rutaArchivoImportar').value = file.name;
        // Importar automáticamente después de seleccionar el archivo
        importarArchivoPercepciones();
    }
}

// Importar archivo de percepciones
function importarArchivoPercepciones() {
    console.log('=== INICIO importarArchivoPercepciones ===');
    const fileInput = document.getElementById('fileInputPercepciones');
    console.log('fileInput:', fileInput);

    if (!fileInput || !fileInput.files || !fileInput.files[0]) {
        console.error('No se seleccionó archivo');
        mostrarMensajeError('Debe seleccionar un archivo para importar.');
        return;
    }

    const file = fileInput.files[0];
    console.log('Archivo seleccionado:', file.name, 'Tamaño:', file.size, 'bytes');

    const reader = new FileReader();

    reader.onload = function (e) {
        console.log('Archivo leído correctamente. Longitud del contenido:', e.target.result.length);
        const contenido = e.target.result;
        console.log('Primeros 100 caracteres:', contenido.substring(0, 100));
        procesarArchivoPercepciones(contenido);
    };

    reader.onerror = function (error) {
        console.error('Error al leer archivo:', error);
        mostrarMensajeError('Error al leer el archivo.');
    };

    console.log('Iniciando lectura del archivo...');
    reader.readAsText(file);
}

// Procesar archivo de percepciones
function procesarArchivoPercepciones(contenido) {
    console.log('=== INICIO procesarArchivoPercepciones ===');
    console.log('Longitud del contenido recibido:', contenido.length);

    // Limpiar datos anteriores
    datosPercepcionesImportadas = [];

    // Limpiar caracteres \r que pueden causar problemas
    const lineas = contenido.replace(/\r/g, '').split('\n').filter(linea => linea.trim() !== '');
    console.log('Número de líneas después de limpiar:', lineas.length);

    const tipoArchivo = document.querySelector('input[name="tipoArchivo"]:checked')?.value || 'comprobante';
    console.log('Tipo de archivo seleccionado:', tipoArchivo);

    let registrosCargados = 0;
    let registrosRechazados = 0;
    const rechazados = [];
    let totalImporte = 0;

    lineas.forEach((linea, index) => {
        const campos = linea.split('|');

        let esValido = true;
        let motivoRechazo = '';

        if (tipoArchivo === 'comprobante') {
            // Comprobante de percepción: mínimo 5 campos
            if (campos.length < 5) {
                esValido = false;
                motivoRechazo = 'Estructura incorrecta. Se esperan al menos 5 campos.';
            } else {
                const ruc = campos[0]?.trim();
                const serie = campos[1]?.trim();
                const numero = campos[2]?.trim();
                const fecha = campos[3]?.trim();
                const importe = parseFloat(campos[4]?.trim()?.replace(',', '.')) || 0;

                // Validar RUC (11 dígitos)
                if (!/^\d{11}$/.test(ruc)) {
                    esValido = false;
                    motivoRechazo = 'RUC inválido. Debe tener 11 dígitos.';
                }
                // Validar serie
                else if (!serie || serie.length < 1) {
                    esValido = false;
                    motivoRechazo = 'Serie inválida.';
                }
                // Validar número
                else if (!numero || isNaN(parseInt(numero))) {
                    esValido = false;
                    motivoRechazo = 'Número de comprobante inválido.';
                }
                // Validar importe
                else if (importe <= 0) {
                    esValido = false;
                    motivoRechazo = 'Importe debe ser mayor a cero.';
                }

                if (esValido) {
                    totalImporte += importe;
                    datosPercepcionesImportadas.push({
                        ruc,
                        serie,
                        numero,
                        fecha,
                        importe
                    });
                }
            }
        } else {
            // Comprobante de pago: mínimo 6 campos
            if (campos.length < 6) {
                esValido = false;
                motivoRechazo = 'Estructura incorrecta. Se esperan al menos 6 campos.';
            } else {
                const tipo = campos[0]?.trim();
                const serie = campos[1]?.trim();
                const numero = campos[2]?.trim();
                const fecha = campos[3]?.trim();
                const rucProveedor = campos[4]?.trim();
                const importe = parseFloat(campos[5]?.trim()?.replace(',', '.')) || 0;

                if (!/^\d{2}$/.test(tipo)) {
                    esValido = false;
                    motivoRechazo = 'Tipo de documento inválido.';
                }
                else if (!/^\d{11}$/.test(rucProveedor)) {
                    esValido = false;
                    motivoRechazo = 'RUC del proveedor inválido.';
                }
                else if (importe <= 0) {
                    esValido = false;
                    motivoRechazo = 'Importe debe ser mayor a cero.';
                }

                if (esValido) {
                    totalImporte += importe;
                    datosPercepcionesImportadas.push({
                        tipo,
                        serie,
                        numero,
                        fecha,
                        rucProveedor,
                        importe
                    });
                }
            }
        }

        if (esValido) {
            registrosCargados++;
        } else {
            registrosRechazados++;
            rechazados.push({
                fila: index + 1,
                detalle: motivoRechazo
            });
        }
    });

    console.log('Procesamiento completado:', {
        registrosCargados,
        registrosRechazados,
        totalImporte,
        totalLineas: lineas.length
    });

    // Usar setTimeout para asegurar que el DOM esté completamente listo
    setTimeout(() => {
        // Actualizar contadores en la UI con verificación y forzado
        const elementoCargados = document.getElementById('registrosCargados');
        const elementoRechazados = document.getElementById('registrosRechazados');

        if (elementoCargados) {
            elementoCargados.textContent = String(registrosCargados);
            console.log('Contador cargados actualizado a:', registrosCargados);
        } else {
            console.error('Elemento registrosCargados no encontrado');
        }

        if (elementoRechazados) {
            elementoRechazados.textContent = String(registrosRechazados);
            console.log('Contador rechazados actualizado a:', registrosRechazados);
        } else {
            console.error('Elemento registrosRechazados no encontrado');
        }

        // Llenar tabla de rechazados
        const tbody = document.getElementById('tbodyRechazados');
        if (tbody) {
            tbody.innerHTML = '';

            if (rechazados.length > 0) {
                rechazados.forEach(item => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${item.fila}</td>
                        <td>${item.detalle}</td>
                    `;
                    tbody.appendChild(tr);
                });
                console.log('Tabla de rechazados actualizada con', rechazados.length, 'registros');
            }
        } else {
            console.error('Elemento tbodyRechazados no encontrado');
        }

        // Solo mostrar mensaje de error si no hay registros válidos
        if (registrosCargados === 0 && registrosRechazados === 0) {
            mostrarMensajeError('No se encontraron registros válidos en el archivo.');
        }
    }, 100);

    // Guardar total para usar al guardar (esto se hace inmediatamente)
    window.totalImporteImportado = totalImporte;
}

// Guardar importación
function guardarImportacion() {
    const tipoArchivo = document.querySelector('input[name="tipoArchivo"]:checked')?.value || 'comprobante';
    const totalImporte = window.totalImporteImportado || 0;

    if (totalImporte <= 0 && datosPercepcionesImportadas.length === 0) {
        mostrarMensajeError('No hay datos para guardar. Importe un archivo primero.');
        return;
    }

    const cas684Input = document.getElementById('cas684');
    const cas685Input = document.getElementById('cas685');

    // Actualizar casilla según tipo de archivo seleccionado
    if (tipoArchivo === 'comprobantePago') {
        // Comprobante de pago es el comprobante de percepción → Casilla 685
        totalPercepcionesCas685 = totalImporte;
        totalPercepcionesCas684 = 0;
        if (cas685Input) {
            cas685Input.value = totalImporte > 0 ? formatearConComas(Math.round(totalImporte)) : '0';
        }
        if (cas684Input) {
            cas684Input.value = '';
        }
    } else {
        // Comprobante de percepción → Casilla 684
        totalPercepcionesCas684 = totalImporte;
        totalPercepcionesCas685 = 0;
        if (cas684Input) {
            cas684Input.value = totalImporte > 0 ? formatearConComas(Math.round(totalImporte)) : '0';
        }
        if (cas685Input) {
            cas685Input.value = '0';
        }
    }

    // Resetear el file input para permitir cargar el mismo archivo de nuevo
    const fileInput = document.getElementById('fileInputPercepciones');
    if (fileInput) {
        fileInput.value = '';
    }

    // Cerrar modal de importación (vuelve al modal de casilla 171)
    cerrarModalImportacion();
}

// Agregar eventos a los inputs del modal cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
    // Esperar a que el modal esté disponible
    setTimeout(function () {
        const cas684 = document.getElementById('cas684');
        const cas685 = document.getElementById('cas685');

        if (cas684) {
            cas684.addEventListener('input', function () {
                formatearNumero(this);
            });
            cas684.addEventListener('blur', function () {
                formatearNumero(this);
            });
        }

        if (cas685) {
            // Evento click para abrir modal de importación
            cas685.addEventListener('click', function () {
                abrirModalImportacion();
            });

            // También permitir con Enter
            cas685.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    abrirModalImportacion();
                }
            });
        }
    }, 500);
});

/* ========================================================
   LÓGICA CASILLA 179 (RETENCIONES) - ESTRUCTURA SUNAT REAL
   ======================================================== */

let datosRetencionesImportadas = [];
let totalRetencionesImportado = 0;

// 1. Abrir el Asistente Principal (Casilla 179)
function abrirModalCasilla179() {
    const modal = document.getElementById('modalCasilla179');
    if (modal) {
        modal.style.display = 'flex';

        // Enfocar el primer input disponible
        setTimeout(() => {
            const cas686 = document.getElementById('cas686');
            if (cas686) cas686.focus();
        }, 100);
    }
}

function cerrarModalCasilla179() {
    const modal = document.getElementById('modalCasilla179');
    if (modal) modal.style.display = 'none';
}

// 2. Aceptar y Calcular la suma de 686 + 687 -> Casilla 179
function aceptarModalCasilla179() {
    // Obtener valores de las sub-casillas (parsearNumero debe ser tu función global que limpia comas)
    const input686 = document.getElementById('cas686');
    const input687 = document.getElementById('cas687');

    // Si no tienes parsearNumero global, usa esta linea simple:
    // const val686 = parseFloat(input686.value.replace(/,/g, '')) || 0;

    const val686 = typeof parsearNumero === 'function' ? parsearNumero(input686.value) : (parseFloat(input686.value.replace(/,/g, '')) || 0);
    const val687 = typeof parsearNumero === 'function' ? parsearNumero(input687.value) : (parseFloat(input687.value.replace(/,/g, '')) || 0);

    // Suma total
    const total179 = Math.round(val686 + val687);

    // Asignar a la casilla principal 179
    const input179 = document.getElementById('cas179');
    if (input179) {
        input179.value = total179 > 0 ? (typeof formatearConComas === 'function' ? formatearConComas(total179) : total179) : '0';

        // IMPORTANTE: Recalcular la deuda tributaria después de actualizar las retenciones
        // Llamar directamente a calcularTotales() en lugar de disparar un evento
        calcularTotales();
        guardarDatosFormulario();
    }

    cerrarModalCasilla179();
}

// 3. Abrir Modal de Importación (desde Casilla 687)
function abrirModalImportacionRetenciones() {
    // Ocultamos temporalmente el asistente 179
    document.getElementById('modalCasilla179').style.display = 'none';
    const modalImport = document.getElementById('modalImportacionRetenciones');
    modalImport.style.display = 'flex';

    // Resetear UI de importación
    setTimeout(() => {
        document.getElementById('rutaArchivoRetenciones').value = "";

        const fileInput = document.getElementById('fileInputRetenciones');
        if (fileInput) fileInput.value = "";

        document.getElementById('cantRetencionesCargados').textContent = "0";
        document.getElementById('cantRetencionesRechazados').textContent = "0";
        document.getElementById('tbodyRetencionesRechazados').innerHTML = "";

        datosRetencionesImportadas = [];
        totalRetencionesImportado = 0;
    }, 50);
}

function cerrarModalImportacionRetenciones() {
    document.getElementById('modalImportacionRetenciones').style.display = 'none';
    // Al cancelar/cerrar importación, volvemos al asistente 179
    document.getElementById('modalCasilla179').style.display = 'flex';
}

// 4. Selección de archivo y Procesamiento Automático
function archivoRetencionesSeleccionado(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        document.getElementById('rutaArchivoRetenciones').value = file.name;
        // Importar automáticamente
        importarArchivoRetenciones();
    }
}

function importarArchivoRetenciones() {
    const fileInput = document.getElementById('fileInputRetenciones');

    if (!fileInput || !fileInput.files || !fileInput.files[0]) {
        alert('Debe seleccionar un archivo para importar.');
        return;
    }

    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
        const contenido = e.target.result;
        procesarArchivoRetenciones(contenido);
    };

    reader.onerror = function () {
        alert('Error al leer el archivo.');
    };

    reader.readAsText(file);
}

function procesarArchivoRetenciones(contenido) {
    // Limpiar datos anteriores
    datosRetencionesImportadas = [];
    totalRetencionesImportado = 0;

    // Limpiar caracteres \r y líneas vacías
    const lineas = contenido.replace(/\r/g, '').split('\n').filter(linea => linea.trim() !== '');

    let registrosCargados = 0;
    let registrosRechazados = 0;
    const listaRechazados = [];

    lineas.forEach((linea, index) => {
        // Formato SUNAT Retenciones: RUC|SERIE|NUM|FECHA|MONTO
        const campos = linea.split('|');

        let esValido = true;
        let motivoRechazo = '';

        if (campos.length < 5) {
            esValido = false;
            motivoRechazo = 'Estructura incorrecta. Se esperan al menos 5 campos.';
        } else {
            const ruc = campos[0]?.trim();
            const serie = campos[1]?.trim();
            const numero = campos[2]?.trim();
            const fecha = campos[3]?.trim();
            const importe = parseFloat(campos[4]?.trim()?.replace(',', '.')) || 0;

            // Validaciones básicas similares a SUNAT
            if (!/^\d{11}$/.test(ruc)) {
                esValido = false;
                motivoRechazo = 'RUC inválido (debe tener 11 dígitos).';
            }
            else if (!serie || serie.length < 1) {
                esValido = false;
                motivoRechazo = 'Serie inválida.';
            }
            else if (!numero) {
                esValido = false;
                motivoRechazo = 'Número de comprobante inválido.';
            }
            else if (importe <= 0) {
                esValido = false;
                motivoRechazo = 'Importe debe ser mayor a cero.';
            }

            if (esValido) {
                totalRetencionesImportado += importe;
                datosRetencionesImportadas.push({ ruc, serie, numero, fecha, importe });
            }
        }

        if (esValido) {
            registrosCargados++;
        } else {
            registrosRechazados++;
            listaRechazados.push({
                fila: index + 1,
                detalle: motivoRechazo
            });
        }
    });

    // Actualizar UI
    setTimeout(() => {
        const elCargados = document.getElementById('cantRetencionesCargados');
        const elRechazados = document.getElementById('cantRetencionesRechazados');
        const tbody = document.getElementById('tbodyRetencionesRechazados');

        if (elCargados) elCargados.textContent = String(registrosCargados);
        if (elRechazados) elRechazados.textContent = String(registrosRechazados);

        if (tbody) {
            tbody.innerHTML = '';
            listaRechazados.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${item.fila}</td><td>${item.detalle}</td>`;
                tbody.appendChild(tr);
            });
        }

        if (registrosCargados === 0 && registrosRechazados === 0) {
            alert('El archivo está vacío o no tiene formato válido.');
        }
    }, 100);
}

// 5. Guardar lo importado en la Casilla 687
function guardarImportacionRetenciones() {
    const total = totalRetencionesImportado;

    // Si no hay nada cargado, avisar
    if (total <= 0 && datosRetencionesImportadas.length === 0) {
        alert('No hay datos válidos para guardar.');
        return;
    }

    const cas687 = document.getElementById('cas687');
    if (cas687) {
        // Formatear con comas si tienes la función, sino toFixed(2)
        cas687.value = typeof formatearConComas === 'function' ? formatearConComas(total.toFixed(2)) : total.toFixed(2);
    }

    // Cerramos importación y volvemos al asistente de la 179
    cerrarModalImportacionRetenciones();
}

// Event Listeners globales para el input 686 (formateo)
document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
        const cas686 = document.getElementById('cas686');
        if (cas686) {
            cas686.addEventListener('input', function () {
                if (typeof formatearNumero === 'function') formatearNumero(this);
            });
            cas686.addEventListener('blur', function () {
                if (typeof formatearNumero === 'function') formatearNumero(this);
            });
        }
    }, 500);
});
// ========== FUNCIONES PARA COEFICIENTE 173 (VENTAS NO GRAVADAS) ==========

// Variable global para almacenar datos del coeficiente
let datosCoeficiente173 = [];

// Toggle visibilidad de casilla 173 y casillas adicionales de ventas no gravadas
function toggleCasilla173(mostrar) {
    const casilla173Row = document.getElementById('casilla173-row');
    const cas173 = document.getElementById('cas173');

    // Casillas adicionales de VENTAS
    const casilla105Row = document.getElementById('casilla105-row');
    const casilla109Row = document.getElementById('casilla109-row');

    // Casillas adicionales de COMPRAS
    const casilla110Row = document.getElementById('casilla110-row');
    const casilla116Row = document.getElementById('casilla116-row');
    const casilla119Row = document.getElementById('casilla119-row');

    if (mostrar) {
        // Mostrar casilla 173 (coeficiente)
        if (casilla173Row) casilla173Row.style.display = 'flex';

        // Mostrar casillas adicionales de VENTAS
        if (casilla105Row) casilla105Row.style.display = 'flex';
        if (casilla109Row) casilla109Row.style.display = 'flex';

        // Mostrar casillas adicionales de COMPRAS
        if (casilla110Row) casilla110Row.style.display = 'flex';
        if (casilla116Row) casilla116Row.style.display = 'flex';
        if (casilla119Row) casilla119Row.style.display = 'flex';

        // NO abrir modal automáticamente - el usuario debe hacer clic en casilla 173
    } else {
        // Ocultar casilla 173
        if (casilla173Row) casilla173Row.style.display = 'none';

        // Ocultar casillas adicionales de VENTAS
        if (casilla105Row) casilla105Row.style.display = 'none';
        if (casilla109Row) casilla109Row.style.display = 'none';

        // Ocultar casillas adicionales de COMPRAS
        if (casilla110Row) casilla110Row.style.display = 'none';
        if (casilla116Row) casilla116Row.style.display = 'none';
        if (casilla119Row) casilla119Row.style.display = 'none';

        // Limpiar valores
        if (cas173) {
            cas173.value = '';
            datosCoeficiente173 = [];
        }

        // Limpiar casillas adicionales (incluyendo las de los asistentes)
        const casillasAdicionales = [
            // Casillas principales
            'cas105', 'cas109', 'cas110', 'cas111', 'cas116', 'cas117', 'cas119',
            // Casillas del asistente 105
            'cas228', 'cas229', 'cas230', 'cas231', 'cas232',
            // Casillas del asistente 109
            'cas233', 'cas234', 'cas235', 'cas236', 'cas237'
        ];
        casillasAdicionales.forEach(id => {
            const input = document.getElementById(id);
            if (input) input.value = '';
        });

        // Recalcular sin coeficiente
        calcularTotales();
    }
}

// Abrir modal del coeficiente 173
function abrirModalCoeficiente173() {
    const modal = document.getElementById('modalCoeficiente173');
    if (!modal) return;

    // Generar tabla de 12 meses
    generarTablaCoeficiente173();

    modal.style.display = 'flex';
}

// Cerrar modal del coeficiente 173
function cerrarModalCoeficiente173() {
    const modal = document.getElementById('modalCoeficiente173');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Generar tabla de 12 meses
function generarTablaCoeficiente173() {
    const tbody = document.getElementById('tbodyCoeficiente173');
    if (!tbody) return;

    // Obtener período actual
    const periodoActual = document.getElementById('periodo')?.value;
    let anio, mes;

    if (periodoActual) {
        [anio, mes] = periodoActual.split('-').map(Number);
    } else {
        const hoy = new Date();
        anio = hoy.getFullYear();
        mes = hoy.getMonth() + 1;
    }

    tbody.innerHTML = '';

    // Generar 12 meses hacia atrás
    for (let i = 11; i >= 0; i--) {
        let mesActual = mes - i;
        let anioActual = anio;

        // Ajustar si el mes es negativo
        while (mesActual <= 0) {
            mesActual += 12;
            anioActual--;
        }

        const periodoStr = `${anioActual}${String(mesActual).padStart(2, '0')}`;
        const periodoDisplay = `${anioActual}${String(mesActual).padStart(2, '0')}-${12 - i}`;

        // Buscar si ya hay datos guardados para este período
        const datoExistente = datosCoeficiente173.find(d => d.periodo === periodoStr);

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${periodoDisplay}</td>
            <td>
                <input type="text" class="input-coef-173" data-periodo="${periodoStr}" data-tipo="noGravadas"
                    value="${datoExistente ? formatearConComas(datoExistente.noGravadas) : ''}"
                    onblur="actualizarCoeficiente173()">
            </td>
            <td>
                <input type="text" class="input-coef-173" data-periodo="${periodoStr}" data-tipo="exportaciones"
                    value="${datoExistente ? formatearConComas(datoExistente.exportaciones) : ''}"
                    onblur="actualizarCoeficiente173()">
            </td>
            <td>
                <input type="text" class="input-coef-173" data-periodo="${periodoStr}" data-tipo="gravadas"
                    value="${datoExistente ? formatearConComas(datoExistente.gravadas) : ''}"
                    onblur="actualizarCoeficiente173()">
            </td>
        `;
        tbody.appendChild(tr);
    }

    // Calcular coeficiente inicial
    actualizarCoeficiente173();
}

// Actualizar cálculo del coeficiente
function actualizarCoeficiente173() {
    // Recopilar datos de la tabla
    datosCoeficiente173 = [];
    let totalNoGravadas = 0;
    let totalExportaciones = 0;
    let totalGravadas = 0;

    const inputs = document.querySelectorAll('.input-coef-173');
    const periodos = new Set();

    inputs.forEach(input => {
        const periodo = input.dataset.periodo;
        const tipo = input.dataset.tipo;
        const valor = parsearNumero(input.value);

        periodos.add(periodo);

        let dato = datosCoeficiente173.find(d => d.periodo === periodo);
        if (!dato) {
            dato = { periodo, noGravadas: 0, exportaciones: 0, gravadas: 0 };
            datosCoeficiente173.push(dato);
        }

        if (tipo === 'noGravadas') {
            dato.noGravadas = valor;
            totalNoGravadas += valor;
        } else if (tipo === 'exportaciones') {
            dato.exportaciones = valor;
            totalExportaciones += valor;
        } else if (tipo === 'gravadas') {
            dato.gravadas = valor;
            totalGravadas += valor;
        }
    });

    // Calcular coeficiente
    const denominador = totalGravadas + totalNoGravadas + totalExportaciones;
    let coeficiente = 0;

    if (denominador > 0) {
        coeficiente = totalGravadas / denominador;
    }

    // Mostrar resultado
    const inputResultado = document.getElementById('coeficienteCalculado173');
    if (inputResultado) {
        inputResultado.value = coeficiente.toFixed(4);
    }
}

// Aceptar y cerrar modal
function aceptarModalCoeficiente173() {
    const coeficiente = parseFloat(document.getElementById('coeficienteCalculado173')?.value || 0);

    const cas173 = document.getElementById('cas173');
    if (cas173) {
        cas173.value = coeficiente.toFixed(4);
    }

    cerrarModalCoeficiente173();

    // Recalcular totales con el nuevo coeficiente
    calcularTotales();
    guardarDatosFormulario();
}

// Formatear inputs de la tabla automáticamente
document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
        document.addEventListener('input', function (e) {
            if (e.target.classList.contains('input-coef-173')) {
                formatearNumeroSimple(e.target);
            }
        });
    }, 500);
});

function formatearNumeroSimple(input) {
    let valor = input.value.replace(/[^0-9.-]/g, '');
    if (valor === '' || valor === '-') return;

    let numero = parseFloat(valor);
    if (!isNaN(numero)) {
        input.value = formatearConComas(Math.round(numero));
    }
}

// ========== ASISTENTE CASILLA 127 - EXPORTACIONES EMBARCADAS ==========

// Abrir modal del asistente casilla 127
function abrirModalCasilla127() {
    const modal = document.getElementById('modalCasilla127');
    if (!modal) return;

    modal.style.display = 'flex';

    // Cargar valores existentes si los hay
    const cas127 = document.getElementById('cas127');
    if (cas127 && cas127.value) {
        // Si ya hay un valor en cas127, intentar distribuirlo
        // (El usuario deberá ajustar manualmente)
    }
}

// Cerrar modal del asistente casilla 127
function cerrarModalCasilla127() {
    const modal = document.getElementById('modalCasilla127');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Calcular suma de casilla 127 desde 183 y 186
function calcularCasilla127() {
    const cas183 = parsearNumero(document.getElementById('cas183')?.value || '0');
    const cas186 = parsearNumero(document.getElementById('cas186')?.value || '0');

    // El total de casilla 127 es la suma de exportaciones de bienes y servicios
    return cas183 + cas186;
}

// Aceptar y cerrar modal casilla 127
function aceptarModalCasilla127() {
    const total = calcularCasilla127();

    const cas127 = document.getElementById('cas127');
    if (cas127) {
        cas127.value = formatearConComas(total);
    }

    cerrarModalCasilla127();

    // Recalcular totales
    calcularTotales();
    guardarDatosFormulario();
}

// ========== ASISTENTE CASILLA 105 - VENTAS NO GRAVADAS (SIN EXPORT) ==========

// Abrir modal del asistente casilla 105
function abrirModalCasilla105() {
    const modal = document.getElementById('modalCasilla105');
    if (!modal) return;
    modal.style.display = 'flex';
}

// Cerrar modal del asistente casilla 105
function cerrarModalCasilla105() {
    const modal = document.getElementById('modalCasilla105');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Calcular suma de casilla 105 desde sus componentes (228, 229, 230, 231, 232)
function calcularCasilla105() {
    const cas228 = parsearNumero(document.getElementById('cas228')?.value || '0');
    const cas229 = parsearNumero(document.getElementById('cas229')?.value || '0');
    const cas230 = parsearNumero(document.getElementById('cas230')?.value || '0');
    const cas231 = parsearNumero(document.getElementById('cas231')?.value || '0');
    const cas232 = parsearNumero(document.getElementById('cas232')?.value || '0');

    return cas228 + cas229 + cas230 + cas231 + cas232;
}

// Aceptar y cerrar modal casilla 105
function aceptarModalCasilla105() {
    const total = calcularCasilla105();

    const cas105 = document.getElementById('cas105');
    if (cas105) {
        cas105.value = total > 0 ? formatearConComas(total) : '';
    }

    cerrarModalCasilla105();

    // Recalcular totales
    calcularTotales();
    guardarDatosFormulario();
}

// ========== ASISTENTE CASILLA 109 - VENTAS NO GRAVADAS SIN EFECTO EN RATIO ==========

// Abrir modal del asistente casilla 109
function abrirModalCasilla109() {
    const modal = document.getElementById('modalCasilla109');
    if (!modal) return;
    modal.style.display = 'flex';
}

// Cerrar modal del asistente casilla 109
function cerrarModalCasilla109() {
    const modal = document.getElementById('modalCasilla109');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Calcular suma de casilla 109 desde sus componentes (233, 234, 235, 236, 237)
function calcularCasilla109() {
    const cas233 = parsearNumero(document.getElementById('cas233')?.value || '0');
    const cas234 = parsearNumero(document.getElementById('cas234')?.value || '0');
    const cas235 = parsearNumero(document.getElementById('cas235')?.value || '0');
    const cas236 = parsearNumero(document.getElementById('cas236')?.value || '0');
    const cas237 = parsearNumero(document.getElementById('cas237')?.value || '0');

    return cas233 + cas234 + cas235 + cas236 + cas237;
}

// Aceptar y cerrar modal casilla 109
function aceptarModalCasilla109() {
    const total = calcularCasilla109();

    const cas109 = document.getElementById('cas109');
    if (cas109) {
        cas109.value = total > 0 ? formatearConComas(total) : '';
    }

    cerrarModalCasilla109();

    // Recalcular totales
    calcularTotales();
    guardarDatosFormulario();
}
// ========== CONSULTA DE DECLARACIONES Y PAGOS ==========

// Guardar declaración en historial
function guardarDeclaracionEnHistorial(declaracion) {
    let historial = JSON.parse(sessionStorage.getItem('historial_declaraciones') || '[]');
    historial.unshift(declaracion); // Agregar al inicio
    sessionStorage.setItem('historial_declaraciones', JSON.stringify(historial));
}

// Parsear fecha en formato español (dd/mm/yyyy)
function parsearFechaES(fechaStr) {
    const partes = fechaStr.split('/');
    if (partes.length === 3) {
        return new Date(partes[2], partes[1] - 1, partes[0]);
    }
    return new Date(fechaStr);
}

// Mostrar resultados de consulta
function mostrarResultadosConsulta(resultados) {
    const contenedor = document.getElementById('resultadosConsulta');
    const tabla = document.getElementById('tablaDeclaracionesBody');
    const sinResultados = document.getElementById('sinResultados');

    // Actualizar información de cabecera
    document.getElementById('consultaRuc').textContent = datosUsuario?.ruc || '-';
    document.getElementById('consultaRazonSocial').textContent = datosUsuario?.razonSocial || '-';
    document.getElementById('consultaFecha').textContent = new Date().toLocaleDateString('es-PE');

    // Período desde/hasta
    const filtroPeriodoMesInicio = document.getElementById('filtroPeriodoMesInicio').value;
    const filtroPeriodoAnioInicio = document.getElementById('filtroPeriodoAnioInicio').value;
    const filtroPeriodoMesFin = document.getElementById('filtroPeriodoMesFin').value;
    const filtroPeriodoAnioFin = document.getElementById('filtroPeriodoAnioFin').value;

    if (filtroPeriodoMesInicio && filtroPeriodoAnioInicio) {
        document.getElementById('consultaPeriodoDesde').textContent = filtroPeriodoMesInicio + '/' + filtroPeriodoAnioInicio;
    } else if (resultados.length > 0) {
        document.getElementById('consultaPeriodoDesde').textContent = formatearPeriodo(resultados[resultados.length - 1].periodo);
    } else {
        document.getElementById('consultaPeriodoDesde').textContent = '-';
    }

    if (filtroPeriodoMesFin && filtroPeriodoAnioFin) {
        document.getElementById('consultaPeriodoHasta').textContent = filtroPeriodoMesFin + '/' + filtroPeriodoAnioFin;
    } else if (resultados.length > 0) {
        document.getElementById('consultaPeriodoHasta').textContent = formatearPeriodo(resultados[0].periodo);
    } else {
        document.getElementById('consultaPeriodoHasta').textContent = '-';
    }

    // Limpiar tabla
    tabla.innerHTML = '';

    if (resultados.length === 0) {
        sinResultados.style.display = 'block';
        document.querySelector('.tabla-resultados-container').style.display = 'none';
    } else {
        sinResultados.style.display = 'none';
        document.querySelector('.tabla-resultados-container').style.display = 'block';

        resultados.forEach((item, index) => {
            const fila = document.createElement('tr');
            fila.className = item.tipo === 'boleta' ? 'fila-boleta' : 'fila-declaracion';

            fila.innerHTML = `
                <td>${index + 1}</td>
                <td>${formatearPeriodo(item.periodo)}</td>
                <td>${item.nroFormulario}</td>
                <td>${item.descripcion}</td>
                <td>${item.nroOrden}</td>
                <td>${item.fechaPresentacion}</td>
                <td>${item.banco || ''}</td>
                <td class="${item.importePagado > 0 ? 'importe-pagado' : 'importe-cero'}">S/ ${item.importePagado}</td>
                <td><button class="btn-accion-tabla" title="Ver detalle" onclick="verDetalleDeclaracion(${item.id})"><i class="fas fa-file-alt"></i></button></td>
                <td><button class="btn-accion-tabla" title="Imprimir" onclick="imprimirDeclaracionHistorial(${item.id})"><i class="fas fa-print"></i></button></td>
                <td><button class="btn-accion-tabla" title="Descargar" onclick="descargarDeclaracionHistorial(${item.id})"><i class="fas fa-download"></i></button></td>
            `;

            tabla.appendChild(fila);
        });
    }

    contenedor.style.display = 'block';
}

// Formatear período (052025 -> 05/2025)
function formatearPeriodo(periodo) {
    if (!periodo) return '-';
    if (periodo.includes('/')) return periodo;
    if (periodo.length === 6) {
        return periodo.substring(0, 2) + '/' + periodo.substring(2);
    }
    return periodo;
}

// Imprimir declaración del historial
function imprimirDeclaracionHistorial(id) {
    const historial = JSON.parse(sessionStorage.getItem('historial_declaraciones') || '[]');
    const declaracion = historial.find(item => item.id === id);

    if (!declaracion) return;

    const contenido = generarHTMLDeclaracionHistorial(declaracion);
    const ventana = window.open('', '_blank', 'width=800,height=600');
    ventana.document.write(contenido);
    ventana.document.close();
    ventana.print();
}

// Descargar declaración del historial
function descargarDeclaracionHistorial(id) {
    const historial = JSON.parse(sessionStorage.getItem('historial_declaraciones') || '[]');
    const declaracion = historial.find(item => item.id === id);

    if (!declaracion) return;

    const contenido = generarHTMLDeclaracionHistorial(declaracion);
    const blob = new Blob([contenido], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Declaracion_${declaracion.nroFormulario}_${declaracion.periodo}.php`;
    link.click();
    URL.revokeObjectURL(link.href);
}

// Generar HTML de declaración del historial
function generarHTMLDeclaracionHistorial(declaracion) {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Declaración ${declaracion.nroFormulario} - Período ${formatearPeriodo(declaracion.periodo)}</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 12px; padding: 20px; position: relative; }
                .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-35deg); font-size: 48px; font-weight: bold; color: rgba(100, 100, 100, 0.12); white-space: nowrap; pointer-events: none; z-index: 1000; }
                .warning-banner { background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%); border: 2px solid #666; border-radius: 5px; padding: 10px 15px; margin-bottom: 15px; text-align: center; font-size: 11px; color: #444; font-weight: bold; }
                fieldset { border: 1px solid #ccc; padding: 15px; margin-bottom: 15px; }
                legend { font-weight: bold; padding: 0 10px; }
                table { width: 100%; border-collapse: collapse; margin-top: 10px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background: #f5f5f5; }
                .total-row { background: #fff3cd; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="watermark">SIMULADOR - DOCUMENTO NO VÁLIDO</div>
            <div class="warning-banner">⚠️ DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS ⚠️</div>
            
            <h2>Constancia de Presentación</h2>
            <h3>Formulario Virtual N° ${declaracion.nroFormulario}</h3>
            
            <fieldset>
                <legend>Identificación de la Transacción</legend>
                <p><strong>Número de Orden:</strong> ${declaracion.nroOrden}</p>
                <p><strong>Fecha de Presentación:</strong> ${declaracion.fechaPresentacion}</p>
            </fieldset>
            
            <fieldset>
                <legend>Datos del Contribuyente</legend>
                <p><strong>RUC:</strong> ${datosUsuario?.ruc || '-'}</p>
                <p><strong>Razón Social:</strong> ${datosUsuario?.razonSocial || '-'}</p>
                <p><strong>Período Tributario:</strong> ${formatearPeriodo(declaracion.periodo)}</p>
            </fieldset>
            
            <fieldset>
                <legend>Detalle de Tributos</legend>
                <table>
                    <thead>
                        <tr>
                            <th>Tributo</th>
                            <th>Código</th>
                            <th>Deuda (S/)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>IGV - OPER. INT. - CTA. PROPIA</td>
                            <td>1011</td>
                            <td>${declaracion.igvDeuda || 0}</td>
                        </tr>
                        <tr>
                            <td>RENTA - ${datosUsuario?.regimen || 'MYPE TRIBUTARIO'}</td>
                            <td>${datosUsuario?.codigoTributo || '3121'}</td>
                            <td>${declaracion.rentaDeuda || 0}</td>
                        </tr>
                        <tr class="total-row">
                            <td colspan="2"><strong>TOTAL DEUDA</strong></td>
                            <td><strong>S/ ${declaracion.totalDeuda || 0}</strong></td>
                        </tr>
                    </tbody>
                </table>
            </fieldset>
            
            <div style="margin-top: 30px; font-size: 9px; color: #666; text-align: center; border-top: 1px dashed #999; padding-top: 10px;">
                Este documento fue generado por un SIMULADOR con fines educativos y NO tiene validez legal ni tributaria.
            </div>
        </body>
        </html>
    `;
}

// Exportar consulta a Excel (HTML con formato tabla)
function exportarConsultaExcel() {
    const historial = JSON.parse(sessionStorage.getItem('historial_declaraciones') || '[]');

    if (historial.length === 0) {
        alert('No hay datos para exportar');
        return;
    }

    let html = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
        <head><meta charset="UTF-8"></head>
        <body>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Período</th>
                        <th>Nro Formulario</th>
                        <th>Descripción</th>
                        <th>Nro Orden</th>
                        <th>Fecha Presentación</th>
                        <th>Banco</th>
                        <th>Importe Pagado</th>
                    </tr>
                </thead>
                <tbody>
    `;

    historial.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${formatearPeriodo(item.periodo)}</td>
                <td>${item.nroFormulario}</td>
                <td>${item.descripcion}</td>
                <td>${item.nroOrden}</td>
                <td>${item.fechaPresentacion}</td>
                <td>${item.banco || ''}</td>
                <td>${item.importePagado}</td>
            </tr>
        `;
    });

    html += '</tbody></table></body></html>';

    const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Consulta_Declaraciones.xls';
    link.click();
    URL.revokeObjectURL(link.href);
}

// Imprimir consulta
function imprimirConsulta() {
    const contenido = document.getElementById('resultadosConsulta').innerHTML;
    const ventana = window.open('', '_blank', 'width=900,height=700');
    ventana.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Consulta de Declaraciones y Pagos</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 11px; padding: 20px; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px solid #ddd; padding: 6px; text-align: left; }
                th { background: #f0f0f0; }
                fieldset { border: 1px solid #ccc; padding: 10px; margin-bottom: 15px; }
                .btn-accion-tabla, .btn-accion-resultado, .resultados-acciones { display: none !important; }
                .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-35deg); font-size: 42px; font-weight: bold; color: rgba(100, 100, 100, 0.1); white-space: nowrap; pointer-events: none; }
            </style>
        </head>
        <body>
            <div class="watermark">SIMULADOR - NO VÁLIDO</div>
            <h2>Consulta de Declaraciones y Pagos</h2>
            ${contenido}
        </body>
        </html>
    `);
    ventana.document.close();
    ventana.print();
}

// Enviar consulta por correo
function enviarConsultaCorreo() {
    const asunto = encodeURIComponent('Consulta de Declaraciones y Pagos - SIMULADOR');
    const cuerpo = encodeURIComponent('Adjunto encontrará la consulta de declaraciones y pagos.\n\nNota: Este es un documento generado por un SIMULADOR con fines educativos.');
    window.location.href = `mailto:?subject=${asunto}&body=${cuerpo}`;
}

// ========== NAVEGACIÓN DEL MENÚ LATERAL (ESTILO SUNAT) ==========

/**
 * Inicializa la navegación del menú lateral
 * - Toggle de submenús con flecha
 * - Navegación entre vistas
 */
function inicializarMenuNavegacion() {
    // Configurar todos los menu-subtitle para toggle de submenú
    const menuSubtitles = document.querySelectorAll('.menu-subtitle');

    menuSubtitles.forEach(subtitle => {
        subtitle.addEventListener('click', function (e) {
            e.stopPropagation();
            toggleSubmenu(this);
        });
    });

    // Configurar los menu-subtitle-inner para toggle también
    const menuSubtitleInners = document.querySelectorAll('.menu-subtitle-inner');

    menuSubtitleInners.forEach(inner => {
        inner.addEventListener('click', function (e) {
            e.stopPropagation();
            toggleSubmenuInner(this);
        });
    });

    // Inicializar estado de submenús (cerrar los que están collapsed)
    menuSubtitles.forEach(subtitle => {
        if (subtitle.classList.contains('collapsed')) {
            const submenuItems = subtitle.nextElementSibling;
            if (submenuItems && submenuItems.classList.contains('submenu-items')) {
                submenuItems.style.display = 'none';
            }
        }
    });
}

/**
 * Toggle de submenú principal (menu-subtitle)
 */
function toggleSubmenu(element) {
    const icon = element.querySelector('i.fas');
    const submenuItems = element.nextElementSibling;

    if (element.classList.contains('collapsed')) {
        // Expandir
        element.classList.remove('collapsed');
        if (icon) {
            icon.classList.remove('fa-caret-right');
            icon.classList.add('fa-caret-down');
        }
        if (submenuItems && submenuItems.classList.contains('submenu-items')) {
            submenuItems.style.display = 'block';
            // Animación suave
            submenuItems.style.maxHeight = '0';
            submenuItems.style.overflow = 'hidden';
            submenuItems.style.transition = 'max-height 0.3s ease';
            setTimeout(() => {
                submenuItems.style.maxHeight = submenuItems.scrollHeight + 'px';
            }, 10);
            setTimeout(() => {
                submenuItems.style.maxHeight = 'none';
                submenuItems.style.overflow = 'visible';
            }, 300);
        }
    } else {
        // Colapsar
        element.classList.add('collapsed');
        if (icon) {
            icon.classList.remove('fa-caret-down');
            icon.classList.add('fa-caret-right');
        }
        if (submenuItems && submenuItems.classList.contains('submenu-items')) {
            submenuItems.style.maxHeight = submenuItems.scrollHeight + 'px';
            submenuItems.style.overflow = 'hidden';
            submenuItems.style.transition = 'max-height 0.3s ease';
            setTimeout(() => {
                submenuItems.style.maxHeight = '0';
            }, 10);
            setTimeout(() => {
                submenuItems.style.display = 'none';
            }, 300);
        }
    }
}

/**
 * Toggle de submenú interno (menu-subtitle-inner)
 */
function toggleSubmenuInner(element) {
    const icon = element.querySelector('i.fas');

    // Buscar los menu-items siguientes hasta encontrar otro menu-subtitle-inner o menu-subtitle
    let sibling = element.nextElementSibling;
    const menuItems = [];

    while (sibling && sibling.classList.contains('menu-item')) {
        menuItems.push(sibling);
        sibling = sibling.nextElementSibling;
    }

    if (element.classList.contains('collapsed')) {
        // Expandir
        element.classList.remove('collapsed');
        if (icon) {
            icon.classList.remove('fa-caret-right');
            icon.classList.add('fa-caret-down');
        }
        menuItems.forEach(item => {
            item.style.display = 'block';
        });
    } else {
        // Colapsar
        element.classList.add('collapsed');
        if (icon) {
            icon.classList.remove('fa-caret-down');
            icon.classList.add('fa-caret-right');
        }
        menuItems.forEach(item => {
            item.style.display = 'none';
        });
    }
}

/**
 * Toggle del sidebar (colapsar/expandir)
 */
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggleIcon = document.getElementById('toggleIcon');

    if (sidebar.classList.contains('collapsed')) {
        sidebar.classList.remove('collapsed');
        sidebar.style.width = '200px';
        if (toggleIcon) {
            toggleIcon.classList.remove('fa-chevron-right');
            toggleIcon.classList.add('fa-chevron-left');
        }
        // Mostrar textos
        sidebar.querySelectorAll('span').forEach(span => {
            span.style.display = 'inline';
        });
    } else {
        sidebar.classList.add('collapsed');
        sidebar.style.width = '50px';
        if (toggleIcon) {
            toggleIcon.classList.remove('fa-chevron-left');
            toggleIcon.classList.add('fa-chevron-right');
        }
        // Ocultar textos
        sidebar.querySelectorAll('.menu-title, .menu-subtitle span, .menu-subtitle-inner span, .menu-item').forEach(el => {
            if (!el.querySelector('i')) {
                el.style.display = 'none';
            }
        });
    }
}

/**
 * Volver al inicio - muestra la vista principal del formulario 621
 */
function volverAlInicio() {
    mostrarFormulario621();
}

/**
 * Mostrar vista del Formulario 621 (IGV Renta Mensual)
 */
function mostrarFormulario621() {
    vistaActual = 'formulario621';

    // Ocultar vista de consulta
    const vistaConsulta = document.getElementById('vistaConsultaDeclaraciones');
    if (vistaConsulta) {
        vistaConsulta.style.display = 'none';
    }

    // Mostrar main content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.display = 'block';
    }

    // Actualizar menú activo
    actualizarMenuActivo('IGV Renta Mensual - 621');
}

/**
 * Mostrar vista de Consulta de Declaraciones y Pagos
 * MEJORADA: Mejor manejo de la navegación
 */
function mostrarConsultaDeclaraciones() {
    vistaActual = 'consultaDeclaraciones';

    // Ocultar main content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.style.display = 'none';
    }

    // Mostrar vista de consulta
    const vistaConsulta = document.getElementById('vistaConsultaDeclaraciones');
    if (vistaConsulta) {
        vistaConsulta.style.display = 'block';
    }

    // Actualizar menú activo
    actualizarMenuActivo('Consulta de Declaraciones y Pagos');

    // Limpiar filtros al abrir
    limpiarFiltrosConsulta();
}

/**
 * Actualiza el elemento activo del menú
 */
function actualizarMenuActivo(textoItem) {
    // Remover clase active de todos los menu-item
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });

    // Buscar y activar el item que coincide con el texto
    document.querySelectorAll('.menu-item').forEach(item => {
        if (item.textContent.trim().includes(textoItem.split(' - ')[0]) ||
            item.textContent.trim().includes(textoItem)) {
            item.classList.add('active');
        }
    });
}

/**
 * Volver al formulario desde consulta de declaraciones
 */
function volverAlFormulario() {
    mostrarFormulario621();
}

// ========== MEJORA DE FILTROS DE CONSULTA ==========

/**
 * Limpiar filtros de consulta - MEJORADA
 */
function limpiarFiltrosConsulta() {
    const filtroFormulario = document.getElementById('filtroFormulario');
    const filtroFechaInicio = document.getElementById('filtroFechaInicio');
    const filtroFechaFin = document.getElementById('filtroFechaFin');
    const filtroPeriodoMesInicio = document.getElementById('filtroPeriodoMesInicio');
    const filtroPeriodoAnioInicio = document.getElementById('filtroPeriodoAnioInicio');
    const filtroPeriodoMesFin = document.getElementById('filtroPeriodoMesFin');
    const filtroPeriodoAnioFin = document.getElementById('filtroPeriodoAnioFin');

    if (filtroFormulario) filtroFormulario.value = '';
    if (filtroFechaInicio) filtroFechaInicio.value = '';
    if (filtroFechaFin) filtroFechaFin.value = '';
    if (filtroPeriodoMesInicio) filtroPeriodoMesInicio.value = '';
    if (filtroPeriodoAnioInicio) filtroPeriodoAnioInicio.value = '';
    if (filtroPeriodoMesFin) filtroPeriodoMesFin.value = '';
    if (filtroPeriodoAnioFin) filtroPeriodoAnioFin.value = '';

    // Ocultar resultados
    const resultadosConsulta = document.getElementById('resultadosConsulta');
    if (resultadosConsulta) {
        resultadosConsulta.style.display = 'none';
    }

    // Limpiar mensajes de error
    limpiarErroresFiltros();
}

/**
 * Limpiar mensajes de error de filtros
 */
function limpiarErroresFiltros() {
    document.querySelectorAll('.filtro-error').forEach(el => el.remove());
    document.querySelectorAll('.filtro-select, .filtro-input-fecha, .filtro-select-sm').forEach(el => {
        el.classList.remove('input-error');
    });
}

/**
 * Validar filtros de consulta
 */
function validarFiltrosConsulta() {
    limpiarErroresFiltros();
    let esValido = true;
    const errores = [];

    // Obtener valores de filtros
    const filtroFechaInicio = document.getElementById('filtroFechaInicio')?.value;
    const filtroFechaFin = document.getElementById('filtroFechaFin')?.value;
    const filtroPeriodoMesInicio = document.getElementById('filtroPeriodoMesInicio')?.value;
    const filtroPeriodoAnioInicio = document.getElementById('filtroPeriodoAnioInicio')?.value;
    const filtroPeriodoMesFin = document.getElementById('filtroPeriodoMesFin')?.value;
    const filtroPeriodoAnioFin = document.getElementById('filtroPeriodoAnioFin')?.value;

    // Validar rango de fecha de presentación
    if (filtroFechaInicio && filtroFechaFin) {
        const fechaInicio = new Date(filtroFechaInicio);
        const fechaFin = new Date(filtroFechaFin);

        if (fechaInicio > fechaFin) {
            esValido = false;
            errores.push('La fecha de inicio debe ser menor o igual a la fecha de fin.');
            document.getElementById('filtroFechaInicio')?.classList.add('input-error');
            document.getElementById('filtroFechaFin')?.classList.add('input-error');
        }
    }

    // Validar que si se selecciona mes inicio, también se seleccione año inicio
    if ((filtroPeriodoMesInicio && !filtroPeriodoAnioInicio) || (!filtroPeriodoMesInicio && filtroPeriodoAnioInicio)) {
        esValido = false;
        errores.push('Debe seleccionar tanto mes como año para el período de inicio.');
        if (!filtroPeriodoAnioInicio) document.getElementById('filtroPeriodoAnioInicio')?.classList.add('input-error');
        if (!filtroPeriodoMesInicio) document.getElementById('filtroPeriodoMesInicio')?.classList.add('input-error');
    }

    // Validar que si se selecciona mes fin, también se seleccione año fin
    if ((filtroPeriodoMesFin && !filtroPeriodoAnioFin) || (!filtroPeriodoMesFin && filtroPeriodoAnioFin)) {
        esValido = false;
        errores.push('Debe seleccionar tanto mes como año para el período de fin.');
        if (!filtroPeriodoAnioFin) document.getElementById('filtroPeriodoAnioFin')?.classList.add('input-error');
        if (!filtroPeriodoMesFin) document.getElementById('filtroPeriodoMesFin')?.classList.add('input-error');
    }

    // Validar rango de período tributario
    if (filtroPeriodoMesInicio && filtroPeriodoAnioInicio && filtroPeriodoMesFin && filtroPeriodoAnioFin) {
        const periodoInicio = parseInt(filtroPeriodoAnioInicio + filtroPeriodoMesInicio);
        const periodoFin = parseInt(filtroPeriodoAnioFin + filtroPeriodoMesFin);

        if (periodoInicio > periodoFin) {
            esValido = false;
            errores.push('El período de inicio debe ser menor o igual al período de fin.');
            document.getElementById('filtroPeriodoMesInicio')?.classList.add('input-error');
            document.getElementById('filtroPeriodoAnioInicio')?.classList.add('input-error');
            document.getElementById('filtroPeriodoMesFin')?.classList.add('input-error');
            document.getElementById('filtroPeriodoAnioFin')?.classList.add('input-error');
        }
    }

    // Mostrar errores si existen
    if (!esValido && errores.length > 0) {
        mostrarErroresFiltros(errores);
    }

    return esValido;
}

/**
 * Mostrar errores de filtros
 */
function mostrarErroresFiltros(errores) {
    const contenedorFiltros = document.querySelector('.consulta-filtros');
    if (!contenedorFiltros) return;

    // Crear contenedor de errores
    let errorDiv = document.querySelector('.filtro-errores-container');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'filtro-errores-container';
        contenedorFiltros.prepend(errorDiv);
    }

    errorDiv.innerHTML = `
        <div class="alerta-error-filtro">
            <i class="fas fa-exclamation-circle"></i>
            <div>
                ${errores.map(e => `<p>${e}</p>`).join('')}
            </div>
        </div>
    `;
}

/**
 * Buscar declaraciones - MEJORADA con validación
 */
function buscarDeclaraciones() {
    // Validar filtros antes de buscar
    if (!validarFiltrosConsulta()) {
        return;
    }

    const historial = JSON.parse(sessionStorage.getItem('historial_declaraciones') || '[]');

    // Obtener filtros
    const filtroFormulario = document.getElementById('filtroFormulario')?.value || '';
    const filtroFechaInicio = document.getElementById('filtroFechaInicio')?.value || '';
    const filtroFechaFin = document.getElementById('filtroFechaFin')?.value || '';
    const filtroPeriodoMesInicio = document.getElementById('filtroPeriodoMesInicio')?.value || '';
    const filtroPeriodoAnioInicio = document.getElementById('filtroPeriodoAnioInicio')?.value || '';
    const filtroPeriodoMesFin = document.getElementById('filtroPeriodoMesFin')?.value || '';
    const filtroPeriodoAnioFin = document.getElementById('filtroPeriodoAnioFin')?.value || '';

    // Filtrar resultados
    let resultados = historial.filter(item => {
        // Filtro por formulario
        if (filtroFormulario && item.nroFormulario !== filtroFormulario) {
            return false;
        }

        // Filtro por fecha de presentación
        if (filtroFechaInicio || filtroFechaFin) {
            const fechaItem = parsearFechaES(item.fechaPresentacion);
            if (filtroFechaInicio && fechaItem < new Date(filtroFechaInicio)) {
                return false;
            }
            if (filtroFechaFin && fechaItem > new Date(filtroFechaFin + 'T23:59:59')) {
                return false;
            }
        }

        // Filtro por período tributario
        if (filtroPeriodoAnioInicio && filtroPeriodoMesInicio) {
            const periodoInicio = parseInt(filtroPeriodoAnioInicio + filtroPeriodoMesInicio);
            const itemPeriodo = parseInt(item.periodo.replace('/', ''));
            if (itemPeriodo < periodoInicio) {
                return false;
            }
        }
        if (filtroPeriodoAnioFin && filtroPeriodoMesFin) {
            const periodoFin = parseInt(filtroPeriodoAnioFin + filtroPeriodoMesFin);
            const itemPeriodo = parseInt(item.periodo.replace('/', ''));
            if (itemPeriodo > periodoFin) {
                return false;
            }
        }

        return true;
    });

    // Mostrar resultados
    mostrarResultadosConsulta(resultados);
}

// ========== VER DETALLE DE DECLARACIÓN (IGUAL QUE RESUMEN DE TRANSACCIONES) ==========

/**
 * Ver detalle de declaración desde consulta
 * Abre el mismo modal que "Ver detalle" en Resumen de Transacciones
 */
function verDetalleDeclaracion(id) {
    const historial = JSON.parse(sessionStorage.getItem('historial_declaraciones') || '[]');
    const declaracion = historial.find(item => item.id === id);

    if (!declaracion) {
        alert('Declaración no encontrada');
        return;
    }

    // Abrir el modal de detalle (igual que mostrarDetalleDeclaracion)
    abrirModalDetalleConsulta(declaracion);
}

/**
 * Abrir modal de detalle para consulta (mismo estilo que resumen de transacciones)
 */
function abrirModalDetalleConsulta(declaracion) {
    // Usar el modal existente de detalle
    const modal = document.getElementById('modalDetalle');
    if (!modal) {
        console.error('Modal de detalle no encontrado');
        return;
    }

    // IMPORTANTE: Mover el modal al body para que sea visible
    // (el modal está dentro de main-content que está oculto en la vista de consulta)
    document.body.appendChild(modal);

    // Llenar datos del contribuyente
    document.getElementById('detalleRuc').textContent = datosUsuario?.ruc || '-----------';
    document.getElementById('detalleRazonSocial').textContent = datosUsuario?.razonSocial || '-----------------';
    document.getElementById('detallePeriodo').textContent = formatearPeriodo(declaracion.periodo);
    document.getElementById('detalleNumOrden').textContent = declaracion.nroOrden || '----------';
    document.getElementById('detalleFechaPres').textContent = declaracion.fechaPresentacion || '--/--/----';

    const tipoDecl = declaracion.tipoDeclaracion || 'original';
    document.getElementById('detalleTipoDecl').textContent = tipoDecl.charAt(0).toUpperCase() + tipoDecl.slice(1);

    // Llenar datos de casillas si existen en la declaración
    if (declaracion.casillas) {
        // IGV VENTAS
        llenarCasillaDetalleValor('det100', declaracion.casillas.cas100);
        llenarCasillaDetalleValor('det101', declaracion.casillas.cas101);
        llenarCasillaDetalleValor('det102', declaracion.casillas.cas102);
        llenarCasillaDetalleValor('det103', declaracion.casillas.cas103);
        llenarCasillaDetalleValor('det106', declaracion.casillas.cas106);
        llenarCasillaDetalleValor('det127', declaracion.casillas.cas127);
        llenarCasillaDetalleValor('det105', declaracion.casillas.cas105);
        llenarCasillaDetalleValor('det112', declaracion.casillas.cas112);
        llenarCasillaDetalleValor('det131', declaracion.casillas.cas131);

        // IGV COMPRAS
        llenarCasillaDetalleValor('det107', declaracion.casillas.cas107);
        llenarCasillaDetalleValor('det108', declaracion.casillas.cas108);
        llenarCasillaDetalleValor('det110', declaracion.casillas.cas110);
        llenarCasillaDetalleValor('det111', declaracion.casillas.cas111);
        llenarCasillaDetalleValor('det113', declaracion.casillas.cas113);
        llenarCasillaDetalleValor('det114', declaracion.casillas.cas114);
        llenarCasillaDetalleValor('det115', declaracion.casillas.cas115);
        llenarCasillaDetalleValor('det116', declaracion.casillas.cas116);
        llenarCasillaDetalleValor('det117', declaracion.casillas.cas117);
        llenarCasillaDetalleValor('det119', declaracion.casillas.cas119);
        llenarCasillaDetalleValor('det120', declaracion.casillas.cas120);
        llenarCasillaDetalleValor('det122', declaracion.casillas.cas122);
        llenarCasillaDetalleValor('det178', declaracion.casillas.cas178);
        llenarCasillaDetalleValor('det172', declaracion.casillas.cas172);
        llenarCasillaDetalleValor('det173', declaracion.casillas.cas173);

        // RENTA
        llenarCasillaDetalleValor('det301', declaracion.casillas.cas301);
        llenarCasillaDetalleValor('det312', declaracion.casillas.cas312);
        llenarCasillaDetalleValor('det315', declaracion.casillas.cas315);
        llenarCasillaDetalleValor('det380', declaracion.casillas.cas380);
        llenarCasillaDetalleValor('det336', declaracion.casillas.cas336);

        // DETERMINACION DE LA DEUDA - IGV
        llenarCasillaDetalleValor('det140', declaracion.casillas.cas140);
        llenarCasillaDetalleValor('det145', declaracion.casillas.cas145);
        llenarCasillaDetalleValor('det184', declaracion.casillas.cas184);
        llenarCasillaDetalleValor('det171', declaracion.casillas.cas171);
        llenarCasillaDetalleValor('det168', declaracion.casillas.cas168);
        llenarCasillaDetalleValor('det164', declaracion.casillas.cas164);
        llenarCasillaDetalleValor('det179', declaracion.casillas.cas179);
        llenarCasillaDetalleValor('det176', declaracion.casillas.cas176);
        llenarCasillaDetalleValor('det165', declaracion.casillas.cas165);
        llenarCasillaDetalleValor('det305', declaracion.casillas.cas305);
        llenarCasillaDetalleValor('det328', declaracion.casillas.cas328);
        llenarCasillaDetalleValor('det681', declaracion.casillas.cas681);
        llenarCasillaDetalleValor('det185', declaracion.casillas.cas185);
        llenarCasillaDetalleValor('det187', declaracion.casillas.cas187);
        llenarCasillaDetalleValor('det188', declaracion.casillas.cas188);

        // DETERMINACION DE LA DEUDA - RENTA
        llenarCasillaDetalleValor('det302', declaracion.casillas.cas302);
        llenarCasillaDetalleValor('det303', declaracion.casillas.cas303);
        llenarCasillaDetalleValor('det304', declaracion.casillas.cas304);
        llenarCasillaDetalleValor('det326', declaracion.casillas.cas326);
        llenarCasillaDetalleValor('det682', declaracion.casillas.cas682);
        llenarCasillaDetalleValor('det317', declaracion.casillas.cas317);
        llenarCasillaDetalleValor('det319', declaracion.casillas.cas319);
        llenarCasillaDetalleValor('det324', declaracion.casillas.cas324);
    }

    // Mostrar modal
    modal.classList.add('active');
}

// Función auxiliar para llenar casillas del detalle desde valor directo
function llenarCasillaDetalleValor(idDetalle, valor) {
    const elemento = document.getElementById(idDetalle);
    if (elemento) {
        elemento.textContent = valor || '0.00';
    }
}