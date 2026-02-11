/**
 * SIMULADOR SUNAT - Nuevo RUS (Formulario 1611)
 * Lógica para el cálculo de categoría y cuota mensual
 * Con modales SUNAT idénticos al PDT 621
 */

// ========== VARIABLES GLOBALES ==========
let datosUsuario = null;
let pasoActual = 2;
let pasosCompletados = {
    1: true,
    2: false,
    3: false,
    4: false
};
let formularioAgregadoBandeja = false;
let metodoPagoSeleccionado = null;

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    verificarSesion();
    actualizarFecha();
    setInterval(actualizarFecha, 60000);

    irAPaso(2);
    inicializarEventos();
});

function verificarSesion() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (usuario) {
        datosUsuario = JSON.parse(usuario);
        document.getElementById('nombreUsuario').textContent = datosUsuario.razonSocial || datosUsuario.usuario;
        document.getElementById('estadoDomicilio').textContent = datosUsuario.condicionDomicilio || 'Habido';
    } else {
        document.getElementById('nombreUsuario').textContent = 'USUARIO PRUEBA';
    }
}

function actualizarFecha() {
    const ahora = new Date();
    document.getElementById('fechaActual').textContent = ahora.toLocaleString('es-PE');
}

// ========== NAVEGACIÓN ENTRE PASOS ==========
function irAPaso(paso) {
    if (paso > pasoActual) {
        if (paso === 3 && !formularioAgregadoBandeja) {
            mostrarMensajeError("Debe agregar el formulario a la bandeja antes de presentar.");
            return;
        }
        if (paso === 4 && !pasosCompletados[3]) {
            mostrarMensajeError("Debe realizar el pago antes de ver la constancia.");
            return;
        }
    }

    pasoActual = paso;

    // Actualizar Tabs
    document.querySelectorAll('.step-tab').forEach(tab => {
        const tabStep = parseInt(tab.dataset.step);
        tab.classList.remove('active', 'completed');

        if (tabStep === paso) {
            tab.classList.add('active');
        } else if (tabStep < paso) {
            tab.classList.add('completed');
        }
    });

    // Mostrar Contenido
    document.querySelectorAll('.step-content').forEach(content => {
        content.classList.add('hidden');
    });
    document.getElementById(`step${paso}Content`).classList.remove('hidden');
}

// ========== MODAL DE ERROR (reemplaza alerts) ==========
function mostrarMensajeError(mensaje) {
    let modal = document.getElementById('modalErrorRUS');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalErrorRUS';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat">
                <div class="modal-header-info">
                    <span>Aviso</span>
                    <button class="modal-close-x" onclick="cerrarModalErrorRUS()">×</button>
                </div>
                <div class="modal-body-info">
                    <p id="modalErrorMensaje"></p>
                </div>
                <div class="modal-footer-confirmacion">
                    <button class="btn-modal-aceptar" onclick="cerrarModalErrorRUS()">Aceptar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    document.getElementById('modalErrorMensaje').textContent = mensaje;
    modal.classList.add('active');
}

function cerrarModalErrorRUS() {
    const modal = document.getElementById('modalErrorRUS');
    if (modal) modal.classList.remove('active');
}

// ========== LÓGICA RUS ==========

function calcularCategoria() {
    const ingresos = parseFloat(document.getElementById('ingresosBrutos').value) || 0;
    const compras = parseFloat(document.getElementById('compras').value) || 0;
    const selectCat = document.getElementById('categoria');

    let categoriaSugerida = "";
    const maxMonto = Math.max(ingresos, compras);

    if (maxMonto <= 5000 && maxMonto > 0) {
        categoriaSugerida = "1";
    } else if (maxMonto > 5000 && maxMonto <= 8000) {
        categoriaSugerida = "2";
    } else if (maxMonto > 8000) {
        mostrarMensajeError("El monto ingresado supera el límite del Nuevo RUS (S/ 8,000). Por favor verifique.");
        selectCat.value = "";
        document.getElementById('cuotaMensual').value = "";
        calcularTotalPagar();
        return;
    }

    // Cambiar automáticamente la categoría
    if (categoriaSugerida !== "") {
        selectCat.value = categoriaSugerida;
    }

    calcularCuotaManual();
}

function calcularCuotaManual() {
    const cat = document.getElementById('categoria').value;
    const inputCuota = document.getElementById('cuotaMensual');

    if (cat === "1") {
        inputCuota.value = "20";
    } else if (cat === "2") {
        inputCuota.value = "50";
    } else {
        inputCuota.value = "0";
    }

    calcularTotalPagar();
}

function calcularTotalPagar() {
    const cuota = parseFloat(document.getElementById('cuotaMensual').value) || 0;
    const interes = parseFloat(document.getElementById('interesMoratorio').value) || 0;
    const compensacion = parseFloat(document.getElementById('compensacion').value) || 0;

    const total = cuota + interes - compensacion;
    const final = total > 0 ? total : 0;

    document.getElementById('importePagar').value = final;
    document.getElementById('importeTotal').textContent = final;
    document.getElementById('importeTotalPago').textContent = final;
}

// ========== AGREGAR A BANDEJA + MODAL ==========

function agregarABandeja() {
    const periodo = document.getElementById('periodo').value;
    const cat = document.getElementById('categoria').value;

    if (!periodo || !cat) {
        mostrarMensajeError("Por favor complete el período y la categoría.");
        return;
    }

    formularioAgregadoBandeja = true;
    pasosCompletados[2] = true;

    // Actualizar Badge Bandeja
    document.getElementById('badgeBandeja').textContent = "1";
    document.getElementById('bandejaItemsCount').textContent = "1";
    document.getElementById('bandejaMontoTotal').textContent = document.getElementById('importePagar').value;
    const bandejaBody = document.getElementById('bandejaBody');
    bandejaBody.innerHTML = `
        <div class="bandeja-item">
            <strong>Nuevo RUS - 1611</strong><br>
            Período: ${periodo}<br>
            Monto: S/ ${document.getElementById('importePagar').value}
        </div>
    `;
    document.getElementById('btnBandejaPresentar').disabled = false;

    // Mostrar toast azul (igual que PDT 621)
    mostrarToast("Sr. Contribuyente el formulario se agregó a la Bandeja de Presentación/Pagos");

    // Mostrar modal de bandeja (igual que PDT 621)
    mostrarModalAgregadoBandeja();
}

// ========== MODAL AGREGADO A BANDEJA (idéntico a PDT 621) ==========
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
                        <button class="btn-otro-formulario" onclick="otroFormularioRUS()">Otro formulario</button>
                        <button class="btn-presentar-pagar" onclick="presentarPagarRUS()">Presentar/Pagar</button>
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
    if (modal) modal.classList.remove('active');
}

// ========== OTRO FORMULARIO (limpiar y volver) ==========
function otroFormularioRUS() {
    cerrarModalAgregadoBandeja();
    formularioAgregadoBandeja = false;
    pasosCompletados = { 1: true, 2: false, 3: false, 4: false };
    document.getElementById('badgeBandeja').textContent = '0';

    // Limpiar campos
    document.getElementById('ingresosBrutos').value = '';
    document.getElementById('compras').value = '';
    document.getElementById('categoria').value = '';
    document.getElementById('cuotaMensual').value = '';
    document.getElementById('interesMoratorio').value = '';
    document.getElementById('compensacion').value = '';
    document.getElementById('importePagar').value = '';
    document.getElementById('importeTotal').textContent = '0';
    document.getElementById('importeTotalPago').textContent = '0';

    irAPaso(2);
}

// ========== PRESENTAR/PAGAR DESDE MODAL BANDEJA ==========
function presentarPagarRUS() {
    cerrarModalAgregadoBandeja();

    const montoPagar = parseFloat(document.getElementById('importePagar').value) || 0;

    if (montoPagar === 0) {
        // Sin monto: ir directo a constancia
        metodoPagoSeleccionado = null;
        pasosCompletados[3] = true;
        pasosCompletados[4] = true;
        generarConstancia();
        irAPaso(4);
    } else {
        // Con monto: ir a paso 3 para seleccionar método de pago
        pasosCompletados[2] = true;
        irAPaso(3);
    }
}

// ========== TOAST AZUL ==========
function mostrarToast(mensaje) {
    const existing = document.querySelector('.toast-sunat-blue');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-sunat-blue';
    toast.innerHTML = `
        <div class="toast-icon"><i class="fas fa-check-circle"></i></div>
        <div class="toast-message">${mensaje}</div>
        <div class="toast-close" onclick="this.parentElement.remove()">×</div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        if (toast.parentElement) toast.remove();
    }, 5000);
}

// ========== BANDEJA DROPDOWN ==========
function toggleBandeja() {
    const dropdown = document.getElementById('bandejaDropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function presentarDesdeDropdown() {
    toggleBandeja();
    if (formularioAgregadoBandeja) {
        presentarPagarRUS();
    }
}

// ========== TOGGLE SECCIÓN PAGO ==========
function togglePagoSection(header) {
    const body = header.nextElementSibling;
    const icon = header.querySelector('i');

    if (body.style.display === 'none' || !body.style.display) {
        body.style.display = 'block';
        icon.classList.remove('fa-plus');
        icon.classList.add('fa-minus');
    } else {
        body.style.display = 'none';
        icon.classList.remove('fa-minus');
        icon.classList.add('fa-plus');
    }
}

// ========== CONFIRMAR PRESENTACIÓN (Paso 3 → Modal Sí/No) ==========
function confirmarPresentacion() {
    const medio = document.querySelector('input[name="metodoPago"]:checked');
    if (!medio) {
        mostrarMensajeError("Debe seleccionar un medio de pago.");
        return;
    }

    // Modal 1: ¿Confirma presentar/pagar? (Sí / No)
    mostrarModalConfirmacionPago();
}

// ========== MODAL CONFIRMACIÓN DE PAGO (Sí/No) - idéntico a PDT 621 ==========
function mostrarModalConfirmacionPago() {
    let modal = document.getElementById('modalConfirmacionPagoRUS');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalConfirmacionPagoRUS';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat modal-confirmacion-pago">
                <div class="modal-header-info">
                    <span></span>
                    <button class="modal-close-x" onclick="cerrarModalConfirmacionPagoRUS()">×</button>
                </div>
                <div class="modal-body-info">
                    <p>Sr. Contribuyente, una vez que se confirme el(los) pago(s) con su entidad bancaria se le estará generando una boleta de pago por cada tributo pagado. ¿Confirma que desea presentar/pagar los formularios?</p>
                </div>
                <div class="modal-footer-confirmacion">
                    <button class="btn-modal-si" onclick="confirmarPagoFinalRUS()">Sí</button>
                    <button class="btn-modal-no" onclick="cerrarModalConfirmacionPagoRUS()">No</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.classList.add('active');
}

function cerrarModalConfirmacionPagoRUS() {
    const modal = document.getElementById('modalConfirmacionPagoRUS');
    if (modal) modal.classList.remove('active');
}

// ========== CONFIRMAR PAGO FINAL → Modal Aceptar/Cancelar con método y monto ==========
function confirmarPagoFinalRUS() {
    cerrarModalConfirmacionPagoRUS();

    const metodoPago = document.querySelector('input[name="metodoPago"]:checked');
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
        'tarjeta': 'Tarjeta de Crédito o Débito'
    };

    const nombreMetodo = metodosNombres[metodoPago.value] || metodoPago.value;
    const montoPagar = document.getElementById('importeTotal').textContent;

    // Modal 2: Confirmación con método y monto (Aceptar / Cancelar)
    let modal = document.getElementById('modalConfirmacionFinalRUS');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalConfirmacionFinalRUS';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-info-sunat">
                <div class="modal-header-info">
                    <span>Confirmación de Pago</span>
                    <button class="modal-close-x" onclick="cerrarModalConfirmacionFinalRUS()">×</button>
                </div>
                <div class="modal-body-info">
                    <p id="modalConfirmacionFinalTexto"></p>
                </div>
                <div class="modal-footer-confirmacion">
                    <button class="btn-modal-aceptar" onclick="procesarPagoRUS()">Aceptar</button>
                    <button class="btn-modal-no" onclick="cerrarModalConfirmacionFinalRUS()">Cancelar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    document.getElementById('modalConfirmacionFinalTexto').innerHTML =
        `Sr. Contribuyente seleccionó <strong>${nombreMetodo}</strong>, el monto a pagar es: <strong>S/ ${montoPagar}</strong>, si es conforme seleccione el botón Aceptar.`;

    modal.classList.add('active');
}

function cerrarModalConfirmacionFinalRUS() {
    const modal = document.getElementById('modalConfirmacionFinalRUS');
    if (modal) modal.classList.remove('active');
}

// ========== PROCESAR PAGO (igual que PDT 621: spinner → constancia → paso 4) ==========
function procesarPagoRUS() {
    cerrarModalConfirmacionFinalRUS();

    const btnPresentar = document.querySelector('.btn-presentar');
    const textoOriginal = btnPresentar.innerHTML;
    btnPresentar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
    btnPresentar.disabled = true;

    setTimeout(() => {
        btnPresentar.innerHTML = textoOriginal;
        btnPresentar.disabled = false;

        pasosCompletados[3] = true;
        pasosCompletados[4] = true;

        generarConstancia();
        irAPaso(4);
    }, 2000);
}

// ========== GENERAR CONSTANCIA ==========
function generarConstancia() {
    const ruc = datosUsuario ? datosUsuario.ruc : "20100066603";
    const razon = datosUsuario ? (datosUsuario.razonSocial || datosUsuario.usuario) : "JUAN PEREZ";
    const periodo = document.getElementById('periodo').value;
    const now = new Date();
    const fecha = now.toLocaleString('es-PE');

    // Llenar datos paso 4
    document.getElementById('constRuc').textContent = ruc;
    document.getElementById('constRazonSocial').textContent = razon;
    document.getElementById('constFecha').textContent = fecha;

    document.getElementById('constNumOrden').textContent = Math.floor(Math.random() * 1000000000);
    document.getElementById('constPeriodoT').textContent = periodo;
    document.getElementById('constCat').textContent = document.getElementById('categoria').value;
    document.getElementById('constMonto').textContent = "S/ " + document.getElementById('importePagar').value;

    // Modal detalle
    document.getElementById('modalConstRuc').textContent = ruc;
    document.getElementById('modalConstRazon').textContent = razon;
    document.getElementById('modalConstPeriodo').textContent = periodo;
    document.getElementById('modalConstMonto').textContent = "S/ " + document.getElementById('importePagar').value;
    document.getElementById('modalConstTotal').textContent = "S/ " + document.getElementById('importePagar').value;

    // Modal detalle declaración
    document.getElementById('modalDetalleRuc').textContent = ruc;
    document.getElementById('modalDetalleRazon').textContent = razon;
    document.getElementById('modalDetallePeriodo').textContent = periodo;
    document.getElementById('modalDetalleNumOrden').textContent = document.getElementById('constNumOrden').textContent;
    document.getElementById('modalDetalleFecha').textContent = fecha;
    document.getElementById('modalDetalleCat').textContent = document.getElementById('categoria').value;
    document.getElementById('modalDetalleIngresos').textContent = document.getElementById('ingresosBrutos').value;
    document.getElementById('modalDetalleCompras').textContent = document.getElementById('compras').value;
    document.getElementById('modalDetalleCuota').textContent = document.getElementById('cuotaMensual').value;
    document.getElementById('modalDetalleInteres').textContent = document.getElementById('interesMoratorio').value || '0';
    document.getElementById('modalDetalleCompensacion').textContent = document.getElementById('compensacion').value || '0';
    document.getElementById('modalDetalleTotal').textContent = document.getElementById('importePagar').value;
}

// ========== VER DETALLE Y VER CONSTANCIA ==========
function mostrarDetalleDeclaracionRUS() {
    document.getElementById('modalDetalleRUS').classList.add('active');
}

function cerrarModalDetalleRUS() {
    document.getElementById('modalDetalleRUS').classList.remove('active');
}

function verConstanciaDetalle() {
    document.getElementById('modalConstancia').classList.add('active');
}

function cerrarModalConstancia() {
    document.getElementById('modalConstancia').classList.remove('active');
}

// ========== GUARDAR PDFs (EXACTO COMO PDT 621) ==========
function guardarDetalleRUSPDF() {
    const contenido = document.getElementById('modalDetalleContenido').innerHTML;
    const periodo = document.getElementById('modalDetallePeriodo')?.textContent || 'periodo';
    
    const blob = new Blob([`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Detalle Declaración RUS 1611 - ${periodo}</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 11px; padding: 20px; position: relative; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
                th, td { border: 1px solid #ddd; padding: 4px 6px; }
                th { background: #f5f5f5; }
                h3 { background: #f0f0f0; padding: 5px 10px; border-left: 3px solid #333; font-size: 12px; }
                .constancia-header-img { text-align: center; margin-bottom: 20px; }
                .constancia-titulo-principal { font-size: 16px; font-weight: bold; margin: 10px 0; }
                .constancia-subtitulo { font-size: 12px; margin-bottom: 10px; }
                .constancia-datos-key-value { margin: 15px 0; }
                .dato-row { padding: 5px 0; }
                .dato-label { font-weight: bold; display: inline-block; width: 200px; }
                .dato-value { display: inline-block; }
                fieldset { border: 1px solid #999; padding: 15px; margin: 15px 0; }
                legend { font-weight: bold; padding: 0 10px; }
                .constancia-datos-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
                .dato-item { padding: 5px 0; }
                .dato-item .label { font-weight: bold; display: block; }
                .dato-item .value { display: block; }
                .total-row { background: #fff3cd; font-weight: bold; }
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
    link.download = 'Detalle_RUS_1611_' + periodo + '.html';
    link.click();
    URL.revokeObjectURL(link.href);
}

function imprimirDetalleRUS() {
    const contenido = document.getElementById('modalDetalleContenido').innerHTML;
    const ventana = window.open('', '_blank');
    ventana.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Detalle Declaración RUS 1611</title>
            <style>
                body { font-family: Arial, sans-serif; font-size: 10px; padding: 15px; position: relative; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
                th, td { border: 1px solid #ddd; padding: 3px 5px; }
                th { background: #f5f5f5; }
                .constancia-header-img { text-align: center; margin-bottom: 15px; }
                .constancia-titulo-principal { font-size: 14px; font-weight: bold; margin: 8px 0; }
                .constancia-subtitulo { font-size: 10px; margin-bottom: 8px; }
                .constancia-datos-key-value { margin: 12px 0; }
                .dato-row { padding: 4px 0; }
                .dato-label { font-weight: bold; display: inline-block; width: 180px; }
                .dato-value { display: inline-block; }
                fieldset { border: 1px solid #999; padding: 12px; margin: 12px 0; }
                legend { font-weight: bold; padding: 0 8px; }
                .constancia-datos-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
                .dato-item { padding: 4px 0; }
                .dato-item .label { font-weight: bold; display: block; }
                .dato-item .value { display: block; }
                .total-row { background: #fff3cd; font-weight: bold; }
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

function guardarConstanciaRUSPDF() {
    const periodo = document.getElementById('modalConstPeriodo')?.textContent || 'periodo';
    const ruc = document.getElementById('modalConstRuc')?.textContent || 'RUC';
    const razonSocial = document.getElementById('modalConstRazon')?.textContent || '';
    const montoRus = document.getElementById('modalConstMonto')?.textContent || 'S/ 0';
    const totalPagar = document.getElementById('modalConstTotal')?.textContent || 'S/ 0';
    
    const contenido = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Constancia RUS 1611 - Período ${periodo}</title>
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
                <legend>Datos de la Declaración:</legend>
                <p><strong>RUC:</strong> ${ruc}</p>
                <p><strong>Razón Social:</strong> ${razonSocial}</p>
                <p><strong>Período:</strong> ${periodo}</p>
                <p><strong>Tipo de Declaración:</strong> Original</p>
            </fieldset>
            <fieldset>
                <legend>Detalle de Pago:</legend>
                <table>
                    <thead>
                        <tr><th>Tributo</th><th>Monto Pago</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>4131 - NUEVO RUS</td><td>${montoRus}</td></tr>
                    </tbody>
                    <tfoot>
                        <tr><td><strong>Total a pagar</strong></td><td>${totalPagar}</td></tr>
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
    link.download = 'Constancia_RUS_1611_' + periodo + '.html';
    link.click();
    URL.revokeObjectURL(link.href);
}

function imprimirConstanciaRUS() {
    const contenido = document.querySelector('.modal-body-constancia-simple').innerHTML;
    const ventana = window.open('', '_blank');
    ventana.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Constancia RUS 1611</title>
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

function enviarDetalleRUS() {
    alert('Funcionalidad de envío por correo en desarrollo.');
}

function enviarConstanciaRUS() {
    alert('Funcionalidad de envío por correo en desarrollo.');
}

// ========== CERRAR SESIÓN ==========
function cerrarSesion() {
    window.location.href = 'index.php';
}

// ========== FUNCIONES SIDEBAR ==========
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

function toggleSubmenu(element) {
    const icon = element.querySelector('i');
    const nextElement = element.nextElementSibling;
    
    if (element.classList.contains('collapsed')) {
        element.classList.remove('collapsed');
        if (icon) {
            icon.classList.remove('fa-caret-right');
            icon.classList.add('fa-caret-down');
        }
        if (nextElement && nextElement.classList.contains('submenu-items')) {
            nextElement.style.display = 'block';
        }
    } else {
        element.classList.add('collapsed');
        if (icon) {
            icon.classList.remove('fa-caret-down');
            icon.classList.add('fa-caret-right');
        }
        if (nextElement && nextElement.classList.contains('submenu-items')) {
            nextElement.style.display = 'none';
        }
    }
}

// ========== INICIALIZAR EVENTOS ==========
function inicializarEventos() {
    // Validación de campos numéricos
    ['ingresosBrutos', 'compras', 'interesMoratorio', 'compensacion'].forEach(id => {
        document.getElementById(id).addEventListener('input', function (e) {
            this.value = this.value.replace(/[^0-9.]/g, '');
        });
    });
    
    // Hacer que el input de período abra el calendario al hacer clic en cualquier parte
    const periodoInput = document.getElementById('periodo');
    if (periodoInput) {
        periodoInput.addEventListener('click', function() {
            this.showPicker();
        });
    }
}
// Función para mostrar consulta de declaraciones (placeholder)
function mostrarConsultaDeclaraciones() {
    alert('La consulta de declaraciones y pagos se muestra desde el formulario 621 (IGV Renta Mensual).\n\nPor favor, regrese a index.php para acceder a esta funcionalidad.');
    return false;
}