/**
 * BAJA DE GUÍA DE REMISIÓN ELECTRÓNICA - JavaScript
 */

let guiaSeleccionada = null;
let datosBaja = {};

const TIPOS_BAJA = {
    'durante': 'Durante el traslado, por cambio de destinatario',
    'antes': 'Antes de iniciar el traslado'
};

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php?redirect=baja-guia-remision';
        return;
    }
    cargarDatosUsuario();
    inicializarFechaHora();
});

function cargarDatosUsuario() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (usuario) {
        const datos = JSON.parse(usuario);
        const nombreEl = document.getElementById('nombreUsuario');
        if (nombreEl && datos.razonSocial) {
            nombreEl.textContent = datos.razonSocial;
        }
        const estadoEl = document.getElementById('estadoDomicilio');
        if (estadoEl) {
            estadoEl.textContent = datos.condicionDomicilio || 'Habido';
        }
    }
}

function inicializarFechaHora() {
    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);
}

function actualizarFechaHora() {
    const ahora = new Date();
    const opciones = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    const fechaHora = ahora.toLocaleDateString('es-PE', opciones).replace(',', '');
    const elemento = document.getElementById('fechaHora');
    if (elemento) elemento.textContent = fechaHora;
}

// ========== NAVEGACIÓN ==========
function toggleSubmenuBaja(elemento) {
    const submenu = elemento.nextElementSibling;
    const icono = elemento.querySelector('i');
    if (submenu && submenu.classList.contains('submenu-items')) {
        const isVisible = submenu.style.display === 'block';
        submenu.style.display = isVisible ? 'none' : 'block';
        if (icono) {
            icono.classList.toggle('fa-caret-right', isVisible);
            icono.classList.toggle('fa-caret-down', !isVisible);
        }
    }
}

function volverMenuSOL() {
    window.location.href = 'menu-sol.php';
}

function cerrarSesion() {
    if (confirm('¿Está seguro de cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = 'sol.php';
    }
}

// ========== PASO 1: VALIDACIÓN ==========
function validarPaso1() {
    const tipo = document.getElementById('tipoGRE').value;
    const serie = document.getElementById('serieGRE').value.trim();
    const numero = document.getElementById('numeroGRE').value.trim();
    const tipoBaja = document.getElementById('tipoBaja').value;
    
    const btn = document.getElementById('btnSiguiente1');
    btn.disabled = !(tipo && serie && numero && tipoBaja);
}

// ========== BÚSQUEDA DE GUÍA ==========
function buscarGuia() {
    const tipo = document.getElementById('tipoGRE').value;
    const serie = document.getElementById('serieGRE').value.trim().toUpperCase();
    const numero = document.getElementById('numeroGRE').value.trim();
    const tipoBaja = document.getElementById('tipoBaja').value;
    
    // Construir serie completa
    const serieCompleta = `${serie}-${String(parseInt(numero)).padStart(8, '0')}`;
    
    // Buscar en localStorage
    const guias = JSON.parse(localStorage.getItem('guias_remision') || '[]');
    const guia = guias.find(g => g.serie === serieCompleta && g.estado === 'EMITIDA');
    
    if (guia) {
        guiaSeleccionada = guia;
        datosBaja.tipoBaja = tipoBaja;
        datosBaja.tipoBajaTexto = TIPOS_BAJA[tipoBaja];
        
        // Mostrar modal de atención
        document.getElementById('modalAtencion').style.display = 'flex';
    } else {
        // Guía no encontrada
        document.getElementById('modalNoEncontrada').style.display = 'flex';
    }
}

function cerrarModalAtencion() {
    document.getElementById('modalAtencion').style.display = 'none';
    mostrarInformacionPreliminar();
}

function cerrarModalNoEncontrada() {
    document.getElementById('modalNoEncontrada').style.display = 'none';
}

function mostrarInformacionPreliminar() {
    // Llenar datos de información preliminar
    document.getElementById('infTipoGRE').textContent = guiaSeleccionada.tipoTexto || 'GRE-Remitente';
    document.getElementById('infNumeracion').textContent = guiaSeleccionada.serie;
    document.getElementById('infFechaEmision').textContent = guiaSeleccionada.fechaEmisionTexto || '-';
    document.getElementById('infModalidad').textContent = guiaSeleccionada.modalidadTexto || '-';
    document.getElementById('infEventos').textContent = '-';
    document.getElementById('infTipoBaja').textContent = datosBaja.tipoBajaTexto;
    
    // Cambiar de paso
    document.getElementById('paso1DatosGuia').style.display = 'none';
    document.getElementById('paso2Preliminar').style.display = 'block';
}

function volverPaso1() {
    document.getElementById('paso2Preliminar').style.display = 'none';
    document.getElementById('paso1DatosGuia').style.display = 'block';
}

// ========== CONFIRMACIÓN DE BAJA ==========
function confirmarBaja() {
    document.getElementById('confirmarSerie').textContent = guiaSeleccionada.serie;
    document.getElementById('modalConfirmar').style.display = 'flex';
}

function cerrarModalConfirmar() {
    document.getElementById('modalConfirmar').style.display = 'none';
}

function ejecutarBaja() {
    cerrarModalConfirmar();
    
    // Dar de baja en localStorage
    let guias = JSON.parse(localStorage.getItem('guias_remision') || '[]');
    const index = guias.findIndex(g => g.serie === guiaSeleccionada.serie);
    
    const ahora = new Date();
    const fechaBajaTexto = `${String(ahora.getDate()).padStart(2,'0')}/${String(ahora.getMonth()+1).padStart(2,'0')}/${ahora.getFullYear()} ${String(ahora.getHours()).padStart(2,'0')}:${String(ahora.getMinutes()).padStart(2,'0')}`;
    
    if (index !== -1) {
        guias[index].estado = 'BAJA';
        guias[index].fechaBaja = ahora.toISOString();
        guias[index].fechaBajaTexto = fechaBajaTexto;
        guias[index].tipoBaja = datosBaja.tipoBaja;
        guias[index].tipoBajaTexto = datosBaja.tipoBajaTexto;
        localStorage.setItem('guias_remision', JSON.stringify(guias));
    }
    
    // Guardar datos para mostrar
    datosBaja.fechaBajaTexto = fechaBajaTexto;
    
    mostrarBajaRealizada();
}

function mostrarBajaRealizada() {
    // Llenar datos de baja realizada
    document.getElementById('bajaFechaHora').textContent = datosBaja.fechaBajaTexto;
    document.getElementById('bajaTipoGRE').textContent = guiaSeleccionada.tipoTexto || 'GRE-Remitente';
    document.getElementById('bajaNumeracion').textContent = guiaSeleccionada.serie;
    document.getElementById('bajaFechaEmision').textContent = guiaSeleccionada.fechaEmisionTexto || '-';
    document.getElementById('bajaModalidad').textContent = guiaSeleccionada.modalidadTexto || '-';
    document.getElementById('bajaEventos').textContent = '-';
    document.getElementById('bajaTipoBaja').textContent = datosBaja.tipoBajaTexto;
    
    // Cambiar de paso
    document.getElementById('paso2Preliminar').style.display = 'none';
    document.getElementById('paso3BajaRealizada').style.display = 'block';
    
    mostrarNotificacion('Baja realizada con éxito', 'success');
}

// ========== ACCIONES POST-BAJA ==========
function enviarCorreo() {
    document.getElementById('modalEnviarCorreo').style.display = 'flex';
}

function cerrarModalCorreo() {
    document.getElementById('modalEnviarCorreo').style.display = 'none';
}

function enviarCorreoEmail() {
    const email = document.getElementById('emailBaja').value.trim();
    if (!email) {
        mostrarNotificacion('Ingrese un correo electrónico', 'warning');
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        mostrarNotificacion('Correo electrónico inválido', 'warning');
        return;
    }
    cerrarModalCorreo();
    mostrarNotificacion(`Constancia de baja enviada a ${email}`, 'success');
}

function descargarPDFBaja() {
    generarPDFBaja();
}

function generarPDFBaja() {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    
    const ventanaPDF = window.open('', '_blank');
    ventanaPDF.document.write(`
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Baja de GRE - ${guiaSeleccionada.serie}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: Arial, sans-serif; 
            font-size: 11px; 
            padding: 20px;
            background: #fff;
        }
        .container {
            max-width: 700px;
            margin: 0 auto;
            border: 1px solid #ccc;
            padding: 20px;
        }
        .header {
            text-align: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid #1a3a6c;
        }
        .header h1 {
            font-size: 14px;
            color: #1a3a6c;
            margin-bottom: 5px;
        }
        .header p {
            font-size: 11px;
            color: #666;
        }
        .seccion {
            margin-bottom: 20px;
        }
        .seccion-titulo {
            font-size: 12px;
            font-weight: bold;
            color: #1a3a6c;
            margin-bottom: 10px;
            padding-bottom: 5px;
            border-bottom: 1px solid #ddd;
        }
        .dato-fila {
            display: flex;
            margin-bottom: 5px;
            font-size: 11px;
        }
        .dato-label {
            min-width: 220px;
            color: #555;
        }
        .dato-valor {
            color: #000;
            font-weight: 500;
        }
        .estado-baja {
            background: #ffebee;
            color: #c62828;
            padding: 8px 15px;
            border-radius: 4px;
            text-align: center;
            font-weight: bold;
            margin: 20px 0;
        }
        .footer {
            margin-top: 20px;
            padding-top: 15px;
            border-top: 1px solid #ddd;
            font-size: 9px;
            text-align: center;
            color: #666;
        }
        .marca-agua {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 50px;
            color: rgba(200, 200, 200, 0.2);
            font-weight: bold;
            z-index: -1;
            pointer-events: none;
        }
        @media print {
            body { padding: 0; }
            .container { border: 1px solid #000; }
        }
    </style>
</head>
<body>
    <div class="marca-agua">DOCUMENTO EDUCATIVO</div>
    <div class="container">
        <div class="header">
            <h1>CONSTANCIA DE BAJA DE GUÍA DE REMISIÓN ELECTRÓNICA</h1>
            <p>${usuarioData.razonSocial || 'EMPRESA'} - RUC: ${usuarioData.ruc || '00000000000'}</p>
        </div>
        
        <div class="estado-baja">
            GUÍA DE REMISIÓN ELECTRÓNICA DADA DE BAJA
        </div>
        
        <div class="seccion">
            <div class="seccion-titulo">Datos de la Baja</div>
            <div class="dato-fila">
                <span class="dato-label">Fecha y hora de la baja:</span>
                <span class="dato-valor">${datosBaja.fechaBajaTexto}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Tipo de baja:</span>
                <span class="dato-valor">${datosBaja.tipoBajaTexto}</span>
            </div>
        </div>
        
        <div class="seccion">
            <div class="seccion-titulo">Datos de la Guía de Remisión</div>
            <div class="dato-fila">
                <span class="dato-label">Tipo de GRE:</span>
                <span class="dato-valor">${guiaSeleccionada.tipoTexto || 'GRE-Remitente'}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Numeración de GRE:</span>
                <span class="dato-valor">${guiaSeleccionada.serie}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Fecha y hora de emisión:</span>
                <span class="dato-valor">${guiaSeleccionada.fechaEmisionTexto || '-'}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Modalidad de Transporte:</span>
                <span class="dato-valor">${guiaSeleccionada.modalidadTexto || '-'}</span>
            </div>
        </div>
        
        <div class="footer">
            Este documento es una representación de la constancia de baja generada en el Sistema de Emisión Electrónico de la SUNAT.
            <br>Consulta de validez en SUNAT Virtual: www.sunat.gob.pe
        </div>
    </div>
    <script>
        window.onload = function() { window.print(); };
    </script>
</body>
</html>
    `);
    ventanaPDF.document.close();
}

function nuevaBaja() {
    // Limpiar datos
    guiaSeleccionada = null;
    datosBaja = {};
    
    // Limpiar formulario
    document.getElementById('tipoGRE').value = '';
    document.getElementById('serieGRE').value = '';
    document.getElementById('numeroGRE').value = '';
    document.getElementById('tipoBaja').value = '';
    document.getElementById('btnSiguiente1').disabled = true;
    
    // Volver al paso 1
    document.getElementById('paso3BajaRealizada').style.display = 'none';
    document.getElementById('paso1DatosGuia').style.display = 'block';
}

// ========== UTILIDADES ==========
function mostrarNotificacion(mensaje, tipo = 'info') {
    const existente = document.querySelector('.notificacion');
    if (existente) existente.remove();
    
    const iconos = {
        success: 'check-circle',
        error: 'times-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    
    const colores = {
        success: { bg: '#e8f5e9', border: '#4caf50', color: '#2e7d32' },
        error: { bg: '#ffebee', border: '#f44336', color: '#c62828' },
        warning: { bg: '#fff3e0', border: '#ff9800', color: '#e65100' },
        info: { bg: '#e3f2fd', border: '#2196f3', color: '#1565c0' }
    };
    
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 13px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
        background: ${colores[tipo].bg};
        border: 1px solid ${colores[tipo].border};
        color: ${colores[tipo].color};
    `;
    notificacion.innerHTML = `<i class="fas fa-${iconos[tipo]}"></i><span>${mensaje}</span>`;
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}