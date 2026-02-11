/**
 * SIMULADOR SUNAT - JavaScript del Módulo SIRE
 * Sistema Integrado de Registros Electrónicos
 * VERSIÓN CORREGIDA - Flujo completo de propuestas y generación
 */

// ========== DATOS DE EJEMPLO POR PERÍODO ==========
// NOTA EDUCATIVA: Datos ajustados para que PDT 621 muestre valores positivos
// IGV Ventas debe ser MAYOR que IGV Compras para generar tributo a pagar
const DATOS_SIRE = {
    '2025-12': {
        ventas: [
            { 
                tipo: '01', 
                descripcion: 'Factura', 
                cantidad: 15, 
                exportacion: 0, 
                baseImponible: 185000.00, 
                descuento: 0, 
                igv: 33300.00, 
                descIgv: 0, 
                exonerada: 0,
                inafecta: 0,
                isc: 0,
                baseArrozPilado: 0,
                impuestoArrozPilado: 0,
                icbp: 0,
                otrosConceptos: 0,
                importeTotal: 218300.00
            },
            { 
                tipo: '03', 
                descripcion: 'Boleta de Venta', 
                cantidad: 250, 
                exportacion: 0, 
                baseImponible: 45000.00, 
                descuento: 0, 
                igv: 8100.00, 
                descIgv: 0, 
                exonerada: 0,
                inafecta: 0,
                isc: 0,
                baseArrozPilado: 0,
                impuestoArrozPilado: 0,
                icbp: 0,
                otrosConceptos: 0,
                importeTotal: 53100.00
            }
        ],
        compras: [
            { tipo: '01', descripcion: 'Factura', cantidad: 20, baseImponible: 120000.00, igv: 21600.00, noGravado: 0 },
            { tipo: '14', descripcion: 'Recibo Servicios', cantidad: 5, baseImponible: 2500.00, igv: 450.00, noGravado: 0 }
        ],
        // Datos detallados para propuesta VENTAS - Total BI: 230,000 IGV: 41,400
        propuestaVentas: [
            { inc: '', desPer: '', fechaEmision: '02/12/2025', fechaVcto: '02/01/2026', tipoCp: '01', serie: 'F001', numero: '00001001', ruc: '20512376218', razonSocial: 'DISTRIBUIDORA COMERCIAL DEL NORTE SAC', baseImponible: 25000.00, igv: 4500.00, noGravado: 0, total: 29500.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '04/12/2025', fechaVcto: '04/01/2026', tipoCp: '01', serie: 'F001', numero: '00001002', ruc: '20604319600', razonSocial: 'INVERSIONES TECNOLOGICAS PERU SRL', baseImponible: 18500.00, igv: 3330.00, noGravado: 0, total: 21830.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '05/12/2025', fechaVcto: '05/01/2026', tipoCp: '01', serie: 'F001', numero: '00001003', ruc: '20492574067', razonSocial: 'CORPORACION INDUSTRIAL ANDINA SAC', baseImponible: 32000.00, igv: 5760.00, noGravado: 0, total: 37760.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '08/12/2025', fechaVcto: '08/01/2026', tipoCp: '01', serie: 'F001', numero: '00001004', ruc: '20600508548', razonSocial: 'GRUPO EMPRESARIAL LIMA SAC', baseImponible: 45000.00, igv: 8100.00, noGravado: 0, total: 53100.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '10/12/2025', fechaVcto: '10/01/2026', tipoCp: '01', serie: 'F001', numero: '00001005', ruc: '20506602069', razonSocial: 'COMERCIALIZADORA INTEGRAL DEL SUR EIRL', baseImponible: 15500.00, igv: 2790.00, noGravado: 0, total: 18290.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '12/12/2025', fechaVcto: '12/01/2026', tipoCp: '01', serie: 'F001', numero: '00001006', ruc: '20100053455', razonSocial: 'SERVICIOS LOGISTICOS NACIONALES SA', baseImponible: 28000.00, igv: 5040.00, noGravado: 0, total: 33040.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '15/12/2025', fechaVcto: '15/01/2026', tipoCp: '01', serie: 'F001', numero: '00001007', ruc: '20301234567', razonSocial: 'IMPORTADORA Y EXPORTADORA CENTRAL SAC', baseImponible: 21000.00, igv: 3780.00, noGravado: 0, total: 24780.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '03/12/2025', fechaVcto: '', tipoCp: '03', serie: 'B001', numero: '00005001', ruc: '42589632', razonSocial: 'CLIENTE CONSUMIDOR FINAL', baseImponible: 850.00, igv: 153.00, noGravado: 0, total: 1003.00, tipoDocId: '1', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '06/12/2025', fechaVcto: '', tipoCp: '03', serie: 'B001', numero: '00005002', ruc: '45678912', razonSocial: 'CONSUMIDOR VARIOS', baseImponible: 1200.00, igv: 216.00, noGravado: 0, total: 1416.00, tipoDocId: '1', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '09/12/2025', fechaVcto: '', tipoCp: '03', serie: 'B001', numero: '00005003', ruc: '', razonSocial: 'CLIENTES VARIOS - CONSOLIDADO DIARIO', baseImponible: 42950.00, igv: 7731.00, noGravado: 0, total: 50681.00, tipoDocId: '0', estComp: '1', tipoOper: '0101' },
            // Registro MANUAL de ejemplo (editable y eliminable)
            { esManual: true, inc: '', desPer: '', fechaEmision: '19/12/2025', fechaVcto: '19/01/2026', tipoCp: '01', serie: 'F001', numero: '00001234', ruc: '20123456789', razonSocial: 'MI CLIENTE MANUAL S.A.C.', tipoDocId: '6', baseImponible: 5000.00, igv: 900.00, noGravado: 0, total: 5900.00, moneda: 'PEN', tipoCambio: '1.000', estComp: '1', tipoOper: '0101', carSunat: 'MANUAL-001' }
        ],
        // Datos detallados para propuesta COMPRAS - Total BI: 122,500 IGV: 22,050
        propuestaCompras: [
            { fechaEmision: '01/12/2025', fechaVcto: '31/12/2025', tipoCp: '01', serie: 'F001', numero: '00045678', ruc: '20100047218', razonSocial: 'MAYORISTA NACIONAL DE PRODUCTOS SAC', baseImponible: 35000.00, igv: 6300.00, noGravado: 0, isc: 0, total: 41300.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '03/12/2025', fechaVcto: '02/01/2026', tipoCp: '01', serie: 'E001', numero: '00012345', ruc: '20604319600', razonSocial: 'IMPORTADORA ASIA PACIFICO SRL', baseImponible: 28000.00, igv: 5040.00, noGravado: 0, isc: 0, total: 33040.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '06/12/2025', fechaVcto: '05/01/2026', tipoCp: '01', serie: 'F002', numero: '00089456', ruc: '20492574067', razonSocial: 'DISTRIBUIDORA INDUSTRIAL DEL CENTRO SAC', baseImponible: 22000.00, igv: 3960.00, noGravado: 0, isc: 0, total: 25960.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '10/12/2025', fechaVcto: '09/01/2026', tipoCp: '01', serie: 'F001', numero: '00023456', ruc: '20600508548', razonSocial: 'PROVEEDOR LOGISTICO INTEGRAL EIRL', baseImponible: 18500.00, igv: 3330.00, noGravado: 0, isc: 0, total: 21830.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '15/12/2025', fechaVcto: '14/01/2026', tipoCp: '01', serie: 'F003', numero: '00067890', ruc: '20506602069', razonSocial: 'SUMINISTROS COMERCIALES DEL NORTE SA', baseImponible: 16500.00, igv: 2970.00, noGravado: 0, isc: 0, total: 19470.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '05/12/2025', fechaVcto: '04/01/2026', tipoCp: '14', serie: '', numero: '12345678', ruc: '20100130204', razonSocial: 'LUZ DEL SUR SAA', baseImponible: 850.00, igv: 153.00, noGravado: 0, isc: 0, total: 1003.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '08/12/2025', fechaVcto: '07/01/2026', tipoCp: '14', serie: '', numero: '87654321', ruc: '20100154057', razonSocial: 'SEDAPAL SA', baseImponible: 320.00, igv: 57.60, noGravado: 0, isc: 0, total: 377.60, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '12/12/2025', fechaVcto: '11/01/2026', tipoCp: '14', serie: '', numero: '45678912', ruc: '20100017491', razonSocial: 'TELEFONICA DEL PERU SAA', baseImponible: 450.00, igv: 81.00, noGravado: 0, isc: 0, total: 531.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '18/12/2025', fechaVcto: '17/01/2026', tipoCp: '14', serie: '', numero: '78912345', ruc: '20100188628', razonSocial: 'AMERICA MOVIL PERU SAC - CLARO', baseImponible: 380.00, igv: 68.40, noGravado: 0, isc: 0, total: 448.40, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '20/12/2025', fechaVcto: '19/01/2026', tipoCp: '14', serie: '', numero: '32165498', ruc: '20100073723', razonSocial: 'CALIDDA - GAS NATURAL DE LIMA Y CALLAO SA', baseImponible: 500.00, igv: 90.00, noGravado: 0, isc: 0, total: 590.00, tipoDocId: '6', estComp: '1' }
        ]
    },
    '2025-11': {
        ventas: [
            { 
                tipo: '01', 
                descripcion: 'Factura', 
                cantidad: 13, 
                exportacion: 0, 
                baseImponible: 165000.00, 
                descuento: 0, 
                igv: 29700.00, 
                descIgv: 0, 
                exonerada: 0,
                inafecta: 0,
                isc: 0,
                baseArrozPilado: 0,
                impuestoArrozPilado: 0,
                icbp: 0,
                otrosConceptos: 0,
                importeTotal: 194700.00
            },
            { 
                tipo: '03', 
                descripcion: 'Boleta de Venta', 
                cantidad: 180, 
                exportacion: 0, 
                baseImponible: 38000.00, 
                descuento: 0, 
                igv: 6840.00, 
                descIgv: 0, 
                exonerada: 0,
                inafecta: 0,
                isc: 0,
                baseArrozPilado: 0,
                impuestoArrozPilado: 0,
                icbp: 0,
                otrosConceptos: 0,
                importeTotal: 44840.00
            }
        ],
        compras: [
            { tipo: '01', descripcion: 'Factura', cantidad: 11, baseImponible: 95000.00, igv: 17100.00, noGravado: 0 },
            { tipo: '14', descripcion: 'Recibo Servicios', cantidad: 4, baseImponible: 2200.00, igv: 396.00, noGravado: 0 }
        ],
        propuestaVentas: [
            { inc: '', desPer: '', fechaEmision: '01/11/2025', fechaVcto: '01/12/2025', tipoCp: '01', serie: 'F001', numero: '00000901', ruc: '20512376218', razonSocial: 'DISTRIBUIDORA COMERCIAL DEL NORTE SAC', baseImponible: 22000.00, igv: 3960.00, noGravado: 0, total: 25960.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '03/11/2025', fechaVcto: '03/12/2025', tipoCp: '01', serie: 'F001', numero: '00000902', ruc: '20604319600', razonSocial: 'INVERSIONES TECNOLOGICAS PERU SRL', baseImponible: 15000.00, igv: 2700.00, noGravado: 0, total: 17700.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '05/11/2025', fechaVcto: '05/12/2025', tipoCp: '01', serie: 'F001', numero: '00000903', ruc: '20492574067', razonSocial: 'CORPORACION INDUSTRIAL ANDINA SAC', baseImponible: 28000.00, igv: 5040.00, noGravado: 0, total: 33040.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '07/11/2025', fechaVcto: '07/12/2025', tipoCp: '01', serie: 'F001', numero: '00000904', ruc: '20600508548', razonSocial: 'GRUPO EMPRESARIAL LIMA SAC', baseImponible: 35000.00, igv: 6300.00, noGravado: 0, total: 41300.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' },
            { inc: '', desPer: '', fechaEmision: '10/11/2025', fechaVcto: '10/12/2025', tipoCp: '01', serie: 'F001', numero: '00000905', ruc: '20100053455', razonSocial: 'SERVICIOS LOGISTICOS NACIONALES SA', baseImponible: 18000.00, igv: 3240.00, noGravado: 0, total: 21240.00, tipoDocId: '6', estComp: '1', tipoOper: '0101' }
        ],
        propuestaCompras: [
            { fechaEmision: '02/11/2025', fechaVcto: '02/12/2025', tipoCp: '01', serie: 'F001', numero: '00034567', ruc: '20100047218', razonSocial: 'MAYORISTA NACIONAL DE PRODUCTOS SAC', baseImponible: 28000.00, igv: 5040.00, noGravado: 0, isc: 0, total: 33040.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '05/11/2025', fechaVcto: '05/12/2025', tipoCp: '01', serie: 'E001', numero: '00011234', ruc: '20604319600', razonSocial: 'IMPORTADORA ASIA PACIFICO SRL', baseImponible: 22000.00, igv: 3960.00, noGravado: 0, isc: 0, total: 25960.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '08/11/2025', fechaVcto: '08/12/2025', tipoCp: '01', serie: 'F002', numero: '00078345', ruc: '20492574067', razonSocial: 'DISTRIBUIDORA INDUSTRIAL DEL CENTRO SAC', baseImponible: 18000.00, igv: 3240.00, noGravado: 0, isc: 0, total: 21240.00, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '12/11/2025', fechaVcto: '12/12/2025', tipoCp: '14', serie: '', numero: '11223344', ruc: '20100130204', razonSocial: 'LUZ DEL SUR SAA', baseImponible: 720.00, igv: 129.60, noGravado: 0, isc: 0, total: 849.60, tipoDocId: '6', estComp: '1' },
            { fechaEmision: '15/11/2025', fechaVcto: '15/12/2025', tipoCp: '14', serie: '', numero: '55667788', ruc: '20100154057', razonSocial: 'SEDAPAL SA', baseImponible: 280.00, igv: 50.40, noGravado: 0, isc: 0, total: 330.40, tipoDocId: '6', estComp: '1' }
        ]
    },
    '2024-12': {
        ventas: [
            { tipo: '01', descripcion: 'Factura', cantidad: 82, exportacion: 0, baseImponible: 347219.83, descuento: 0, igv: 62499.57, descIgv: 0, exonerada: 0, inafecta: 0, isc: 0, baseArrozPilado: 0, impuestoArrozPilado: 0, icbp: 0, otrosConceptos: 0, importeTotal: 409719.40 },
            { tipo: '03', descripcion: 'Boleta de Venta', cantidad: 1, exportacion: 0, baseImponible: 2658.88, descuento: 0, igv: 478.60, descIgv: 0, exonerada: 0, inafecta: 0, isc: 0, baseArrozPilado: 0, impuestoArrozPilado: 0, icbp: 0, otrosConceptos: 0, importeTotal: 3137.48 },
            { tipo: '07', descripcion: 'Nota de Crédito', cantidad: 2, exportacion: 0, baseImponible: -10508.47, descuento: -932.20, igv: -1891.52, descIgv: -167.80, exonerada: 0, inafecta: 0, isc: 0, baseArrozPilado: 0, impuestoArrozPilado: 0, icbp: 0, otrosConceptos: 0, importeTotal: -12399.99 }
        ],
        compras: [
            { tipo: '01', descripcion: 'Factura', cantidad: 65, baseImponible: 285420.50, igv: 51375.69, noGravado: 0 },
            { tipo: '07', descripcion: 'Nota de Crédito', cantidad: 3, baseImponible: -5200.00, igv: -936.00, noGravado: 0 }
        ]
    },
    '2024-11': {
        ventas: [
            { tipo: '01', descripcion: 'Factura', cantidad: 75, exportacion: 0, baseImponible: 298500.00, descuento: 0, igv: 53730.00, descIgv: 0, exonerada: 0, inafecta: 0, isc: 0, baseArrozPilado: 0, impuestoArrozPilado: 0, icbp: 0, otrosConceptos: 0, importeTotal: 352230.00 },
            { tipo: '03', descripcion: 'Boleta de Venta', cantidad: 3, exportacion: 0, baseImponible: 4520.50, descuento: 0, igv: 813.69, descIgv: 0, exonerada: 0, inafecta: 0, isc: 0, baseArrozPilado: 0, impuestoArrozPilado: 0, icbp: 0, otrosConceptos: 0, importeTotal: 5334.19 },
            { tipo: '07', descripcion: 'Nota de Crédito', cantidad: 1, exportacion: 0, baseImponible: -3500.00, descuento: 0, igv: -630.00, descIgv: 0, exonerada: 0, inafecta: 0, isc: 0, baseArrozPilado: 0, impuestoArrozPilado: 0, icbp: 0, otrosConceptos: 0, importeTotal: -4130.00 }
        ],
        compras: [
            { tipo: '01', descripcion: 'Factura', cantidad: 58, baseImponible: 245800.00, igv: 44244.00, noGravado: 0 },
            { tipo: '07', descripcion: 'Nota de Crédito', cantidad: 2, baseImponible: -2800.00, igv: -504.00, noGravado: 0 }
        ]
    }
};

// ========== VARIABLES GLOBALES ==========
let periodoActual = '2025-12';
let tipoAccion = 'ventas'; // ventas o compras

// Estado de propuestas aceptadas por período
let propuestasAceptadas = {};

// Estados dinámicos de meses (se actualiza al registrar)
let estadosMesesDinamicos = {
    '2025': {
        '12': 'no-presentado', '11': 'no-presentado', '10': 'no-presentado',
        '09': 'no-presentado', '08': 'presentado', '07': 'presentado',
        '06': 'presentado', '05': 'presentado', '04': 'presentado',
        '03': 'presentado', '02': 'presentado', '01': 'presentado'
    },
    '2024': {
        '12': 'presentado', '11': 'presentado', '10': 'no-presentado',
        '09': 'no-presentado', '08': 'presentado', '07': 'presentado',
        '06': 'presentado', '05': 'presentado', '04': 'presentado',
        '03': 'presentado', '02': 'presentado', '01': 'presentado'
    },
    '2023': {
        '12': 'presentado', '11': 'presentado', '10': 'presentado',
        '09': 'presentado', '08': 'presentado', '07': 'presentado',
        '06': 'presentado', '05': 'presentado', '04': 'presentado',
        '03': 'presentado', '02': 'presentado', '01': 'presentado'
    }
};


// ========== SISTEMA DE NOTIFICACIONES SUNAT ==========
function mostrarNotificacion(mensaje, tipo = 'info', duracion = 4000) {
    const anterior = document.getElementById('notificacionSunat');
    if (anterior) anterior.remove();
    
    const notif = document.createElement('div');
    notif.id = 'notificacionSunat';
    
    const iconos = {
        info: 'fa-info-circle',
        success: 'fa-check-circle', 
        warning: 'fa-exclamation-triangle',
        error: 'fa-times-circle'
    };
    
    const colores = {
        info: { bg: '#e3f2fd', border: '#2196F3', text: '#1565C0' },
        success: { bg: '#e8f5e9', border: '#4CAF50', text: '#2E7D32' },
        warning: { bg: '#fff3e0', border: '#FF9800', text: '#E65100' },
        error: { bg: '#ffebee', border: '#f44336', text: '#c62828' }
    };
    
    const color = colores[tipo] || colores.info;
    
    notif.innerHTML = `
        <i class="fas ${iconos[tipo] || iconos.info}"></i>
        <span>${mensaje}</span>
        <button onclick="this.parentElement.remove()" style="background:none;border:none;font-size:18px;cursor:pointer;color:${color.text};margin-left:10px;">&times;</button>
    `;
    
    notif.style.cssText = `
        position:fixed;top:70px;right:20px;padding:12px 20px;border-radius:4px;
        display:flex;align-items:center;gap:10px;z-index:10000;max-width:450px;
        box-shadow:0 4px 12px rgba(0,0,0,0.15);font-size:14px;
        background:${color.bg};border-left:4px solid ${color.border};color:${color.text};
        animation:slideInNotif 0.3s ease;
    `;
    
    document.body.appendChild(notif);
    
    if (duracion > 0) {
        setTimeout(() => {
            if (notif.parentElement) {
                notif.style.opacity = '0';
                notif.style.transform = 'translateX(100%)';
                setTimeout(() => notif.remove(), 300);
            }
        }, duracion);
    }
    
    console.log(`[${tipo.toUpperCase()}] ${mensaje}`);
}

// Estilos de animación
if (!document.getElementById('notifStyles')) {
    const style = document.createElement('style');
    style.id = 'notifStyles';
    style.textContent = '@keyframes slideInNotif{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}';
    document.head.appendChild(style);
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function() {
    verificarSesion();
    inicializarPeriodo();
    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);
    
    // Cargar nombre de usuario
    cargarDatosUsuario();
    
    // Cargar estado guardado
    cargarEstadoGuardado();
    
    // *** Cargar constancias y períodos presentados desde sessionStorage ***
    cargarConstanciasDesdeStorage();
    restaurarPeriodosPresentados();
    
    // Cargar datos iniciales
    cargarDatosVentas();
    cargarDatosCompras();
    cargarPropuestaVentas();
    cargarPropuestaCompras();
    
    // *** IMPORTANTE: Cargar preliminar automáticamente desde propuesta ***
    // Usar timeout mayor para asegurar que los datos de propuesta ya estén listos
    setTimeout(() => {
        console.log('🔄 Iniciando carga automática de preliminares...');
        console.log('📊 Propuesta Ventas:', DATOS_SIRE[periodoActual]?.propuestaVentas?.length || 0, 'registros');
        console.log('📊 Propuesta Compras:', DATOS_SIRE[periodoActual]?.propuestaCompras?.length || 0, 'registros');
        
        cargarPreliminarDesdePropuesta();  // Ventas
        restaurarPreliminarCompras();       // Compras
        
        console.log('✅ Preliminares cargados automáticamente desde propuestas');
    }, 500);
    
    // Actualizar vista de generación
    actualizarVistaGeneracion();
    
    // Actualizar gráficos de inconsistencias
    actualizarGraficosInconsistencias();
    
    // Verificar parámetros de URL
    const urlParams = new URLSearchParams(window.location.search);
    const tipo = urlParams.get('tipo');
    const vista = urlParams.get('vista');
    
    // Si viene con tipo=ventas o tipo=compras, ir a esa vista y abrir sidebar
    if (tipo === 'ventas') {
        cambiarVista('ventas');
        abrirSidebarVentas();
    } else if (tipo === 'compras') {
        cambiarVista('compras');
        abrirSidebarCompras();
    } else if (vista) {
        cambiarVista(vista);
    }
});

// ========== CARGAR DATOS USUARIO ==========
function cargarDatosUsuario() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (usuario) {
        const datosUsuario = JSON.parse(usuario);
        const nombreElement = document.getElementById('nombreUsuario');
        if (nombreElement && datosUsuario.razonSocial) {
            nombreElement.textContent = datosUsuario.razonSocial;
        }
    }
}

// Función auxiliar para obtener datos del usuario actual
function obtenerDatosUsuario() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (usuario) {
        try {
            return JSON.parse(usuario);
        } catch (e) {
            console.error('Error parseando datos de usuario:', e);
        }
    }
    // Valores por defecto si no hay usuario en sesión
    return {
        ruc: '20537211092',
        razonSocial: 'EMPRESA DE TRANSPORTES JN & L E.I.R.L.'
    };
}

// ========== ABRIR SIDEBAR EN VENTAS ==========
function abrirSidebarVentas() {
    // Abrir menú Registros Electrónicos
    const menuRegistros = document.querySelector('.menu-item');
    if (menuRegistros) {
        const submenu = menuRegistros.nextElementSibling;
        if (submenu && submenu.classList.contains('submenu')) {
            submenu.classList.add('show');
            const icon = menuRegistros.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-caret-right');
                icon.classList.add('fa-caret-down');
            }
        }
    }
    
    // Abrir submenú de Ventas
    const submenuVentas = document.querySelector('.submenu-item');
    if (submenuVentas) {
        const submenu2 = submenuVentas.nextElementSibling;
        if (submenu2 && submenu2.classList.contains('submenu2')) {
            submenu2.classList.add('show');
            const icon = submenuVentas.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-caret-right');
                icon.classList.add('fa-caret-down');
            }
        }
        // Marcar como activo
        const linkVentas = submenu2?.querySelector('.submenu2-item');
        if (linkVentas) {
            linkVentas.classList.add('active');
        }
    }
    
    // Quitar active de Generación
    const menuGeneracion = document.querySelector('.menu-item.active-menu');
    if (menuGeneracion) {
        menuGeneracion.classList.remove('active-menu');
    }
}

// ========== ABRIR SIDEBAR EN COMPRAS ==========
function abrirSidebarCompras() {
    // Abrir menú Registros Electrónicos
    const menuRegistros = document.querySelector('.menu-item');
    if (menuRegistros) {
        const submenu = menuRegistros.nextElementSibling;
        if (submenu && submenu.classList.contains('submenu')) {
            submenu.classList.add('show');
            const icon = menuRegistros.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-caret-right');
                icon.classList.add('fa-caret-down');
            }
        }
    }
    
    // Abrir submenú de Compras (segundo submenu-item)
    const submenuItems = document.querySelectorAll('.submenu-item');
    if (submenuItems.length >= 2) {
        const submenuCompras = submenuItems[1];
        const submenu2 = submenuCompras.nextElementSibling;
        if (submenu2 && submenu2.classList.contains('submenu2')) {
            submenu2.classList.add('show');
            const icon = submenuCompras.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-caret-right');
                icon.classList.add('fa-caret-down');
            }
        }
        // Marcar como activo
        const linkCompras = submenu2?.querySelector('.submenu2-item');
        if (linkCompras) {
            linkCompras.classList.add('active');
        }
    }
    
    // Quitar active de Generación
    const menuGeneracion = document.querySelector('.menu-item.active-menu');
    if (menuGeneracion) {
        menuGeneracion.classList.remove('active-menu');
    }
}

// ========== VERIFICAR SESIÓN ==========
function verificarSesion() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php';
        return;
    }
}

// ========== CARGAR ESTADO GUARDADO ==========
function cargarEstadoGuardado() {
    const estadoGuardado = sessionStorage.getItem('sire_propuestas_estado');
    if (estadoGuardado) {
        propuestasAceptadas = JSON.parse(estadoGuardado);
    }
}

// ========== GUARDAR ESTADO ==========
function guardarEstado() {
    sessionStorage.setItem('sire_propuestas_estado', JSON.stringify(propuestasAceptadas));
}

// ========== ACTUALIZAR FECHA/HORA ==========
function actualizarFechaHora() {
    const now = new Date();
    const opciones = { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const elemento = document.getElementById('fechaHora');
    if (elemento) {
        elemento.textContent = now.toLocaleDateString('es-PE', opciones).replace(',', '');
    }
}

// ========== INICIALIZAR PERÍODO ==========
function inicializarPeriodo() {
    // Usar 2025-12 como período por defecto
    periodoActual = '2025-12';
    
    document.getElementById('periodoAnio').value = '2025';
    document.getElementById('periodoMes').value = '12';
    
    // Sincronizar selectores de ventas y compras
    sincronizarSelectoresPeriodo();
    actualizarPeriodoEnVistas();
}

// ========== SINCRONIZAR SELECTORES DE PERÍODO ==========
function sincronizarSelectoresPeriodo() {
    const [anio, mes] = periodoActual.split('-');
    
    // Ventas
    const anioVentas = document.getElementById('periodoAnioVentas');
    const mesVentas = document.getElementById('periodoMesVentas');
    if (anioVentas) {
        anioVentas.value = anio;
        actualizarOpcionesMeses('periodoMesVentas', anio);
    }
    if (mesVentas) mesVentas.value = mes;
    
    // Compras
    const anioCompras = document.getElementById('periodoAnioCompras');
    const mesCompras = document.getElementById('periodoMesCompras');
    if (anioCompras) {
        anioCompras.value = anio;
        actualizarOpcionesMeses('periodoMesCompras', anio);
    }
    if (mesCompras) mesCompras.value = mes;
}

// ========== ACTUALIZAR PERÍODO EN VISTAS ==========
function actualizarPeriodoEnVistas() {
    const elementos = [
        'periodoGeneracionRCE', 'periodoGeneracionRVIE', 'periodoCasilla'
    ];
    elementos.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = periodoActual;
    });
}

// ========== CARGAR PERÍODO ==========
function cargarPeriodo() {
    const anio = document.getElementById('periodoAnio').value;
    const mes = document.getElementById('periodoMes').value;
    periodoActual = anio + '-' + mes;
    
    sincronizarSelectoresPeriodo();
    actualizarPeriodoEnVistas();
    cargarDatosVentas();
    cargarDatosCompras();
    cargarPropuestaVentas();
    cargarPropuestaCompras();
    
    // Cargar preliminares automáticamente desde propuestas
    setTimeout(() => {
        cargarPreliminarDesdePropuesta();  // Ventas
        restaurarPreliminarCompras();       // Compras
    }, 100);
    
    actualizarVistaGeneracion();
    
    // Actualizar gráficos de inconsistencias
    actualizarGraficosInconsistencias();
}

// ========== FUNCIONES PARA LOADING Y TABS PRINCIPALES ==========
function cargarPeriodoVentasConLoading() {
    const mes = document.getElementById('periodoMesVentas').value;
    
    // Validar que se haya seleccionado un mes
    if (!mes) {
        mostrarNotificacion('Por favor, seleccione un período', 'warning');
        return;
    }
    
    // Ocultar contenido y mostrar loading
    const contenido = document.getElementById('contenidoVentas');
    const loading = document.getElementById('loadingOverlay');
    
    if (contenido) contenido.style.display = 'none';
    if (loading) loading.style.display = 'flex';
    
    // Simular carga de datos (1.5 segundos)
    setTimeout(() => {
        // Ocultar loading
        if (loading) loading.style.display = 'none';
        
        // Cargar datos reales
        cargarPeriodoVentas();
        
        // Mostrar contenido
        if (contenido) contenido.style.display = 'block';
    }, 1500);
}

function cargarPeriodoComprasConLoading() {
    const mes = document.getElementById('periodoMesCompras').value;
    
    // Validar que se haya seleccionado un mes
    if (!mes) {
        mostrarNotificacion('Por favor, seleccione un período', 'warning');
        return;
    }
    
    // Ocultar contenido y mostrar loading
    const contenido = document.getElementById('contenidoCompras');
    const loading = document.getElementById('loadingOverlayCompras');
    
    if (contenido) contenido.style.display = 'none';
    if (loading) loading.style.display = 'flex';
    
    // Simular carga de datos (1.5 segundos)
    setTimeout(() => {
        // Ocultar loading
        if (loading) loading.style.display = 'none';
        
        // Cargar datos reales
        cargarPeriodoCompras();
        
        // Mostrar contenido
        if (contenido) contenido.style.display = 'block';
    }, 1500);
}

function cambiarTabPrincipal(boton, tipo) {
    // Quitar clase active de todos los tabs principales
    document.querySelectorAll('#vista-ventas .tab-principal').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Agregar clase active al tab clickeado
    boton.classList.add('active');
    
    // Aquí podrías mostrar/ocultar contenido según el tab
    // Por ahora solo cambia el estilo visual
}

function cambiarTabPrincipalCompras(boton, tipo) {
    // Quitar clase active de todos los tabs principales
    document.querySelectorAll('#vista-compras .tab-principal').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Agregar clase active al tab clickeado
    boton.classList.add('active');
}

function cargarPeriodoVentas() {
    const anio = document.getElementById('periodoAnioVentas').value;
    const mes = document.getElementById('periodoMesVentas').value;
    
    // Validar que se haya seleccionado un mes
    if (!mes) {
        mostrarNotificacion('Por favor, seleccione un período', 'warning');
        return;
    }
    
    periodoActual = anio + '-' + mes;
    
    // Sincronizar otros selectores
    document.getElementById('periodoAnio').value = anio;
    document.getElementById('periodoMes').value = mes;
    const anioCompras = document.getElementById('periodoAnioCompras');
    const mesCompras = document.getElementById('periodoMesCompras');
    if (anioCompras) anioCompras.value = anio;
    if (mesCompras) mesCompras.value = mes;
    
    actualizarPeriodoEnVistas();
    cargarDatosVentas();
    cargarPropuestaVentas();
    
    // Cargar preliminar automáticamente
    setTimeout(() => cargarPreliminarDesdePropuesta(), 100);
    
    actualizarVistaGeneracion();
    
    // Actualizar gráficos de inconsistencias
    actualizarGraficosInconsistencias();
}

function cargarPeriodoCompras() {
    const anio = document.getElementById('periodoAnioCompras').value;
    const mes = document.getElementById('periodoMesCompras').value;
    
    // Validar que se haya seleccionado un mes
    if (!mes) {
        mostrarNotificacion('Por favor, seleccione un período', 'warning');
        return;
    }
    
    periodoActual = anio + '-' + mes;
    
    // Sincronizar otros selectores
    document.getElementById('periodoAnio').value = anio;
    document.getElementById('periodoMes').value = mes;
    const anioVentas = document.getElementById('periodoAnioVentas');
    const mesVentas = document.getElementById('periodoMesVentas');
    if (anioVentas) anioVentas.value = anio;
    if (mesVentas) mesVentas.value = mes;
    
    actualizarPeriodoEnVistas();
    cargarDatosCompras();
    cargarPropuestaCompras();
    
    // Cargar preliminar automáticamente
    setTimeout(() => restaurarPreliminarCompras(), 100);
    
    actualizarVistaGeneracion();
    
    // Actualizar gráficos de inconsistencias
    actualizarGraficosInconsistencias();
}

// ========== FUNCIONES PARA LIMPIAR PERÍODO ==========
function limpiarPeriodoVentas() {
    document.getElementById('periodoMesVentas').value = '';
}

function limpiarPeriodoCompras() {
    document.getElementById('periodoMesCompras').value = '';
}

// ========== ACTUALIZAR MESES SEGÚN AÑO ==========
function actualizarMesesVentas() {
    const anio = document.getElementById('periodoAnioVentas').value;
    actualizarOpcionesMeses('periodoMesVentas', anio);
}

function actualizarMesesCompras() {
    const anio = document.getElementById('periodoAnioCompras').value;
    actualizarOpcionesMeses('periodoMesCompras', anio);
}

function actualizarOpcionesMeses(selectId, anio) {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    const mesesNombres = {
        '12': 'DIC', '11': 'NOV', '10': 'OCT', '09': 'SEP',
        '08': 'AGO', '07': 'JUL', '06': 'JUN', '05': 'MAY',
        '04': 'ABR', '03': 'MAR', '02': 'FEB', '01': 'ENE'
    };
    
    // Usar estados dinámicos (se actualizan al registrar)
    const estados = estadosMesesDinamicos[anio] || estadosMesesDinamicos['2024'];
    
    // Limpiar opciones existentes excepto la primera
    select.innerHTML = '<option value="">Seleccionar</option>';
    
    // Agregar opciones de meses
    const mesesOrden = ['12', '11', '10', '09', '08', '07', '06', '05', '04', '03', '02', '01'];
    mesesOrden.forEach(mes => {
        const estado = estados[mes];
        const estadoTexto = estado === 'presentado' ? 'Presentado' : 'No Presentado';
        const option = document.createElement('option');
        option.value = mes;
        option.textContent = `${mesesNombres[mes]}-${estadoTexto}`;
        option.setAttribute('data-estado', estado);
        select.appendChild(option);
    });
}

// ========== CARGAR DATOS DE VENTAS (RESUMEN) ==========
function cargarDatosVentas() {
    // 1. Usar la variable global periodoActual directamente
    const periodo = periodoActual || '2025-12';

    // 2. Calcular datos automáticamente desde el detalle (Propuesta)
    const datos = calcularResumenDesdeDetalle(periodo);

    const tbody = document.getElementById('tbodyResumenVentas');
    
    if (!tbody) return;
    
    // Si no hay datos calculados
    if (datos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="15" style="text-align:center; color:#999; padding:30px;">No hay datos para este período</td></tr>';
        if (document.getElementById('totalRegistrosResumenVentas')) {
            document.getElementById('totalRegistrosResumenVentas').textContent = '0';
        }
        return;
    }
    
    let html = '';
    
    // Variables acumuladoras para la fila TOTAL
    let totalDocs = 0;
    let totalExportacion = 0;
    let totalBase = 0;
    let totalDesc = 0;
    let totalIgv = 0;
    let totalDescIgv = 0;
    let totalExonerada = 0;
    let totalInafecta = 0;
    let totalIsc = 0;
    let totalBaseArrozPilado = 0;
    let totalImpuestoArrozPilado = 0;
    let totalIcbp = 0;
    let totalOtrosConceptos = 0;
    let totalImporteTotal = 0;
    
    // Iterar sobre los resúmenes calculados (Facturas, Boletas, etc.)
    datos.forEach(d => {
        totalDocs += d.cantidad;
        totalExportacion += d.exportacion || 0;
        totalBase += d.baseImponible;
        totalDesc += d.descuento || 0;
        totalIgv += d.igv;
        totalDescIgv += d.descIgv || 0;
        totalExonerada += d.exonerada || 0;
        totalInafecta += d.inafecta || 0;
        totalIsc += d.isc || 0;
        totalBaseArrozPilado += d.baseArrozPilado || 0;
        totalImpuestoArrozPilado += d.impuestoArrozPilado || 0;
        totalIcbp += d.icbp || 0;
        totalOtrosConceptos += d.otrosConceptos || 0;
        totalImporteTotal += d.importeTotal;
        
        html += `
            <tr>
                <td>${d.tipo} - ${d.descripcion}</td>
                <td style="text-align:center;">${d.cantidad}</td>
                <td class="text-right">${formatearNumero(d.exportacion || 0)}</td>
                <td class="text-right">${formatearNumero(d.baseImponible)}</td>
                <td class="text-right">${formatearNumero(d.descuento || 0)}</td>
                <td class="text-right">${formatearNumero(d.igv)}</td>
                <td class="text-right">${formatearNumero(d.descIgv || 0)}</td>
                <td class="text-right">${formatearNumero(d.exonerada || 0)}</td>
                <td class="text-right">${formatearNumero(d.inafecta || 0)}</td>
                <td class="text-right">${formatearNumero(d.isc || 0)}</td>
                <td class="text-right">${formatearNumero(d.baseArrozPilado || 0)}</td>
                <td class="text-right">${formatearNumero(d.impuestoArrozPilado || 0)}</td>
                <td class="text-right">${formatearNumero(d.icbp || 0)}</td>
                <td class="text-right">${formatearNumero(d.otrosConceptos || 0)}</td>
                <td class="text-right font-bold">${formatearNumero(d.importeTotal)}</td>
            </tr>
        `;
    });
    
    // Fila de totales (Footer de la tabla)
    html += `
        <tr class="total-row" style="background-color: #f0f0f0; font-weight: bold;">
            <td>TOTALES:</td>
            <td style="text-align:center;">${totalDocs}</td>
            <td class="text-right">${formatearNumero(totalExportacion)}</td>
            <td class="text-right">${formatearNumero(totalBase)}</td>
            <td class="text-right">${formatearNumero(totalDesc)}</td>
            <td class="text-right">${formatearNumero(totalIgv)}</td>
            <td class="text-right">${formatearNumero(totalDescIgv)}</td>
            <td class="text-right">${formatearNumero(totalExonerada)}</td>
            <td class="text-right">${formatearNumero(totalInafecta)}</td>
            <td class="text-right">${formatearNumero(totalIsc)}</td>
            <td class="text-right">${formatearNumero(totalBaseArrozPilado)}</td>
            <td class="text-right">${formatearNumero(totalImpuestoArrozPilado)}</td>
            <td class="text-right">${formatearNumero(totalIcbp)}</td>
            <td class="text-right">${formatearNumero(totalOtrosConceptos)}</td>
            <td class="text-right">${formatearNumero(totalImporteTotal)}</td>
        </tr>
    `;
    
    tbody.innerHTML = html;
    
    // Actualizar contadores de la interfaz si existen
    if (document.getElementById('totalRegistrosResumenVentas')) {
        document.getElementById('totalRegistrosResumenVentas').textContent = totalDocs; // Usamos totalDocs, no datos.length
    }
    if (document.getElementById('cantidadMostradaVentas')) {
        document.getElementById('cantidadMostradaVentas').textContent = totalDocs;
    }
    
    // Si tienes gráficos, actualízalos
    if (typeof actualizarGraficosInconsistencias === 'function') {
        actualizarGraficosInconsistencias();
    }
}

// ========== CARGAR PROPUESTA DE VENTAS ==========
function cargarPropuestaVentas() {
    const datos = DATOS_SIRE[periodoActual]?.propuestaVentas || [];
    const tbody = document.getElementById('tbodyPropuestaVentas');
    
    if (!tbody) return;
    
    if (datos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="43" style="text-align:center; color:#999; padding:30px;">No hay datos para este período</td></tr>';
        actualizarTotalesPropuesta(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        if (document.getElementById('totalRegistrosVentas')) {
            document.getElementById('totalRegistrosVentas').textContent = '0';
        }
        return;
    }
    
    let html = '';
    // Totales
    let tExport = 0, tBI = 0, tDscBI = 0, tIGV = 0, tDscIGV = 0;
    let tExo = 0, tIna = 0, tISC = 0, tBIIVAP = 0, tIVAP = 0;
    let tICBPER = 0, tOtros = 0, tTotal = 0, tFOB = 0, tOPGrat = 0;
    
    datos.forEach((d, index) => {
        const exportacion = parseFloat(d.exportacion) || 0;
        const bi = parseFloat(d.baseImponible) || 0;
        const dscBI = parseFloat(d.dsctoBi) || 0;
        const igv = parseFloat(d.igv) || 0;
        const dscIGV = parseFloat(d.dsctoIgv) || 0;
        const exo = parseFloat(d.exonerado) || 0;
        const ina = parseFloat(d.inafecto) || 0;
        const isc = parseFloat(d.isc) || 0;
        const biIVAP = parseFloat(d.biIvap) || 0;
        const ivap = parseFloat(d.ivap) || 0;
        const icbper = parseFloat(d.icbper) || 0;
        const otros = parseFloat(d.otrosTributos) || 0;
        const total = parseFloat(d.total) || (bi + igv);
        const fob = parseFloat(d.fob) || 0;
        const opGrat = parseFloat(d.opGratuitas) || 0;
        
        tExport += exportacion;
        tBI += bi;
        tDscBI += dscBI;
        tIGV += igv;
        tDscIGV += dscIGV;
        tExo += exo;
        tIna += ina;
        tISC += isc;
        tBIIVAP += biIVAP;
        tIVAP += ivap;
        tICBPER += icbper;
        tOtros += otros;
        tTotal += total;
        tFOB += fob;
        tOPGrat += opGrat;
        
        // Determinar si es registro SUNAT o manual
        const esManual = d.esManual === true;
        const claseRow = esManual ? 'row-manual' : 'row-sunat';
        const checkboxHtml = esManual 
            ? `<input type="checkbox" class="check-propuesta" data-index="${index}">`
            : `<input type="checkbox" class="check-propuesta" data-index="${index}" disabled title="Registro de SUNAT - No editable">`;
        const estadoTexto = d.estComp === '1' || d.estComp === 'ACTIVO' ? '1' : d.estComp || '1';
        
        html += `
            <tr data-index="${index}" data-manual="${esManual}" class="${claseRow}">
                <td class="col-check">${checkboxHtml}</td>
                <td class="col-inc">${d.inc || ''}</td>
                <td class="col-desper"><i class="fas fa-sync-alt" style="color:#1976d2;cursor:pointer;"></i></td>
                <td>${d.fechaEmision || ''}</td>
                <td>${d.fechaVcto || ''}</td>
                <td>${d.tipoCp || ''}</td>
                <td>${d.serie || ''}</td>
                <td>${d.numero || ''}</td>
                <td>${d.nroFinal || ''}</td>
                <td>${d.tipoDocId || '6'}</td>
                <td>${d.nroDocId || d.ruc || ''}</td>
                <td>${d.razonSocial || ''}</td>
                <td class="text-right">${formatearNumero(exportacion)}</td>
                <td class="text-right">${formatearNumero(bi)}</td>
                <td class="text-right">${formatearNumero(dscBI)}</td>
                <td class="text-right">${formatearNumero(igv)}</td>
                <td class="text-right">${formatearNumero(dscIGV)}</td>
                <td class="text-right">${formatearNumero(exo)}</td>
                <td class="text-right">${formatearNumero(ina)}</td>
                <td class="text-right">${formatearNumero(isc)}</td>
                <td class="text-right">${formatearNumero(biIVAP)}</td>
                <td class="text-right">${formatearNumero(ivap)}</td>
                <td class="text-right">${formatearNumero(icbper)}</td>
                <td class="text-right">${formatearNumero(otros)}</td>
                <td class="text-right">${formatearNumero(total)}</td>
                <td>${d.moneda || 'PEN'}</td>
                <td>${d.tipoCambio || '1.000'}</td>
                <td><i class="far fa-file-alt"></i></td>
                <td>${d.fechaDocMod || ''}</td>
                <td>${d.tipoCPMod || ''}</td>
                <td>${d.serieCPMod || ''}</td>
                <td>${d.nroCPMod || ''}</td>
                <td>${d.idProyecto || ''}</td>
                <td>${d.tipoNota || ''}</td>
                <td>${estadoTexto}</td>
                <td>${d.descComp || ''}</td>
                <td class="text-right">${formatearNumero(fob)}</td>
                <td class="text-right">${formatearNumero(opGrat)}</td>
                <td>${d.tipoOper || '0101'}</td>
                <td>${d.dam || ''}</td>
                <td>${d.clu || ''}</td>
                <td>${d.carSunat || generarCarSunat()}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    // Actualizar totales
    actualizarTotalesPropuesta(tExport, tBI, tDscBI, tIGV, tDscIGV, tExo, tIna, tISC, tBIIVAP, tIVAP, tICBPER, tOtros, tTotal, tFOB, tOPGrat);
    
    if (document.getElementById('totalRegistrosVentas')) {
        document.getElementById('totalRegistrosVentas').textContent = datos.length;
    }
    
    // Actualizar estado de botones
    actualizarBotonesEdicion();
    
    // Restaurar estado del botón Aceptar según el estado guardado
    const aceptada = propuestasAceptadas[periodoActual]?.ventasAceptadas || false;
    bloquearBotonAceptarVentas(aceptada);
    
    // También restaurar estado del botón Registrar si ya fue registrado
    const registrada = propuestasAceptadas[periodoActual]?.ventasGeneradas || false;
    bloquearBotonRegistrarVentas(registrada);
    
    // Bloquear botón Reemplazar si ya está generado (como SUNAT real)
    bloquearBotonReemplazarVentas(registrada);
}

// Actualizar totales del footer de propuesta
function actualizarTotalesPropuesta(exp, bi, dscBI, igv, dscIGV, exo, ina, isc, biIVAP, ivap, icbper, otros, total, fob, opGrat) {
    const ids = {
        'totalExportacion': exp,
        'totalBIGravada': bi,
        'totalDsctoBi': dscBI,
        'totalIGV': igv,
        'totalDsctoIGV': dscIGV,
        'totalExonerado': exo,
        'totalInafecto': ina,
        'totalISC': isc,
        'totalBIIVAP': biIVAP,
        'totalIVAP': ivap,
        'totalICBPER': icbper,
        'totalOtrosTrib': otros,
        'totalCP': total,
        'totalFOB': fob,
        'totalOPGrat': opGrat
    };
    
    for (const [id, valor] of Object.entries(ids)) {
        const el = document.getElementById(id);
        if (el) {
            if (id === 'totalCP') {
                el.innerHTML = '<strong>' + formatearNumero(valor) + '</strong>';
            } else {
                el.textContent = formatearNumero(valor);
            }
        }
    }
}

// Generar CAR SUNAT simulado
function generarCarSunat() {
    return '1025715329603B001' + Date.now().toString().slice(-8);
}

// Toggle checkboxes propuesta
function toggleAllCheckboxesPropuesta(masterCb) {
    const tbody = document.getElementById('tbodyPropuestaVentas');
    if (!tbody) return;
    // Solo marcar los checkboxes habilitados (registros manuales)
    tbody.querySelectorAll('input[type="checkbox"]:not(:disabled)').forEach(cb => {
        cb.checked = masterCb.checked;
    });
    actualizarBotonesEdicion();
}

// Actualizar estado de botones Editar/Eliminar
function actualizarBotonesEdicion() {
    const checkboxes = document.querySelectorAll('#tbodyPropuestaVentas input[type="checkbox"]:checked:not(:disabled)');
    const btnEditar = document.getElementById('btnEditarCP');
    const btnEliminar = document.getElementById('btnEliminarCP');
    
    if (btnEditar) {
        if (checkboxes.length === 1) {
            btnEditar.classList.remove('deshabilitado');
            btnEditar.onclick = editarCPSeleccionado;
        } else {
            btnEditar.classList.add('deshabilitado');
            btnEditar.onclick = null;
        }
    }
    
    if (btnEliminar) {
        if (checkboxes.length > 0) {
            btnEliminar.classList.remove('deshabilitado');
            btnEliminar.onclick = eliminarCPsSeleccionados;
        } else {
            btnEliminar.classList.add('deshabilitado');
            btnEliminar.onclick = null;
        }
    }
}

// Editar CP seleccionado
function editarCPSeleccionado() {
    const checkbox = document.querySelector('#tbodyPropuestaVentas input[type="checkbox"]:checked:not(:disabled)');
    if (!checkbox) {
        mostrarNotificacion('Seleccione un registro para editar', 'warning');
        return;
    }
    
    const index = parseInt(checkbox.dataset.index);
    const datos = DATOS_SIRE[periodoActual]?.propuestaVentas;
    
    if (!datos || !datos[index]) {
        mostrarNotificacion('No se encontró el registro', 'error');
        return;
    }
    
    const d = datos[index];
    
    // Llenar el formulario con los datos
    document.getElementById('cpPeriodo').value = periodoActual.replace('-', '/');
    document.getElementById('cpFechaEmision').value = convertirFechaAInput(d.fechaEmision);
    document.getElementById('cpFechaVcto').value = convertirFechaAInput(d.fechaVcto);
    document.getElementById('cpTipoCP').value = d.tipoCp || '';
    document.getElementById('cpSerie').value = d.serie || '';
    document.getElementById('cpNroInicial').value = d.numero || '';
    document.getElementById('cpNroFinal').value = d.nroFinal || '';
    document.getElementById('cpTipoDocId').value = d.tipoDocId || '';
    document.getElementById('cpNroDocId').value = d.nroDocId || d.ruc || '';
    document.getElementById('cpNombreAdq').value = d.razonSocial || '';
    document.getElementById('cpValorExport').value = d.exportacion || 0;
    document.getElementById('cpBIGravada').value = d.baseImponible || 0;
    document.getElementById('cpDsctoBi').value = d.dsctoBi || 0;
    document.getElementById('cpIGV').value = d.igv || 0;
    document.getElementById('cpDsctoIGV').value = d.dsctoIgv || 0;
    document.getElementById('cpMtoExonerado').value = d.exonerado || 0;
    document.getElementById('cpMtoInafecto').value = d.inafecto || 0;
    document.getElementById('cpISC').value = d.isc || 0;
    document.getElementById('cpBIGravIVAP').value = d.biIvap || 0;
    document.getElementById('cpIVAP').value = d.ivap || 0;
    document.getElementById('cpICBPER').value = d.icbper || 0;
    document.getElementById('cpOtrosTrib').value = d.otrosTributos || 0;
    document.getElementById('cpTotalCP').value = d.total || 0;
    document.getElementById('cpMoneda').value = d.moneda || 'PEN';
    document.getElementById('cpTipoCambio').value = d.tipoCambio || '1.000';
    document.getElementById('cpFechaDocMod').value = convertirFechaAInput(d.fechaDocMod);
    document.getElementById('cpTipoCPMod').value = d.tipoCPMod || '';
    document.getElementById('cpSerieCPMod').value = d.serieCPMod || '';
    document.getElementById('cpNroCPMod').value = d.nroCPMod || '';
    document.getElementById('cpIdProyecto').value = d.idProyecto || '';
    document.getElementById('cpTipoNota').value = d.tipoNota || '';
    document.getElementById('cpValorFOB').value = d.fob || 0;
    document.getElementById('cpValorOPGrat').value = d.opGratuitas || 0;
    document.getElementById('cpTipoOper').value = d.tipoOper || '';
    document.getElementById('cpDAM').value = d.dam || '';
    document.getElementById('cpCLU').value = d.clu || '';
    
    // Guardar índice para actualizar
    document.getElementById('formAgregarCP').dataset.editIndex = index;
    
    // Cambiar botón a "Actualizar"
    const btnGuardar = document.querySelector('#modalAgregarCP .btn-guardar-sunat');
    if (btnGuardar) {
        btnGuardar.innerHTML = '<i class="fas fa-save"></i> Actualizar';
        btnGuardar.onclick = actualizarCP;
    }
    
    abrirModal('modalAgregarCP');
}

// Convertir fecha DD/MM/YYYY a YYYY-MM-DD para input date
function convertirFechaAInput(fecha) {
    if (!fecha) return '';
    const partes = fecha.split('/');
    if (partes.length === 3) {
        return `${partes[2]}-${partes[1]}-${partes[0]}`;
    }
    return fecha;
}

// Actualizar CP existente
function actualizarCP() {
    const index = parseInt(document.getElementById('formAgregarCP').dataset.editIndex);
    const datos = DATOS_SIRE[periodoActual]?.propuestaVentas;
    
    if (!datos || index < 0 || index >= datos.length) {
        mostrarNotificacion('Error al actualizar', 'error');
        return;
    }
    
    // Validaciones
    const fechaEmision = document.getElementById('cpFechaEmision').value;
    const tipoCP = document.getElementById('cpTipoCP').value;
    const serie = document.getElementById('cpSerie').value;
    const nroInicial = document.getElementById('cpNroInicial').value;
    
    if (!fechaEmision || !tipoCP || !serie || !nroInicial) {
        mostrarNotificacion('Complete los campos obligatorios', 'warning');
        return;
    }
    
    // Actualizar datos
    datos[index] = {
        ...datos[index],
        esManual: true,
        fechaEmision: formatearFechaVisual(fechaEmision),
        fechaVcto: formatearFechaVisual(document.getElementById('cpFechaVcto').value),
        tipoCp: tipoCP,
        serie: serie,
        numero: nroInicial,
        nroFinal: document.getElementById('cpNroFinal').value,
        tipoDocId: document.getElementById('cpTipoDocId').value,
        nroDocId: document.getElementById('cpNroDocId').value,
        razonSocial: document.getElementById('cpNombreAdq').value,
        exportacion: parseFloat(document.getElementById('cpValorExport').value) || 0,
        baseImponible: parseFloat(document.getElementById('cpBIGravada').value) || 0,
        dsctoBi: parseFloat(document.getElementById('cpDsctoBi').value) || 0,
        igv: parseFloat(document.getElementById('cpIGV').value) || 0,
        dsctoIgv: parseFloat(document.getElementById('cpDsctoIGV').value) || 0,
        exonerado: parseFloat(document.getElementById('cpMtoExonerado').value) || 0,
        inafecto: parseFloat(document.getElementById('cpMtoInafecto').value) || 0,
        isc: parseFloat(document.getElementById('cpISC').value) || 0,
        biIvap: parseFloat(document.getElementById('cpBIGravIVAP').value) || 0,
        ivap: parseFloat(document.getElementById('cpIVAP').value) || 0,
        icbper: parseFloat(document.getElementById('cpICBPER').value) || 0,
        otrosTributos: parseFloat(document.getElementById('cpOtrosTrib').value) || 0,
        total: parseFloat(document.getElementById('cpTotalCP').value) || 0,
        moneda: document.getElementById('cpMoneda').value,
        tipoCambio: document.getElementById('cpTipoCambio').value,
        fechaDocMod: formatearFechaVisual(document.getElementById('cpFechaDocMod').value),
        tipoCPMod: document.getElementById('cpTipoCPMod').value,
        serieCPMod: document.getElementById('cpSerieCPMod').value,
        nroCPMod: document.getElementById('cpNroCPMod').value,
        idProyecto: document.getElementById('cpIdProyecto').value,
        tipoNota: document.getElementById('cpTipoNota').value,
        fob: parseFloat(document.getElementById('cpValorFOB').value) || 0,
        opGratuitas: parseFloat(document.getElementById('cpValorOPGrat').value) || 0,
        tipoOper: document.getElementById('cpTipoOper').value,
        dam: document.getElementById('cpDAM').value,
        clu: document.getElementById('cpCLU').value,
        ruc: document.getElementById('cpNroDocId').value
    };
    
    // Restaurar botón guardar
    const btnGuardar = document.querySelector('#modalAgregarCP .btn-guardar-sunat');
    if (btnGuardar) {
        btnGuardar.innerHTML = '<i class="fas fa-check"></i> Guardar';
        btnGuardar.onclick = guardarCP;
    }
    
    delete document.getElementById('formAgregarCP').dataset.editIndex;
    
    cerrarModal('modalAgregarCP');
    cargarPropuestaVentas();
    cargarDatosVentas();
    
    mostrarNotificacion('Comprobante actualizado', 'success');
}

// Eliminar CPs seleccionados
function eliminarCPsSeleccionados() {
    const checkboxes = document.querySelectorAll('#tbodyPropuestaVentas input[type="checkbox"]:checked:not(:disabled)');
    
    if (checkboxes.length === 0) {
        mostrarNotificacion('Seleccione al menos un registro para eliminar', 'warning');
        return;
    }
    
    if (!confirm(`¿Está seguro de eliminar ${checkboxes.length} registro(s)?`)) {
        return;
    }
    
    const datos = DATOS_SIRE[periodoActual]?.propuestaVentas;
    if (!datos) return;
    
    // Obtener índices a eliminar (de mayor a menor para no afectar los índices)
    const indices = Array.from(checkboxes).map(cb => parseInt(cb.dataset.index)).sort((a, b) => b - a);
    
    // Eliminar
    indices.forEach(index => {
        if (datos[index]?.esManual) {
            datos.splice(index, 1);
        }
    });
    
    cargarPropuestaVentas();
    cargarDatosVentas();
    
    mostrarNotificacion('Registro(s) eliminado(s)', 'success');
}

// Escuchar cambios en checkboxes de la tabla
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('check-propuesta')) {
        actualizarBotonesEdicion();
    }
});

// ========== MODAL AGREGAR CP ==========
function abrirModalAgregarCP() {
    // Establecer valores por defecto
    document.getElementById('cpPeriodo').value = periodoActual.replace('-', '/');
    
    // Limpiar campos
    const inputs = document.querySelectorAll('#formAgregarCP input[type="text"], #formAgregarCP input[type="number"], #formAgregarCP input[type="date"]');
    inputs.forEach(input => {
        if (!input.classList.contains('input-gris')) {
            if (input.type === 'number') {
                input.value = '0.00';
            } else {
                input.value = '';
            }
        }
    });
    
    const selects = document.querySelectorAll('#formAgregarCP select');
    selects.forEach(select => {
        if (select.id !== 'cpMoneda') {
            select.selectedIndex = 0;
        }
    });
    
    document.getElementById('cpTipoCambio').value = '1.000';
    document.getElementById('cpTotalCP').value = '0.00';
    
    abrirModal('modalAgregarCP');
}

// Calcular Total CP
function calcularTotalCP() {
    const bi = parseFloat(document.getElementById('cpBIGravada')?.value) || 0;
    const igv = parseFloat(document.getElementById('cpIGV')?.value) || 0;
    const exo = parseFloat(document.getElementById('cpMtoExonerado')?.value) || 0;
    const ina = parseFloat(document.getElementById('cpMtoInafecto')?.value) || 0;
    const isc = parseFloat(document.getElementById('cpISC')?.value) || 0;
    const icbper = parseFloat(document.getElementById('cpICBPER')?.value) || 0;
    const otros = parseFloat(document.getElementById('cpOtrosTrib')?.value) || 0;
    
    const total = bi + igv + exo + ina + isc + icbper + otros;
    document.getElementById('cpTotalCP').value = total.toFixed(2);
}

// Guardar CP
function guardarCP() {
    const fechaEmision = document.getElementById('cpFechaEmision').value;
    const tipoCP = document.getElementById('cpTipoCP').value;
    const serie = document.getElementById('cpSerie').value;
    const nroInicial = document.getElementById('cpNroInicial').value;
    
    if (!fechaEmision || !tipoCP || !serie || !nroInicial) {
        mostrarNotificacion('Complete los campos obligatorios', 'warning');
        return;
    }
    
    const nuevoCP = {
        esManual: true, // Marca que es un registro manual
        fechaEmision: formatearFechaVisual(fechaEmision),
        fechaVcto: formatearFechaVisual(document.getElementById('cpFechaVcto').value),
        tipoCp: tipoCP,
        serie: serie,
        numero: nroInicial,
        nroFinal: document.getElementById('cpNroFinal').value,
        tipoDocId: document.getElementById('cpTipoDocId').value,
        nroDocId: document.getElementById('cpNroDocId').value,
        razonSocial: document.getElementById('cpNombreAdq').value,
        exportacion: parseFloat(document.getElementById('cpValorExport').value) || 0,
        baseImponible: parseFloat(document.getElementById('cpBIGravada').value) || 0,
        dsctoBi: parseFloat(document.getElementById('cpDsctoBi').value) || 0,
        igv: parseFloat(document.getElementById('cpIGV').value) || 0,
        dsctoIgv: parseFloat(document.getElementById('cpDsctoIGV').value) || 0,
        exonerado: parseFloat(document.getElementById('cpMtoExonerado').value) || 0,
        inafecto: parseFloat(document.getElementById('cpMtoInafecto').value) || 0,
        isc: parseFloat(document.getElementById('cpISC').value) || 0,
        biIvap: parseFloat(document.getElementById('cpBIGravIVAP').value) || 0,
        ivap: parseFloat(document.getElementById('cpIVAP').value) || 0,
        icbper: parseFloat(document.getElementById('cpICBPER').value) || 0,
        otrosTributos: parseFloat(document.getElementById('cpOtrosTrib').value) || 0,
        total: parseFloat(document.getElementById('cpTotalCP').value) || 0,
        moneda: document.getElementById('cpMoneda').value,
        tipoCambio: document.getElementById('cpTipoCambio').value,
        fechaDocMod: formatearFechaVisual(document.getElementById('cpFechaDocMod').value),
        tipoCPMod: document.getElementById('cpTipoCPMod').value,
        serieCPMod: document.getElementById('cpSerieCPMod').value,
        nroCPMod: document.getElementById('cpNroCPMod').value,
        idProyecto: document.getElementById('cpIdProyecto').value,
        tipoNota: document.getElementById('cpTipoNota').value,
        estComp: '1',
        fob: parseFloat(document.getElementById('cpValorFOB').value) || 0,
        opGratuitas: parseFloat(document.getElementById('cpValorOPGrat').value) || 0,
        tipoOper: document.getElementById('cpTipoOper').value,
        dam: document.getElementById('cpDAM').value,
        clu: document.getElementById('cpCLU').value,
        carSunat: generarCarSunat(),
        ruc: document.getElementById('cpNroDocId').value
    };
    
    // Verificar si se está agregando al preliminar
    if (window.agregandoAPreliminar) {
        // Agregar al preliminar
        if (!window.registrosPreliminarVentas) {
            window.registrosPreliminarVentas = [];
        }
        window.registrosPreliminarVentas.push(nuevoCP);
        
        cerrarModal('modalAgregarCP');
        
        // Recargar el preliminar
        mostrarPreliminarVentasReemplazo(window.registrosPreliminarVentas);
        
        // Limpiar flag
        window.agregandoAPreliminar = false;
        
        mostrarNotificacion('Comprobante agregado al Preliminar', 'success');
        return;
    }
    
    // Agregar a la propuesta (comportamiento original)
    if (!DATOS_SIRE[periodoActual]) {
        DATOS_SIRE[periodoActual] = { propuestaVentas: [], ventas: [], compras: [] };
    }
    if (!DATOS_SIRE[periodoActual].propuestaVentas) {
        DATOS_SIRE[periodoActual].propuestaVentas = [];
    }
    
    DATOS_SIRE[periodoActual].propuestaVentas.push(nuevoCP);
    
    cerrarModal('modalAgregarCP');
    cargarPropuestaVentas();
    cargarDatosVentas();
    actualizarGraficosInconsistencias();
    actualizarBotonesEdicion();
    
    mostrarNotificacion('Comprobante agregado', 'success');
}

function formatearFechaVisual(fechaISO) {
    if (!fechaISO) return '';
    const partes = fechaISO.split('-');
    if (partes.length === 3) {
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
    return fechaISO;
}

// ========== FUNCIONES DE EXPORTACIÓN ==========
function toggleDropdownExportar(dropdownId) {
    // Cerrar todos los dropdowns primero
    document.querySelectorAll('.dropdown-exportar-menu').forEach(menu => {
        if (menu.id !== dropdownId) {
            menu.classList.remove('show');
        }
    });
    
    // Toggle el dropdown actual
    const dropdown = document.getElementById(dropdownId);
    dropdown.classList.toggle('show');
}

// Cerrar dropdown al hacer click fuera
document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown-exportar')) {
        document.querySelectorAll('.dropdown-exportar-menu').forEach(menu => {
            menu.classList.remove('show');
        });
    }
});

// Exportar Propuesta de Ventas - Formato SUNAT Real
function exportarPropuesta(formato) {
    const datos = DATOS_SIRE[periodoActual]?.propuestaVentas || [];
    
    if (datos.length === 0) {
        mostrarNotificacion('No hay datos para exportar', 'warning');
        return;
    }
    
    // Cerrar dropdown
    document.querySelectorAll('.dropdown-exportar-menu').forEach(menu => {
        menu.classList.remove('show');
    });
    
    const ruc = obtenerRUCUsuario();
    const periodo = periodoActual.replace('-', '');
    let contenido = '';
    let nombreArchivo = `LE${ruc}${periodo}00140100001111`;
    
    if (formato === 'csv') {
        // CSV con cabeceras (para visualización) - BOM UTF-8 para Excel
        const cabeceras = [
            'Periodo', 'CUO', 'Correlativo', 'Fecha Emisión', 'Fecha Vencimiento',
            'Tipo CP', 'Serie', 'Número', 'Número Final', 'Tipo Doc Cliente',
            'Número Doc Cliente', 'Razón Social', 'Valor Exportación', 'Base Imponible',
            'Descuento BI', 'IGV', 'Descuento IGV', 'Monto Exonerado', 'Monto Inafecto',
            'ISC', 'Base Imponible IVAP', 'IVAP', 'ICBPER', 'Otros Tributos', 'Total',
            'Moneda', 'Tipo Cambio', 'Fecha Doc Mod', 'Tipo CP Mod', 'Serie CP Mod',
            'Número CP Mod', 'ID Contrato', 'Error Tipo 1', 'Indicador Pago',
            'Estado'
        ];
        contenido = '\uFEFF' + cabeceras.join(';') + '\n';
        
        datos.forEach((d, index) => {
            const fila = [
                periodo + '00',                                    // Periodo
                'M' + String(index + 1).padStart(4, '0'),          // CUO
                'M-1',                                              // Correlativo
                convertirFechaSunat(d.fechaEmision),               // Fecha Emisión AAAAMMDD
                d.fechaVcto ? convertirFechaSunat(d.fechaVcto) : '', // Fecha Vencimiento
                d.tipoCp || '01',                                  // Tipo CP
                d.serie || '',                                     // Serie
                d.numero || '',                                    // Número
                d.nroFinal || '',                                  // Número Final
                '6',                                               // Tipo Doc Cliente (6=RUC)
                d.ruc || '',                                       // Número Doc Cliente
                d.razonSocial || '',                               // Razón Social
                formatearMontoSunat(d.exportacion),                // Valor Exportación
                formatearMontoSunat(d.baseImponible),              // Base Imponible
                formatearMontoSunat(d.dsctoBi),                    // Descuento BI
                formatearMontoSunat(d.igv),                        // IGV
                formatearMontoSunat(d.dsctoIgv),                   // Descuento IGV
                formatearMontoSunat(d.exonerado),                  // Monto Exonerado
                formatearMontoSunat(d.inafecto || d.noGravado),    // Monto Inafecto
                formatearMontoSunat(d.isc),                        // ISC
                formatearMontoSunat(d.biIvap),                     // Base Imponible IVAP
                formatearMontoSunat(d.ivap),                       // IVAP
                formatearMontoSunat(d.icbper),                     // ICBPER
                formatearMontoSunat(d.otrosTributos),              // Otros Tributos
                formatearMontoSunat(d.total),                      // Total
                d.moneda || 'PEN',                                 // Moneda
                d.tipoCambio || '1.000',                           // Tipo Cambio
                d.fechaDocMod || '',                               // Fecha Doc Modificado
                d.tipoCPMod || '',                                 // Tipo CP Modificado
                d.serieCPMod || '',                                // Serie CP Modificado
                d.nroCPMod || '',                                  // Número CP Modificado
                d.idContrato || '',                                // ID Contrato
                d.errorTipo1 || '',                                // Error Tipo 1
                d.indicadorPago || '1',                            // Indicador Pago
                '1'                                                // Estado (1=Activo)
            ];
            contenido += fila.join(';') + '\n';
        });
        
        nombreArchivo += '.csv';
        descargarArchivo(contenido, nombreArchivo, 'text/csv;charset=utf-8');
        
    } else {
        // TXT formato SUNAT real (sin cabeceras, 35 campos separados por |)
        datos.forEach((d, index) => {
            const fila = [
                periodo + '00',                                    // 1. Periodo
                'M' + String(index + 1).padStart(4, '0'),          // 2. CUO (Código Único de Operación)
                'M-1',                                              // 3. Correlativo del asiento
                convertirFechaSunat(d.fechaEmision),               // 4. Fecha Emisión
                d.fechaVcto ? convertirFechaSunat(d.fechaVcto) : '', // 5. Fecha Vencimiento
                d.tipoCp || '01',                                  // 6. Tipo Comprobante
                d.serie || '',                                     // 7. Serie
                d.numero || '',                                    // 8. Número
                d.nroFinal || '',                                  // 9. Número Final (consolidado)
                '6',                                               // 10. Tipo Doc Identidad (6=RUC)
                d.ruc || '',                                       // 11. Número Documento
                d.razonSocial || '',                               // 12. Razón Social
                formatearMontoSunat(d.exportacion),                // 13. Valor Exportación
                formatearMontoSunat(d.baseImponible),              // 14. Base Imponible
                formatearMontoSunat(d.dsctoBi),                    // 15. Descuento BI
                formatearMontoSunat(d.igv),                        // 16. IGV
                formatearMontoSunat(d.dsctoIgv),                   // 17. Descuento IGV
                formatearMontoSunat(d.exonerado),                  // 18. Monto Exonerado
                formatearMontoSunat(d.inafecto || d.noGravado),    // 19. Monto Inafecto
                formatearMontoSunat(d.isc),                        // 20. ISC
                formatearMontoSunat(d.biIvap),                     // 21. Base Imponible IVAP
                formatearMontoSunat(d.ivap),                       // 22. IVAP
                formatearMontoSunat(d.icbper),                     // 23. ICBPER
                formatearMontoSunat(d.otrosTributos),              // 24. Otros Tributos
                formatearMontoSunat(d.total),                      // 25. Total
                d.moneda || 'PEN',                                 // 26. Moneda
                d.tipoCambio || '1.000',                           // 27. Tipo Cambio
                d.fechaDocMod ? convertirFechaSunat(d.fechaDocMod) : '', // 28. Fecha Doc Modificado
                d.tipoCPMod || '',                                 // 29. Tipo CP Modificado
                d.serieCPMod || '',                                // 30. Serie CP Modificado
                d.nroCPMod || '',                                  // 31. Número CP Modificado
                d.idContrato || '',                                // 32. ID Contrato/Proyecto
                d.errorTipo1 || '',                                // 33. Error Tipo 1
                d.indicadorPago || '1',                            // 34. Indicador de pago
                '1'                                                // 35. Estado (1=Activo)
            ];
            contenido += fila.join('|') + '|\n';
        });
        
        nombreArchivo += '.txt';
        descargarArchivo(contenido, nombreArchivo, 'text/plain;charset=utf-8');
    }
}

// Convertir fecha DD/MM/YYYY a AAAAMMDD (formato SUNAT)
function convertirFechaSunat(fecha) {
    if (!fecha) return '';
    // Si ya está en formato AAAAMMDD
    if (/^\d{8}$/.test(fecha)) return fecha;
    // Si está en formato DD/MM/YYYY
    const partes = fecha.split('/');
    if (partes.length === 3) {
        return partes[2] + partes[1] + partes[0];
    }
    return fecha;
}

// Formatear monto para SUNAT (2 decimales, vacío si es 0)
function formatearMontoSunat(monto) {
    if (monto === null || monto === undefined || monto === '' || monto === 0) {
        return '0.00';
    }
    return parseFloat(monto).toFixed(2);
}

// Obtener RUC del usuario actual
function obtenerRUCUsuario() {
    try {
        const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario'));
        return usuario?.ruc || '20000000001';
    } catch (e) {
        return '20000000001';
    }
}

// Exportar Compras
function exportarCompras(formato) {
    const datos = DATOS_SIRE[periodoActual]?.propuestaCompras || DATOS_SIRE[periodoActual]?.compras || [];
    
    if (datos.length === 0) {
        mostrarNotificacion('No hay datos para exportar', 'warning');
        return;
    }
    
    // Cerrar dropdown
    document.querySelectorAll('.dropdown-exportar-menu').forEach(menu => {
        menu.classList.remove('show');
    });
    
    const cabeceras = [
        'Tipo', 'Descripción', 'Cantidad', 'Base Imponible', 'IGV', 'No Gravado'
    ];
    
    let contenido = '';
    let nombreArchivo = `PropuestaRCE_${periodoActual.replace('-', '')}`;
    const separador = formato === 'csv' ? ';' : '|';
    
    contenido = cabeceras.join(separador) + '\n';
    
    datos.forEach(d => {
        const fila = [
            d.tipo || '',
            d.descripcion || '',
            d.cantidad || 0,
            d.baseImponible || 0,
            d.igv || 0,
            d.noGravado || 0
        ];
        contenido += fila.join(separador) + '\n';
    });
    
    nombreArchivo += formato === 'csv' ? '.csv' : '.txt';
    descargarArchivo(contenido, nombreArchivo, formato === 'csv' ? 'text/csv' : 'text/plain');
}

// Función para descargar archivo
function descargarArchivo(contenido, nombreArchivo, tipo) {
    const blob = new Blob([contenido], { type: tipo + ';charset=utf-8;' });
    const link = document.createElement('a');
    
    if (navigator.msSaveBlob) {
        // IE 10+
        navigator.msSaveBlob(blob, nombreArchivo);
    } else {
        link.href = URL.createObjectURL(blob);
        link.download = nombreArchivo;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }
    
    
}

// ========== CARGAR DATOS DE COMPRAS (RESUMEN) ==========
function cargarDatosCompras() {
    const datos = DATOS_SIRE[periodoActual]?.compras || [];
    const tbody = document.getElementById('tbodyResumenCompras');
    
    if (!tbody) return;
    
    if (datos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="13" style="text-align:center; color:#999; padding:30px;">No hay datos para este período</td></tr>';
        document.getElementById('totalRegistrosCompras').textContent = '0';
        return;
    }
    
    let html = '';
    let totalDocs = 0;
    let totalBIGravadoDG = 0;
    let totalIGVDG = 0;
    let totalBIGravadoDGNG = 0;
    let totalIGVDGNG = 0;
    let totalBIGravadoDNG = 0;
    let totalIGVDNG = 0;
    let totalValorAdqNG = 0;
    let totalISC = 0;
    let totalICBPER = 0;
    let totalOtroTrib = 0;
    let totalCP = 0;
    
    datos.forEach(d => {
        totalDocs += d.cantidad || 0;
        const biGravadoDG = d.baseImponible || 0;
        const igvDG = d.igv || 0;
        const valorAdqNG = d.noGravado || d.valorAdqNG || 0;
        const total = biGravadoDG + igvDG + valorAdqNG;
        
        totalBIGravadoDG += biGravadoDG;
        totalIGVDG += igvDG;
        totalValorAdqNG += valorAdqNG;
        totalCP += total;
        
        html += `
            <tr>
                <td>${d.tipo} - ${d.descripcion}</td>
                <td class="text-center">${d.cantidad || 0}</td>
                <td class="text-right">${formatearNumero(biGravadoDG)}</td>
                <td class="text-right">${formatearNumero(igvDG)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(valorAdqNG)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(total)}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    // Actualizar totales en el footer
    actualizarElemento('totalDocsResumenCompras', totalDocs);
    actualizarElemento('totalBIGravadoDGCompras', formatearNumero(totalBIGravadoDG));
    actualizarElemento('totalIGVDGCompras', formatearNumero(totalIGVDG));
    actualizarElemento('totalBIGravadoDGNGCompras', '0.00');
    actualizarElemento('totalIGVDGNGCompras', '0.00');
    actualizarElemento('totalBIGravadoDNGCompras', '0.00');
    actualizarElemento('totalIGVDNGCompras', '0.00');
    actualizarElemento('totalValorAdqNGCompras', formatearNumero(totalValorAdqNG));
    actualizarElemento('totalISCResumenCompras', '0.00');
    actualizarElemento('totalICBPERResumenCompras', '0.00');
    actualizarElemento('totalOtroTribResumenCompras', '0.00');
    actualizarElemento('totalCPResumenCompras', formatearNumero(totalCP));
    
    document.getElementById('totalRegistrosCompras').textContent = datos.length;
    if (document.getElementById('cantidadMostradaCompras')) {
        document.getElementById('cantidadMostradaCompras').textContent = datos.length;
    }
    
    // Actualizar gráficos de compras
    actualizarGraficosCompras(totalDocs, totalCP);
}

// Función auxiliar para actualizar elementos
function actualizarElemento(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
}

// Actualizar gráficos de inconsistencias de compras
function actualizarGraficosCompras(cantidad, monto) {
    actualizarElemento('valorCantidadCPCompras', cantidad);
    actualizarElemento('valorMontoCPCompras', formatearNumero(monto));
}

// ========== CARGAR PROPUESTA DE COMPRAS ==========
function cargarPropuestaCompras() {
    const datos = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
    const tbody = document.getElementById('tbodyPropuestaCompras');
    
    if (!tbody) return;
    
    if (datos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="47" style="text-align:center; color:#999; padding:30px;">No hay datos para este período</td></tr>';
        actualizarElemento('totalRegistrosComprasProp', '0');
        return;
    }
    
    let html = '';
    let totales = {
        biGravadoDG: 0,
        igvDG: 0,
        biGravadoDGNG: 0,
        igvDGNG: 0,
        biGravadoDNG: 0,
        igvDNG: 0,
        valorAdqNG: 0,
        isc: 0,
        icbper: 0,
        otroTrib: 0,
        totalCP: 0
    };
    
    datos.forEach((d, index) => {
        const biGravadoDG = parseFloat(d.baseImponible) || 0;
        const igvDG = parseFloat(d.igv) || 0;
        const valorAdqNG = parseFloat(d.noGravado) || parseFloat(d.valorAdqNG) || 0;
        const totalCP = biGravadoDG + igvDG + valorAdqNG;
        
        totales.biGravadoDG += biGravadoDG;
        totales.igvDG += igvDG;
        totales.valorAdqNG += valorAdqNG;
        totales.totalCP += totalCP;
        
        // Generar CAR SUNAT
        const carSunat = d.carSunat || generarCarSunatCompras(d);
        
        html += `
            <tr class="row-propuesta-compras" data-index="${index}" onclick="seleccionarFilaCompra(this, ${index})">
                <td class="col-check"><input type="checkbox" class="check-propuesta-compra" data-index="${index}" onclick="seleccionarFilaConCheckbox(event, this, ${index})"></td>
                <td class="col-inc">${d.inc || ''}</td>
                <td>${d.fechaEmision || ''}</td>
                <td>${d.fechaVcto || ''}</td>
                <td>${d.tipoCp || '01'}</td>
                <td>${d.serie || ''}</td>
                <td>${d.anio || ''}</td>
                <td>${d.numero || ''}</td>
                <td>${d.nroFinal || ''}</td>
                <td>${d.tipoDocId || '6'}</td>
                <td>${d.ruc || ''}</td>
                <td>${d.razonSocial || ''}</td>
                <td class="text-right">${formatearNumero(biGravadoDG)}</td>
                <td class="text-right">${formatearNumero(igvDG)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(valorAdqNG)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(totalCP)}</td>
                <td>${d.moneda || 'PEN'}</td>
                <td>${d.tipoCambio || ''}</td>
                <td>${d.fechaDocMod || ''}</td>
                <td>${d.tipoCPMod || ''}</td>
                <td>${d.serieCPMod || ''}</td>
                <td>${d.codDam || ''}</td>
                <td>${d.nroCPMod || ''}</td>
                <td>${d.clasifBss || ''}</td>
                <td>${d.idProyecto || ''}</td>
                <td>${d.porcPart || ''}</td>
                <td>${d.imb || '0.00'}</td>
                <td>${d.carOrig || ''}</td>
                <td>${d.detraccion || ''}</td>
                <td>${d.tipoNota || ''}</td>
                <td>${d.estComp || '1'}</td>
                <td>${carSunat}</td>
                <td>${d.clu1 || ''}</td>
                <td>${d.clu2 || ''}</td>
                <td>${d.clu3 || ''}</td>
                <td>${d.clu4 || ''}</td>
                <td>${d.clu5 || ''}</td>
                <td>${d.clu6 || ''}</td>
                <td>${d.clu7 || ''}</td>
                <td>${d.clu8 || ''}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    // Actualizar totales en el footer
    actualizarElemento('totalBIGravadoDG', formatearNumero(totales.biGravadoDG));
    actualizarElemento('totalIGVDG', formatearNumero(totales.igvDG));
    actualizarElemento('totalBIGravadoDGNG', '0.00');
    actualizarElemento('totalIGVDGNG', '0.00');
    actualizarElemento('totalBIGravadoDNG', '0.00');
    actualizarElemento('totalIGVDNG', '0.00');
    actualizarElemento('totalValorAdqNG', formatearNumero(totales.valorAdqNG));
    actualizarElemento('totalISCCompras', '0.00');
    actualizarElemento('totalICBPERCompras', '0.00');
    actualizarElemento('totalOtroTribCompras', '0.00');
    actualizarElemento('totalCPCompras', formatearNumero(totales.totalCP));
    actualizarElemento('totalRegistrosComprasProp', datos.length);
    
    // Restaurar estado del botón Aceptar según el estado guardado
    const aceptada = propuestasAceptadas[periodoActual]?.comprasAceptadas || false;
    bloquearBotonAceptarCompras(aceptada);
    
    // También restaurar estado del botón Registrar si ya fue registrado
    const registrada = propuestasAceptadas[periodoActual]?.comprasGeneradas || false;
    bloquearBotonRegistrarCompras(registrada);
    
    // Bloquear botón Reemplazar si ya está generado (como SUNAT real)
    bloquearBotonReemplazarCompras(registrada);
}

// Generar CAR SUNAT para compras
function generarCarSunatCompras(d) {
    const ruc = d.ruc || '';
    const tipoDoc = d.tipoCp || '01';
    const serie = d.serie || '';
    const numero = d.numero || '';
    return `${ruc}${tipoDoc}${serie}0000${numero}`;
}

// ========== ACTUALIZAR VISTA DE GENERACIÓN ==========
function actualizarVistaGeneracion() {
    const estado = propuestasAceptadas[periodoActual] || {};
    const hayDatosVentas = DATOS_SIRE[periodoActual]?.ventas?.length > 0;
    const hayDatosCompras = DATOS_SIRE[periodoActual]?.compras?.length > 0;
    
    // Actualizar indicadores
    document.getElementById('indicadorVentas').textContent = hayDatosVentas ? 'Con Información' : 'Sin Información';
    document.getElementById('indicadorCompras').textContent = hayDatosCompras ? 'Con Información' : 'Sin Información';
    document.getElementById('indicadorCasillas').textContent = (hayDatosVentas || hayDatosCompras) ? 'Con Información' : 'Sin Información';
    
    // Actualizar estado de actualización
    document.getElementById('estadoActVentas').textContent = estado.ventasAceptadas ? 'Actualizado' : 'Pendiente';
    document.getElementById('estadoActCompras').textContent = estado.comprasAceptadas ? 'Actualizado' : 'Pendiente';
    
    // Actualizar link de Detalle del Preliminar
    const detallePreliminarVentas = document.getElementById('detallePreliminarVentas');
    const detallePreliminarCompras = document.getElementById('detallePreliminarCompras');
    
    if (detallePreliminarVentas) {
        if (estado.ventasAceptadas) {
            detallePreliminarVentas.innerHTML = '<a href="#" class="link-detalle" onclick="verDetallePreliminarRVIE(); return false;"><i class="fas fa-search"></i> Registrado</a>';
        } else {
            detallePreliminarVentas.innerHTML = '<span style="color:#999">-</span>';
        }
    }
    
    if (detallePreliminarCompras) {
        if (estado.comprasAceptadas) {
            detallePreliminarCompras.innerHTML = '<a href="#" class="link-detalle" onclick="verDetallePreliminarRCE(); return false;"><i class="fas fa-search"></i> Registrado</a>';
        } else {
            detallePreliminarCompras.innerHTML = '<span style="color:#999">-</span>';
        }
    }
    
    // Actualizar checkboxes
    const checkVentas = document.getElementById('checkVentas');
    const checkCompras = document.getElementById('checkCompras');
    
    if (checkVentas) {
        checkVentas.disabled = !estado.ventasAceptadas;
        checkVentas.checked = estado.ventasAceptadas || false;
    }
    
    if (checkCompras) {
        checkCompras.disabled = !estado.comprasAceptadas;
        checkCompras.checked = estado.comprasAceptadas || false;
    }
    
    // Actualizar estado de generación
    const estadoVentas = document.getElementById('estadoVentas');
    const estadoCompras = document.getElementById('estadoCompras');
    
    if (estadoVentas) {
        if (estado.ventasGeneradas) {
            estadoVentas.textContent = 'Generado';
            estadoVentas.className = 'estado-generado';
        } else {
            estadoVentas.textContent = 'No Generado';
            estadoVentas.className = 'estado-no-generado';
        }
    }
    
    if (estadoCompras) {
        if (estado.comprasGeneradas) {
            estadoCompras.textContent = 'Generado';
            estadoCompras.className = 'estado-generado';
        } else {
            estadoCompras.textContent = 'No Generado';
            estadoCompras.className = 'estado-no-generado';
        }
    }
}

// ========== CAMBIAR VISTA ==========
function cambiarVista(vista) {
    // Ocultar todas las vistas
    document.querySelectorAll('.vista-content').forEach(v => v.classList.remove('active'));
    
    // Mostrar vista seleccionada
    const vistaElement = document.getElementById('vista-' + vista);
    if (vistaElement) {
        vistaElement.classList.add('active');
    }
    
    // Actualizar menú activo en sidebar
    actualizarSidebarActivo(vista);
    
    // Limpiar URL (quitar parámetros)
    if (window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
    }
    
    if (vista === 'generacion') {
        actualizarVistaGeneracion();
    }
}

// ========== ACTUALIZAR SIDEBAR ACTIVO ==========
function actualizarSidebarActivo(vista) {
    // Cerrar todos los submenús
    document.querySelectorAll('.submenu').forEach(s => s.classList.remove('show'));
    document.querySelectorAll('.submenu2').forEach(s => s.classList.remove('show'));
    document.querySelectorAll('.submenu2-item').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active-menu'));
    
    // Restaurar iconos a caret-right
    document.querySelectorAll('.menu-item i, .submenu-item i').forEach(icon => {
        if (icon.classList.contains('fa-caret-down')) {
            icon.classList.remove('fa-caret-down');
            icon.classList.add('fa-caret-right');
        }
    });
    
    if (vista === 'ventas') {
        abrirSidebarVentas();
    } else if (vista === 'compras') {
        abrirSidebarCompras();
    } else if (vista === 'generacion') {
        // Marcar Generación como activo
        const menuGeneracion = document.querySelector('.menu-item.active-menu') || 
                               document.querySelectorAll('.menu-section > .menu-item')[1];
        if (menuGeneracion) {
            menuGeneracion.classList.add('active-menu');
        }
    }
}

// ========== CAMBIAR SUBTAB VENTAS ==========
function cambiarSubtabVentas(btn, subtab) {
    // Desactivar subtabs anteriores de forma más eficiente
    const vistaVentas = document.getElementById('vista-ventas');
    if (!vistaVentas) return;
    
    const subtabs = vistaVentas.getElementsByClassName('subtab-btn');
    const contents = vistaVentas.getElementsByClassName('tab-content');
    
    // Remover active de subtabs
    for (let i = 0; i < subtabs.length; i++) {
        subtabs[i].classList.remove('active');
    }
    
    // Remover active de contenidos
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove('active');
    }
    
    // Activar subtab seleccionado
    if (btn) btn.classList.add('active');
    
    // Activar contenido correspondiente
    const content = document.getElementById('content-' + subtab + '-ventas');
    if (content) {
        content.classList.add('active');
    }
    
    // COMPORTAMIENTO REAL SUNAT: Al entrar a Preliminar, cargar datos de Propuesta
    if (subtab === 'preliminar') {
        cargarPreliminarDesdePropuesta();
    }
}

/**
 * Carga automáticamente el preliminar desde la propuesta (comportamiento real SUNAT)
 * En la SUNAT real, el Preliminar muestra los mismos datos que la Propuesta
 */
function cargarPreliminarDesdePropuesta() {
    console.log('🔄 cargarPreliminarDesdePropuesta() ejecutándose...');
    
    const datos = DATOS_SIRE[periodoActual]?.propuestaVentas;
    console.log('📊 Propuesta Ventas encontrada:', datos?.length || 0, 'registros');
    
    // Verificar si ya hay datos en preliminar guardados
    const preliminarGuardado = DATOS_SIRE[periodoActual]?.preliminarVentas;
    console.log('📊 Preliminar guardado:', preliminarGuardado?.length || 0, 'registros');
    
    // Usar preliminar guardado si existe, sino usar propuesta
    const datosAMostrar = (preliminarGuardado && preliminarGuardado.length > 0) 
        ? preliminarGuardado 
        : datos;
    
    if (!datosAMostrar || datosAMostrar.length === 0) {
        console.log('❌ No hay datos para mostrar en preliminar');
        // Si no hay datos, mostrar mensaje y ocultar tabla
        mostrarElementosPreliminar(false);
        window.registrosPreliminarVentas = [];
        return;
    }
    
    console.log('✅ Mostrando', datosAMostrar.length, 'registros en preliminar');
    
    // Usar la función existente que muestra correctamente el preliminar
    mostrarPreliminarVentasReemplazo(datosAMostrar);
    
    // Guardar en DATOS_SIRE para persistencia
    if (!DATOS_SIRE[periodoActual].preliminarVentas) {
        DATOS_SIRE[periodoActual].preliminarVentas = [...datosAMostrar];
    }
    
    console.log(`📋 Preliminar Ventas cargado automáticamente con ${datosAMostrar.length} registros`);
}

// ========== CAMBIAR SUBTAB COMPRAS ==========
function cambiarSubtabCompras(btn, subtab) {
    // Desactivar subtabs anteriores de forma más eficiente
    const vistaCompras = document.getElementById('vista-compras');
    if (!vistaCompras) return;
    
    const subtabs = vistaCompras.getElementsByClassName('subtab-btn');
    const contents = vistaCompras.getElementsByClassName('tab-content');
    
    // Remover active de subtabs
    for (let i = 0; i < subtabs.length; i++) {
        subtabs[i].classList.remove('active');
    }
    
    // Remover active de contenidos
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove('active');
    }
    
    // Activar subtab seleccionado
    if (btn) btn.classList.add('active');
    
    // Activar contenido correspondiente
    const content = document.getElementById('content-' + subtab + '-compras');
    if (content) {
        content.classList.add('active');
    }
    
    // Si es preliminar, restaurar datos si existen
    if (subtab === 'preliminar') {
        restaurarPreliminarCompras();
    }
    
    // Si es propuesta, verificar si ya fue aceptada para bloquear botón
    if (subtab === 'propuesta') {
        const aceptada = propuestasAceptadas[periodoActual]?.comprasAceptadas || false;
        bloquearBotonAceptarCompras(aceptada);
    }
}

// Restaurar datos del preliminar de compras si existen
function restaurarPreliminarCompras() {
    // COMPORTAMIENTO REAL SUNAT: Preliminar muestra los datos de Propuesta automáticamente
    const propuestaCompras = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
    const datosGuardados = DATOS_SIRE[periodoActual]?.preliminarCompras;
    
    // Prioridad 1: Si ya hay datos específicos del preliminar, usarlos
    if (datosGuardados && datosGuardados.length > 0) {
        window.registrosPreliminarCompras = datosGuardados;
        mostrarPreliminarCompras(datosGuardados);
        console.log('📂 Preliminar Compras restaurado:', datosGuardados.length, 'registros');
    }
    // Prioridad 2: Si hay propuesta, cargarla automáticamente al preliminar
    else if (propuestaCompras.length > 0) {
        window.registrosPreliminarCompras = [...propuestaCompras]; // Clonar
        DATOS_SIRE[periodoActual].preliminarCompras = window.registrosPreliminarCompras;
        mostrarPreliminarCompras(window.registrosPreliminarCompras);
        console.log('📂 Preliminar Compras cargado automáticamente desde Propuesta:', propuestaCompras.length, 'registros');
    }
    // Prioridad 3: Si hay datos en memoria, refrescar vista
    else if (window.registrosPreliminarCompras && window.registrosPreliminarCompras.length > 0) {
        mostrarPreliminarCompras(window.registrosPreliminarCompras);
    }
    
    // Verificar si ya fue registrado para bloquear botón
    const registrado = propuestasAceptadas[periodoActual]?.comprasGeneradas || false;
    bloquearBotonRegistrarCompras(registrado);
}

// ========== TOGGLE SIDEBAR ==========
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('collapsed');
}

function toggleSubmenu(element) {
    const submenu = element.nextElementSibling;
    const icon = element.querySelector('i');
    
    if (submenu && submenu.classList.contains('submenu')) {
        submenu.classList.toggle('show');
        if (icon) {
            icon.classList.toggle('fa-caret-right');
            icon.classList.toggle('fa-caret-down');
        }
    }
}

function toggleSubmenu2(element) {
    const submenu2 = element.nextElementSibling;
    const icon = element.querySelector('i');
    
    if (submenu2 && submenu2.classList.contains('submenu2')) {
        submenu2.classList.toggle('show');
        if (icon) {
            icon.classList.toggle('fa-caret-right');
            icon.classList.toggle('fa-caret-down');
        }
    }
}

// ========== CERRAR SESIÓN ==========
function cerrarSesion() {
    sessionStorage.removeItem('sunat_usuario');
    window.location.href = 'sol.php';
}

// ========== MODAL FUNCTIONS ==========
// ========== FUNCIONES PARA MODALES ==========
function abrirModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function cerrarModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function abrirModalAgregar() {
    document.getElementById('modalAgregar').classList.add('active');
    const hoy = new Date().toISOString().split('T')[0];
    document.getElementById('fechaEmision').value = hoy;
}

function abrirModalAgregarCompra() {
    mostrarNotificacion('Función en desarrollo', 'info');
}

// ========== CALCULAR IGV ==========
function calcularIGV() {
    const base = parseFloat(document.getElementById('baseImponible').value) || 0;
    const igv = Math.round(base * 0.18 * 100) / 100;
    const total = Math.round((base + igv) * 100) / 100;
    
    document.getElementById('igv').value = formatearNumero(igv);
    document.getElementById('total').value = formatearNumero(total);
}

// ========== GUARDAR COMPROBANTE ==========
function guardarComprobante() {
    const form = document.getElementById('formAgregar');
    
    if (!form.checkValidity()) {
        mostrarNotificacion('Complete todos los campos requeridos', 'warning');
        return;
    }
    
    mostrarNotificacion('Comprobante guardado', 'success');
    cerrarModal('modalAgregar');
    form.reset();
}

// ========== VER CASILLAS 621 ==========
function verCasillas621() {
    document.getElementById('casillaPeriodo').textContent = periodoActual;
    
    // Obtener datos del preliminar (después de aceptar propuesta)
    const preliminarVentas = DATOS_SIRE[periodoActual]?.preliminarVentas || [];
    const preliminarCompras = DATOS_SIRE[periodoActual]?.preliminarCompras || [];
    
    // Si no hay preliminar, usar datos originales
    const datosVentas = preliminarVentas.length > 0 ? preliminarVentas : (DATOS_SIRE[periodoActual]?.ventas || []);
    const datosCompras = preliminarCompras.length > 0 ? preliminarCompras : (DATOS_SIRE[periodoActual]?.compras || []);
    
    // Calcular totales de Ventas
    let totalBaseVentas = 0;
    let totalIgvVentas = 0;
    
    datosVentas.forEach(v => {
        totalBaseVentas += parseFloat(v.baseImponible) || 0;
        totalIgvVentas += parseFloat(v.igv) || 0;
    });
    
    // Calcular totales de Compras
    let totalBaseCompras = 0;
    let totalIgvCompras = 0;
    
    datosCompras.forEach(c => {
        // Para compras, buscar el campo correcto de base imponible
        const base = parseFloat(c.baseImponible) || parseFloat(c.biGravadoDG) || parseFloat(c.baseImponibleGravada) || 0;
        const igv = parseFloat(c.igv) || parseFloat(c.igvIpmDG) || parseFloat(c.igvCompra) || 0;
        totalBaseCompras += base;
        totalIgvCompras += igv;
    });
    
    console.log('📊 Casillas - Ventas:', { registros: datosVentas.length, base: totalBaseVentas, igv: totalIgvVentas });
    console.log('📊 Casillas - Compras:', { registros: datosCompras.length, base: totalBaseCompras, igv: totalIgvCompras });
    
    // Actualizar casillas de Ventas (casilla 100 = Base, casilla 101 = IGV)
    actualizarElemento('casilla100', formatearNumero(totalBaseVentas));
    actualizarElemento('casilla100Prelim', formatearNumero(totalBaseVentas));
    actualizarElemento('casilla101', formatearNumero(totalIgvVentas));
    actualizarElemento('casilla101Prelim', formatearNumero(totalIgvVentas));
    
    // Actualizar casillas de Compras (casilla 107 = Base, casilla 108 = IGV)
    actualizarElemento('casilla107', formatearNumero(totalBaseCompras));
    actualizarElemento('casilla107Prelim', formatearNumero(totalBaseCompras));
    actualizarElemento('casilla108', formatearNumero(totalIgvCompras));
    actualizarElemento('casilla108Prelim', formatearNumero(totalIgvCompras));
    
    document.getElementById('modalCasillas').classList.add('active');
}

// Función auxiliar para actualizar elementos de forma segura
function actualizarElemento(id, valor) {
    const el = document.getElementById(id);
    if (el) {
        el.textContent = valor;
    }
}

// ========== TABS INCLUIDOS / NO INCLUIDOS ==========
function cambiarTabIncluidos(boton, tipo) {
    // Quitar clase active de todos los tabs
    document.querySelectorAll('.tab-incluido').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Agregar clase active al tab clickeado
    boton.classList.add('active');
    
    // Filtrar la tabla según el tipo
    const tbody = document.getElementById('tbodyPropuestaVentas');
    if (!tbody) return;
    
    if (tipo === 'noIncluidos') {
        // Mostrar mensaje de no incluidos (por ahora vacío)
        tbody.innerHTML = '<tr><td colspan="14" style="text-align:center; color:#999; padding:30px;">No hay comprobantes no incluidos para este período</td></tr>';
    } else {
        // Recargar datos incluidos
        cargarPropuestaVentas();
    }
}

// ========== ACEPTAR PROPUESTA VENTAS ==========
function aceptarPropuestaVentas() {
    const datos = DATOS_SIRE[periodoActual]?.ventas || [];
    if (datos.length === 0) {
        mostrarNotificacion('No hay datos de ventas para aceptar', 'warning');
        return;
    }
    
    tipoAccion = 'ventas';
    document.getElementById('mensajeConfirmacion').textContent = 
        '¿Está seguro que desea aceptar la propuesta de RVIE del periodo ' + periodoActual.replace('-', '') + '?';
    document.getElementById('modalConfirmarPropuesta').classList.add('active');
}

// ========== ACEPTAR PROPUESTA COMPRAS ==========
function aceptarPropuestaCompras() {
    const datos = DATOS_SIRE[periodoActual]?.compras || [];
    if (datos.length === 0) {
        mostrarNotificacion('No hay datos de compras para aceptar', 'warning');
        return;
    }
    
    tipoAccion = 'compras';
    document.getElementById('mensajeConfirmacion').textContent = 
        '¿Está seguro que desea aceptar la propuesta de RCE del periodo ' + periodoActual.replace('-', '') + '?';
    document.getElementById('modalConfirmarPropuesta').classList.add('active');
}

// ========== CONFIRMAR ACEPTAR PROPUESTA ==========
function confirmarAceptarPropuesta() {
    cerrarModal('modalConfirmarPropuesta');
    
    // Inicializar estado del período si no existe
    if (!propuestasAceptadas[periodoActual]) {
        propuestasAceptadas[periodoActual] = {};
    }
    
    // Marcar propuesta como aceptada
    if (tipoAccion === 'ventas') {
        propuestasAceptadas[periodoActual].ventasAceptadas = true;
        
        // *** CARGAR DATOS EN EL PRELIMINAR (como SUNAT real) ***
        const propuestaVentas = DATOS_SIRE[periodoActual]?.propuestaVentas || [];
        if (propuestaVentas.length > 0) {
            // Guardar copia de los datos para persistencia
            window.registrosPreliminarVentas = JSON.parse(JSON.stringify(propuestaVentas));
            DATOS_SIRE[periodoActual].preliminarVentas = window.registrosPreliminarVentas;
            
            mostrarPreliminarVentasReemplazo(propuestaVentas);
            console.log('✅ Propuesta aceptada: datos cargados en Preliminar RVIE');
        }
        
        // Bloquear botón de aceptar
        bloquearBotonAceptarVentas(true);
        
    } else {
        propuestasAceptadas[periodoActual].comprasAceptadas = true;
        
        // *** CARGAR DATOS EN EL PRELIMINAR DE COMPRAS ***
        const propuestaCompras = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
        if (propuestaCompras.length > 0) {
            // Guardar copia de los datos para persistencia
            window.registrosPreliminarCompras = JSON.parse(JSON.stringify(propuestaCompras));
            DATOS_SIRE[periodoActual].preliminarCompras = window.registrosPreliminarCompras;
            
            mostrarPreliminarCompras(propuestaCompras);
            console.log('✅ Propuesta aceptada: datos cargados en Preliminar RCE');
        }
        
        // Bloquear botón de aceptar
        bloquearBotonAceptarCompras(true);
    }
    
    // Guardar estado
    guardarEstado();
    
    // Generar número de ticket
    const ticket = '2024' + Math.floor(Math.random() * 10000000000).toString().padStart(10, '0');
    document.getElementById('numeroTicket').textContent = ticket;
    
    // Actualizar mensaje según tipo
    const tipoTexto = tipoAccion === 'ventas' ? 'RVIE' : 'RCE';
    document.getElementById('mensajeExito').innerHTML = 
        `Se ha aceptado correctamente la propuesta de ${tipoTexto} del período ${periodoActual}.<br><br>` +
        `<span style="color:#1565c0;">Los comprobantes se han cargado en la pestaña <strong>Preliminar del ${tipoTexto}</strong>.</span>`;
    
    document.getElementById('modalExito').classList.add('active');
}

// Bloquear/desbloquear botón Aceptar de Ventas
function bloquearBotonAceptarVentas(bloquear) {
    // Buscar el botón por ID o por selector alternativo
    let btn = document.getElementById('btnAceptarPropuestaVentas');
    
    // Si no lo encuentra por ID, buscar por onclick o clase
    if (!btn) {
        btn = document.querySelector('button[onclick*="aceptarPropuestaVentas"]');
    }
    if (!btn) {
        btn = document.querySelector('#vista-ventas .btn-sunat-primario');
    }
    if (!btn) {
        btn = document.querySelector('.subtab-content.active .btn-sunat-primario');
    }
    
    if (btn) {
        btn.disabled = bloquear;
        if (bloquear) {
            btn.classList.add('btn-disabled');
            btn.style.backgroundColor = '#9e9e9e';
            btn.style.cursor = 'not-allowed';
            btn.style.pointerEvents = 'none';
            btn.innerHTML = '<i class="fas fa-check-circle"></i> Propuesta Aceptada';
            btn.onclick = null; // Remover evento
        } else {
            btn.classList.remove('btn-disabled');
            btn.style.backgroundColor = '';
            btn.style.cursor = '';
            btn.style.pointerEvents = '';
            btn.innerHTML = '<i class="fas fa-check"></i> Aceptar Propuesta';
            btn.onclick = aceptarPropuestaVentas;
        }
        console.log('✅ Botón Aceptar RVIE ' + (bloquear ? 'BLOQUEADO' : 'DESBLOQUEADO'));
    } else {
        console.warn('⚠️ No se encontró el botón btnAceptarPropuestaVentas');
    }
}

// Bloquear/desbloquear botón Aceptar de Compras
function bloquearBotonAceptarCompras(bloquear) {
    // Buscar el botón por ID o por selector alternativo
    let btn = document.getElementById('btnAceptarPropuestaCompras');
    
    // Si no lo encuentra por ID, buscar por onclick o clase
    if (!btn) {
        btn = document.querySelector('button[onclick*="aceptarPropuestaCompras"]');
    }
    if (!btn) {
        btn = document.querySelector('#vista-compras .btn-sunat-primario');
    }
    if (!btn) {
        btn = document.querySelector('#content-propuesta-compras .btn-sunat-primario');
    }
    
    if (btn) {
        btn.disabled = bloquear;
        if (bloquear) {
            btn.classList.add('btn-disabled');
            btn.style.backgroundColor = '#9e9e9e';
            btn.style.cursor = 'not-allowed';
            btn.style.pointerEvents = 'none';
            btn.innerHTML = '<i class="fas fa-check-circle"></i> Propuesta Aceptada';
            btn.onclick = null;
        } else {
            btn.classList.remove('btn-disabled');
            btn.style.backgroundColor = '';
            btn.style.cursor = '';
            btn.style.pointerEvents = '';
            btn.innerHTML = '<i class="fas fa-check"></i> Aceptar Propuesta';
            btn.onclick = aceptarPropuestaCompras;
        }
        console.log('✅ Botón Aceptar RCE ' + (bloquear ? 'BLOQUEADO' : 'DESBLOQUEADO'));
    } else {
        console.warn('⚠️ No se encontró el botón btnAceptarPropuestaCompras');
    }
}

// Bloquear/desbloquear botón Registrar de Compras
function bloquearBotonRegistrarCompras(bloquear) {
    const btn = document.getElementById('btnRegistrarPreliminarCompras');
    if (btn) {
        btn.disabled = bloquear;
        if (bloquear) {
            btn.classList.add('btn-disabled');
            btn.innerHTML = '<i class="fas fa-check-circle"></i> Registrado';
        } else {
            btn.classList.remove('btn-disabled');
            btn.innerHTML = '<i class="fas fa-check"></i> Registrar';
        }
    }
}

// Bloquear/desbloquear botón Registrar de Ventas
function bloquearBotonRegistrarVentas(bloquear) {
    const btn = document.getElementById('btnRegistrarPreliminarVentas');
    if (btn) {
        btn.disabled = bloquear;
        if (bloquear) {
            btn.classList.add('btn-disabled');
            btn.innerHTML = '<i class="fas fa-check-circle"></i> Registrado';
        } else {
            btn.classList.remove('btn-disabled');
            btn.innerHTML = '<i class="fas fa-check"></i> Registrar';
        }
    }
}

// Bloquear/desbloquear botón Reemplazar Propuesta de Ventas
// En SUNAT real, una vez generado el registro, ya no se puede reemplazar la propuesta
function bloquearBotonReemplazarVentas(bloquear) {
    // El botón de Reemplazar Propuesta de Ventas está directamente en la interfaz (NO en dropdown)
    // Buscar por onclick que contiene 'abrirModalReemplazarPropuestaVentas'
    const btnReemplazar = document.querySelector('#vista-ventas button[onclick*="abrirModalReemplazarPropuestaVentas"]');
    
    if (btnReemplazar) {
        if (bloquear) {
            btnReemplazar.disabled = true;
            btnReemplazar.style.pointerEvents = 'none';
            btnReemplazar.style.opacity = '0.5';
            btnReemplazar.style.cursor = 'not-allowed';
            btnReemplazar.title = 'No disponible - Registro ya generado para este período';
            btnReemplazar.classList.add('disabled');
        } else {
            btnReemplazar.disabled = false;
            btnReemplazar.style.pointerEvents = '';
            btnReemplazar.style.opacity = '';
            btnReemplazar.style.cursor = '';
            btnReemplazar.title = '';
            btnReemplazar.classList.remove('disabled');
        }
    }
    
    // También intentar buscar en dropdown si existe (por compatibilidad)
    const dropdownItems = document.querySelectorAll('#menuCompararReemplazar .dropdown-item');
    dropdownItems.forEach(item => {
        if (item.textContent.includes('Reemplazar')) {
            if (bloquear) {
                item.style.pointerEvents = 'none';
                item.style.opacity = '0.5';
                item.style.cursor = 'not-allowed';
                item.innerHTML = '<i class="fas fa-ban"></i> Reemplazar (No disponible)';
            } else {
                item.style.pointerEvents = '';
                item.style.opacity = '';
                item.style.cursor = '';
                item.innerHTML = '<i class="fas fa-upload"></i> Reemplazar Propuesta';
            }
        }
    });
    
    console.log('✅ Botón Reemplazar RVIE ' + (bloquear ? 'BLOQUEADO (registro generado)' : 'DESBLOQUEADO'));
}

// Bloquear/desbloquear botón Reemplazar Propuesta de Compras
function bloquearBotonReemplazarCompras(bloquear) {
    // CORRECCIÓN: Los items del dropdown son DIV, no enlaces A
    // Buscar el botón de reemplazar en el menú dropdown de compras
    const btnReemplazar = document.querySelector('#vista-compras .dropdown-menu-complementar .dropdown-item[onclick*="abrirModalReemplazarPropuestaCompras"]');
    
    if (btnReemplazar) {
        if (bloquear) {
            btnReemplazar.style.pointerEvents = 'none';
            btnReemplazar.style.opacity = '0.5';
            btnReemplazar.style.cursor = 'not-allowed';
            btnReemplazar.title = 'No disponible - Registro ya generado para este período';
            btnReemplazar.setAttribute('data-disabled', 'true');
        } else {
            btnReemplazar.style.pointerEvents = '';
            btnReemplazar.style.opacity = '';
            btnReemplazar.style.cursor = '';
            btnReemplazar.title = '';
            btnReemplazar.removeAttribute('data-disabled');
        }
    }
    
    // También intentar bloquear por otros selectores (DIV.dropdown-item)
    const dropdownItems = document.querySelectorAll('#menuCompararReemplazarCompras .dropdown-item');
    dropdownItems.forEach(item => {
        if (item.textContent.includes('Reemplazar') && !item.classList.contains('sub-header')) {
            if (bloquear) {
                item.style.pointerEvents = 'none';
                item.style.opacity = '0.5';
                item.style.cursor = 'not-allowed';
                item.innerHTML = '<i class="fas fa-ban"></i> Reemplazar (No disponible)';
            } else {
                item.style.pointerEvents = '';
                item.style.opacity = '';
                item.style.cursor = '';
                item.innerHTML = '<i class="fas fa-redo"></i> Reemplazar';
            }
        }
    });
    
    console.log('✅ Botón Reemplazar RCE ' + (bloquear ? 'BLOQUEADO (registro generado)' : 'DESBLOQUEADO'));
}

// ========== CERRAR MODAL ÉXITO (REDIRIGE A GENERACIÓN) ==========
function cerrarModalExito() {
    cerrarModal('modalExito');
    
    // Cambiar a vista de generación
    cambiarVista('generacion');
    
    // Actualizar vista de generación
    actualizarVistaGeneracion();
}

// ========== TRASLADAR A 621 ==========
// ========== TRASLADAR A 621 ==========
function trasladarA621() {
    const totalVentas = Math.round(calcularTotalBase(ventas));
    const totalCompras = Math.round(calcularTotalBase(compras));
    const igvVentas = Math.round(calcularTotalIgv(ventas));
    const igvCompras = Math.round(calcularTotalIgv(compras));
    
    // Guardar datos para el formulario 621
    const datosTraslado = {
        periodo: periodoActual,
        ventasNetas: totalVentas,
        comprasNetas: totalCompras,
        igvVentas: igvVentas,
        igvCompras: igvCompras,
        trasladado: true,
        fechaTraslado: new Date().toISOString()
    };
    
    // Guardar en sessionStorage
    sessionStorage.setItem('sire_traslado_621', JSON.stringify(datosTraslado));
    
    console.log('Datos trasladados al 621:', datosTraslado);
    
    // Mostrar modal de confirmación
    document.getElementById('trasladoVentas').textContent = 'S/ ' + totalVentas.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('trasladoCompras').textContent = 'S/ ' + totalCompras.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('modalTrasladar').classList.add('active');
}

// ========== GENERAR REGISTRO ==========
function generarRegistro() {
    const checkVentas = document.getElementById('checkVentas');
    const checkCompras = document.getElementById('checkCompras');
    
    const ventasSeleccionadas = checkVentas && checkVentas.checked;
    const comprasSeleccionadas = checkCompras && checkCompras.checked;
    
    if (!ventasSeleccionadas && !comprasSeleccionadas) {
        mostrarNotificacion('Debe aceptar las propuestas de RVIE y/o RCE primero', 'warning', 5000);
        return;
    }
    
    document.getElementById('periodoAlerta').textContent = periodoActual;
    document.getElementById('modalAlertaGeneracion').classList.add('active');
}

// ========== CONFIRMAR GENERAR REGISTRO ==========
function confirmarGenerarRegistro() {
    cerrarModal('modalAlertaGeneracion');
    
    const checkVentas = document.getElementById('checkVentas');
    const checkCompras = document.getElementById('checkCompras');
    
    // Inicializar estado si no existe
    if (!propuestasAceptadas[periodoActual]) {
        propuestasAceptadas[periodoActual] = {};
    }
    
    // Marcar como generados y bloquear botones correspondientes
    if (checkVentas && checkVentas.checked) {
        propuestasAceptadas[periodoActual].ventasGeneradas = true;
        bloquearBotonRegistrarVentas(true);
        bloquearBotonReemplazarVentas(true); // Bloquear reemplazar (como SUNAT real)
        
        // *** GENERAR CONSTANCIA DE RECEPCIÓN RVIE ***
        generarConstanciaRecepcion('ventas');
    }
    if (checkCompras && checkCompras.checked) {
        propuestasAceptadas[periodoActual].comprasGeneradas = true;
        bloquearBotonRegistrarCompras(true);
        bloquearBotonReemplazarCompras(true); // Bloquear reemplazar (como SUNAT real)
        
        // *** GENERAR CONSTANCIA DE RECEPCIÓN RCE ***
        generarConstanciaRecepcion('compras');
    }
    
    // *** MARCAR PERÍODO COMO PRESENTADO ***
    marcarPeriodoPresentado(periodoActual);
    
    // Guardar estado
    guardarEstado();
    
    // IMPORTANTE: Guardar datos para el PDT 621
    guardarDatosParaPDT621();
    
    // Actualizar vista
    actualizarVistaGeneracion();
    
    // Mostrar mensaje de éxito
    const ticket = '2024' + Math.floor(Math.random() * 10000000000).toString().padStart(10, '0');
    document.getElementById('ticketGeneracion').textContent = ticket;
    document.getElementById('modalGeneracionExitosa').classList.add('active');
}

// ========== GUARDAR DATOS PARA PDT 621 ==========
// MODIFICADO: Incluye IGV de descuentos para mayor precisión
function guardarDatosParaPDT621() {
    const datosVentas = DATOS_SIRE[periodoActual]?.ventas || [];
    const datosCompras = DATOS_SIRE[periodoActual]?.compras || [];
    
    const totalVentas = datosVentas.reduce((sum, v) => sum + v.baseImponible, 0);
    const totalDescuentos = Math.abs(datosVentas.reduce((sum, v) => sum + v.descuento, 0));
    const totalCompras = datosCompras.reduce((sum, c) => sum + c.baseImponible, 0);
    const totalIgvVentas = datosVentas.reduce((sum, v) => sum + v.igv, 0);
    const totalIgvCompras = datosCompras.reduce((sum, c) => sum + c.igv, 0);
    const totalIgvDescuentos = Math.abs(datosVentas.reduce((sum, v) => sum + (v.descIgv || 0), 0));
    
    const propuesta = {
        periodo: periodoActual,
        ventasNetas: Math.round(totalVentas * 100) / 100,
        descuentos: Math.round(totalDescuentos * 100) / 100,
        comprasNetas: Math.round(totalCompras * 100) / 100,
        igvVentas: Math.round(totalIgvVentas * 100) / 100,
        igvCompras: Math.round(totalIgvCompras * 100) / 100,
        igvDescuentos: Math.round(totalIgvDescuentos * 100) / 100,
        fechaGeneracion: new Date().toISOString(),
        generado: true
    };
    
    // Guardar con clave del período - ESTO ES LO QUE LEE EL PDT 621
    sessionStorage.setItem('sire_propuesta_' + periodoActual, JSON.stringify(propuesta));
    
    // También guardar como último registro generado
    sessionStorage.setItem('sire_ultimo_generado', JSON.stringify(propuesta));
    
    console.log('Datos guardados para PDT 621:', propuesta);
    console.log('  - IGV Ventas (real):', propuesta.igvVentas);
    console.log('  - IGV Compras (real):', propuesta.igvCompras);
    console.log('  - IGV a pagar:', propuesta.igvVentas - propuesta.igvCompras);
}

// ========== CERRAR MODAL GENERACIÓN ==========
function cerrarModalGeneracion() {
    cerrarModal('modalGeneracionExitosa');
}

// ========== IR AL PDT 621 ==========
function irAPDT621() {
    cerrarModal('modalGeneracionExitosa');
    window.location.href = 'index.php';
}

// ========== FORMATEAR NÚMERO ==========
function formatearNumero(numero) {
    if (numero === undefined || numero === null) return '0.00';
    return numero.toLocaleString('es-PE', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
    });
}

// ========== MENÚ DROPDOWN COMPARAR REEMPLAZAR EXPORTAR ==========
function mostrarMenuImportar(event) {
    if (event) {
        event.stopPropagation();
    }
    const menu = document.getElementById('menuImportarCompras');
    if (menu) {
        menu.classList.toggle('show');
    }
}

// Cerrar menú al hacer clic fuera
document.addEventListener('click', function(e) {
    const menus = document.querySelectorAll('.dropdown-menu-importar');
    menus.forEach(menu => {
        if (!menu.parentElement.contains(e.target)) {
            menu.classList.remove('show');
        }
    });
});

// ========== MODAL IMPORTAR COMPRAS ==========
function abrirModalImportarCompras() {
    // Cerrar menú dropdown
    const menu = document.getElementById('menuImportarCompras');
    if (menu) menu.classList.remove('show');
    
    // Mostrar modal existente
    const modal = document.getElementById('modalImportarCompras');
    if (modal) {
        modal.classList.add('active');
    }
}

function archivoComprasSeleccionado() {
    const input = document.getElementById('archivoCompras');
    const nombreInput = document.getElementById('nombreArchivoCompras');
    if (input && input.files.length > 0 && nombreInput) {
        nombreInput.value = input.files[0].name;
    }
}

function cargarArchivoCompras() {
    const input = document.getElementById('archivoCompras');
    if (!input.files.length) {
        mostrarNotificacion('Por favor seleccione un archivo', 'warning');
        return;
    }
    
    const archivo = input.files[0];
    const reader = new FileReader();
    
    if (archivo.name.endsWith('.zip')) {
        reader.onload = function(e) {
            procesarArchivoZipCompras(e.target.result);
        };
        reader.readAsArrayBuffer(archivo);
    } else if (archivo.name.endsWith('.txt')) {
        reader.onload = function(e) {
            procesarArchivoTxtCompras(e.target.result);
        };
        reader.readAsText(archivo);
    } else {
        mostrarNotificacion('Formato no válido. Use .txt o .zip', 'error');
    }
}

function procesarArchivoTxtCompras(contenido) {
    const registros = parsearContenidoCompras(contenido);
    if (registros.length > 0) {
        mostrarPreliminarCompras(registros);
        cerrarModal('modalImportarCompras');
        // Cambiar a pestaña Preliminar
        const tabPreliminar = document.querySelector('.subtab-btn[onclick*="preliminar"]');
        if (tabPreliminar) tabPreliminar.click();
    }
}

async function procesarArchivoZipCompras(arrayBuffer) {
    try {
        const JSZip = window.JSZip;
        if (!JSZip) {
            // Cargar JSZip si no está disponible
            mostrarNotificacion('Procesando archivo...', 'info');
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
            script.onload = async function() {
                const zip = await window.JSZip.loadAsync(arrayBuffer);
                const archivos = Object.keys(zip.files);
                const archivoTxt = archivos.find(f => f.endsWith('.txt'));
                if (archivoTxt) {
                    const contenido = await zip.files[archivoTxt].async('string');
                    procesarArchivoTxtCompras(contenido);
                }
            };
            document.head.appendChild(script);
            return;
        }
        
        const zip = await JSZip.loadAsync(arrayBuffer);
        const archivos = Object.keys(zip.files);
        const archivoTxt = archivos.find(f => f.endsWith('.txt'));
        if (archivoTxt) {
            const contenido = await zip.files[archivoTxt].async('string');
            procesarArchivoTxtCompras(contenido);
        }
    } catch (error) {
        console.error('Error procesando ZIP:', error);
        mostrarNotificacion('Error al procesar el archivo', 'error');
    }
}

function parsearContenidoCompras(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    // Estructura del TXT de Compras SUNAT (Libro Electrónico 8.1):
    // 0: Periodo | 1: Correlativo | 2: Fecha Emisión | 3: Fecha Vto | 4: (vacío)
    // 5: Tipo CP | 6: Serie | 7: Número | 8: (vacío) | 9: Tipo Doc | 10: RUC
    // 11: Razón Social | 12: (vacío) | 13: Base Imponible | 14-15: otros | 16: IGV
    // ... | 24: Total
    
    lineas.forEach((linea, index) => {
        const campos = linea.split('|');
        if (campos.length >= 25) {
            const baseImponible = parseFloat(campos[13]) || 0;  // Índice corregido: 13
            const igv = parseFloat(campos[16]) || 0;
            const total = parseFloat(campos[24]) || 0;
            
            registros.push({
                periodo: campos[0],
                correlativo: campos[1],
                fechaEmision: campos[2],
                fechaVto: campos[3],
                tipoCp: campos[5],
                serie: campos[6],
                numero: campos[7],
                tipoDoc: campos[9],
                ruc: campos[10],
                razonSocial: campos[11],
                baseImponible: baseImponible,
                igv: igv,
                total: total
            });
        }
    });
    
    // Log para verificar
    if (registros.length > 0) {
        const totalBase = registros.reduce((sum, r) => sum + r.baseImponible, 0);
        const totalIgv = registros.reduce((sum, r) => sum + r.igv, 0);
        console.log('Compras parseadas:', registros.length, 'registros');
        console.log('Total Base Imponible:', totalBase.toFixed(2));
        console.log('Total IGV:', totalIgv.toFixed(2));
    }
    
    return registros;
}

function mostrarPreliminarCompras(registros) {
    const tbody = document.getElementById('tbodyPreliminarCompras');
    if (!tbody) return;
    
    // Mostrar elementos del preliminar
    mostrarElementosPreliminarCompras(true);
    
    // Guardar registros para uso posterior
    window.registrosPreliminarCompras = registros;
    
    let html = '';
    let totales = {
        biGravadoDG: 0,
        igvDG: 0,
        biGravadoDGNG: 0,
        igvDGNG: 0,
        biGravadoDNG: 0,
        igvDNG: 0,
        valorAdqNG: 0,
        isc: 0,
        icbper: 0,
        otroTrib: 0,
        totalCP: 0
    };
    
    registros.forEach((r, i) => {
        const biGravadoDG = parseFloat(r.baseImponible) || 0;
        const igvDG = parseFloat(r.igv) || 0;
        const valorAdqNG = parseFloat(r.noGravado) || parseFloat(r.valorAdqNG) || 0;
        const totalCP = parseFloat(r.total) || (biGravadoDG + igvDG + valorAdqNG);
        
        totales.biGravadoDG += biGravadoDG;
        totales.igvDG += igvDG;
        totales.valorAdqNG += valorAdqNG;
        totales.totalCP += totalCP;
        
        const carSunat = r.carSunat || generarCarSunatCompras(r);
        
        html += `
            <tr class="row-preliminar-compras" data-index="${i}">
                <td class="col-check"><input type="checkbox" class="check-preliminar-compra" data-index="${i}"></td>
                <td class="col-inc">${r.inc || ''}</td>
                <td>${r.fechaEmision || ''}</td>
                <td>${r.fechaVto || ''}</td>
                <td>${r.tipoCp || '01'}</td>
                <td>${r.serie || ''}</td>
                <td>${r.anio || ''}</td>
                <td>${r.numero || ''}</td>
                <td>${r.nroFinal || ''}</td>
                <td>${r.tipoDoc || r.tipoDocId || '6'}</td>
                <td>${r.ruc || ''}</td>
                <td>${r.razonSocial || ''}</td>
                <td class="text-right">${formatearNumero(biGravadoDG)}</td>
                <td class="text-right">${formatearNumero(igvDG)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(valorAdqNG)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(totalCP)}</td>
                <td>${r.moneda || 'PEN'}</td>
                <td>${r.tipoCambio || ''}</td>
                <td>${r.fechaDocMod || ''}</td>
                <td>${r.tipoCPMod || ''}</td>
                <td>${r.serieCPMod || ''}</td>
                <td>${r.codDam || ''}</td>
                <td>${r.nroCPMod || ''}</td>
                <td>${r.clasifBss || ''}</td>
                <td>${r.idProyecto || ''}</td>
                <td>${r.porcPart || ''}</td>
                <td>${r.imb || '0.00'}</td>
                <td>${r.carOrig || ''}</td>
                <td>${r.detraccion || ''}</td>
                <td>${r.tipoNota || ''}</td>
                <td>${r.estComp || '1'}</td>
                <td>${carSunat}</td>
                <td>${r.clu1 || ''}</td>
                <td>${r.clu2 || ''}</td>
                <td>${r.clu3 || ''}</td>
                <td>${r.clu4 || ''}</td>
                <td>${r.clu5 || ''}</td>
                <td>${r.clu6 || ''}</td>
                <td>${r.clu7 || ''}</td>
                <td>${r.clu8 || ''}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    // Actualizar totales en el footer
    actualizarTotalesPreliminarCompras(totales);
    
    // Actualizar contadores
    actualizarElemento('cantidadPreliminarCompras', registros.length);
    actualizarElemento('totalPreliminarCompras', registros.length);
}

// Mostrar/ocultar elementos del preliminar de compras
function mostrarElementosPreliminarCompras(mostrar) {
    const display = mostrar ? 'block' : 'none';
    const displayFlex = mostrar ? 'flex' : 'none';
    
    // Ocultar mensaje de sin datos si hay datos
    const mensajeSinDatos = document.getElementById('mensajeSinDatosPreliminarCompras');
    if (mensajeSinDatos) {
        mensajeSinDatos.style.display = mostrar ? 'none' : 'flex';
    }
    
    // Mostrar elementos
    const elementos = [
        'infoBoxPreliminarCompras',
        'controlesPreliminarCompras',
        'tablaPreliminarComprasContainer',
        'paginacionPreliminarCompras',
        'seccionComplementarCompras',
        'seccionRegistrarCompras'
    ];
    
    elementos.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = display;
    });
}

// Actualizar totales del preliminar de compras
function actualizarTotalesPreliminarCompras(totales) {
    actualizarElemento('totalPrelimBIGravadoDGCompras', formatearNumero(totales.biGravadoDG));
    actualizarElemento('totalPrelimIGVDGCompras', formatearNumero(totales.igvDG));
    actualizarElemento('totalPrelimBIGravadoDGNGCompras', '0.00');
    actualizarElemento('totalPrelimIGVDGNGCompras', '0.00');
    actualizarElemento('totalPrelimBIGravadoDNGCompras', '0.00');
    actualizarElemento('totalPrelimIGVDNGCompras', '0.00');
    actualizarElemento('totalPrelimValorAdqNGCompras', formatearNumero(totales.valorAdqNG));
    actualizarElemento('totalPrelimISCCompras', '0.00');
    actualizarElemento('totalPrelimICBPERCompras', '0.00');
    actualizarElemento('totalPrelimOtroTribCompras', '0.00');
    actualizarElemento('totalPrelimCPCompras', formatearNumero(totales.totalCP));
}

// Toggle checkboxes preliminar compras
function toggleAllCheckboxesPreliminarCompras(masterCheckbox) {
    const checkboxes = document.querySelectorAll('.check-preliminar-compra');
    checkboxes.forEach(cb => {
        cb.checked = masterCheckbox.checked;
    });
}

// Toggle checkboxes propuesta compras
function toggleAllCheckboxesPropuestaCompras(masterCheckbox) {
    const checkboxes = document.querySelectorAll('.check-propuesta-compra');
    checkboxes.forEach(cb => {
        cb.checked = masterCheckbox.checked;
    });
}

// Eliminar seleccionados del preliminar de compras
function eliminarSeleccionadosPreliminarCompras() {
    const checkboxes = document.querySelectorAll('.check-preliminar-compra:checked');
    if (checkboxes.length === 0) {
        mostrarNotificacion('Seleccione al menos un registro para eliminar', 'warning');
        return;
    }
    
    if (!confirm(`¿Está seguro de eliminar ${checkboxes.length} registro(s)?`)) {
        return;
    }
    
    // Obtener índices a eliminar
    const indices = Array.from(checkboxes).map(cb => parseInt(cb.dataset.index));
    
    // Eliminar de mayor a menor para no afectar los índices
    indices.sort((a, b) => b - a);
    indices.forEach(idx => {
        window.registrosPreliminarCompras.splice(idx, 1);
    });
    
    // Recargar la vista
    if (window.registrosPreliminarCompras.length > 0) {
        mostrarPreliminarCompras(window.registrosPreliminarCompras);
    } else {
        document.getElementById('tbodyPreliminarCompras').innerHTML = '';
        mostrarElementosPreliminarCompras(false);
    }
}

// Eliminar todo el preliminar de compras
function eliminarTodoPreliminarCompras() {
    if (!confirm('¿Está seguro de eliminar TODOS los registros del preliminar?')) {
        return;
    }
    
    window.registrosPreliminarCompras = [];
    document.getElementById('tbodyPreliminarCompras').innerHTML = '';
    mostrarElementosPreliminarCompras(false);
    
    mostrarNotificacion('Registros eliminados del preliminar', 'success');
}

// ========== FUNCIONES PARA REEMPLAZAR PROPUESTA DE COMPRAS ==========

// Abrir modal de reemplazar propuesta de compras
function abrirModalReemplazarPropuestaCompras() {
    // Cerrar menú dropdown
    const menu = document.getElementById('menuCompararReemplazarCompras');
    if (menu) menu.classList.remove('show');
    
    // Limpiar campo de archivo
    const nombreArchivo = document.getElementById('nombreArchivoReemplazarCompras');
    const archivo = document.getElementById('archivoReemplazarCompras');
    
    if (nombreArchivo) nombreArchivo.value = '';
    if (archivo) archivo.value = '';
    
    // Mostrar modal
    const modal = document.getElementById('modalReemplazarPropuestaCompras');
    if (modal) {
        modal.classList.add('active');
    }
}

// Archivo de reemplazo de compras seleccionado
function archivoReemplazarComprasSeleccionado() {
    const input = document.getElementById('archivoReemplazarCompras');
    const nombreInput = document.getElementById('nombreArchivoReemplazarCompras');
    
    if (input.files && input.files[0]) {
        nombreInput.value = input.files[0].name;
    }
}

// Cargar archivo para reemplazar propuesta de compras
function cargarArchivoReemplazarCompras() {
    const input = document.getElementById('archivoReemplazarCompras');
    
    if (!input.files || !input.files[0]) {
        mostrarNotificacion('Por favor seleccione un archivo', 'warning');
        return;
    }
    
    const archivo = input.files[0];
    const nombreArchivo = archivo.name.toLowerCase();
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        if (nombreArchivo.endsWith('.zip')) {
            procesarArchivoZipReemplazarCompras(e.target.result);
        } else {
            procesarArchivoTxtReemplazarCompras(e.target.result);
        }
    };
    
    if (nombreArchivo.endsWith('.zip')) {
        reader.readAsArrayBuffer(archivo);
    } else {
        reader.readAsText(archivo);
    }
}

// Procesar archivo ZIP para reemplazar propuesta de compras
async function procesarArchivoZipReemplazarCompras(arrayBuffer) {
    try {
        if (!window.JSZip) {
            await cargarJSZip();
        }
        
        const zip = await JSZip.loadAsync(arrayBuffer);
        const archivos = Object.keys(zip.files);
        const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
        
        if (!archivoTxt) {
            mostrarNotificacion('No se encontró archivo TXT en el ZIP', 'error');
            return;
        }
        
        const contenido = await zip.files[archivoTxt].async('string');
        procesarArchivoTxtReemplazarCompras(contenido);
        
    } catch (error) {
        console.error('Error procesando ZIP:', error);
        mostrarNotificacion('Error: ' + error.message, 'error');
    }
}

// Procesar archivo TXT para reemplazar propuesta de compras
function procesarArchivoTxtReemplazarCompras(contenido) {
    try {
        console.log('🔍 Iniciando validación de archivo de compras...');
        
        const registros = parsearContenidoComprasCompleto(contenido);
        
        if (registros.length === 0) {
            mostrarMensajeImportar(
                'El archivo no contiene registros válidos o tiene un formato incorrecto.',
                'Por favor verifique que el archivo cumpla con el formato SUNAT (Anexo 11 RS 040-2022) o PLE 8.1 - Registro de Compras.'
            );
            cerrarModal('modalReemplazarPropuestaCompras');
            return;
        }
        
        // Validar registros
        const erroresValidacion = validarRegistrosCompras(registros);
        
        if (erroresValidacion.criticos.length > 0) {
            mostrarMensajeImportar(
                'Se encontraron errores críticos en el archivo que impiden su procesamiento:',
                erroresValidacion.criticos.slice(0, 5).join('<br>') + 
                (erroresValidacion.criticos.length > 5 ? `<br>... y ${erroresValidacion.criticos.length - 5} errores más` : '')
            );
            cerrarModal('modalReemplazarPropuestaCompras');
            return;
        }
        
        // Generar ticket
        const ticketNumero = generarNumeroTicket();
        
        // Cerrar modal de reemplazo
        cerrarModal('modalReemplazarPropuestaCompras');
        
        // Mostrar mensaje con ticket
        let mensajePrincipal = `Se ha enviado correctamente el archivo. El número de ticket generado es <strong>${ticketNumero}</strong>, para verificar el estado del ticket puede consultarlo a través de la opción <strong>Estado de envío de ticket RCE</strong>.`;
        
        let mensajeSecundario = '';
        if (erroresValidacion.advertencias.length > 0) {
            mensajeSecundario = `<strong>ADVERTENCIAS ENCONTRADAS (${erroresValidacion.advertencias.length}):</strong><br>` +
                erroresValidacion.advertencias.slice(0, 3).join('<br>');
        }
        
        mostrarMensajeImportar(mensajePrincipal, mensajeSecundario);
        
        // Simular procesamiento asíncrono
        setTimeout(() => {
            // Reemplazar la propuesta existente
            if (!DATOS_SIRE[periodoActual]) {
                DATOS_SIRE[periodoActual] = { propuestaVentas: [], ventas: [], compras: [], propuestaCompras: [] };
            }
            
            DATOS_SIRE[periodoActual].propuestaCompras = registros;
            
            // Actualizar resumen de compras
            actualizarResumenDesdeDetalle('compras');
            
            // Recargar la propuesta de compras para mostrar los datos importados resaltados
            cargarPropuestaCompras();
            
            // Cambiar a la pestaña de PROPUESTA (no preliminar) como hace SUNAT
            const btnPropuesta = document.querySelector('#vista-compras .subtabs-nav .subtab-btn:nth-child(2)');
            if (btnPropuesta) {
                cambiarSubtabCompras(btnPropuesta, 'propuesta');
            }
            
            console.log('✅ Propuesta de compras reemplazada con', registros.length, 'registros');
        }, 1500);
        
    } catch (error) {
        console.error('Error procesando archivo:', error);
        cerrarModal('modalReemplazarPropuestaCompras');
        mostrarMensajeImportar('Error al procesar el archivo', error.message);
    }
}

// Detectar formato del archivo: ANEXO SUNAT vs PLE
function detectarFormatoArchivo(primeraLinea) {
    const campos = primeraLinea.split('|');
    if (campos.length < 10) return 'DESCONOCIDO';
    
    // Formato ANEXO SUNAT: Campo 0 = RUC (11 dígitos numéricos que empiezan con 10 o 20)
    const primerCampo = campos[0].trim();
    if (primerCampo.length === 11 && /^(10|20)\d{9}$/.test(primerCampo)) {
        return 'ANEXO_SUNAT';
    }
    
    // Formato PLE: Campo 0 = Periodo (YYYYMM00 o YYYYMM)
    if (/^\d{6,8}$/.test(primerCampo) && primerCampo.substring(0,4) >= '2020') {
        return 'PLE';
    }
    
    return 'DESCONOCIDO';
}

// Generar CAR SUNAT en formato real (como lo hace SUNAT)
// Formato: RUC + TipoDoc + Serie + "0000" + Numero
function generarCarSunatReal(ruc, tipoDoc, serie, numero) {
    const rucLimpio = (ruc || '').toString().trim();
    const tipoDocLimpio = (tipoDoc || '01').toString().trim().padStart(2, '0');
    const serieLimpia = (serie || '').toString().trim().toUpperCase();
    const numeroLimpio = (numero || '').toString().trim();
    
    // Formato SUNAT: RUC-TipoDoc-Serie-Numero
    return `${rucLimpio}${tipoDocLimpio}${serieLimpia}0000${numeroLimpio}`;
}

// Parsear contenido de compras con todos los campos - SOPORTA AMBOS FORMATOS
function parsearContenidoComprasCompleto(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    if (lineas.length === 0) return registros;
    
    // Detectar formato usando la primera línea
    const formato = detectarFormatoArchivo(lineas[0]);
    console.log('📋 Formato detectado para COMPRAS:', formato);
    
    lineas.forEach((linea, index) => {
        linea = linea.trim();
        if (!linea) return;
        
        const campos = linea.split('|');
        
        if (formato === 'ANEXO_SUNAT') {
            // ========== FORMATO ANEXO 11 SUNAT (RS 040-2022) ==========
            // Campo 0: RUC Generador | Campo 1: Razón Social | Campo 2: Periodo | Campo 3: CAR
            // Campo 4: Fecha Emisión (DD/MM/AAAA) | Campo 5: Fecha Vcto | Campo 6: Tipo CP
            // Campo 7: Serie | Campo 8: (vacío) | Campo 9: Número | Campo 10: (vacío)
            // Campo 11: Tipo Doc | Campo 12: RUC Proveedor | Campo 13: Razón Social Proveedor
            // Campo 14: BI DG | Campo 15: IGV DG | Campo 16: BI DGNG | Campo 17: IGV DGNG
            // Campo 18: BI DNG | Campo 19: IGV DNG | Campo 20: Valor Adq NG | Campo 21: ISC
            // Campo 22: ICBPER | Campo 23: Otros | Campo 24: Total | Campo 25: Moneda | Campo 26: TC
            // Campo 27: Fecha Doc Mod | Campo 28: Tipo CP Mod | Campo 29: Serie CP Mod
            // Campo 30: Código DAM | Campo 31: Nro CP Mod | ...
            
            if (campos.length >= 25) {
                registros.push({
                    esManual: true,
                    periodo: campos[2] || '',
                    cuo: 'M' + String(index + 1).padStart(4, '0'),
                    correlativo: 'M-1',
                    fechaEmision: campos[4] || '',  // Ya viene en DD/MM/AAAA
                    fechaVcto: campos[5] || '',
                    tipoCp: campos[6] || '',
                    serie: campos[7] || '',
                    anio: campos[8] || '',
                    numero: campos[9] || '',
                    nroFinal: campos[10] || '',
                    tipoDocId: campos[11] || '6',
                    ruc: campos[12] || '',
                    nroDocId: campos[12] || '',
                    razonSocial: campos[13] || '',
                    baseImponible: parseFloat(campos[14]) || 0,
                    igv: parseFloat(campos[15]) || 0,
                    biGravadoDGNG: parseFloat(campos[16]) || 0,
                    igvDGNG: parseFloat(campos[17]) || 0,
                    biGravadoDNG: parseFloat(campos[18]) || 0,
                    igvDNG: parseFloat(campos[19]) || 0,
                    valorAdqNG: parseFloat(campos[20]) || 0,
                    noGravado: parseFloat(campos[20]) || 0,
                    isc: parseFloat(campos[21]) || 0,
                    icbper: parseFloat(campos[22]) || 0,
                    otrosTributos: parseFloat(campos[23]) || 0,
                    total: parseFloat(campos[24]) || 0,
                    moneda: campos[25] || 'PEN',
                    tipoCambio: campos[26] || '1.000',
                    fechaDocMod: campos[27] || '',
                    tipoCPMod: campos[28] || '',
                    serieCPMod: campos[29] || '',
                    codDam: campos[30] || '',
                    nroCPMod: campos[31] || '',
                    clasifBss: campos[32] || '',
                    idProyecto: campos[33] || '',
                    porcPart: campos[34] || '',
                    imb: campos[35] || '0.00',
                    carOrig: campos[36] || '',
                    detraccion: campos[37] || '',
                    tipoNota: campos[38] || '',
                    estComp: '1',
                    // Generar CAR SUNAT en formato real: RUC+TipoDoc+Serie+Numero
                    carSunat: campos[3] || generarCarSunatReal(campos[12], campos[6], campos[7], campos[9]),
                    rucGenerador: campos[0] || '',
                    razonSocialGenerador: campos[1] || ''
                });
            }
        } else {
            // ========== FORMATO PLE 8.1 (Original del simulador) ==========
            if (campos.length >= 25) {
                const fechaEmision = campos[3] || campos[2] || '';
                
                registros.push({
                    esManual: true,
                    periodo: campos[0] || '',
                    cuo: campos[1] || '',
                    correlativo: campos[2] || '',
                    fechaEmision: formatearFechaDesdeAAAAMMDD(fechaEmision),
                    fechaVcto: formatearFechaDesdeAAAAMMDD(campos[4] || ''),
                    tipoCp: campos[5] || '',
                    serie: campos[6] || '',
                    anio: campos[7] || '',
                    numero: campos[8] || '',
                    nroFinal: campos[9] || '',
                    tipoDocId: campos[10] || '6',
                    ruc: campos[11] || '',
                    nroDocId: campos[11] || '',
                    razonSocial: campos[12] || '',
                    baseImponible: parseFloat(campos[13]) || 0,
                    igv: parseFloat(campos[14]) || 0,
                    biGravadoDGNG: parseFloat(campos[15]) || 0,
                    igvDGNG: parseFloat(campos[16]) || 0,
                    biGravadoDNG: parseFloat(campos[17]) || 0,
                    igvDNG: parseFloat(campos[18]) || 0,
                    valorAdqNG: parseFloat(campos[19]) || 0,
                    noGravado: parseFloat(campos[19]) || 0,
                    isc: parseFloat(campos[20]) || 0,
                    icbper: parseFloat(campos[21]) || 0,
                    otrosTributos: parseFloat(campos[22]) || 0,
                    total: parseFloat(campos[23]) || 0,
                    moneda: campos[24] || 'PEN',
                    tipoCambio: campos[25] || '1.000',
                    fechaDocMod: formatearFechaDesdeAAAAMMDD(campos[26] || ''),
                    tipoCPMod: campos[27] || '',
                    serieCPMod: campos[28] || '',
                    codDam: campos[29] || '',
                    nroCPMod: campos[30] || '',
                    clasifBss: campos[31] || '',
                    idProyecto: campos[32] || '',
                    porcPart: campos[33] || '',
                    imb: campos[34] || '0.00',
                    carOrig: campos[35] || '',
                    detraccion: campos[36] || '',
                    tipoNota: campos[37] || '',
                    estComp: campos[38] || '1',
                    carSunat: campos[39] || ('IMPORT-' + Date.now()),
                    clu1: campos[40] || '',
                    clu2: campos[41] || ''
                });
            }
        }
    });
    
    console.log('✅ Registros de compras parseados:', registros.length);
    return registros;
}

// Validar registros de compras
function validarRegistrosCompras(registros) {
    const errores = {
        criticos: [],
        advertencias: []
    };
    
    registros.forEach((reg, idx) => {
        const numLinea = idx + 1;
        
        // Validaciones críticas
        // Acepta fechas en formato DD/MM/AAAA (10 chars) o AAAAMMDD (8 chars)
        const fechaValida = reg.fechaEmision && (reg.fechaEmision.length >= 8 || reg.fechaEmision.includes('/'));
        if (!fechaValida) {
            errores.criticos.push(`Línea ${numLinea}: Fecha de emisión inválida o vacía`);
        }
        
        // Lista ampliada de tipos de comprobante válidos según SUNAT
        const tiposValidos = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '34', '35', '36', '37', '40', '41', '42', '43', '44', '45', '46', '48', '49', '50', '51', '52', '53', '54', '55', '56', '87', '88', '89', '91', '96', '97', '98', '99', '00'];
        if (!reg.tipoCp || !tiposValidos.includes(reg.tipoCp)) {
            errores.criticos.push(`Línea ${numLinea}: Tipo de comprobante inválido (${reg.tipoCp})`);
        }
        
        // CORRECCIÓN: Serie NO es obligatoria para ciertos tipos de comprobante
        // Tipo 14: Recibos de servicios públicos (Luz, Agua, Teléfono) - No tienen serie
        // Tipo 12: Tickets de máquina - Pueden no tener serie alfanumérica estándar
        // Tipo 00: Otros documentos
        // Tipo 91, 97, 98: Documentos especiales de compras
        const tiposSinSerieObligatoria = ['14', '12', '00', '91', '97', '98', '46', '50', '52', '53', '54'];
        if (!reg.serie && !tiposSinSerieObligatoria.includes(reg.tipoCp)) {
            errores.criticos.push(`Línea ${numLinea}: Serie del comprobante es obligatoria`);
        }
        
        if (!reg.numero) {
            errores.criticos.push(`Línea ${numLinea}: Número del comprobante es obligatorio`);
        }
        
        // Validaciones de advertencia
        const baseImponible = parseFloat(reg.baseImponible) || 0;
        const igv = parseFloat(reg.igv) || 0;
        const total = parseFloat(reg.total) || 0;
        
        if (total === 0 && baseImponible === 0) {
            errores.advertencias.push(`Línea ${numLinea}: Comprobante sin montos - verificar si es correcto`);
        }
        
        if (reg.tipoDocId === '6') {
            const ruc = reg.ruc || reg.nroDocId || '';
            if (ruc.length !== 11 || !/^\d+$/.test(ruc)) {
                errores.advertencias.push(`Línea ${numLinea}: RUC inválido (${ruc})`);
            }
        }
    });
    
    if (errores.criticos.length > 50) {
        errores.criticos = errores.criticos.slice(0, 50);
        errores.criticos.push('... se encontraron más errores críticos');
    }
    
    if (errores.advertencias.length > 20) {
        errores.advertencias = errores.advertencias.slice(0, 20);
        errores.advertencias.push('... se encontraron más advertencias');
    }
    
    return errores;
}

// Actualizar resumen desde detalle de compras
function actualizarResumenDesdeDetalle(tipo) {
    if (tipo === 'compras') {
        const propuesta = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
        
        // Agrupar por tipo de documento
        const resumen = {};
        propuesta.forEach(r => {
            const tipoCP = r.tipoCp || '01';
            if (!resumen[tipoCP]) {
                resumen[tipoCP] = {
                    tipo: tipoCP,
                    descripcion: obtenerDescripcionTipoComprobante(tipoCP),
                    cantidad: 0,
                    baseImponible: 0,
                    igv: 0,
                    noGravado: 0
                };
            }
            resumen[tipoCP].cantidad++;
            resumen[tipoCP].baseImponible += parseFloat(r.baseImponible) || 0;
            resumen[tipoCP].igv += parseFloat(r.igv) || 0;
            resumen[tipoCP].noGravado += parseFloat(r.noGravado) || parseFloat(r.valorAdqNG) || 0;
        });
        
        // Actualizar DATOS_SIRE.compras con el resumen
        DATOS_SIRE[periodoActual].compras = Object.values(resumen);
        
        // Recargar la vista de compras
        cargarDatosCompras();
    }
}

// Obtener descripción del tipo de comprobante
function obtenerDescripcionTipoComprobante(tipo) {
    const tipos = {
        '01': 'Factura',
        '03': 'Boleta de Venta',
        '07': 'Nota de Crédito',
        '08': 'Nota de Débito',
        '12': 'Ticket o Cinta',
        '14': 'Recibo por Servicios Públicos',
        '91': 'Comprobante emitido por Bancos',
        '97': 'Nota de Crédito - No Domiciliado',
        '98': 'Nota de Débito - No Domiciliado'
    };
    return tipos[tipo] || 'Otros';
}

// ========== FUNCIONES DROPDOWN MENUS ==========

// Toggle menú complementar propuesta compras
function toggleMenuComplementarCompras() {
    const menu = document.getElementById('menuComplementarCompras');
    if (menu) {
        menu.classList.toggle('show');
        // Cerrar el otro menú
        const otroMenu = document.getElementById('menuCompararReemplazarCompras');
        if (otroMenu) otroMenu.classList.remove('show');
    }
}

// Toggle menú comparar/reemplazar/exportar compras
function toggleMenuCompararReemplazarCompras() {
    const menu = document.getElementById('menuCompararReemplazarCompras');
    if (menu) {
        menu.classList.toggle('show');
        // Cerrar el otro menú
        const otroMenu = document.getElementById('menuComplementarCompras');
        if (otroMenu) otroMenu.classList.remove('show');
    }
}

// Toggle filtros compras
function toggleFiltrosCompras() {
    const panel = document.getElementById('filtrosPanelCompras');
    if (panel) {
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    }
}

// Limpiar filtros compras
function limpiarFiltrosCompras() {
    document.getElementById('filtroSerieCompras').value = '';
    document.getElementById('filtroNumeroCompras').value = '';
    document.getElementById('filtroFechaDesdeCompras').value = '';
    document.getElementById('filtroFechaHastaCompras').value = '';
    document.getElementById('filtroRucProveedorCompras').value = '';
    document.getElementById('filtroCarSunatCompras').value = '';
    document.getElementById('filtroTipoDocCompras').value = '';
    document.getElementById('filtroInconsistenciasCompras').value = '';
}

// Buscar compras con filtros
function buscarCompras() {
    // Por ahora solo recargar
    cargarPropuestaCompras();
}

// Exportar propuesta compras
function exportarPropuestaCompras(formato) {
    const datos = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
    if (datos.length === 0) {
        mostrarNotificacion('No hay datos para exportar', 'warning');
        return;
    }
    
    const ruc = obtenerRUCUsuario();
    const periodo = periodoActual.replace('-', '');
    let contenido = '';
    let nombreArchivo = `LE${ruc}${periodo}00080100001111`;
    
    if (formato === 'csv') {
        // CSV con 42 columnas según PLE 8.1 - BOM UTF-8 para Excel
        const cabeceras = [
            'Periodo', 'CUO', 'Correlativo', 'Fecha Emisión', 'Fecha Vencimiento',
            'Tipo CP', 'Serie', 'Año DUA', 'Número', 'Nro Final',
            'Tipo Doc', 'Nro Doc', 'Razón Social',
            'BI Gravada DG', 'IGV DG', 'BI Gravada DGNG', 'IGV DGNG',
            'BI Gravada DNG', 'IGV DNG', 'Valor Adq NG', 'ISC', 'ICBPER',
            'Otros Tributos', 'Total', 'Moneda', 'Tipo Cambio',
            'Fecha Doc Mod', 'Tipo Doc Mod', 'Serie Doc Mod', 'Cod DAM', 'Nro Doc Mod',
            'Fecha Detracción', 'Nro Detracción', 'Marca Retención',
            'Clasif Bienes', 'ID Contrato', 'Error Tipo 1', 'Ind Pago', 'Estado',
            'Campo 1', 'Campo 2', 'Campo 3'
        ];
        contenido = '\uFEFF' + cabeceras.join(';') + '\n';
        
        datos.forEach((d, index) => {
            const fila = [
                periodo + '00',
                'M' + String(index + 1).padStart(4, '0'),
                'M-1',
                convertirFechaSunat(d.fechaEmision),
                d.fechaVcto ? convertirFechaSunat(d.fechaVcto) : '',
                d.tipoCp || '01',
                d.serie || '',
                d.anioDua || '',
                d.numero || '',
                d.nroFinal || '',
                d.tipoDocId || '6',
                d.ruc || '',
                (d.razonSocial || '').replace(/;/g, ','),
                formatearMontoSunat(d.baseImponible),
                formatearMontoSunat(d.igv),
                '0.00', '0.00', '0.00', '0.00',
                formatearMontoSunat(d.noGravado || d.valorAdqNG),
                formatearMontoSunat(d.isc),
                formatearMontoSunat(d.icbper),
                formatearMontoSunat(d.otrosTributos),
                formatearMontoSunat(d.total || (parseFloat(d.baseImponible) + parseFloat(d.igv))),
                d.moneda || 'PEN',
                d.tipoCambio || '1.000',
                '', '', '', '', '', '', '', '',
                d.clasificBienes || '',
                d.idContrato || '',
                '', '1', '1', '', '', ''
            ];
            contenido += fila.join(';') + '\n';
        });
        
        nombreArchivo += '.csv';
    } else {
        // TXT formato PLE 8.1 SUNAT (42 campos separados por |)
        datos.forEach((d, index) => {
            const fila = [
                periodo + '00',                                          // 1. Periodo
                'M' + String(index + 1).padStart(4, '0'),                // 2. CUO
                'M-1',                                                    // 3. Correlativo
                convertirFechaSunat(d.fechaEmision),                     // 4. Fecha Emisión
                d.fechaVcto ? convertirFechaSunat(d.fechaVcto) : '',     // 5. Fecha Vencimiento
                d.tipoCp || '01',                                        // 6. Tipo CP
                d.serie || '',                                           // 7. Serie
                d.anioDua || '',                                         // 8. Año DUA
                d.numero || '',                                          // 9. Número
                d.nroFinal || '',                                        // 10. Número Final
                d.tipoDocId || '6',                                      // 11. Tipo Doc Identidad
                d.ruc || '',                                             // 12. Número Doc
                d.razonSocial || '',                                     // 13. Razón Social
                formatearMontoSunat(d.baseImponible),                    // 14. BI Gravada DG
                formatearMontoSunat(d.igv),                              // 15. IGV DG
                '0.00',                                                  // 16. BI Gravada DGNG
                '0.00',                                                  // 17. IGV DGNG
                '0.00',                                                  // 18. BI Gravada DNG
                '0.00',                                                  // 19. IGV DNG
                formatearMontoSunat(d.noGravado || d.valorAdqNG),        // 20. Valor Adq No Gravadas
                formatearMontoSunat(d.isc),                              // 21. ISC
                formatearMontoSunat(d.icbper),                           // 22. ICBPER
                formatearMontoSunat(d.otrosTributos),                    // 23. Otros Tributos
                formatearMontoSunat(d.total || (parseFloat(d.baseImponible || 0) + parseFloat(d.igv || 0))), // 24. Total
                d.moneda || 'PEN',                                       // 25. Moneda
                d.tipoCambio || '1.000',                                 // 26. Tipo Cambio
                d.fechaDocMod ? convertirFechaSunat(d.fechaDocMod) : '', // 27. Fecha Doc Mod
                d.tipoCPMod || '',                                       // 28. Tipo Doc Mod
                d.serieCPMod || '',                                      // 29. Serie Doc Mod
                d.codDam || '',                                          // 30. Código DAM
                d.nroCPMod || '',                                        // 31. Número Doc Mod
                d.fechaDetraccion || '',                                 // 32. Fecha Detracción
                d.nroDetraccion || '',                                   // 33. Nro Detracción
                d.marcaRetencion || '',                                  // 34. Marca Retención
                d.clasificBienes || '',                                  // 35. Clasificación Bienes
                d.idContrato || '',                                      // 36. ID Contrato
                d.errorTipo1 || '',                                      // 37. Error Tipo 1
                d.indicadorPago || '1',                                  // 38. Indicador Pago
                '1',                                                     // 39. Estado
                '',                                                      // 40. Campo Usuario 1
                '',                                                      // 41. Campo Usuario 2
                ''                                                       // 42. Campo Usuario 3
            ];
            contenido += fila.join('|') + '|\n';
        });
        
        nombreArchivo += '.txt';
    }
    
    // Descargar archivo
    const blob = new Blob([contenido], { type: formato === 'csv' ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Cerrar menú
    const menu = document.getElementById('menuCompararReemplazarCompras');
    if (menu) menu.classList.remove('show');
}

// Exportar preliminar compras
function exportarPreliminarCompras(formato) {
    const datos = window.registrosPreliminarCompras || [];
    if (datos.length === 0) {
        mostrarNotificacion('No hay datos para exportar', 'warning');
        return;
    }
    
    const ruc = obtenerRUCUsuario();
    const periodo = periodoActual.replace('-', '');
    let contenido = '';
    let nombreArchivo = `LE${ruc}${periodo}00080100001111`;
    
    if (formato === 'csv') {
        // CSV con 42 columnas según PLE 8.1 - BOM UTF-8 para Excel
        const cabeceras = [
            'Periodo', 'CUO', 'Correlativo', 'Fecha Emisión', 'Fecha Vencimiento',
            'Tipo CP', 'Serie', 'Año DUA', 'Número', 'Nro Final',
            'Tipo Doc', 'Nro Doc', 'Razón Social',
            'BI Gravada DG', 'IGV DG', 'BI Gravada DGNG', 'IGV DGNG',
            'BI Gravada DNG', 'IGV DNG', 'Valor Adq NG', 'ISC', 'ICBPER',
            'Otros Tributos', 'Total', 'Moneda', 'Tipo Cambio',
            'Fecha Doc Mod', 'Tipo Doc Mod', 'Serie Doc Mod', 'Cod DAM', 'Nro Doc Mod',
            'Fecha Detracción', 'Nro Detracción', 'Marca Retención',
            'Clasif Bienes', 'ID Contrato', 'Error Tipo 1', 'Ind Pago', 'Estado',
            'Campo 1', 'Campo 2', 'Campo 3'
        ];
        contenido = '\uFEFF' + cabeceras.join(';') + '\n';
        
        datos.forEach((d, index) => {
            const fila = [
                periodo + '00',
                'M' + String(index + 1).padStart(4, '0'),
                'M-1',
                convertirFechaSunat(d.fechaEmision),
                d.fechaVcto ? convertirFechaSunat(d.fechaVcto) : '',
                d.tipoCp || '01',
                d.serie || '',
                d.anioDua || '',
                d.numero || '',
                d.nroFinal || '',
                d.tipoDocId || '6',
                d.ruc || '',
                (d.razonSocial || '').replace(/;/g, ','),
                formatearMontoSunat(d.baseImponible),
                formatearMontoSunat(d.igv),
                '0.00', '0.00', '0.00', '0.00',
                formatearMontoSunat(d.noGravado || d.valorAdqNG),
                formatearMontoSunat(d.isc),
                formatearMontoSunat(d.icbper),
                formatearMontoSunat(d.otrosTributos),
                formatearMontoSunat(d.total || (parseFloat(d.baseImponible || 0) + parseFloat(d.igv || 0))),
                d.moneda || 'PEN',
                d.tipoCambio || '1.000',
                '', '', '', '', '', '', '', '',
                d.clasificBienes || '',
                d.idContrato || '',
                '', '1', '1', '', '', ''
            ];
            contenido += fila.join(';') + '\n';
        });
        
        nombreArchivo += '.csv';
    } else {
        // TXT formato PLE 8.1 SUNAT (42 campos separados por |)
        datos.forEach((d, index) => {
            const fila = [
                periodo + '00',                                          // 1. Periodo
                'M' + String(index + 1).padStart(4, '0'),                // 2. CUO
                'M-1',                                                    // 3. Correlativo
                convertirFechaSunat(d.fechaEmision),                     // 4. Fecha Emisión
                d.fechaVcto ? convertirFechaSunat(d.fechaVcto) : '',     // 5. Fecha Vencimiento
                d.tipoCp || '01',                                        // 6. Tipo CP
                d.serie || '',                                           // 7. Serie
                d.anioDua || '',                                         // 8. Año DUA
                d.numero || '',                                          // 9. Número
                d.nroFinal || '',                                        // 10. Número Final
                d.tipoDocId || '6',                                      // 11. Tipo Doc Identidad
                d.ruc || '',                                             // 12. Número Doc
                d.razonSocial || '',                                     // 13. Razón Social
                formatearMontoSunat(d.baseImponible),                    // 14. BI Gravada DG
                formatearMontoSunat(d.igv),                              // 15. IGV DG
                '0.00',                                                  // 16. BI Gravada DGNG
                '0.00',                                                  // 17. IGV DGNG
                '0.00',                                                  // 18. BI Gravada DNG
                '0.00',                                                  // 19. IGV DNG
                formatearMontoSunat(d.noGravado || d.valorAdqNG),        // 20. Valor Adq No Gravadas
                formatearMontoSunat(d.isc),                              // 21. ISC
                formatearMontoSunat(d.icbper),                           // 22. ICBPER
                formatearMontoSunat(d.otrosTributos),                    // 23. Otros Tributos
                formatearMontoSunat(d.total || (parseFloat(d.baseImponible || 0) + parseFloat(d.igv || 0))), // 24. Total
                d.moneda || 'PEN',                                       // 25. Moneda
                d.tipoCambio || '1.000',                                 // 26. Tipo Cambio
                d.fechaDocMod ? convertirFechaSunat(d.fechaDocMod) : '', // 27. Fecha Doc Mod
                d.tipoCPMod || '',                                       // 28. Tipo Doc Mod
                d.serieCPMod || '',                                      // 29. Serie Doc Mod
                d.codDam || '',                                          // 30. Código DAM
                d.nroCPMod || '',                                        // 31. Número Doc Mod
                d.fechaDetraccion || '',                                 // 32. Fecha Detracción
                d.nroDetraccion || '',                                   // 33. Nro Detracción
                d.marcaRetencion || '',                                  // 34. Marca Retención
                d.clasificBienes || '',                                  // 35. Clasificación Bienes
                d.idContrato || '',                                      // 36. ID Contrato
                d.errorTipo1 || '',                                      // 37. Error Tipo 1
                d.indicadorPago || '1',                                  // 38. Indicador Pago
                '1',                                                     // 39. Estado
                '',                                                      // 40. Campo Usuario 1
                '',                                                      // 41. Campo Usuario 2
                ''                                                       // 42. Campo Usuario 3
            ];
            contenido += fila.join('|') + '|\n';
        });
        
        nombreArchivo += '.txt';
    }
    
    const blob = new Blob([contenido], { type: formato === 'csv' ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Cerrar dropdown
    toggleDropdownExportar('dropdownPreliminarCompras');
}

// ========== MODAL IMPORTAR VENTAS (para Preliminar) ==========
function abrirModalImportarVentas() {
    // Limpiar campo de archivo
    document.getElementById('nombreArchivoVentas').value = '';
    document.getElementById('archivoVentas').value = '';
    
    const modal = document.getElementById('modalImportarVentas');
    if (modal) {
        modal.classList.add('active');
    }
}

function archivoVentasSeleccionado() {
    const input = document.getElementById('archivoVentas');
    const nombreInput = document.getElementById('nombreArchivoVentas');
    if (input && input.files.length > 0 && nombreInput) {
        nombreInput.value = input.files[0].name;
    }
}

function cargarArchivoVentas() {
    const input = document.getElementById('archivoVentas');
    if (!input.files.length) {
        mostrarMensajeImportar('Por favor seleccione un archivo ZIP', '');
        return;
    }
    
    const archivo = input.files[0];
    const nombreArchivo = archivo.name;
    
    // Validar que sea ZIP
    if (!nombreArchivo.toLowerCase().endsWith('.zip')) {
        mostrarMensajeImportar('El archivo debe estar en formato ZIP (comprimido)', '');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        procesarArchivoZipVentas(e.target.result, nombreArchivo);
    };
    reader.readAsArrayBuffer(archivo);
}

function mostrarMensajeImportar(textoP, textoS) {
    const modal = document.getElementById('modalMensajeImportar');
    const textoPrincipal = document.getElementById('textoMensajeImportar');
    const textoSecundario = document.getElementById('textoMensajeImportarSecundario');
    
    if (textoPrincipal) textoPrincipal.innerHTML = textoP;
    if (textoSecundario) textoSecundario.innerHTML = textoS;
    
    if (modal) modal.classList.add('active');
}

async function procesarArchivoZipVentas(arrayBuffer, nombreArchivo) {
    try {
        // Cargar JSZip si no está disponible
        if (!window.JSZip) {
            await cargarJSZip();
        }
        
        const zip = await JSZip.loadAsync(arrayBuffer);
        const archivos = Object.keys(zip.files);
        const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
        
        if (!archivoTxt) {
            mostrarMensajeImportar('No se encontró un archivo TXT dentro del ZIP', '');
            return;
        }
        
        const contenido = await zip.files[archivoTxt].async('string');
        const registros = parsearContenidoVentas(contenido);
        
        if (registros.length === 0) {
            mostrarMensajeImportar('El archivo no contiene registros válidos', '');
            return;
        }
        
        // Generar número de ticket
        const ticketNumero = generarNumeroTicket();
        
        // Cerrar modal de importación
        cerrarModal('modalImportarVentas');
        
        // Mostrar mensaje de éxito como SUNAT
        mostrarMensajeImportar(
            `Se ha enviado correctamente el archivo. El número de ticket generado es <strong>${ticketNumero}</strong>, para verificar el estado del ticket puede consultarlo a través de la opción <strong>Estado de envío de ticket RVIE</strong>.`,
            `Sr. Contribuyente favor verificar que el estado del ticket sea diferente a "Validando archivo (en proceso)".`
        );
        
        // Agregar registros al preliminar
        mostrarPreliminarVentas(registros);
        
    } catch (error) {
        console.error('Error procesando ZIP:', error);
        mostrarMensajeImportar('Error al procesar el archivo ZIP: ' + error.message, '');
    }
}

function cargarJSZip() {
    return new Promise((resolve, reject) => {
        if (window.JSZip) {
            resolve();
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

function generarNumeroTicket() {
    const fecha = new Date();
    const año = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const secuencia = String(Math.floor(Math.random() * 99999999) + 1).padStart(8, '0');
    return `${año}${mes}${secuencia}`;
}

function parsearContenidoVentas(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    if (lineas.length === 0) return registros;
    
    // Detectar formato usando la primera línea
    const formato = detectarFormatoArchivo(lineas[0]);
    console.log('📋 Formato detectado para VENTAS:', formato);
    
    lineas.forEach((linea, index) => {
        // Limpiar línea
        linea = linea.trim();
        if (!linea) return;
        
        const campos = linea.split('|');
        
        if (formato === 'ANEXO_SUNAT') {
            // ========== FORMATO ANEXO 3 SUNAT (RS 112-2021) - VENTAS ==========
            // Campo 0: RUC Generador | Campo 1: Razón Social | Campo 2: Periodo | Campo 3: CAR
            // Campo 4: Fecha Emisión (DD/MM/AAAA) | Campo 5: Fecha Vcto | Campo 6: Tipo CP
            // Campo 7: Serie | Campo 8: Número | Campo 9: Nro Final
            // Campo 10: Tipo Doc Identidad | Campo 11: Nro Doc Identidad | Campo 12: Razón Social Cliente
            // Campo 13: Valor Exportación | Campo 14: BI Gravada | Campo 15: Dscto BI
            // Campo 16: IGV/IPM | Campo 17: Dscto IGV | Campo 18: Exonerado | Campo 19: Inafecto
            // Campo 20: ISC | Campo 21: BI IVAP | Campo 22: IVAP | Campo 23: ICBPER
            // Campo 24: Otros Tributos | Campo 25: Total | Campo 26: Moneda | Campo 27: TC
            // Campo 28: Fecha Doc Mod | Campo 29: Tipo CP Mod | Campo 30: Serie CP Mod | Campo 31: Nro CP Mod
            // Campo 32: ID Proyecto | ...
            
            if (campos.length >= 25) {
                registros.push({
                    esManual: true,
                    periodo: campos[2] || '',
                    cuo: 'M' + String(index + 1).padStart(4, '0'),
                    correlativo: 'M-1',
                    fechaEmision: campos[4] || '',  // Ya viene en DD/MM/AAAA
                    fechaVcto: campos[5] || '',
                    tipoCp: campos[6] || '',
                    serie: campos[7] || '',
                    anioDua: '',
                    numero: campos[8] || '',
                    nroFinal: campos[9] || '',
                    tipoDocId: campos[10] || '6',
                    ruc: campos[11] || '',
                    nroDocId: campos[11] || '',
                    razonSocial: campos[12] || '',
                    exportacion: parseFloat(campos[13]) || 0,
                    baseImponible: parseFloat(campos[14]) || 0,
                    dsctoBi: parseFloat(campos[15]) || 0,
                    igv: parseFloat(campos[16]) || 0,
                    dsctoIgv: parseFloat(campos[17]) || 0,
                    exonerado: parseFloat(campos[18]) || 0,
                    inafecto: parseFloat(campos[19]) || 0,
                    isc: parseFloat(campos[20]) || 0,
                    biIvap: parseFloat(campos[21]) || 0,
                    ivap: parseFloat(campos[22]) || 0,
                    icbper: parseFloat(campos[23]) || 0,
                    otrosTributos: parseFloat(campos[24]) || 0,
                    total: parseFloat(campos[25]) || 0,
                    moneda: campos[26] || 'PEN',
                    tipoCambio: campos[27] || '1.000',
                    fechaDocMod: campos[28] || '',
                    tipoCPMod: campos[29] || '',
                    serieCPMod: campos[30] || '',
                    nroCPMod: campos[31] || '',
                    idProyecto: campos[32] || '',
                    estComp: '1',
                    tipoOper: '0101',
                    // Generar CAR SUNAT en formato real: RUC+TipoDoc+Serie+Numero
                    carSunat: campos[3] || generarCarSunatReal(campos[11], campos[6], campos[7], campos[8]),
                    rucGenerador: campos[0] || '',
                    razonSocialGenerador: campos[1] || ''
                });
            }
        } else {
            // ========== FORMATO PLE 14.1 (Original del simulador) ==========
            if (campos.length >= 26) {
                const fechaEmision = campos[3] || '';
                
                registros.push({
                    esManual: true,
                    periodo: campos[0] || '',
                    cuo: campos[1] || '',
                    correlativo: campos[2] || '',
                    fechaEmision: formatearFechaDesdeAAAAMMDD(fechaEmision),
                    fechaVcto: formatearFechaDesdeAAAAMMDD(campos[4] || ''),
                    tipoCp: campos[5] || '',
                    serie: campos[6] || '',
                    anioDua: campos[7] || '',
                    numero: campos[8] || '',
                    nroFinal: campos[9] || '',
                    tipoDocId: campos[10] || '6',
                    ruc: campos[11] || '',
                    nroDocId: campos[11] || '',
                    razonSocial: campos[12] || '',
                    exportacion: parseFloat(campos[13]) || 0,
                    baseImponible: parseFloat(campos[14]) || 0,
                    dsctoBi: parseFloat(campos[15]) || 0,
                    igv: parseFloat(campos[16]) || 0,
                    dsctoIgv: parseFloat(campos[17]) || 0,
                    exonerado: parseFloat(campos[18]) || 0,
                    inafecto: parseFloat(campos[19]) || 0,
                    isc: parseFloat(campos[20]) || 0,
                    biIvap: parseFloat(campos[21]) || 0,
                    ivap: parseFloat(campos[22]) || 0,
                    icbper: parseFloat(campos[23]) || 0,
                    otrosTributos: parseFloat(campos[24]) || 0,
                    total: parseFloat(campos[25]) || 0,
                    moneda: campos[26] || 'PEN',
                    tipoCambio: campos[27] || '1.000',
                    fechaDocMod: formatearFechaDesdeAAAAMMDD(campos[28] || ''),
                    tipoCPMod: campos[29] || '',
                    serieCPMod: campos[30] || '',
                    codDam: campos[31] || '',
                    nroCPMod: campos[32] || '',
                    clasificacion: campos[33] || '',
                    estComp: campos[33] || '1',
                    descEstado: campos[34] || '',
                    fob: parseFloat(campos[35]) || 0,
                    opGratuitas: parseFloat(campos[36]) || 0,
                    tipoOper: campos[37] || '0101',
                    dam: campos[38] || '',
                    clu: campos[39] || '',
                    carSunat: campos[40] || ('IMPORT-' + Date.now())
                });
            }
        }
    });
    
    console.log('✅ Registros de ventas parseados:', registros.length);
    return registros;
}

function formatearFechaDesdeAAAAMMDD(fecha) {
    if (!fecha || fecha.length !== 8) return fecha;
    // Convertir AAAAMMDD a DD/MM/AAAA
    const año = fecha.substring(0, 4);
    const mes = fecha.substring(4, 6);
    const dia = fecha.substring(6, 8);
    return `${dia}/${mes}/${año}`;
}

function mostrarPreliminarVentas(registros) {
    // Agregar los registros importados a la propuesta actual
    if (!DATOS_SIRE[periodoActual]) {
        DATOS_SIRE[periodoActual] = { propuestaVentas: [], ventas: [], compras: [] };
    }
    if (!DATOS_SIRE[periodoActual].propuestaVentas) {
        DATOS_SIRE[periodoActual].propuestaVentas = [];
    }
    
    // Agregar cada registro importado
    registros.forEach(r => {
        DATOS_SIRE[periodoActual].propuestaVentas.push(r);
    });
    
    // Recargar la tabla
    cargarPropuestaVentas();
    cargarDatosVentas();
    
    // Cambiar a la pestaña de Propuesta
    const tabPropuesta = document.querySelector('.subtab-btn[onclick*="propuesta"]');
    if (tabPropuesta) {
        cambiarSubtabVentas(tabPropuesta, 'propuesta');
    }
    
    // Guardar en memoria
    window.registrosPreliminarVentas = registros;
}

// ========== REGISTRAR Y ELIMINAR PRELIMINAR ==========
function registrarPreliminarVentas() {
    const registros = window.registrosPreliminarVentas || [];
    if (registros.length === 0) {
        mostrarNotificacion('No hay registros para registrar', 'warning');
        return;
    }
    
    // Mostrar modal de confirmación No Domiciliados
    const modal = document.getElementById('modalNoDomiciliados');
    if (modal) {
        modal.classList.add('active');
        window.tipoRegistroPendiente = 'ventas';
    } else {
        finalizarRegistroVentas();
    }
}

function registrarPreliminarCompras() {
    const registros = window.registrosPreliminarCompras || [];
    if (registros.length === 0) {
        mostrarNotificacion('No hay registros para registrar', 'warning');
        return;
    }
    
    // Mostrar modal de confirmación No Domiciliados
    const modal = document.getElementById('modalNoDomiciliados');
    if (modal) {
        modal.classList.add('active');
        window.tipoRegistroPendiente = 'compras';
    } else {
        finalizarRegistroCompras();
    }
}

function responderNoDomiciliados(respuesta) {
    cerrarModal('modalNoDomiciliados');
    
    if (window.tipoRegistroPendiente === 'ventas') {
        finalizarRegistroVentas();
    } else if (window.tipoRegistroPendiente === 'compras') {
        finalizarRegistroCompras();
    }
}

function finalizarRegistroVentas() {
    const registros = window.registrosPreliminarVentas || [];
    
    // Calcular totales
    let totalBase = 0;
    let totalIgv = 0;
    registros.forEach(r => {
        totalBase += r.baseImponible || 0;
        totalIgv += r.igv || 0;
    });
    
    // *** NUEVO: Actualizar DATOS_SIRE.ventas con los nuevos registros ***
    if (!DATOS_SIRE[periodoActual]) {
        DATOS_SIRE[periodoActual] = {};
    }
    
    // Agrupar por tipo de comprobante para el resumen
    const resumenPorTipo = {};
    registros.forEach(r => {
        const tipo = r.tipoCp || '01';
        if (!resumenPorTipo[tipo]) {
            resumenPorTipo[tipo] = {
                tipo: tipo,
                descripcion: obtenerDescripcionTipo(tipo),
                cantidad: 0,
                exportacion: 0,
                baseImponible: 0,
                descuento: 0,
                igv: 0,
                descIgv: 0,
                exonerada: 0
            };
        }
        resumenPorTipo[tipo].cantidad++;
        resumenPorTipo[tipo].baseImponible += r.baseImponible || 0;
        resumenPorTipo[tipo].igv += r.igv || 0;
    });
    
    // Actualizar DATOS_SIRE.ventas
    DATOS_SIRE[periodoActual].ventas = Object.values(resumenPorTipo);
    
    // También actualizar propuestaVentas
    DATOS_SIRE[periodoActual].propuestaVentas = registros.map(r => ({
        inc: '',
        desPer: '',
        fechaEmision: r.fechaEmision,
        fechaVcto: r.fechaVto || '',
        tipoCp: r.tipoCp,
        serie: r.serie,
        numero: r.numero,
        ruc: r.nroDoc || r.ruc,
        razonSocial: r.razonSocial,
        baseImponible: r.baseImponible,
        igv: r.igv,
        noGravado: 0,
        total: r.total || (r.baseImponible + r.igv)
    }));
    
    // Guardar en sessionStorage para PDT 621
    const datosVentas = {
        periodo: periodoActual,
        registros: registros.length,
        baseImponible: totalBase,
        igv: totalIgv,
        fechaRegistro: new Date().toISOString()
    };
    sessionStorage.setItem('sire_ventas_registradas', JSON.stringify(datosVentas));
    
    // Marcar propuesta como aceptada
    if (!propuestasAceptadas[periodoActual]) {
        propuestasAceptadas[periodoActual] = {};
    }
    propuestasAceptadas[periodoActual].ventasAceptadas = true;
    propuestasAceptadas[periodoActual].ventasRegistradas = true;
    propuestasAceptadas[periodoActual].ventasGeneradas = true; // Marcar como generado
    sessionStorage.setItem('sire_propuestas_estado', JSON.stringify(propuestasAceptadas));
    
    // Actualizar estado del mes a "Presentado"
    const [anio, mes] = periodoActual.split('-');
    if (estadosMesesDinamicos[anio]) {
        estadosMesesDinamicos[anio][mes] = 'presentado';
        // Actualizar selectores para mostrar el nuevo estado
        sincronizarSelectoresPeriodo();
    }
    
    // Bloquear botones de Aceptar, Registrar y Reemplazar (como SUNAT real)
    bloquearBotonAceptarVentas(true);
    bloquearBotonRegistrarVentas(true);
    bloquearBotonReemplazarVentas(true);
    
    // Actualizar vista de resumen de ventas
    cargarDatosVentas();
    
    mostrarNotificacion(`${registros.length} comprobantes de ventas registrados. BI: S/${formatearNumero(totalBase)} IGV: S/${formatearNumero(totalIgv)}`, 'success', 6000);
    
    // Limpiar preliminar
    window.registrosPreliminarVentas = [];
    const tbody = document.getElementById('tbodyPreliminarVentas');
    if (tbody) tbody.innerHTML = '';
    
    // Actualizar vista
    actualizarVistaGeneracion();
    
    console.log('Ventas registradas - DATOS_SIRE actualizado:', DATOS_SIRE[periodoActual].ventas);
}

function finalizarRegistroCompras() {
    const registros = window.registrosPreliminarCompras || [];
    
    // Calcular totales
    let totalBase = 0;
    let totalIgv = 0;
    registros.forEach(r => {
        totalBase += parseFloat(r.baseImponible) || 0;
        totalIgv += parseFloat(r.igv) || 0;
    });
    
    // *** NUEVO: Actualizar DATOS_SIRE.compras con los nuevos registros ***
    if (!DATOS_SIRE[periodoActual]) {
        DATOS_SIRE[periodoActual] = {};
    }
    
    // Agrupar por tipo de comprobante para el resumen
    const resumenPorTipo = {};
    registros.forEach(r => {
        const tipo = r.tipoCp || '01';
        if (!resumenPorTipo[tipo]) {
            resumenPorTipo[tipo] = {
                tipo: tipo,
                descripcion: obtenerDescripcionTipo(tipo),
                cantidad: 0,
                baseImponible: 0,
                igv: 0,
                noGravado: 0
            };
        }
        resumenPorTipo[tipo].cantidad++;
        resumenPorTipo[tipo].baseImponible += parseFloat(r.baseImponible) || 0;
        resumenPorTipo[tipo].igv += parseFloat(r.igv) || 0;
    });
    
    // Actualizar DATOS_SIRE.compras
    DATOS_SIRE[periodoActual].compras = Object.values(resumenPorTipo);
    
    // También actualizar propuestaCompras
    DATOS_SIRE[periodoActual].propuestaCompras = registros.map(r => ({
        ruc: r.ruc || '',
        razonSocial: r.razonSocial || '',
        baseImponible: parseFloat(r.baseImponible) || 0,
        igv: parseFloat(r.igv) || 0,
        noGravado: parseFloat(r.noGravado) || 0,
        isc: 0
    }));
    
    // Guardar en sessionStorage para PDT 621
    const datosCompras = {
        periodo: periodoActual,
        registros: registros.length,
        baseImponible: totalBase,
        igv: totalIgv,
        fechaRegistro: new Date().toISOString()
    };
    sessionStorage.setItem('sire_compras_registradas', JSON.stringify(datosCompras));
    
    // Marcar propuesta como aceptada y generada
    if (!propuestasAceptadas[periodoActual]) {
        propuestasAceptadas[periodoActual] = {};
    }
    propuestasAceptadas[periodoActual].comprasAceptadas = true;
    propuestasAceptadas[periodoActual].comprasRegistradas = true;
    propuestasAceptadas[periodoActual].comprasGeneradas = true;
    sessionStorage.setItem('sire_propuestas_estado', JSON.stringify(propuestasAceptadas));
    
    // Actualizar estado del mes a "Presentado"
    const [anio, mes] = periodoActual.split('-');
    if (estadosMesesDinamicos[anio]) {
        estadosMesesDinamicos[anio][mes] = 'presentado';
        // Actualizar selectores para mostrar el nuevo estado
        sincronizarSelectoresPeriodo();
    }
    
    // Actualizar vista de resumen de compras
    cargarDatosCompras();
    
    // Bloquear botones de Aceptar y Registrar
    bloquearBotonAceptarCompras(true);
    bloquearBotonRegistrarCompras(true);
    bloquearBotonReemplazarCompras(true); // Bloquear reemplazar (como SUNAT real)
    
    mostrarNotificacion(`${registros.length} comprobantes de compras registrados. BI: S/${formatearNumero(totalBase)} IGV: S/${formatearNumero(totalIgv)}`, 'success', 6000);
    
    // Limpiar preliminar de la memoria de datos temporales pero mantener en DATOS_SIRE
    DATOS_SIRE[periodoActual].comprasRegistradas = registros;
    window.registrosPreliminarCompras = [];
    const tbody = document.getElementById('tbodyPreliminarCompras');
    if (tbody) tbody.innerHTML = '';
    
    // Ocultar elementos del preliminar
    mostrarElementosPreliminarCompras(false);
    
    // Actualizar vista
    actualizarVistaGeneracion();
    
    console.log('Compras registradas - DATOS_SIRE actualizado:', DATOS_SIRE[periodoActual].compras);
}

function eliminarPreliminarVentas() {
    // Esta función ahora redirige a eliminarTodoPreliminarVentas
    eliminarTodoPreliminarVentas();
}

function eliminarPreliminarCompras() {
    if (!window.registrosPreliminarCompras || window.registrosPreliminarCompras.length === 0) {
        mostrarNotificacion('No hay registros para eliminar', 'warning');
        return;
    }
    
    if (confirm('¿Está seguro de eliminar todos los registros del preliminar de compras?')) {
        window.registrosPreliminarCompras = [];
        const tbody = document.getElementById('tbodyPreliminarCompras');
        if (tbody) tbody.innerHTML = '';
        
        if (document.getElementById('cantidadPreliminarCompras')) {
            document.getElementById('cantidadPreliminarCompras').textContent = '0';
        }
        if (document.getElementById('totalPreliminarCompras')) {
            document.getElementById('totalPreliminarCompras').textContent = '0';
        }
        
        mostrarNotificacion('Registros eliminados', 'success');
    }
}

// ========== REEMPLAZAR PROPUESTA (COMPRAS) ==========
// Según SUNAT: Al reemplazar se actualiza la propuesta y pasa automáticamente a preliminar
function abrirModalReemplazarCompras() {
    // Cerrar menú dropdown
    const menu = document.getElementById('menuImportarCompras');
    if (menu) menu.classList.remove('show');
    
    // Abrir modal de importar
    const modal = document.getElementById('modalImportarCompras');
    if (modal) {
        modal.classList.add('active');
    }
}

// Modificar cargarArchivoCompras para que actualice propuesta Y preliminar
function cargarArchivoComprasReemplazo() {
    const input = document.getElementById('archivoCompras');
    if (!input || !input.files.length) {
        mostrarNotificacion('Por favor seleccione un archivo', 'warning');
        return;
    }
    
    const archivo = input.files[0];
    const reader = new FileReader();
    
    if (archivo.name.endsWith('.zip')) {
        reader.onload = function(e) {
            procesarArchivoZipComprasReemplazo(e.target.result);
        };
        reader.readAsArrayBuffer(archivo);
    } else if (archivo.name.endsWith('.txt')) {
        reader.onload = function(e) {
            procesarArchivoTxtComprasReemplazo(e.target.result);
        };
        reader.readAsText(archivo);
    } else {
        mostrarNotificacion('Formato no válido. Use .txt o .zip', 'error');
    }
}

function procesarArchivoTxtComprasReemplazo(contenido) {
    const registros = parsearContenidoCompras(contenido);
    if (registros.length > 0) {
        // 1. Actualizar la PROPUESTA
        actualizarPropuestaCompras(registros);
        
        // 2. Actualizar el PRELIMINAR
        mostrarPreliminarCompras(registros);
        
        // 3. Cerrar modal
        cerrarModal('modalImportarCompras');
        
        // 4. Cambiar automáticamente a pestaña Preliminar
        cambiarSubtabCompras(document.querySelector('.subtab-btn[onclick*="preliminar"]'), 'preliminar');
        
        mostrarNotificacion(`Reemplazo exitoso: ${registros.length} comprobantes cargados`, 'success', 5000);
    }
}

async function procesarArchivoZipComprasReemplazo(arrayBuffer) {
    try {
        if (!window.JSZip) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
            script.onload = async function() {
                const zip = await window.JSZip.loadAsync(arrayBuffer);
                const archivos = Object.keys(zip.files);
                const archivoTxt = archivos.find(f => f.endsWith('.txt'));
                if (archivoTxt) {
                    const contenido = await zip.files[archivoTxt].async('string');
                    procesarArchivoTxtComprasReemplazo(contenido);
                }
            };
            document.head.appendChild(script);
            return;
        }
        
        const zip = await window.JSZip.loadAsync(arrayBuffer);
        const archivos = Object.keys(zip.files);
        const archivoTxt = archivos.find(f => f.endsWith('.txt'));
        if (archivoTxt) {
            const contenido = await zip.files[archivoTxt].async('string');
            procesarArchivoTxtComprasReemplazo(contenido);
        }
    } catch (error) {
        console.error('Error procesando ZIP:', error);
        mostrarNotificacion('Error al procesar el archivo', 'error');
    }
}

function actualizarPropuestaCompras(registros) {
    // Actualizar datos en DATOS_SIRE para la propuesta
    if (!DATOS_SIRE[periodoActual]) {
        DATOS_SIRE[periodoActual] = {};
    }
    
    // Crear propuestaCompras desde los registros importados
    DATOS_SIRE[periodoActual].propuestaCompras = registros.map(r => ({
        ruc: r.ruc,
        razonSocial: r.razonSocial,
        baseImponible: r.baseImponible,
        igv: r.igv,
        noGravado: 0,
        isc: 0
    }));
    
    // *** NUEVO: También actualizar el resumen de compras (DATOS_SIRE.compras) ***
    // Agrupar por tipo de comprobante
    const resumenPorTipo = {};
    registros.forEach(r => {
        const tipo = r.tipoCp || '01';
        if (!resumenPorTipo[tipo]) {
            resumenPorTipo[tipo] = {
                tipo: tipo,
                descripcion: obtenerDescripcionTipo(tipo),
                cantidad: 0,
                baseImponible: 0,
                igv: 0,
                noGravado: 0
            };
        }
        resumenPorTipo[tipo].cantidad++;
        resumenPorTipo[tipo].baseImponible += r.baseImponible || 0;
        resumenPorTipo[tipo].igv += r.igv || 0;
    });
    
    // Convertir a array y actualizar DATOS_SIRE.compras
    DATOS_SIRE[periodoActual].compras = Object.values(resumenPorTipo);
    
    // Actualizar la tabla de propuesta
    cargarPropuestaCompras();
    
    // Actualizar también el resumen de compras en la vista
    cargarDatosCompras();
    
    console.log('Propuesta de compras actualizada:', DATOS_SIRE[periodoActual].compras);
    console.log('Total Base Imponible:', DATOS_SIRE[periodoActual].compras.reduce((s, c) => s + c.baseImponible, 0));
    console.log('Total IGV:', DATOS_SIRE[periodoActual].compras.reduce((s, c) => s + c.igv, 0));
}

// Función auxiliar para obtener descripción del tipo de comprobante
function obtenerDescripcionTipo(tipo) {
    const tipos = {
        '01': 'Factura',
        '03': 'Boleta de Venta',
        '07': 'Nota de Crédito',
        '08': 'Nota de Débito',
        '12': 'Ticket',
        '14': 'Recibo Servicios Públicos'
    };
    return tipos[tipo] || 'Otro';
}

// ========== FUNCIONES PARA GRÁFICOS DE INCONSISTENCIAS ==========
function actualizarGraficosInconsistencias() {
    // Obtener el período actual
    const periodo = periodoActual || '2025-12';
    
    // Obtener datos del período
    const datosPeriodo = DATOS_SIRE[periodo];
    
    // Si no hay datos para el período, mostrar gráficos vacíos
    if (!datosPeriodo) {
        mostrarGraficosVacios();
        return;
    }
    
    // SIEMPRE calcular desde los datos reales, nunca usar valores hardcodeados
    let cantidadTotal = 0;
    let montoTotal = 0;
    
    // Prioridad: propuestaVentas > ventas
    if (datosPeriodo.propuestaVentas && datosPeriodo.propuestaVentas.length > 0) {
        // Calcular cantidad y monto desde propuestaVentas
        cantidadTotal = datosPeriodo.propuestaVentas.length;
        montoTotal = datosPeriodo.propuestaVentas.reduce((sum, item) => sum + (parseFloat(item.total) || 0), 0);
    } else if (datosPeriodo.ventas && datosPeriodo.ventas.length > 0) {
        // Si no hay propuesta, calcular desde ventas resumidas
        cantidadTotal = datosPeriodo.ventas.reduce((sum, item) => sum + (item.cantidad || 0), 0);
        montoTotal = datosPeriodo.ventas.reduce((sum, item) => sum + (parseFloat(item.importeTotal) || 0), 0);
    }
    
    // Por defecto todo es "sin inconsistencias" (verde)
    // Los valores rojo y amarillo serían 0 a menos que se calculen de otra fuente
    const rojoC = 0, amarilloC = 0, verdeC = cantidadTotal;
    const rojoM = 0, amarilloM = 0, verdeM = montoTotal;
    
    // Actualizar gráfico de Cantidad de CP
    actualizarDonutChart('donutCantidadCP', 'valorCantidadCP', cantidadTotal, rojoC, amarilloC, verdeC);
    
    // Actualizar gráfico de Monto de CP
    actualizarDonutChart('donutMontoCP', 'valorMontoCP', montoTotal, rojoM, amarilloM, verdeM);
}

// Función para mostrar gráficos vacíos cuando no hay datos
function mostrarGraficosVacios() {
    const valorCantidad = document.getElementById('valorCantidadCP');
    const valorMonto = document.getElementById('valorMontoCP');
    const porcCantidad = document.getElementById('porcentajeCantidadCP');
    const porcMonto = document.getElementById('porcentajeMontoCP');
    
    if (valorCantidad) valorCantidad.textContent = '-';
    if (valorMonto) valorMonto.textContent = '-';
    if (porcCantidad) porcCantidad.textContent = '-';
    if (porcMonto) porcMonto.textContent = '-';
    
    // Limpiar segmentos de los gráficos
    ['donutCantidadCP', 'donutMontoCP'].forEach(chartId => {
        const chartContainer = document.getElementById(chartId);
        if (chartContainer) {
            const svg = chartContainer.querySelector('.donut-svg');
            if (svg) {
                const segmentos = svg.querySelectorAll('.donut-segment');
                segmentos.forEach(s => s.remove());
            }
        }
    });
}

function formatearNumeroAbriviado(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toFixed(2);
}


function calcularResumenDesdeDetalle(periodo) {
    // 1. Accedemos a los datos del período
    const datosPeriodo = DATOS_SIRE[periodo];

    // Si no hay datos para el periodo, retornamos vacío
    if (!datosPeriodo) {
        console.warn(`No se encontraron datos para el periodo ${periodo}`);
        return [];
    }

    // 2. Prioridad: propuestaVentas > ventas
    if (datosPeriodo.propuestaVentas && datosPeriodo.propuestaVentas.length > 0) {
        // Calcular desde propuestaVentas (detalle)
        const detalle = datosPeriodo.propuestaVentas;
        const acumulador = {};

        detalle.forEach(item => {
            const tipo = item.tipoCp; 
            
            if (!acumulador[tipo]) {
                acumulador[tipo] = {
                    tipo: tipo,
                    descripcion: obtenerDescripcionTipo(tipo),
                    cantidad: 0,
                    exportacion: 0,
                    baseImponible: 0,
                    descuento: 0,
                    igv: 0,
                    descIgv: 0,
                    exonerada: 0,
                    inafecta: 0,
                    isc: 0,
                    baseArrozPilado: 0,
                    impuestoArrozPilado: 0,
                    icbp: 0,
                    otrosConceptos: 0,
                    importeTotal: 0
                };
            }

            acumulador[tipo].cantidad += 1;
            acumulador[tipo].baseImponible += parseFloat(item.baseImponible || 0);
            acumulador[tipo].igv += parseFloat(item.igv || 0);
            acumulador[tipo].importeTotal += parseFloat(item.total || 0);
        });

        return Object.values(acumulador).sort((a, b) => a.tipo.localeCompare(b.tipo));
    } 
    
    // 3. Si no hay propuestaVentas, usar datos de ventas (resumen)
    if (datosPeriodo.ventas && datosPeriodo.ventas.length > 0) {
        return datosPeriodo.ventas.map(v => ({
            tipo: v.tipo,
            descripcion: v.descripcion,
            cantidad: v.cantidad,
            exportacion: v.exportacion || 0,
            baseImponible: v.baseImponible,
            descuento: v.descuento || 0,
            igv: v.igv,
            descIgv: v.descIgv || 0,
            exonerada: v.exonerada || 0,
            inafecta: v.inafecta || 0,
            isc: v.isc || 0,
            baseArrozPilado: v.baseArrozPilado || 0,
            impuestoArrozPilado: v.impuestoArrozPilado || 0,
            icbp: v.icbp || 0,
            otrosConceptos: v.otrosConceptos || 0,
            importeTotal: v.importeTotal
        }));
    }

    return [];
}
function actualizarDonutChart(chartId, valueId, total, rojo, amarillo, verde) {
    const chartContainer = document.getElementById(chartId);
    const valueElement = document.getElementById(valueId);
    
    if (!chartContainer) return;
    
    // Actualizar el valor central
    if (valueElement) {
        // Formatear el valor según el tipo de gráfico
        if (valueId === 'valorMontoCP') {
            valueElement.textContent = formatearNumero(total);
        } else {
            valueElement.textContent = total;
        }
    }
    
    // Calcular porcentajes
    const totalSum = rojo + amarillo + verde;
    if (totalSum === 0) {
        // Si no hay datos, mostrar vacío
        const svg = chartContainer.querySelector('.donut-svg');
        if (svg) {
            const segmentosAnteriores = svg.querySelectorAll('.donut-segment');
            segmentosAnteriores.forEach(s => s.remove());
        }
        return;
    }
    
    const porcRojo = (rojo / totalSum) * 100;
    const porcAmarillo = (amarillo / totalSum) * 100;
    const porcVerde = (verde / totalSum) * 100;
    
    // Actualizar los segmentos del gráfico
    const svg = chartContainer.querySelector('.donut-svg');
    if (!svg) return;
    
    // Limpiar segmentos anteriores
    const segmentosAnteriores = svg.querySelectorAll('.donut-segment');
    segmentosAnteriores.forEach(s => s.remove());
    
    const circunferencia = 2 * Math.PI * 40; // 251.2
    let offset = 0;
    
    // Segmento rojo (relacionadas al fiscal)
    if (porcRojo > 0) {
        const segmentoRojo = crearSegmento(porcRojo, offset, 'rojo', circunferencia);
        svg.appendChild(segmentoRojo);
        offset += (porcRojo / 100) * circunferencia;
    }
    
    // Segmento amarillo (no relacionadas al fiscal)
    if (porcAmarillo > 0) {
        const segmentoAmarillo = crearSegmento(porcAmarillo, offset, 'amarillo', circunferencia);
        svg.appendChild(segmentoAmarillo);
        offset += (porcAmarillo / 100) * circunferencia;
    }
    
    // Segmento verde (sin inconsistencias)
    if (porcVerde > 0) {
        const segmentoVerde = crearSegmento(porcVerde, offset, 'verde', circunferencia);
        svg.appendChild(segmentoVerde);
    }
    
    // Actualizar porcentaje mostrado (el mayor o 100% si todo es verde)
    const porcentajeId = chartId === 'donutCantidadCP' ? 'porcentajeCantidadCP' : 'porcentajeMontoCP';
    const percentageElement = document.getElementById(porcentajeId);
    if (percentageElement) {
        const maxPorc = Math.max(porcRojo, porcAmarillo, porcVerde);
        percentageElement.textContent = maxPorc.toFixed(1) + '%';
    }
}

function crearSegmento(porcentaje, offset, color, circunferencia) {
    const segmento = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    segmento.setAttribute('class', `donut-segment ${color}`);
    segmento.setAttribute('cx', '50');
    segmento.setAttribute('cy', '50');
    segmento.setAttribute('r', '40');
    
    const dashLength = (porcentaje / 100) * circunferencia;
    segmento.setAttribute('stroke-dasharray', `${dashLength} ${circunferencia}`);
    segmento.setAttribute('stroke-dashoffset', String(-offset));
    
    return segmento;
}

// ========== FUNCIONES PARA SUBTABS DEL RESUMEN ==========
function cambiarResumenSubtab(boton, tipo) {
    // Quitar clase active de todos los botones
    document.querySelectorAll('.resumen-tab').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Agregar clase active al botón clickeado
    boton.classList.add('active');
    
    // Cambiar contenido según el tipo (por ahora solo mostramos el de propuesta)
    const tbody = document.getElementById('tbodyResumenVentas');
    
    switch(tipo) {
        case 'propuesta':
            cargarDatosVentas();
            break;
        case 'noIncluidos':
            if (tbody) {
                tbody.innerHTML = '<tr><td colspan="15" style="text-align:center; color:#999; padding:30px;">No hay comprobantes no incluidos para este período</td></tr>';
            }
            break;
        case 'preliminar':
            if (tbody) {
                tbody.innerHTML = '<tr><td colspan="15" style="text-align:center; color:#999; padding:30px;">No hay datos preliminares para este período</td></tr>';
            }
            break;
        case 'generado':
            if (tbody) {
                tbody.innerHTML = '<tr><td colspan="15" style="text-align:center; color:#999; padding:30px;">No hay RVIE generado para este período</td></tr>';
            }
            break;
    }
}


// Los gráficos se actualizan automáticamente en cargarPeriodo(), cargarPeriodoVentas() y cargarPeriodoCompras()

// ========== FUNCIONES PARA REEMPLAZAR PROPUESTA DE VENTAS ==========

/**
 * Abre el modal de Reemplazar Propuesta para Ventas
 */
function abrirModalReemplazarPropuestaVentas() {
    // Limpiar campo de archivo
    const nombreInput = document.getElementById('nombreArchivoReemplazarVentas');
    const archivoInput = document.getElementById('archivoReemplazarVentas');
    
    if (nombreInput) nombreInput.value = '';
    if (archivoInput) archivoInput.value = '';
    
    const modal = document.getElementById('modalReemplazarPropuestaVentas');
    if (modal) {
        modal.classList.add('active');
    }
}

/**
 * Maneja la selección de archivo para reemplazar propuesta de ventas
 */
function archivoReemplazarVentasSeleccionado() {
    const input = document.getElementById('archivoReemplazarVentas');
    const nombreInput = document.getElementById('nombreArchivoReemplazarVentas');
    
    if (input && input.files.length > 0 && nombreInput) {
        nombreInput.value = input.files[0].name;
    }
}

/**
 * Carga el archivo para reemplazar la propuesta de ventas
 */
function cargarArchivoReemplazarVentas() {
    const input = document.getElementById('archivoReemplazarVentas');
    
    if (!input || !input.files.length) {
        mostrarNotificacion('Por favor seleccione un archivo', 'warning');
        return;
    }
    
    const archivo = input.files[0];
    const nombreArchivo = archivo.name.toLowerCase();
    
    // Validar extensión
    if (!nombreArchivo.endsWith('.zip') && !nombreArchivo.endsWith('.txt')) {
        mostrarNotificacion('Use formato ZIP o TXT', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        if (nombreArchivo.endsWith('.zip')) {
            procesarArchivoZipReemplazarVentas(e.target.result);
        } else {
            procesarArchivoTxtReemplazarVentas(e.target.result);
        }
    };
    
    if (nombreArchivo.endsWith('.zip')) {
        reader.readAsArrayBuffer(archivo);
    } else {
        reader.readAsText(archivo);
    }
}

/**
 * Procesa un archivo ZIP para reemplazar propuesta de ventas
 */
async function procesarArchivoZipReemplazarVentas(arrayBuffer) {
    try {
        // Cargar JSZip si no está disponible
        if (!window.JSZip) {
            await cargarJSZip();
        }
        
        const zip = await JSZip.loadAsync(arrayBuffer);
        const archivos = Object.keys(zip.files);
        const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
        
        if (!archivoTxt) {
            mostrarNotificacion('No se encontró archivo TXT en el ZIP', 'error');
            return;
        }
        
        const contenido = await zip.files[archivoTxt].async('string');
        procesarArchivoTxtReemplazarVentas(contenido);
        
    } catch (error) {
        console.error('Error procesando ZIP:', error);
        mostrarNotificacion('Error: ' + error.message, 'error');
    }
}

/**
 * Procesa el contenido TXT para reemplazar propuesta de ventas
 * Simula el comportamiento REAL de la SUNAT con validaciones y ticket
 */
function procesarArchivoTxtReemplazarVentas(contenido) {
    try {
        // PASO 1: VALIDACIÓN PREVIA (como SUNAT real)
        console.log('🔍 Iniciando validación de archivo...');
        
        const registros = parsearContenidoVentas(contenido);
        
        if (registros.length === 0) {
            mostrarMensajeImportar(
                'El archivo no contiene registros válidos o tiene un formato incorrecto.',
                'Por favor verifique que el archivo cumpla con el formato SUNAT (Anexo 3 RS 112-2021) o PLE 14.1 - Registro de Ventas e Ingresos.'
            );
            cerrarModal('modalReemplazarPropuestaVentas');
            return;
        }
        
        // PASO 2: VALIDACIONES DE CONTENIDO (como SUNAT real)
        const erroresValidacion = validarRegistrosVentas(registros);
        
        if (erroresValidacion.criticos.length > 0) {
            mostrarMensajeImportar(
                'Se encontraron errores críticos en el archivo que impiden su procesamiento:',
                erroresValidacion.criticos.slice(0, 5).join('<br>') + 
                (erroresValidacion.criticos.length > 5 ? `<br>... y ${erroresValidacion.criticos.length - 5} errores más` : '')
            );
            cerrarModal('modalReemplazarPropuestaVentas');
            return;
        }
        
        // PASO 3: GENERAR TICKET (como SUNAT real)
        const ticketNumero = generarNumeroTicket();
        
        // Cerrar modal de reemplazo
        cerrarModal('modalReemplazarPropuestaVentas');
        
        // PASO 4: MOSTRAR MENSAJE CON TICKET (como SUNAT real)
        let mensajePrincipal = `Se ha enviado correctamente el archivo. El número de ticket generado es <strong>${ticketNumero}</strong>, para verificar el estado del ticket puede consultarlo a través de la opción <strong>Estado de envío de ticket RVIE</strong>.`;
        
        let mensajeSecundario = '';
        if (erroresValidacion.advertencias.length > 0) {
            mensajeSecundario = `<strong>ADVERTENCIAS ENCONTRADAS (${erroresValidacion.advertencias.length}):</strong><br>` +
                erroresValidacion.advertencias.slice(0, 3).join('<br>');
        }
        
        mostrarMensajeImportar(mensajePrincipal, mensajeSecundario);
        
        // PASO 5: SIMULAR PROCESAMIENTO ASÍNCRONO (como SUNAT real)
        // En la SUNAT real esto toma unos segundos/minutos
        setTimeout(() => {
            // REEMPLAZAR la propuesta existente
            if (!DATOS_SIRE[periodoActual]) {
                DATOS_SIRE[periodoActual] = { propuestaVentas: [], ventas: [], compras: [] };
            }
            
            // Reemplazar completamente la propuesta anterior
            DATOS_SIRE[periodoActual].propuestaVentas = registros;
            
            // Actualizar el resumen de ventas
            const resumenPorTipo = {};
            registros.forEach(r => {
                const tipo = r.tipoCp || '01';
                if (!resumenPorTipo[tipo]) {
                    resumenPorTipo[tipo] = {
                        tipo: tipo,
                        descripcion: obtenerDescripcionTipo(tipo),
                        cantidad: 0,
                        exportacion: 0,
                        baseImponible: 0,
                        descuento: 0,
                        igv: 0,
                        descIgv: 0,
                        exonerada: 0,
                        inafecta: 0,
                        isc: 0,
                        baseArrozPilado: 0,
                        impuestoArrozPilado: 0,
                        icbp: 0,
                        otrosConceptos: 0,
                        importeTotal: 0
                    };
                }
                resumenPorTipo[tipo].cantidad++;
                resumenPorTipo[tipo].baseImponible += r.baseImponible || 0;
                resumenPorTipo[tipo].igv += r.igv || 0;
                resumenPorTipo[tipo].importeTotal += r.total || 0;
            });
            
            DATOS_SIRE[periodoActual].ventas = Object.values(resumenPorTipo);
            
            // Actualizar las tablas
            cargarPropuestaVentas();
            cargarDatosVentas();
            
            // IMPORTANTE: Cargar también en preliminar (como SUNAT real)
            mostrarPreliminarVentasReemplazo(registros);
            
            console.log(`✅ Propuesta reemplazada: ${registros.length} registros procesados`);
            
        }, 1000); // Simular delay de procesamiento
        
    } catch (error) {
        console.error('Error procesando archivo TXT:', error);
        mostrarMensajeImportar(
            'Error al procesar el archivo',
            'Detalle técnico: ' + error.message
        );
        cerrarModal('modalReemplazarPropuestaVentas');
    }
}

/**
 * Valida los registros según reglas de SUNAT
 * Retorna objeto con errores críticos y advertencias
 * NOTA: En SUNAT real, la validación es más permisiva y genera advertencias en lugar de errores
 */
function validarRegistrosVentas(registros) {
    const errores = {
        criticos: [],
        advertencias: []
    };
    
    registros.forEach((reg, idx) => {
        const numLinea = idx + 1;
        
        // VALIDACIONES CRÍTICAS (impiden el procesamiento)
        
        // 1. Campos obligatorios básicos
        // Acepta fechas en formato DD/MM/AAAA (10 chars) o AAAAMMDD (8 chars)
        const fechaValida = reg.fechaEmision && (reg.fechaEmision.length >= 8 || reg.fechaEmision.includes('/'));
        if (!fechaValida) {
            errores.criticos.push(`Línea ${numLinea}: Fecha de emisión inválida o vacía`);
        }
        
        // Lista ampliada de tipos de comprobante válidos según SUNAT
        const tiposValidos = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '34', '35', '36', '37', '40', '41', '42', '43', '44', '45', '46', '48', '49', '50', '51', '52', '53', '54', '55', '56', '87', '88', '89', '91', '96', '97', '98', '99', '00'];
        if (!reg.tipoCp || !tiposValidos.includes(reg.tipoCp)) {
            errores.criticos.push(`Línea ${numLinea}: Tipo de comprobante inválido (${reg.tipoCp})`);
        }
        
        // CORRECCIÓN: Serie NO es obligatoria para ciertos tipos de comprobante
        // Tipo 14: Recibos de servicios públicos (Luz, Agua, Teléfono) - No tienen serie
        // Tipo 12: Tickets de máquina - Pueden no tener serie alfanumérica estándar
        // Tipo 00: Otros documentos
        const tiposSinSerieObligatoria = ['14', '12', '00', '13', '18', '87', '88'];
        if (!reg.serie && !tiposSinSerieObligatoria.includes(reg.tipoCp)) {
            errores.criticos.push(`Línea ${numLinea}: Serie del comprobante es obligatoria`);
        }
        
        if (!reg.numero) {
            errores.criticos.push(`Línea ${numLinea}: Número del comprobante es obligatorio`);
        }
        
        // VALIDACIONES DE ADVERTENCIA (no impiden pero alertan)
        
        // 2. Validación de montos - SUNAT permite total 0 en algunos casos (anulados, gratuitos)
        const baseImponible = parseFloat(reg.baseImponible) || 0;
        const igv = parseFloat(reg.igv) || 0;
        const total = parseFloat(reg.total) || 0;
        const exonerado = parseFloat(reg.exonerado) || 0;
        const inafecto = parseFloat(reg.inafecto) || 0;
        
        // Solo es error si TODO es cero (BI, IGV, Total, Exonerado, Inafecto)
        if (total === 0 && baseImponible === 0 && exonerado === 0 && inafecto === 0) {
            // Verificar si es una anulación o gratuita
            const esAnulado = reg.estComp === '2' || reg.estComp === '0';
            const esGratuita = parseFloat(reg.opGratuitas) > 0;
            
            if (!esAnulado && !esGratuita) {
                errores.advertencias.push(`Línea ${numLinea}: Comprobante sin montos - verificar si es correcto`);
            }
        }
        
        // 3. Tipo de documento de identidad
        if (reg.tipoDocId && !['0', '1', '4', '6', '7', '-', 'A'].includes(reg.tipoDocId)) {
            errores.advertencias.push(`Línea ${numLinea}: Tipo de documento de identidad no estándar (${reg.tipoDocId})`);
        }
        
        // 4. Consistencia de IGV
        if (baseImponible > 0) {
            const igvCalculado = Math.round(baseImponible * 0.18 * 100) / 100;
            const diferencia = Math.abs(igv - igvCalculado);
            
            if (diferencia > 1.00) { // Tolerancia de 1 sol
                errores.advertencias.push(
                    `Línea ${numLinea}: IGV inconsistente. ` +
                    `Calculado: ${igvCalculado.toFixed(2)}, Registrado: ${igv.toFixed(2)}`
                );
            }
        }
        
        // 5. Validación de RUC (debe ser 11 dígitos si tipo doc es 6)
        if (reg.tipoDocId === '6') {
            const ruc = reg.ruc || reg.nroDocId || '';
            if (ruc.length !== 11 || !/^\d+$/.test(ruc)) {
                errores.advertencias.push(`Línea ${numLinea}: RUC inválido (${ruc}), debe tener 11 dígitos`);
            }
        }
        
        // 6. Validación de DNI (debe ser 8 dígitos si tipo doc es 1)
        // NOTA: En boletas de venta al consumidor final, puede no haber DNI
        if (reg.tipoDocId === '1') {
            const dni = reg.ruc || reg.nroDocId || '';
            // Solo validar si hay un DNI ingresado
            if (dni && dni !== '-' && dni.length > 0) {
                if (dni.length !== 8 || !/^\d+$/.test(dni)) {
                    // Solo advertir si no es una boleta (en boletas es común no tener DNI completo)
                    if (reg.tipoCp !== '03') {
                        errores.advertencias.push(`Línea ${numLinea}: DNI inválido (${dni}), debe tener 8 dígitos`);
                    }
                }
            }
        }
        
        // 7. Validación de serie según tipo (solo advertencia)
        // Facturas: aceptar series que empiecen con 'F', 'E' (electrónicas) o numéricas (manuales)
        if (reg.tipoCp === '01' && reg.serie) {
            const serieUpper = reg.serie.toUpperCase();
            const esSerieFacturaValida = serieUpper.startsWith('F') || 
                                          serieUpper.startsWith('E') ||
                                          /^\d+$/.test(reg.serie);  // Series numéricas para facturas manuales
            if (!esSerieFacturaValida) {
                errores.advertencias.push(`Línea ${numLinea}: Serie de factura generalmente comienza con 'F', 'E' o es numérica`);
            }
        }
        
        // Boletas: aceptar series que empiecen con 'B', 'EB', 'BB' (electrónicas) o numéricas (manuales)
        // Las boletas manuales tienen series numéricas como '0001', '0002', etc.
        if (reg.tipoCp === '03' && reg.serie) {
            const serieUpper = reg.serie.toUpperCase();
            const esSerieValida = serieUpper.startsWith('B') || 
                                   serieUpper.startsWith('EB') || 
                                   serieUpper.startsWith('BB') ||
                                   /^\d+$/.test(reg.serie);  // Series numéricas para boletas manuales
            if (!esSerieValida) {
                errores.advertencias.push(`Línea ${numLinea}: Serie de boleta generalmente comienza con 'B', 'EB' o es numérica`);
            }
        }
    });
    
    // Limitar errores para no saturar
    if (errores.criticos.length > 50) {
        errores.criticos = errores.criticos.slice(0, 50);
        errores.criticos.push('... se encontraron más errores críticos');
    }
    
    if (errores.advertencias.length > 20) {
        errores.advertencias = errores.advertencias.slice(0, 20);
        errores.advertencias.push('... se encontraron más advertencias');
    }
    
    return errores;
}

/**
 * Muestra los registros en el preliminar después de reemplazar
 * VERSIÓN MEJORADA: Usa la misma estructura de columnas que la Propuesta
 */
function mostrarPreliminarVentasReemplazo(registros) {
    const tbody = document.getElementById('tbodyPreliminarVentas');
    if (!tbody) return;
    
    // Mostrar elementos del preliminar
    mostrarElementosPreliminar(true);
    
    // Calcular totales
    let totales = {
        exportacion: 0,
        biGravada: 0,
        dsctoBi: 0,
        igv: 0,
        dsctoIgv: 0,
        exonerado: 0,
        inafecto: 0,
        isc: 0,
        biIvap: 0,
        ivap: 0,
        icbper: 0,
        otrosTrib: 0,
        totalCp: 0,
        fob: 0,
        opGrat: 0
    };
    
    let html = '';
    registros.forEach((r, i) => {
        const baseImponible = parseFloat(r.baseImponible) || 0;
        const igv = parseFloat(r.igv) || 0;
        const total = parseFloat(r.total) || (baseImponible + igv);
        const exportacion = parseFloat(r.exportacion) || 0;
        const exonerado = parseFloat(r.exonerado) || 0;
        const inafecto = parseFloat(r.inafecto) || 0;
        const isc = parseFloat(r.isc) || 0;
        const icbper = parseFloat(r.icbper) || 0;
        
        // Acumular totales
        totales.exportacion += exportacion;
        totales.biGravada += baseImponible;
        totales.igv += igv;
        totales.exonerado += exonerado;
        totales.inafecto += inafecto;
        totales.isc += isc;
        totales.icbper += icbper;
        totales.totalCp += total;
        
        // Generar fila con TODAS las columnas igual que la Propuesta
        html += `
            <tr class="row-preliminar" data-index="${i}">
                <td class="col-check"><input type="checkbox" class="check-preliminar-venta" data-index="${i}"></td>
                <td class="col-inc">${r.inc || ''}</td>
                <td class="col-desper">${r.desPer || ''}</td>
                <td>${r.fechaEmision || ''}</td>
                <td>${r.fechaVcto || ''}</td>
                <td>${r.tipoCp || ''}</td>
                <td>${r.serie || ''}</td>
                <td>${r.numero || ''}</td>
                <td></td>
                <td>${r.tipoDocId || '6'}</td>
                <td>${r.ruc || r.nroDocId || ''}</td>
                <td>${r.razonSocial || ''}</td>
                <td class="text-right">${formatearNumero(exportacion)}</td>
                <td class="text-right">${formatearNumero(baseImponible)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(igv)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(exonerado)}</td>
                <td class="text-right">${formatearNumero(inafecto)}</td>
                <td class="text-right">${formatearNumero(isc)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(icbper)}</td>
                <td class="text-right">0.00</td>
                <td class="text-right">${formatearNumero(total)}</td>
                <td>${r.moneda || 'PEN'}</td>
                <td>${r.tipoCambio || '1.000'}</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td>${r.estComp || '1'}</td>
                <td></td>
                <td class="text-right">0.00</td>
                <td class="text-right">0.00</td>
                <td>${r.tipoOper || '0101'}</td>
                <td></td>
                <td></td>
                <td>${r.carSunat || ''}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    // Actualizar totales en el footer
    actualizarTotalesPreliminar(totales);
    
    // Actualizar contadores
    if (document.getElementById('cantidadPreliminarVentas')) {
        document.getElementById('cantidadPreliminarVentas').textContent = registros.length;
    }
    if (document.getElementById('totalPreliminarVentas')) {
        document.getElementById('totalPreliminarVentas').textContent = registros.length;
    }
    
    // Guardar en memoria para uso posterior
    window.registrosPreliminarVentas = registros;
    
    console.log(`✅ Preliminar cargado: ${registros.length} registros`);
}

/**
 * Muestra u oculta los elementos del preliminar
 */
function mostrarElementosPreliminar(mostrar) {
    const elementos = [
        'controlesPreliminarVentas',
        'tablaPreliminarContainer',
        'paginacionPreliminarVentas',
        'seccionComplementarVentas',
        'seccionRegistrarVentas'
    ];
    
    const mensajeSinDatos = document.getElementById('mensajeSinDatosPreliminar');
    
    elementos.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = mostrar ? 'block' : 'none';
        }
    });
    
    if (mensajeSinDatos) {
        mensajeSinDatos.style.display = mostrar ? 'none' : 'flex';
    }
}

/**
 * Actualiza los totales en el footer del preliminar
 */
function actualizarTotalesPreliminar(totales) {
    const mapeo = {
        'totalPrelimExportacion': totales.exportacion,
        'totalPrelimBIGravada': totales.biGravada,
        'totalPrelimDsctoBi': totales.dsctoBi,
        'totalPrelimIGV': totales.igv,
        'totalPrelimDsctoIGV': totales.dsctoIgv,
        'totalPrelimExonerado': totales.exonerado,
        'totalPrelimInafecto': totales.inafecto,
        'totalPrelimISC': totales.isc,
        'totalPrelimBIIVAP': totales.biIvap,
        'totalPrelimIVAP': totales.ivap,
        'totalPrelimICBPER': totales.icbper,
        'totalPrelimOtrosTrib': totales.otrosTrib,
        'totalPrelimCP': totales.totalCp,
        'totalPrelimFOB': totales.fob,
        'totalPrelimOPGrat': totales.opGrat
    };
    
    for (const [id, valor] of Object.entries(mapeo)) {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = formatearNumero(valor);
        }
    }
}

/**
 * Toggle todos los checkboxes del preliminar
 */
function toggleAllCheckboxesPreliminar(masterCheckbox) {
    const checkboxes = document.querySelectorAll('.check-preliminar-venta');
    checkboxes.forEach(cb => {
        cb.checked = masterCheckbox.checked;
        const row = cb.closest('tr');
        if (row) {
            row.classList.toggle('selected', masterCheckbox.checked);
        }
    });
}

/**
 * Eliminar registros seleccionados del preliminar
 */
function eliminarSeleccionadosPreliminar() {
    const checkboxes = document.querySelectorAll('.check-preliminar-venta:checked');
    
    if (checkboxes.length === 0) {
        mostrarNotificacion('Seleccione al menos un registro para eliminar', 'warning');
        return;
    }
    
    if (!confirm(`¿Está seguro de eliminar ${checkboxes.length} registro(s) seleccionado(s)?`)) {
        return;
    }
    
    // Obtener índices a eliminar (en orden descendente para no afectar índices)
    const indices = Array.from(checkboxes)
        .map(cb => parseInt(cb.dataset.index))
        .sort((a, b) => b - a);
    
    // Eliminar de la memoria
    indices.forEach(idx => {
        window.registrosPreliminarVentas.splice(idx, 1);
    });
    
    // Recargar tabla
    if (window.registrosPreliminarVentas.length > 0) {
        mostrarPreliminarVentasReemplazo(window.registrosPreliminarVentas);
    } else {
        // Sin registros, ocultar tabla
        mostrarElementosPreliminar(false);
    }
    
    mostrarNotificacion(`${checkboxes.length} registro(s) eliminado(s)`, 'success');
}

/**
 * Eliminar TODO el preliminar de ventas
 */
function eliminarTodoPreliminarVentas() {
    if (!window.registrosPreliminarVentas || window.registrosPreliminarVentas.length === 0) {
        mostrarNotificacion('No hay registros para eliminar', 'warning');
        return;
    }
    
    if (confirm(`¿Está seguro de eliminar TODOS los ${window.registrosPreliminarVentas.length} registros del preliminar?`)) {
        window.registrosPreliminarVentas = [];
        const tbody = document.getElementById('tbodyPreliminarVentas');
        if (tbody) tbody.innerHTML = '';
        
        // Ocultar elementos
        mostrarElementosPreliminar(false);
        
        mostrarNotificacion('Preliminar limpiado', 'success');
    }
}

/**
 * Exportar preliminar de ventas
 */
function exportarPreliminarVentas(formato) {
    if (!window.registrosPreliminarVentas || window.registrosPreliminarVentas.length === 0) {
        mostrarNotificacion('No hay datos para exportar', 'warning');
        return;
    }
    
    // Cerrar dropdown
    const dropdown = document.getElementById('dropdownPreliminarVentas');
    if (dropdown) dropdown.classList.remove('show');
    const dropdownTop = document.getElementById('dropdownPreliminarVentasTop');
    if (dropdownTop) dropdownTop.classList.remove('show');
    
    const ruc = obtenerRUCUsuario();
    const periodo = periodoActual.replace('-', '');
    let contenido = '';
    let nombreArchivo = `LE${ruc}${periodo}00140100001111`;
    const registros = window.registrosPreliminarVentas;
    
    if (formato === 'txt') {
        // Formato PLE 14.1 SUNAT (35 campos separados por |)
        registros.forEach((r, index) => {
            const fila = [
                periodo + '00',                                          // 1. Periodo
                'M' + String(index + 1).padStart(4, '0'),                // 2. CUO
                'M-1',                                                    // 3. Correlativo
                convertirFechaSunat(r.fechaEmision),                     // 4. Fecha Emisión
                r.fechaVcto ? convertirFechaSunat(r.fechaVcto) : '',     // 5. Fecha Vencimiento
                r.tipoCp || '01',                                        // 6. Tipo CP
                r.serie || '',                                           // 7. Serie
                r.numero || '',                                          // 8. Número
                r.nroFinal || '',                                        // 9. Número Final
                r.tipoDocId || '6',                                      // 10. Tipo Doc Cliente
                r.ruc || r.nroDocId || '',                               // 11. Número Doc
                r.razonSocial || '',                                     // 12. Razón Social
                formatearMontoSunat(r.exportacion),                      // 13. Valor Exportación
                formatearMontoSunat(r.baseImponible),                    // 14. Base Imponible
                formatearMontoSunat(r.dsctoBi),                          // 15. Descuento BI
                formatearMontoSunat(r.igv),                              // 16. IGV
                formatearMontoSunat(r.dsctoIgv),                         // 17. Descuento IGV
                formatearMontoSunat(r.exonerado),                        // 18. Monto Exonerado
                formatearMontoSunat(r.inafecto || r.noGravado),          // 19. Monto Inafecto
                formatearMontoSunat(r.isc),                              // 20. ISC
                formatearMontoSunat(r.biIvap),                           // 21. Base Imponible IVAP
                formatearMontoSunat(r.ivap),                             // 22. IVAP
                formatearMontoSunat(r.icbper),                           // 23. ICBPER
                formatearMontoSunat(r.otrosTributos),                    // 24. Otros Tributos
                formatearMontoSunat(r.total || (parseFloat(r.baseImponible || 0) + parseFloat(r.igv || 0))), // 25. Total
                r.moneda || 'PEN',                                       // 26. Moneda
                r.tipoCambio || '1.000',                                 // 27. Tipo Cambio
                r.fechaDocMod ? convertirFechaSunat(r.fechaDocMod) : '', // 28. Fecha Doc Mod
                r.tipoCPMod || '',                                       // 29. Tipo Doc Mod
                r.serieCPMod || '',                                      // 30. Serie Doc Mod
                r.nroCPMod || '',                                        // 31. Número Doc Mod
                r.idContrato || '',                                      // 32. ID Contrato
                r.errorTipo1 || '',                                      // 33. Error Tipo 1
                r.indicadorPago || '1',                                  // 34. Indicador Pago
                r.estComp || '1'                                         // 35. Estado
            ];
            contenido += fila.join('|') + '|\n';
        });
        nombreArchivo += '.txt';
    } else {
        // CSV con 35 columnas según PLE 14.1 - BOM UTF-8 para Excel
        const cabeceras = [
            'Periodo', 'CUO', 'Correlativo', 'Fecha Emisión', 'Fecha Vencimiento',
            'Tipo CP', 'Serie', 'Número', 'Nro Final', 'Tipo Doc',
            'Nro Doc', 'Razón Social', 'Valor Exportación', 'Base Imponible',
            'Dscto BI', 'IGV', 'Dscto IGV', 'Monto Exonerado', 'Monto Inafecto',
            'ISC', 'BI IVAP', 'IVAP', 'ICBPER', 'Otros Tributos', 'Total',
            'Moneda', 'Tipo Cambio', 'Fecha Doc Mod', 'Tipo Doc Mod', 'Serie Doc Mod',
            'Nro Doc Mod', 'ID Contrato', 'Error Tipo 1', 'Ind Pago', 'Estado'
        ];
        contenido = '\uFEFF' + cabeceras.join(';') + '\n';
        
        registros.forEach((r, index) => {
            const fila = [
                periodo + '00',
                'M' + String(index + 1).padStart(4, '0'),
                'M-1',
                convertirFechaSunat(r.fechaEmision),
                r.fechaVcto ? convertirFechaSunat(r.fechaVcto) : '',
                r.tipoCp || '01',
                r.serie || '',
                r.numero || '',
                r.nroFinal || '',
                r.tipoDocId || '6',
                r.ruc || r.nroDocId || '',
                (r.razonSocial || '').replace(/;/g, ','),
                formatearMontoSunat(r.exportacion),
                formatearMontoSunat(r.baseImponible),
                formatearMontoSunat(r.dsctoBi),
                formatearMontoSunat(r.igv),
                formatearMontoSunat(r.dsctoIgv),
                formatearMontoSunat(r.exonerado),
                formatearMontoSunat(r.inafecto || r.noGravado),
                formatearMontoSunat(r.isc),
                formatearMontoSunat(r.biIvap),
                formatearMontoSunat(r.ivap),
                formatearMontoSunat(r.icbper),
                formatearMontoSunat(r.otrosTributos),
                formatearMontoSunat(r.total || (parseFloat(r.baseImponible || 0) + parseFloat(r.igv || 0))),
                r.moneda || 'PEN',
                r.tipoCambio || '1.000',
                '', '', '', '', '', '', '1', r.estComp || '1'
            ];
            contenido += fila.join(';') + '\n';
        });
        nombreArchivo += '.csv';
    }
    
    // Descargar archivo
    const blob = new Blob([contenido], { type: formato === 'csv' ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

/**
 * Abre modal para agregar comprobante al Preliminar
 * Reutiliza el modal de agregar CP de la propuesta
 */
function abrirModalAgregarPreliminar() {
    // Establecer flag para indicar que se agrega al preliminar
    window.agregandoAPreliminar = true;
    
    // Reutilizar el modal de agregar CP
    abrirModalAgregarCP();
}

/**
 * Obtiene la descripción del tipo de comprobante
 */
function obtenerDescripcionTipo(tipo) {
    const descripciones = {
        '01': 'Factura',
        '03': 'Boleta de Venta',
        '07': 'Nota de Crédito',
        '08': 'Nota de Débito',
        '09': 'Guía de Remisión',
        '12': 'Ticket de Máquina',
        '14': 'Recibo de Servicios',
        '00': 'Otros'
    };
    return descripciones[tipo] || 'Desconocido';
}

// ========== EVENTO PARA CERRAR MENÚS DROPDOWN ==========
document.addEventListener('click', function(e) {
    // Si el clic no es en un botón dropdown, cerrar todos los menús
    if (!e.target.closest('.dropdown-btn-container') && !e.target.closest('.btn-sunat-accion')) {
        const menus = document.querySelectorAll('.dropdown-menu-complementar');
        menus.forEach(menu => menu.classList.remove('show'));
    }
});

// ========== FUNCIONES ADICIONALES PARA COMPRAS ==========

// Aceptar propuesta de compras y pasar al preliminar
function aceptarPropuestaComprasCompleto() {
    const propuestaCompras = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
    
    if (propuestaCompras.length === 0) {
        mostrarNotificacion('No hay datos en la propuesta', 'warning');
        return;
    }
    
    if (!confirm('¿Está seguro de aceptar la propuesta? Los datos se cargarán en el Preliminar del RCE.')) {
        return;
    }
    
    // Marcar como aceptada
    if (!propuestasAceptadas[periodoActual]) {
        propuestasAceptadas[periodoActual] = {};
    }
    propuestasAceptadas[periodoActual].comprasAceptadas = true;
    
    // Cargar datos en el preliminar
    mostrarPreliminarCompras(propuestaCompras);
    
    // Cambiar a la pestaña del preliminar
    const btnPreliminar = document.querySelector('#vista-compras .subtabs-nav .subtab-btn:nth-child(3)');
    if (btnPreliminar) {
        cambiarSubtabCompras(btnPreliminar, 'preliminar');
    }
    
    // Mostrar mensaje de éxito
    mostrarMensajeImportar(
        'La propuesta ha sido aceptada correctamente.',
        'Los comprobantes se han cargado en el <strong>Preliminar del RCE</strong>. Puede revisar, modificar o agregar más comprobantes antes de generar el registro.'
    );
}

// Agregar compra al preliminar
function abrirModalAgregarCompraPreliminar() {
    window.agregandoAPreliminarCompras = true;
    abrirModalAgregarCompra();
}

// Cambiar subtab del resumen de compras
function cambiarResumenSubtabCompras(btn, subtab) {
    // Quitar clase active de todos los botones
    const tabs = document.querySelectorAll('#content-resumen-compras .resumen-tab');
    tabs.forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    
    // Por ahora solo mostrar mensaje si no es propuesta
    if (subtab !== 'propuesta') {
        console.log('Subtab de resumen:', subtab);
    }
}

// ========== FUNCIONES DE DESCARGA DE PLANTILLAS DE EJEMPLO ==========

/**
 * Descarga un archivo de ejemplo TXT para Reemplazar Propuesta de Ventas
 * Formato PLE 14.1 - Registro de Ventas e Ingresos
 * Incluye ejemplos de todos los tipos de comprobante comunes
 */
function descargarPlantillaVentas() {
    const ruc = obtenerRUCUsuario();
    const periodo = periodoActual.replace('-', '');
    
    // Registros de ejemplo con diferentes tipos de comprobante
    const registrosEjemplo = [
        // Factura con serie F001
        `${periodo}00|M0001|M-1|${periodo}02||01|F001||00001001||6|20512376218|CLIENTE EMPRESA SAC|0.00|15000.00|0.00|2700.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|17700.00|PEN|1.000|||||||1|`,
        // Factura electrónica con serie E001
        `${periodo}00|M0002|M-1|${periodo}05||01|E001||00001002||6|20604319600|PROVEEDOR TECNOLOGICO SRL|0.00|8500.00|0.00|1530.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|10030.00|PEN|1.000|||||||1|`,
        // Boleta de venta con serie B001
        `${periodo}00|M0003|M-1|${periodo}08||03|B001||00005001||1|42589632|CONSUMIDOR FINAL|0.00|500.00|0.00|90.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|590.00|PEN|1.000|||||||1|`,
        // Boleta consolidada (cliente varios sin documento)
        `${periodo}00|M0004|M-1|${periodo}10||03|B001||00005050||0|-|CLIENTES VARIOS CONSOLIDADO|0.00|2500.00|0.00|450.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|2950.00|PEN|1.000|||||||1|`,
        // Nota de crédito
        `${periodo}00|M0005|M-1|${periodo}12||07|F001||00000101||6|20512376218|CLIENTE EMPRESA SAC|0.00|500.00|0.00|90.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|590.00|PEN|1.000|${periodo}02|01|F001||00001001||||1|`
    ];
    
    const contenido = registrosEjemplo.join('\n');
    const nombreArchivo = `PLANTILLA_VENTAS_PLE141_${ruc}_${periodo}.txt`;
    
    descargarArchivoTexto(contenido, nombreArchivo);
    
    console.log('📥 Plantilla de ventas descargada:', nombreArchivo);
}

/**
 * Descarga un archivo de ejemplo TXT para Reemplazar Propuesta de Compras
 * Formato PLE 8.1 - Registro de Compras
 * Incluye ejemplos de facturas y recibos de servicios (sin serie)
 */
function descargarPlantillaCompras() {
    const ruc = obtenerRUCUsuario();
    const periodo = periodoActual.replace('-', '');
    
    // Registros de ejemplo con diferentes tipos de comprobante
    const registrosEjemplo = [
        // Factura con serie F001
        `${periodo}00|M0001|M-1|${periodo}03|${periodo}30|01|F001||00045678||6|20100047218|PROVEEDOR NACIONAL SAC|25000.00|4500.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|29500.00|PEN|1.000||||||||||||1|1|`,
        // Factura electrónica con serie E001  
        `${periodo}00|M0002|M-1|${periodo}08|${periodo}30|01|E001||00012345||6|20604319600|IMPORTADORA TECH SRL|18000.00|3240.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|21240.00|PEN|1.000||||||||||||1|1|`,
        // Recibo de servicios - LUZ (tipo 14, SIN SERIE - campo vacío)
        `${periodo}00|M0003|M-1|${periodo}10|${periodo}30|14|||12345678||6|20100130204|LUZ DEL SUR SAA|850.00|153.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|1003.00|PEN|1.000||||||||||||1|1|`,
        // Recibo de servicios - AGUA (tipo 14, SIN SERIE)
        `${periodo}00|M0004|M-1|${periodo}12|${periodo}30|14|||87654321||6|20100154057|SEDAPAL SA|320.00|57.60|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|377.60|PEN|1.000||||||||||||1|1|`,
        // Recibo de servicios - TELEFONO (tipo 14, SIN SERIE)
        `${periodo}00|M0005|M-1|${periodo}15|${periodo}30|14|||45678912||6|20100017491|TELEFONICA DEL PERU SAA|450.00|81.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|531.00|PEN|1.000||||||||||||1|1|`,
        // Nota de crédito de proveedor
        `${periodo}00|M0006|M-1|${periodo}18|${periodo}30|07|F001||00000015||6|20100047218|PROVEEDOR NACIONAL SAC|500.00|90.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|0.00|590.00|PEN|1.000|${periodo}03|01|F001||00045678||||||||1|1|`
    ];
    
    const contenido = registrosEjemplo.join('\n');
    const nombreArchivo = `PLANTILLA_COMPRAS_PLE81_${ruc}_${periodo}.txt`;
    
    descargarArchivoTexto(contenido, nombreArchivo);
    
    console.log('📥 Plantilla de compras descargada:', nombreArchivo);
}

/**
 * Función auxiliar para descargar archivo de texto
 */
function descargarArchivoTexto(contenido, nombreArchivo) {
    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
// ========== FUNCIONES DE INFORMACIÓN DE GESTIÓN ==========

// Variable para almacenar constancias generadas
var CONSTANCIAS_GENERADAS = {
    ventas: [],
    compras: []
};

// Cargar constancias desde sessionStorage
function cargarConstanciasDesdeStorage() {
    const stored = sessionStorage.getItem('sire_constancias');
    if (stored) {
        try {
            CONSTANCIAS_GENERADAS = JSON.parse(stored);
            console.log('✅ Constancias cargadas desde storage:', CONSTANCIAS_GENERADAS);
        } catch (e) {
            console.error('Error cargando constancias:', e);
        }
    }
}

// Guardar constancias en sessionStorage
function guardarConstanciasEnStorage() {
    sessionStorage.setItem('sire_constancias', JSON.stringify(CONSTANCIAS_GENERADAS));
    console.log('✅ Constancias guardadas en storage');
}

// Cambiar tab principal en VENTAS (Generación / Información de Gestión)
function cambiarTabPrincipal(btn, tipo) {
    // Actualizar botones
    document.querySelectorAll('#vista-ventas .tab-principal').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Mostrar/ocultar contenido
    const contenidoGeneracion = document.getElementById('contenidoVentas');
    const contenidoInfoGestion = document.getElementById('contenidoInfoGestionVentas');
    
    if (tipo === 'generacion') {
        if (contenidoGeneracion) contenidoGeneracion.style.display = 'block';
        if (contenidoInfoGestion) contenidoInfoGestion.style.display = 'none';
    } else if (tipo === 'informacion') {
        if (contenidoGeneracion) contenidoGeneracion.style.display = 'none';
        if (contenidoInfoGestion) contenidoInfoGestion.style.display = 'block';
        // Cargar constancias si hay período generado
        cargarConstanciasVentas();
    }
}

// Cambiar tab principal en COMPRAS (Generación / Información de Gestión)
function cambiarTabPrincipalCompras(btn, tipo) {
    // Actualizar botones
    document.querySelectorAll('#vista-compras .tab-principal').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Mostrar/ocultar contenido
    const contenidoGeneracion = document.getElementById('contenidoCompras');
    const contenidoInfoGestion = document.getElementById('contenidoInfoGestionCompras');
    
    if (tipo === 'generacion') {
        if (contenidoGeneracion) contenidoGeneracion.style.display = 'block';
        if (contenidoInfoGestion) contenidoInfoGestion.style.display = 'none';
    } else if (tipo === 'informacion') {
        if (contenidoGeneracion) contenidoGeneracion.style.display = 'none';
        if (contenidoInfoGestion) contenidoInfoGestion.style.display = 'block';
        // Cargar constancias si hay período generado
        cargarConstanciasCompras();
    }
}

// Cambiar tabs dentro de Información de Gestión
function cambiarTabInfoGestion(btn, subtab, tipo) {
    const container = tipo === 'ventas' ? 'contenidoInfoGestionVentas' : 'contenidoInfoGestionCompras';
    
    // Actualizar botones
    document.querySelectorAll(`#${container} .tab-info-gestion`).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Mostrar/ocultar contenido
    document.querySelectorAll(`#${container} .content-info-gestion`).forEach(c => c.classList.remove('active'));
    const content = document.getElementById(`content-${subtab}-${tipo}`);
    if (content) content.classList.add('active');
}

// Toggle acordeón
function toggleAcordeon(header) {
    const content = header.nextElementSibling;
    const isExpanded = header.classList.contains('expanded');
    
    // Cerrar todos los acordeones del mismo grupo
    const parent = header.closest('.acordeon-consultas');
    parent.querySelectorAll('.acordeon-header').forEach(h => {
        h.classList.remove('expanded');
        h.nextElementSibling.classList.remove('show');
    });
    
    // Abrir el seleccionado si estaba cerrado
    if (!isExpanded) {
        header.classList.add('expanded');
        content.classList.add('show');
    }
}

// Cargar constancias de VENTAS
function cargarConstanciasVentas() {
    const tbody = document.getElementById('tbodyConstanciasVentas');
    if (!tbody) return;
    
    // Cargar desde storage por si acaso
    cargarConstanciasDesdeStorage();
    
    // Obtener filtros de período
    const filtroInicio = document.getElementById('filtroConstanciaInicioVentas');
    const filtroFin = document.getElementById('filtroConstanciaFinVentas');
    
    let constancias = CONSTANCIAS_GENERADAS.ventas || [];
    
    // Filtrar por rango de período si hay filtros
    if (filtroInicio && filtroFin && filtroInicio.value && filtroFin.value) {
        const inicio = filtroInicio.value.replace('-', '');
        const fin = filtroFin.value.replace('-', '');
        constancias = constancias.filter(c => {
            return c.periodo >= inicio && c.periodo <= fin;
        });
    }
    
    console.log('Constancias de ventas encontradas:', constancias.length, constancias);
    
    if (constancias.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No se encontraron constancias para este período</td></tr>';
        document.getElementById('paginacionInfoConstVentas').textContent = 
            'Mostrando del 0 al 0 de un total 0 registros';
        return;
    }
    
    let html = '';
    constancias.forEach((c, index) => {
        // Buscar índice real en el array global
        const realIndex = CONSTANCIAS_GENERADAS.ventas.findIndex(x => x.nroOperacion === c.nroOperacion);
        html += `
            <tr>
                <td>${c.periodoDisplay}</td>
                <td>${c.correlativo}</td>
                <td>${c.ruc}</td>
                <td>${c.razonSocial}</td>
                <td>RVIE</td>
                <td><a href="#" class="link-constancia" onclick="verConstancia('ventas', ${realIndex}); return false;">Ver Constancia</a></td>
                <td>${c.fechaGeneracion}</td>
                <td><input type="checkbox" class="check-constancia-ventas" data-index="${realIndex}"></td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    
    document.getElementById('paginacionInfoConstVentas').textContent = 
        `Mostrando del 1 al ${constancias.length} de un total ${constancias.length} registros`;
}

// Cargar constancias de COMPRAS
function cargarConstanciasCompras() {
    const tbody = document.getElementById('tbodyConstanciasCompras');
    if (!tbody) return;
    
    // Cargar desde storage por si acaso
    cargarConstanciasDesdeStorage();
    
    // Obtener filtros de período
    const filtroInicio = document.getElementById('filtroConstanciaInicioCompras');
    const filtroFin = document.getElementById('filtroConstanciaFinCompras');
    
    let constancias = CONSTANCIAS_GENERADAS.compras || [];
    
    // Filtrar por rango de período si hay filtros
    if (filtroInicio && filtroFin && filtroInicio.value && filtroFin.value) {
        const inicio = filtroInicio.value.replace('-', '');
        const fin = filtroFin.value.replace('-', '');
        constancias = constancias.filter(c => {
            return c.periodo >= inicio && c.periodo <= fin;
        });
    }
    
    console.log('Constancias de compras encontradas:', constancias.length, constancias);
    
    if (constancias.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No se encontraron constancias para este período</td></tr>';
        document.getElementById('paginacionInfoConstCompras').textContent = 
            'Mostrando del 0 al 0 de un total 0 registros';
        return;
    }
    
    let html = '';
    constancias.forEach((c, index) => {
        // Buscar índice real en el array global
        const realIndex = CONSTANCIAS_GENERADAS.compras.findIndex(x => x.nroOperacion === c.nroOperacion);
        html += `
            <tr>
                <td>${c.periodoDisplay}</td>
                <td>${c.correlativo}</td>
                <td>${c.ruc}</td>
                <td>${c.razonSocial}</td>
                <td>RCE</td>
                <td><a href="#" class="link-constancia" onclick="verConstancia('compras', ${realIndex}); return false;">Ver Constancia</a></td>
                <td>${c.fechaGeneracion}</td>
                <td><input type="checkbox" class="check-constancia-compras" data-index="${realIndex}"></td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
    
    document.getElementById('paginacionInfoConstCompras').textContent = 
        `Mostrando del 1 al ${constancias.length} de un total ${constancias.length} registros`;
}

// Buscar constancias
function buscarConstanciasVentas() {
    cargarConstanciasVentas();
}

function buscarConstanciasCompras() {
    cargarConstanciasCompras();
}

function limpiarFiltrosConstanciasVentas() {
    document.getElementById('filtroConstanciaInicioVentas').value = '2025-01';
    document.getElementById('filtroConstanciaFinVentas').value = '2025-12';
}

function limpiarFiltrosConstanciasCompras() {
    document.getElementById('filtroConstanciaInicioCompras').value = '2025-01';
    document.getElementById('filtroConstanciaFinCompras').value = '2025-12';
}

// Ver constancia en ventana de impresión (como SUNAT real)
function verConstancia(tipo, index) {
    const constancias = tipo === 'ventas' ? CONSTANCIAS_GENERADAS.ventas : CONSTANCIAS_GENERADAS.compras;
    const constancia = constancias[index];
    
    if (!constancia) {
        mostrarNotificacion('Constancia no encontrada', 'error');
        return;
    }
    
    // Guardar referencia para descargar
    window.constanciaActual = { tipo, constancia, index };
    
    // Generar HTML de la constancia
    const htmlConstancia = generarHTMLConstancia(tipo, constancia);
    
    // Abrir en nueva ventana para impresión
    const printWindow = window.open('', '_blank', 'width=800,height=900');
    printWindow.document.write(htmlConstancia);
    printWindow.document.close();
    
    // Imprimir automáticamente después de cargar
    printWindow.onload = function() {
        printWindow.print();
    };
}

// Generar HTML de constancia con marca de agua
function generarHTMLConstancia(tipo, constancia) {
    const tipoRegistro = tipo === 'ventas' ? 'RVIE' : 'RCE';
    const tituloRegistro = tipo === 'ventas' 
        ? 'Constancia de Recepción del Registro de Ventas e Ingresos' 
        : 'Constancia de Recepción del Registro de Compras';
    const nombreTransaccion = tipo === 'ventas' ? 'Generación del RVIE' : 'Generación del RCE';
    
    return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${tituloRegistro} - SUNAT</title>
    <style>
        @page {
            size: A4;
            margin: 15mm;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: Arial, sans-serif;
            font-size: 11px;
            color: #333;
            background: white;
            position: relative;
            min-height: 100vh;
        }
        
        .constancia-container {
            max-width: 210mm;
            margin: 0 auto;
            padding: 20px;
            position: relative;
        }
        
        /* Marca de agua diagonal */
        .constancia-container::before {
            content: "SIMULADOR - DOCUMENTO NO VÁLIDO";
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-35deg);
            font-size: 48px;
            font-weight: bold;
            color: rgba(100, 100, 100, 0.12);
            white-space: nowrap;
            pointer-events: none;
            z-index: 1000;
            letter-spacing: 4px;
            text-transform: uppercase;
        }
        
        /* Marca de agua adicional en esquinas */
        .constancia-container::after {
            content: "⚠ USO EDUCATIVO - NO TIENE VALIDEZ LEGAL ⚠";
            position: fixed;
            bottom: 15px;
            right: 15px;
            font-size: 8px;
            font-weight: bold;
            color: rgba(100, 100, 100, 0.6);
            pointer-events: none;
            z-index: 1000;
            padding: 4px 8px;
            border: 1px dashed rgba(100, 100, 100, 0.5);
            border-radius: 3px;
            background: rgba(255, 255, 255, 0.95);
        }
        
        /* Header con logo */
        .header-constancia {
            display: flex;
            align-items: center;
            gap: 20px;
            padding-bottom: 15px;
            border-bottom: 3px solid #1a4f7a;
            margin-bottom: 20px;
        }
        
        .logo-sunat {
            font-size: 28px;
            font-weight: bold;
            color: #c41e3a;
        }
        
        .titulo-constancia {
            font-size: 13px;
            color: #333;
            font-weight: 600;
        }
        
        /* Aviso de simulador */
        .aviso-simulador {
            background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
            border: 2px solid #f39c12;
            border-radius: 5px;
            padding: 10px 15px;
            margin-bottom: 20px;
            text-align: center;
            font-weight: bold;
            color: #856404;
            font-size: 10px;
        }
        
        .aviso-simulador i {
            margin-right: 8px;
            color: #e67e22;
        }
        
        /* Secciones */
        .seccion {
            margin-bottom: 15px;
        }
        
        .seccion-titulo {
            font-size: 12px;
            color: #1a4f7a;
            font-weight: 600;
            margin-bottom: 8px;
            padding-bottom: 4px;
            border-bottom: 1px solid #ddd;
        }
        
        .dato-fila {
            display: flex;
            margin-bottom: 4px;
            font-size: 11px;
        }
        
        .dato-label {
            width: 180px;
            color: #666;
        }
        
        .dato-valor {
            font-weight: 500;
            color: #333;
        }
        
        /* Tabla de totales */
        .tabla-totales {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            font-size: 10px;
        }
        
        .tabla-totales th {
            background: #f0f0f0;
            padding: 8px;
            text-align: left;
            border: 1px solid #ddd;
            font-weight: 600;
        }
        
        .tabla-totales td {
            padding: 6px 8px;
            border: 1px solid #ddd;
        }
        
        .tabla-totales td:last-child {
            text-align: right;
            font-family: 'Courier New', monospace;
        }
        
        /* Mensaje final */
        .mensaje-final {
            text-align: center;
            margin-top: 25px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 5px;
            font-style: italic;
            color: #666;
            font-size: 11px;
        }
        
        /* Footer */
        .footer-constancia {
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #ddd;
            text-align: center;
            font-size: 9px;
            color: #888;
        }
        
        @media print {
            body {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
            
            .constancia-container::before,
            .constancia-container::after {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
        }
    </style>
</head>
<body>
    <div class="constancia-container">
        <!-- Aviso de simulador -->
        <div class="aviso-simulador">
            ⚠ DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS ⚠
        </div>
        
        <!-- Header -->
        <div class="header-constancia">
            <div class="logo-sunat">SUNAT</div>
            <div class="titulo-constancia">${tituloRegistro}</div>
        </div>
        
        <!-- Transacción -->
        <div class="seccion">
            <div class="seccion-titulo">Transacción</div>
            <div class="dato-fila">
                <span class="dato-label">Nombre:</span>
                <span class="dato-valor">${nombreTransaccion}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Nro. de Operación:</span>
                <span class="dato-valor">${constancia.nroOperacion}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Fecha y hora:</span>
                <span class="dato-valor">${constancia.fechaHora}</span>
            </div>
        </div>
        
        <!-- Datos del Contribuyente -->
        <div class="seccion">
            <div class="seccion-titulo">Datos del Contribuyente</div>
            <div class="dato-fila">
                <span class="dato-label">Número de RUC:</span>
                <span class="dato-valor">${constancia.ruc}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Nombre o Razón Social:</span>
                <span class="dato-valor">${constancia.razonSocial}</span>
            </div>
        </div>
        
        <!-- Datos del Registro -->
        <div class="seccion">
            <div class="seccion-titulo">Datos del Registro</div>
            <div class="dato-fila">
                <span class="dato-label">Registro:</span>
                <span class="dato-valor">${tipoRegistro}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Período:</span>
                <span class="dato-valor">${constancia.periodoDisplay}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Anotación:</span>
                <span class="dato-valor">Propuesta Aceptada</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Cantidad de registros:</span>
                <span class="dato-valor">${constancia.cantidadRegistros}</span>
            </div>
        </div>
        
        <!-- Datos Totales -->
        <div class="seccion">
            <div class="seccion-titulo">Datos Totales</div>
            <table class="tabla-totales">
                <thead>
                    <tr>
                        <th>Descripción</th>
                        <th>Monto</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Monto Total facturado de la exportación</td>
                        <td>${formatearNumero(constancia.totales.exportacion || 0)}</td>
                    </tr>
                    <tr>
                        <td>Monto Total de la base imponible de la operación gravada</td>
                        <td>${formatearNumero(constancia.totales.baseImponible || 0)}</td>
                    </tr>
                    <tr>
                        <td>Sumatoria de descuentos de base imponible</td>
                        <td>${formatearNumero(constancia.totales.descBI || 0)}</td>
                    </tr>
                    <tr>
                        <td>Monto Total del IGV y/o IPM</td>
                        <td>${formatearNumero(constancia.totales.igv || 0)}</td>
                    </tr>
                    <tr>
                        <td>Sumatoria de descuentos de IGV</td>
                        <td>${formatearNumero(constancia.totales.descIGV || 0)}</td>
                    </tr>
                    <tr>
                        <td>Monto Total de la operación exonerada</td>
                        <td>${formatearNumero(constancia.totales.exonerada || 0)}</td>
                    </tr>
                    <tr>
                        <td>Monto Total de la operación inafecta</td>
                        <td>${formatearNumero(constancia.totales.inafecta || 0)}</td>
                    </tr>
                    <tr>
                        <td>Monto Total del ISC</td>
                        <td>${formatearNumero(constancia.totales.isc || 0)}</td>
                    </tr>
                    <tr>
                        <td>Monto Total de la base imponible del IVAP</td>
                        <td>${formatearNumero(constancia.totales.biIvap || 0)}</td>
                    </tr>
                    <tr>
                        <td>Monto Total del IVAP</td>
                        <td>${formatearNumero(constancia.totales.ivap || 0)}</td>
                    </tr>
                    <tr>
                        <td>Sumatoria de Impuesto al Consumo Bolsas de Plástico</td>
                        <td>${formatearNumero(constancia.totales.icbper || 0)}</td>
                    </tr>
                    <tr>
                        <td>Monto Total de otros tributos y cargos que no forman parte de la base imponible</td>
                        <td>${formatearNumero(constancia.totales.otros || 0)}</td>
                    </tr>
                    <tr>
                        <td><strong>Monto Total del comprobante de pago</strong></td>
                        <td><strong>${formatearNumero(constancia.totales.total || 0)}</strong></td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <!-- Mensaje final -->
        <div class="mensaje-final">
            Gracias por cumplir con sus obligaciones tributarias.
        </div>
        
        <!-- Footer -->
        <div class="footer-constancia">
            SUNAT - Sistema Integrado de Registros Electrónicos (SIRE)<br>
            Documento generado el ${new Date().toLocaleDateString('es-PE')} a las ${new Date().toLocaleTimeString('es-PE')}
        </div>
    </div>
</body>
</html>`;
}

// Descargar constancias seleccionadas como HTML
function descargarConstanciasSeleccionadasVentas() {
    const checkboxes = document.querySelectorAll('.check-constancia-ventas:checked');
    if (checkboxes.length === 0) {
        mostrarNotificacion('Seleccione al menos una constancia', 'warning');
        return;
    }
    
    checkboxes.forEach(checkbox => {
        const index = parseInt(checkbox.dataset.index);
        const constancia = CONSTANCIAS_GENERADAS.ventas[index];
        if (constancia) {
            descargarConstanciaHTML('ventas', constancia);
        }
    });
}

function descargarConstanciasSeleccionadasCompras() {
    const checkboxes = document.querySelectorAll('.check-constancia-compras:checked');
    if (checkboxes.length === 0) {
        mostrarNotificacion('Seleccione al menos una constancia', 'warning');
        return;
    }
    
    checkboxes.forEach(checkbox => {
        const index = parseInt(checkbox.dataset.index);
        const constancia = CONSTANCIAS_GENERADAS.compras[index];
        if (constancia) {
            descargarConstanciaHTML('compras', constancia);
        }
    });
}

// Descargar constancia como archivo HTML
function descargarConstanciaHTML(tipo, constancia) {
    const htmlContent = generarHTMLConstancia(tipo, constancia);
    const tipoRegistro = tipo === 'ventas' ? 'RVIE' : 'RCE';
    const nombreArchivo = `LE${constancia.ruc}${constancia.periodo}00008040001111201_${tipoRegistro}.html`;
    
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log('✅ Constancia descargada:', nombreArchivo);
}

// Función legacy para compatibilidad (ya no usa modal)
function imprimirConstancia() {
    if (window.constanciaActual) {
        verConstancia(window.constanciaActual.tipo, window.constanciaActual.index);
    }
}

// Función legacy para compatibilidad
function descargarConstanciaPDF() {
    if (window.constanciaActual) {
        descargarConstanciaHTML(window.constanciaActual.tipo, window.constanciaActual.constancia);
    }
}

// Buscar registros para descarga

// Buscar registros para descarga
function buscarRegistrosDescargaVentas() {
    mostrarNotificacion('Buscando registros de ventas...', 'info');
}

function buscarRegistrosDescargaCompras() {
    mostrarNotificacion('Buscando registros de compras...', 'info');
}

// ========== DESCARGAR REGISTROS EN FORMATO SUNAT/MACRO ==========

// Descargar registro de VENTAS
function descargarRegistroVentas(formato) {
    const propuesta = DATOS_SIRE[periodoActual]?.propuestaVentas || [];
    
    if (propuesta.length === 0) {
        mostrarNotificacion('No hay registros de ventas', 'warning');
        return;
    }
    
    const ruc = obtenerDatosUsuario().ruc;
    const anio = periodoActual.substring(0, 4);
    const mes = periodoActual.substring(4, 6);
    
    if (formato === 'sunat') {
        // Formato SUNAT - TXT con estructura PLE 14.1
        const nombreArchivo = `LE${ruc}${periodoActual}00140100001111.txt`;
        let contenido = '';
        
        propuesta.forEach((r, index) => {
            const fechaEmision = r.fechaEmision ? convertirFechaParaSunat(r.fechaEmision) : '';
            const fechaVcto = r.fechaVcto ? convertirFechaParaSunat(r.fechaVcto) : '';
            
            // Estructura PLE 14.1 para ventas
            const campos = [
                periodoActual + '00',           // 1. Período
                'M' + String(index + 1).padStart(8, '0'), // 2. CUO
                'M' + String(index + 1).padStart(2, '0'), // 3. Correlativo
                fechaEmision,                   // 4. Fecha emisión
                fechaVcto || '',                // 5. Fecha vencimiento
                r.tipoCp || '01',               // 6. Tipo CP
                r.serie || '',                  // 7. Serie
                r.numero || '',                 // 8. Número
                '',                             // 9. Número final (consolidado)
                r.tipoDocId || '6',             // 10. Tipo doc identidad
                r.ruc || '',                    // 11. RUC/DNI cliente
                r.razonSocial || '',            // 12. Razón social
                formatearDecimal(r.exportacion || 0), // 13. Exportación
                formatearDecimal(r.baseImponible || 0), // 14. Base imponible
                formatearDecimal(r.descBI || 0),  // 15. Descuento BI
                formatearDecimal(r.igv || 0),     // 16. IGV
                formatearDecimal(r.descIgv || 0), // 17. Descuento IGV
                formatearDecimal(r.exonerada || 0), // 18. Exonerada
                formatearDecimal(r.inafecta || 0),  // 19. Inafecta
                formatearDecimal(r.isc || 0),      // 20. ISC
                formatearDecimal(r.biIvap || 0),   // 21. Base IVAP
                formatearDecimal(r.ivap || 0),     // 22. IVAP
                formatearDecimal(r.icbper || 0),   // 23. ICBPER
                formatearDecimal(r.otros || 0),    // 24. Otros
                formatearDecimal(r.total || 0),    // 25. Total
                r.moneda || 'PEN',                // 26. Moneda
                r.tipoCambio || '1.000',          // 27. Tipo cambio
                r.fechaDocMod || '',              // 28. Fecha doc mod
                r.tipoCPMod || '',                // 29. Tipo CP mod
                r.serieCPMod || '',               // 30. Serie CP mod
                r.codigoDam || '',                // 31. Código DAM
                r.nroCPMod || '',                 // 32. Nro CP mod
                r.idProyecto || '',               // 33. ID Proyecto
                r.estComp || '1',                 // 34. Estado
                '1'                               // 35. Flag
            ];
            
            contenido += campos.join('|') + '\n';
        });
        
        descargarArchivoTxt(nombreArchivo, contenido);
        
    } else if (formato === 'excel') {
        // Formato Excel/Macro Docente - Anexo 3 RS 112-2021
        const nombreArchivo = `RVIE_${periodoActual}_${ruc}.txt`;
        let contenido = '';
        
        propuesta.forEach((r, index) => {
            // Estructura Anexo 3 para ventas (formato macro docente)
            const campos = [
                ruc,                              // 0. RUC Generador
                obtenerDatosUsuario().razonSocial, // 1. Razón Social
                periodoActual,                    // 2. Período
                r.carSunat || '',                 // 3. CAR
                r.fechaEmision || '',             // 4. Fecha emisión (DD/MM/AAAA)
                r.fechaVcto || '',                // 5. Fecha vencimiento
                r.tipoCp || '01',                 // 6. Tipo CP
                r.serie || '',                    // 7. Serie
                r.numero || '',                   // 8. Número
                '',                               // 9. Número final
                r.tipoDocId || '6',               // 10. Tipo doc identidad
                r.ruc || '',                      // 11. RUC/DNI cliente
                r.razonSocial || '',              // 12. Razón social
                formatearDecimal(r.exportacion || 0), // 13. Exportación
                formatearDecimal(r.baseImponible || 0), // 14. Base imponible
                formatearDecimal(r.descBI || 0),  // 15. Descuento BI
                formatearDecimal(r.igv || 0),     // 16. IGV
                formatearDecimal(r.descIgv || 0), // 17. Descuento IGV
                formatearDecimal(r.exonerada || 0), // 18. Exonerada
                formatearDecimal(r.inafecta || 0),  // 19. Inafecta
                formatearDecimal(r.isc || 0),      // 20. ISC
                formatearDecimal(r.biIvap || 0),   // 21. Base IVAP
                formatearDecimal(r.ivap || 0),     // 22. IVAP
                formatearDecimal(r.icbper || 0),   // 23. ICBPER
                formatearDecimal(r.otros || 0),    // 24. Otros
                formatearDecimal(r.total || 0),    // 25. Total
                r.moneda || 'PEN',                // 26. Moneda
                r.tipoCambio || '1.000',          // 27. Tipo cambio
                r.fechaDocMod || '',              // 28. Fecha doc mod
                r.tipoCPMod || '',                // 29. Tipo CP mod
                r.serieCPMod || '',               // 30. Serie CP mod
                r.nroCPMod || '',                 // 31. Nro CP mod
                r.idProyecto || ''                // 32. ID Proyecto
            ];
            
            contenido += campos.join('|') + '\n';
        });
        
        descargarArchivoTxt(nombreArchivo, contenido);
    }
}

// Descargar registro de COMPRAS
function descargarRegistroCompras(formato) {
    const propuesta = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
    
    if (propuesta.length === 0) {
        mostrarNotificacion('No hay registros de compras', 'warning');
        return;
    }
    
    const ruc = obtenerDatosUsuario().ruc;
    const anio = periodoActual.substring(0, 4);
    const mes = periodoActual.substring(4, 6);
    
    if (formato === 'sunat') {
        // Formato SUNAT - TXT con estructura PLE 8.1
        const nombreArchivo = `LE${ruc}${periodoActual}00080100001111.txt`;
        let contenido = '';
        
        propuesta.forEach((r, index) => {
            const fechaEmision = r.fechaEmision ? convertirFechaParaSunat(r.fechaEmision) : '';
            const fechaVcto = r.fechaVcto ? convertirFechaParaSunat(r.fechaVcto) : '';
            
            // Estructura PLE 8.1 para compras
            const campos = [
                periodoActual + '00',           // 1. Período
                'M' + String(index + 1).padStart(8, '0'), // 2. CUO
                'M' + String(index + 1).padStart(2, '0'), // 3. Correlativo
                fechaEmision,                   // 4. Fecha emisión
                fechaVcto || '',                // 5. Fecha vencimiento
                r.tipoCp || '01',               // 6. Tipo CP
                r.serie || '',                  // 7. Serie
                '',                             // 8. Año DUA
                r.numero || '',                 // 9. Número
                '',                             // 10. Número final
                r.tipoDocId || '6',             // 11. Tipo doc identidad
                r.ruc || '',                    // 12. RUC proveedor
                r.razonSocial || '',            // 13. Razón social
                formatearDecimal(r.baseImponible || 0), // 14. Base imponible DG
                formatearDecimal(r.igv || 0),   // 15. IGV DG
                formatearDecimal(r.biGravadoDGNG || 0), // 16. BI DGNG
                formatearDecimal(r.igvDGNG || 0), // 17. IGV DGNG
                formatearDecimal(r.biGravadoDNG || 0), // 18. BI DNG
                formatearDecimal(r.igvDNG || 0), // 19. IGV DNG
                formatearDecimal(r.noGravado || 0), // 20. Valor adq NG
                formatearDecimal(r.isc || 0),   // 21. ISC
                formatearDecimal(r.icbper || 0), // 22. ICBPER
                formatearDecimal(r.otrosTributos || 0), // 23. Otros tributos
                formatearDecimal(r.total || 0), // 24. Total
                r.moneda || 'PEN',              // 25. Moneda
                r.tipoCambio || '1.000',        // 26. Tipo cambio
                r.fechaDocMod || '',            // 27. Fecha doc mod
                r.tipoCPMod || '',              // 28. Tipo CP mod
                r.serieCPMod || '',             // 29. Serie CP mod
                r.codDam || '',                 // 30. Código DAM
                r.nroCPMod || '',               // 31. Nro CP mod
                '',                             // 32. Fecha detracción
                '',                             // 33. Nro constancia detracción
                '',                             // 34. Marca retencion
                r.clasifBss || '',              // 35. Clasificación
                '',                             // 36. Contrato proyecto
                '',                             // 37. Error tipo 1
                '',                             // 38. Error tipo 2
                '',                             // 39. Error tipo 3
                '',                             // 40. Error tipo 4
                '',                             // 41. Indicador pago
                r.estComp || '1'                // 42. Estado
            ];
            
            contenido += campos.join('|') + '\n';
        });
        
        descargarArchivoTxt(nombreArchivo, contenido);
        
    } else if (formato === 'excel') {
        // Formato Excel/Macro Docente - Anexo 11 RS 040-2022
        const nombreArchivo = `RCE_${periodoActual}_${ruc}.txt`;
        let contenido = '';
        
        propuesta.forEach((r, index) => {
            // Estructura Anexo 11 para compras (formato macro docente)
            const campos = [
                ruc,                              // 0. RUC Generador
                obtenerDatosUsuario().razonSocial, // 1. Razón Social
                periodoActual,                    // 2. Período
                r.carSunat || '',                 // 3. CAR
                r.fechaEmision || '',             // 4. Fecha emisión (DD/MM/AAAA)
                r.fechaVcto || '',                // 5. Fecha vencimiento
                r.tipoCp || '01',                 // 6. Tipo CP
                r.serie || '',                    // 7. Serie
                '',                               // 8. Año DUA
                r.numero || '',                   // 9. Número
                '',                               // 10. Número final
                r.tipoDocId || '6',               // 11. Tipo doc identidad
                r.ruc || '',                      // 12. RUC proveedor
                r.razonSocial || '',              // 13. Razón social
                formatearDecimal(r.baseImponible || 0), // 14. Base imponible DG
                formatearDecimal(r.igv || 0),     // 15. IGV DG
                formatearDecimal(r.biGravadoDGNG || 0), // 16. BI DGNG
                formatearDecimal(r.igvDGNG || 0), // 17. IGV DGNG
                formatearDecimal(r.biGravadoDNG || 0), // 18. BI DNG
                formatearDecimal(r.igvDNG || 0),  // 19. IGV DNG
                formatearDecimal(r.noGravado || 0), // 20. Valor adq NG
                formatearDecimal(r.isc || 0),     // 21. ISC
                formatearDecimal(r.icbper || 0),  // 22. ICBPER
                formatearDecimal(r.otrosTributos || 0), // 23. Otros tributos
                formatearDecimal(r.total || 0),   // 24. Total
                r.moneda || 'PEN',                // 25. Moneda
                r.tipoCambio || '1.000',          // 26. Tipo cambio
                r.fechaDocMod || '',              // 27. Fecha doc mod
                r.tipoCPMod || '',                // 28. Tipo CP mod
                r.serieCPMod || '',               // 29. Serie CP mod
                r.codDam || '',                   // 30. Código DAM
                r.nroCPMod || '',                 // 31. Nro CP mod
                r.clasifBss || '',                // 32. Clasificación
                r.idProyecto || '',               // 33. ID Proyecto
                r.porcPart || '',                 // 34. % Participación
                r.imb || '',                      // 35. IMB
                r.carOrig || '',                  // 36. CAR Original
                r.detraccion || '',               // 37. Detracción
                r.tipoNota || ''                  // 38. Tipo nota
            ];
            
            contenido += campos.join('|') + '\n';
        });
        
        descargarArchivoTxt(nombreArchivo, contenido);
    }
}

// Convertir fecha DD/MM/AAAA a AAAAMMDD
function convertirFechaParaSunat(fecha) {
    if (!fecha) return '';
    if (fecha.includes('/')) {
        const partes = fecha.split('/');
        if (partes.length === 3) {
            return partes[2] + partes[1] + partes[0];
        }
    }
    return fecha;
}

// Formatear número con 2 decimales
function formatearDecimal(num) {
    return parseFloat(num || 0).toFixed(2);
}

// Descargar archivo TXT
function descargarArchivoTxt(nombreArchivo, contenido) {
    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log('✅ Archivo descargado:', nombreArchivo);
}

// ========== GENERAR CONSTANCIA AL GENERAR REGISTRO ==========

// Función para generar constancia (llamada después de generar registro)
function generarConstanciaRecepcion(tipo) {
    const ruc = obtenerDatosUsuario().ruc;
    const razonSocial = obtenerDatosUsuario().razonSocial;
    const ahora = new Date();
    const fechaHora = ahora.toLocaleDateString('es-PE') + ' ' + ahora.toLocaleTimeString('es-PE');
    
    // Normalizar período (puede venir como "202512" o "2025-12")
    const periodoNormalizado = periodoActual.replace('-', '');
    const anio = periodoNormalizado.substring(0, 4);
    const mes = periodoNormalizado.substring(4, 6);
    
    const correlativo = anio + mes + '200000001';
    const nroOperacion = anio + mes + ahora.getDate().toString().padStart(2, '0') + String(Math.floor(Math.random() * 10000)).padStart(8, '0');
    
    // Calcular totales según tipo
    let totales = {};
    let cantidadRegistros = 0;
    
    // Buscar datos en ambos formatos de período
    const datosVentas = DATOS_SIRE[periodoActual]?.propuestaVentas || DATOS_SIRE[periodoNormalizado]?.propuestaVentas || [];
    const datosCompras = DATOS_SIRE[periodoActual]?.propuestaCompras || DATOS_SIRE[periodoNormalizado]?.propuestaCompras || [];
    
    if (tipo === 'ventas') {
        const propuesta = datosVentas;
        cantidadRegistros = propuesta.length;
        
        totales = {
            exportacion: propuesta.reduce((sum, r) => sum + (parseFloat(r.exportacion) || 0), 0),
            baseImponible: propuesta.reduce((sum, r) => sum + (parseFloat(r.baseImponible) || 0), 0),
            descBI: propuesta.reduce((sum, r) => sum + (parseFloat(r.descBI) || 0), 0),
            igv: propuesta.reduce((sum, r) => sum + (parseFloat(r.igv) || 0), 0),
            descIGV: propuesta.reduce((sum, r) => sum + (parseFloat(r.descIgv) || 0), 0),
            exonerada: propuesta.reduce((sum, r) => sum + (parseFloat(r.exonerada) || 0), 0),
            inafecta: propuesta.reduce((sum, r) => sum + (parseFloat(r.inafecta) || 0), 0),
            isc: propuesta.reduce((sum, r) => sum + (parseFloat(r.isc) || 0), 0),
            biIvap: propuesta.reduce((sum, r) => sum + (parseFloat(r.biIvap) || 0), 0),
            ivap: propuesta.reduce((sum, r) => sum + (parseFloat(r.ivap) || 0), 0),
            icbper: propuesta.reduce((sum, r) => sum + (parseFloat(r.icbper) || 0), 0),
            otros: propuesta.reduce((sum, r) => sum + (parseFloat(r.otros) || 0), 0),
            total: propuesta.reduce((sum, r) => sum + (parseFloat(r.total) || 0), 0)
        };
        
        CONSTANCIAS_GENERADAS.ventas.push({
            periodo: periodoNormalizado,  // Guardar siempre sin guión: "202512"
            periodoDisplay: anio + '/' + mes,  // Display: "2025/12"
            correlativo: correlativo,
            nroOperacion: nroOperacion,
            ruc: ruc,
            razonSocial: razonSocial,
            fechaGeneracion: ahora.toLocaleDateString('es-PE'),
            fechaHora: fechaHora,
            cantidadRegistros: cantidadRegistros,
            totales: totales
        });
        
    } else if (tipo === 'compras') {
        const propuesta = datosCompras;
        cantidadRegistros = propuesta.length;
        
        totales = {
            baseImponible: propuesta.reduce((sum, r) => sum + (parseFloat(r.baseImponible) || 0), 0),
            igv: propuesta.reduce((sum, r) => sum + (parseFloat(r.igv) || 0), 0),
            noGravado: propuesta.reduce((sum, r) => sum + (parseFloat(r.noGravado) || 0), 0),
            isc: propuesta.reduce((sum, r) => sum + (parseFloat(r.isc) || 0), 0),
            icbper: propuesta.reduce((sum, r) => sum + (parseFloat(r.icbper) || 0), 0),
            otros: propuesta.reduce((sum, r) => sum + (parseFloat(r.otrosTributos) || 0), 0),
            total: propuesta.reduce((sum, r) => sum + (parseFloat(r.total) || 0), 0)
        };
        
        CONSTANCIAS_GENERADAS.compras.push({
            periodo: periodoNormalizado,  // Guardar siempre sin guión: "202512"
            periodoDisplay: anio + '/' + mes,  // Display: "2025/12"
            correlativo: correlativo,
            nroOperacion: nroOperacion,
            ruc: ruc,
            razonSocial: razonSocial,
            fechaGeneracion: ahora.toLocaleDateString('es-PE'),
            fechaHora: fechaHora,
            cantidadRegistros: cantidadRegistros,
            totales: totales
        });
    }
    
    // Guardar constancias en sessionStorage
    guardarConstanciasEnStorage();
    
    console.log(`✅ Constancia de ${tipo} generada para período ${periodoNormalizado}`);
}

// ========== ACTUALIZAR ESTADO A PRESENTADO ==========

// Función para marcar período como presentado
function marcarPeriodoPresentado(periodo) {
    // Normalizar período (puede venir como "202512" o "2025-12")
    const periodoNormalizado = periodo.replace('-', '');
    const mes = periodoNormalizado.substring(4, 6);
    const meses = {
        '01': 'ENE', '02': 'FEB', '03': 'MAR', '04': 'ABR',
        '05': 'MAY', '06': 'JUN', '07': 'JUL', '08': 'AGO',
        '09': 'SEP', '10': 'OCT', '11': 'NOV', '12': 'DIC'
    };
    const nombreMes = meses[mes] || mes;
    
    console.log(`Marcando período como presentado: ${periodoNormalizado}, mes: ${mes}, nombre: ${nombreMes}`);
    
    // Actualizar selector de período en ventas
    const selectMesVentas = document.getElementById('periodoMes');
    if (selectMesVentas) {
        const option = selectMesVentas.querySelector(`option[value="${mes}"]`);
        if (option) {
            option.textContent = nombreMes + '-Presentado';
            option.dataset.estado = 'presentado';
            console.log(`✅ Selector ventas actualizado: ${option.textContent}`);
        } else {
            console.log(`⚠️ No se encontró option con value="${mes}" en ventas`);
        }
    }
    
    // Actualizar selector de período en compras
    const selectMesCompras = document.getElementById('periodoMesCompras');
    if (selectMesCompras) {
        const option = selectMesCompras.querySelector(`option[value="${mes}"]`);
        if (option) {
            option.textContent = nombreMes + '-Presentado';
            option.dataset.estado = 'presentado';
            console.log(`✅ Selector compras actualizado: ${option.textContent}`);
        } else {
            console.log(`⚠️ No se encontró option con value="${mes}" en compras`);
        }
    }
    
    // Guardar en sessionStorage para persistir (guardar normalizado)
    let periodosPresentados = JSON.parse(sessionStorage.getItem('sire_periodos_presentados') || '[]');
    if (!periodosPresentados.includes(periodoNormalizado)) {
        periodosPresentados.push(periodoNormalizado);
        sessionStorage.setItem('sire_periodos_presentados', JSON.stringify(periodosPresentados));
    }
    
    console.log(`✅ Período ${periodoNormalizado} marcado como PRESENTADO`);
}

// Restaurar períodos presentados al cargar la página
function restaurarPeriodosPresentados() {
    const periodosPresentados = JSON.parse(sessionStorage.getItem('sire_periodos_presentados') || '[]');
    console.log('Restaurando períodos presentados:', periodosPresentados);
    
    periodosPresentados.forEach(periodo => {
        // Normalizar período
        const periodoNormalizado = periodo.replace('-', '');
        const mes = periodoNormalizado.substring(4, 6);
        const meses = {
            '01': 'ENE', '02': 'FEB', '03': 'MAR', '04': 'ABR',
            '05': 'MAY', '06': 'JUN', '07': 'JUL', '08': 'AGO',
            '09': 'SEP', '10': 'OCT', '11': 'NOV', '12': 'DIC'
        };
        const nombreMes = meses[mes] || mes;
        
        // Actualizar ventas
        const selectMesVentas = document.getElementById('periodoMes');
        if (selectMesVentas) {
            const option = selectMesVentas.querySelector(`option[value="${mes}"]`);
            if (option && !option.textContent.includes('Presentado')) {
                option.textContent = nombreMes + '-Presentado';
                option.dataset.estado = 'presentado';
            }
        }
        
        // Actualizar compras
        const selectMesCompras = document.getElementById('periodoMesCompras');
        if (selectMesCompras) {
            const option = selectMesCompras.querySelector(`option[value="${mes}"]`);
            if (option && !option.textContent.includes('Presentado')) {
                option.textContent = nombreMes + '-Presentado';
                option.dataset.estado = 'presentado';
            }
        }
    });
}
// ========== NO DOMICILIADOS ==========

// Variable para almacenar datos de No Domiciliados
var DATOS_NO_DOMICILIADOS = [];

// Cambiar subtab en Preliminar Compras
function cambiarSubtabPreliminarCompras(btn, subtab) {
    // Desactivar todos los botones
    document.querySelectorAll('.subtab-prelim-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Ocultar todos los contenidos
    document.querySelectorAll('.subtab-prelim-content').forEach(c => c.classList.remove('active'));
    
    // Mostrar el contenido seleccionado
    const contenido = document.getElementById('subtab-' + subtab + '-compras');
    if (contenido) {
        contenido.classList.add('active');
    }
}

// Toggle filtros No Domiciliados
function toggleFiltrosNoDomiciliados() {
    console.log('Toggle filtros No Domiciliados');
}

// Toggle filtros Preliminar Compras
function toggleFiltrosPreliminarCompras() {
    console.log('Toggle filtros Preliminar Compras');
}

// Abrir modal importar No Domiciliados
function abrirModalImportarNoDomiciliados() {
    document.getElementById('nombreArchivoND').value = '';
    document.getElementById('inputArchivoND').value = '';
    document.getElementById('modalImportarNoDomiciliados').classList.add('active');
}

// Seleccionar archivo No Domiciliados
function seleccionarArchivoNoDomiciliados(input) {
    if (input.files && input.files[0]) {
        document.getElementById('nombreArchivoND').value = input.files[0].name;
    }
}

// Cargar archivo No Domiciliados
async function cargarArchivoNoDomiciliados() {
    const input = document.getElementById('inputArchivoND');
    if (!input.files || !input.files[0]) {
        mostrarNotificacion('Por favor seleccione un archivo', 'warning');
        return;
    }
    
    const file = input.files[0];
    
    try {
        // Cargar JSZip si no está disponible
        if (!window.JSZip) await cargarJSZip();
        
        let contenido = '';
        let nombreArchivo = file.name;
        
        if (file.name.toLowerCase().endsWith('.zip')) {
            const arrayBuffer = await file.arrayBuffer();
            const zip = await JSZip.loadAsync(arrayBuffer);
            const archivos = Object.keys(zip.files);
            const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
            
            if (!archivoTxt) {
                mostrarNotificacion('No se encontró archivo TXT en el ZIP', 'error');
                return;
            }
            nombreArchivo = archivoTxt;
            contenido = await zip.files[archivoTxt].async('string');
        } else {
            contenido = await file.text();
        }
        
        // Validar nombre del archivo según formato SUNAT
        // Formato: LE{RUC11}{AAAA}{MM}00080500{OO}{OP}{MC}2.txt
        const validacion = validarNombreArchivoAnexo9(nombreArchivo);
        if (!validacion.valido) {
            console.warn('⚠️ Nombre de archivo no cumple formato SUNAT:', validacion.mensaje);
            // No bloqueamos, solo advertimos
        } else {
            console.log('✅ Nombre de archivo válido:', nombreArchivo);
        }
        
        // Parsear archivo Anexo 9 (45 campos según RS 040-2022/SUNAT)
        const registros = parsearArchivoAnexo9NoDomiciliados(contenido);
        
        if (registros.length === 0) {
            mostrarNotificacion('El archivo no contiene registros válidos', 'error');
            return;
        }
        
        // Generar ticket
        const ticket = generarNumeroTicket();
        cerrarModal('modalImportarNoDomiciliados');
        
        // Cargar datos
        DATOS_NO_DOMICILIADOS = registros;
        
        // Mostrar mensaje de éxito
        mostrarMensajeImportar(
            `Estimado Contribuyente, nos encontramos procesando su archivo. El número de ticket generado es <strong>${ticket}</strong>.`,
            `<strong>${registros.length}</strong> registros de No Domiciliados procesados exitosamente.`
        );
        
        // Mostrar datos en tabla
        cargarTablaNoDomiciliados();
        
        // Mostrar sección de registrar
        document.getElementById('seccionRegistrarNoDomiciliados').style.display = 'block';
        
        console.log('✅ Anexo 9 importado:', registros.length, 'registros');
        
    } catch (error) {
        console.error('Error procesando archivo:', error);
        mostrarNotificacion('Error: ' + error.message, 'error');
    }
}

/**
 * Valida el nombre del archivo según formato SUNAT para Anexo 9
 * Formato: LE{RUC11}{AAAA}{MM}00080500{OO}{OP}{MC}2.txt
 * Ejemplo: LE20537211092202512000805000011112.txt
 */
function validarNombreArchivoAnexo9(nombre) {
    // Quitar extensión y path si existe
    const nombreBase = nombre.replace(/\.[^/.]+$/, '').split('/').pop().split('\\').pop();
    
    // Regex para validar formato SUNAT
    // LE + RUC(11) + AÑO(4) + MES(2) + DIA(2) + LIBRO(6) + OPORTUNIDAD(2) + OPERACIONES(1) + CONTENIDO(1) + MONEDA(1) + SIRE(1)
    const regex = /^LE(\d{11})(\d{4})(\d{2})(\d{2})(080500)(\d{2})(\d)(\d)(\d)(\d)$/;
    const match = nombreBase.match(regex);
    
    if (!match) {
        return {
            valido: false,
            mensaje: 'El nombre no cumple con el formato LE{RUC}{AAAAMM}00080500{OO}{OP}{MC}2'
        };
    }
    
    const [, ruc, año, mes, dia, libro, oportunidad, operaciones, contenido, moneda, sire] = match;
    
    // Validaciones adicionales
    if (parseInt(mes) < 1 || parseInt(mes) > 12) {
        return { valido: false, mensaje: 'Mes inválido: ' + mes };
    }
    
    if (dia !== '00') {
        return { valido: false, mensaje: 'El día debe ser 00 para libro 8.5' };
    }
    
    if (libro !== '080500') {
        return { valido: false, mensaje: 'Código de libro debe ser 080500 (Libro 8.5)' };
    }
    
    return {
        valido: true,
        datos: {
            ruc,
            año,
            mes,
            libro,
            oportunidad,
            operaciones,
            contenido,
            moneda,
            sire
        }
    };
}

/**
 * Parsear archivo TXT Anexo 9 - No Domiciliados
 * 45 campos según RS 040-2022/SUNAT (Estructura 8.5)
 * Campos 1-35 son datos principales, 36-45 son CLU (libre utilización)
 */
/**
 * Parsear archivo TXT Anexo 9 - No Domiciliados
 * 45 campos según RS 040-2022/SUNAT (Estructura 8.5)
 * Campos 1-35 son datos principales, 36-45 son CLU (libre utilización)
 */
function parsearArchivoAnexo9NoDomiciliados(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    console.log('📂 Parseando Anexo 9 No Domiciliados, líneas:', lineas.length);
    
    lineas.forEach((linea, index) => {
        linea = linea.trim();
        if (!linea) return;
        
        const campos = linea.split('|');
        
        // Anexo 9 tiene hasta 45 campos, mínimo 9 requeridos
        if (campos.length >= 9) {
            const registro = {
                // Campos obligatorios básicos (1-9)
                periodo: campos[0] || '',                              // 1. Periodo AAAAMM
                carSunat: campos[1] || '',                             // 2. CAR SUNAT (vacío al importar)
                fechaEmision: campos[2] || '',                         // 3. Fecha emisión DD/MM/AAAA
                tipoCPDoc: campos[3] || '91',                          // 4. Tipo CP (91, 97, 98, 00)
                serieCP: campos[4] || '',                              // 5. Serie
                nroCPDoc: campos[5] || '',                             // 6. Número
                valAdquisiciones: parseFloat(campos[6]) || 0,          // 7. Valor adquisiciones
                otros: parseFloat(campos[7]) || 0,                     // 8. Otros conceptos
                totalCP: parseFloat(campos[8]) || 0,                   // 9. Total CP
                
                // Campos crédito fiscal (10-14)
                tipoCPCF: campos[9] || '',                             // 10. Tipo CP crédito fiscal
                serieCPCF: campos[10] || '',                           // 11. Serie CP CF
                añoDamDsi: campos[11] || '',                           // 12. Año DAM/DSI
                nroCPDocCF: campos[12] || '',                          // 13. Nro CP CF
                montoRetIGV: parseFloat(campos[13]) || 0,              // 14. Monto retención IGV
                
                // Campos moneda y cambio (15-16)
                moneda: campos[14] || 'USD',                           // 15. Moneda (USD, EUR, etc.)
                tipoCambio: campos[15] || '',                          // 16. Tipo de cambio
                
                // Datos del sujeto no domiciliado (17-20)
                pais: campos[16] || '',                                // 17. País (código 4 dígitos)
                razonSocial: campos[17] || '',                         // 18. Razón social
                domicilio: campos[18] || '',                           // 19. Domicilio extranjero
                idSujeto: campos[19] || '',                            // 20. ID del sujeto
                
                // Datos del beneficiario efectivo (21-24)
                idBeneficiario: campos[20] || '',                      // 21. ID beneficiario
                razonSocialBenef: campos[21] || '',                    // 22. Razón social beneficiario
                paisBeneficiario: campos[22] || '',                    // 23. País beneficiario
                vinculo: campos[23] || '',                             // 24. Vínculo
                
                // Datos de renta e impuesto (25-29)
                rentaBruta: parseFloat(campos[24]) || 0,               // 25. Renta bruta
                deduccion: parseFloat(campos[25]) || 0,                // 26. Deducción/costo
                rentaNeta: parseFloat(campos[26]) || 0,                // 27. Renta neta
                tasa: parseFloat(campos[27]) || 0,                     // 28. Tasa retención
                impuestoRetenido: parseFloat(campos[28]) || 0,         // 29. Impuesto retenido
                
                // Datos adicionales (30-35)
                convenio: campos[29] || '',                            // 30. Convenio doble imposición
                exoneracion: campos[30] || '',                         // 31. Exoneración
                tipoRenta: campos[31] || '',                           // 32. Tipo de renta
                modalidadServicio: campos[32] || '',                   // 33. Modalidad servicio
                art76: campos[33] || '',                               // 34. Art. 76 LIR
                carOrig: campos[34] || '',                             // 35. CAR origen (ajustes)
                
                // CLU - Campos libre utilización (36-45)
                clu1: campos[35] || '',
                clu2: campos[36] || '',
                clu3: campos[37] || '',
                clu4: campos[38] || '',
                clu5: campos[39] || '',
                clu6: campos[40] || '',
                clu7: campos[41] || '',
                clu8: campos[42] || '',
                clu9: campos[43] || '',
                clu10: campos[44] || ''
            };
            
            // Calcular impuesto si no viene
            if (registro.impuestoRetenido === 0 && registro.rentaNeta > 0 && registro.tasa > 0) {
                registro.impuestoRetenido = registro.rentaNeta * registro.tasa / 100;
            }
            
            registros.push(registro);
            
            console.log(`  Línea ${index + 1}: ${registro.razonSocial || registro.nroCPDoc} - ${registro.moneda} ${registro.totalCP}`);
        }
    });
    
    console.log('✅ Registros Anexo 9 parseados:', registros.length);
    return registros;
}

// Generar número de ticket
function generarNumeroTicket() {
    const fecha = new Date();
    const año = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 100000000)).padStart(8, '0');
    return año + mes + random;
}

// Aceptar ticket generado
function aceptarTicketGenerado() {
    cerrarModal('modalTicketGenerado');
    
    // Simular datos de No Domiciliados con todos los campos del Anexo 9
    DATOS_NO_DOMICILIADOS = [
        {
            periodo: '202512',
            carSunat: '',
            fechaEmision: '05/12/2025',
            tipoCPDoc: '91',
            serieCP: '001',
            nroCPDoc: 'INV-2025-001',
            valAdquisiciones: 5000.00,
            otros: 0.00,
            totalCP: 5000.00,
            tipoCPCF: '50',
            serieCPCF: '118',
            año: '2025',
            nroCPDocCF: '246958',
            montoRet: 0.00,
            moneda: 'USD',
            tipoCambio: '3.750',
            pais: '0840',  // USA
            razonSocial: 'AMAZON WEB SERVICES INC',
            domicilio: '410 TERRY AVENUE NORTH, SEATTLE, WA 98109',
            idSujeto: '91-1646860',
            idBeneficiario: '',
            razonSocialBenef: '',
            paisBeneficiario: '',
            vinculo: '',
            rentaBruta: 5000.00,
            deduccion: 0.00,
            rentaNeta: 5000.00,
            tasa: 30,
            impuestoRetenido: 1500.00,
            convenio: '00',
            exoneracion: '',
            tipoRenta: '18',
            modalidadServicio: '1',
            art76: ''
        },
        {
            periodo: '202512',
            carSunat: '',
            fechaEmision: '10/12/2025',
            tipoCPDoc: '91',
            serieCP: '001',
            nroCPDoc: 'INV-DEC-2025',
            valAdquisiciones: 2500.00,
            otros: 0.00,
            totalCP: 2500.00,
            tipoCPCF: '50',
            serieCPCF: '118',
            año: '2025',
            nroCPDocCF: '247001',
            montoRet: 0.00,
            moneda: 'USD',
            tipoCambio: '3.755',
            pais: '0372',  // Irlanda
            razonSocial: 'GOOGLE IRELAND LIMITED',
            domicilio: 'GORDON HOUSE, BARROW STREET, DUBLIN 4',
            idSujeto: 'IE6388047V',
            idBeneficiario: '',
            razonSocialBenef: '',
            paisBeneficiario: '',
            vinculo: '',
            rentaBruta: 2500.00,
            deduccion: 0.00,
            rentaNeta: 2500.00,
            tasa: 30,
            impuestoRetenido: 750.00,
            convenio: '00',
            exoneracion: '',
            tipoRenta: '18',
            modalidadServicio: '1',
            art76: ''
        },
        {
            periodo: '202512',
            carSunat: '',
            fechaEmision: '15/12/2025',
            tipoCPDoc: '91',
            serieCP: '001',
            nroCPDoc: 'MS-INV-123456',
            valAdquisiciones: 3200.00,
            otros: 0.00,
            totalCP: 3200.00,
            tipoCPCF: '50',
            serieCPCF: '118',
            año: '2025',
            nroCPDocCF: '247050',
            montoRet: 0.00,
            moneda: 'USD',
            tipoCambio: '3.760',
            pais: '0840',  // USA
            razonSocial: 'MICROSOFT CORPORATION',
            domicilio: 'ONE MICROSOFT WAY, REDMOND, WA 98052-6399',
            idSujeto: '91-1144442',
            idBeneficiario: '',
            razonSocialBenef: '',
            paisBeneficiario: '',
            vinculo: '',
            rentaBruta: 3200.00,
            deduccion: 0.00,
            rentaNeta: 3200.00,
            tasa: 30,
            impuestoRetenido: 960.00,
            convenio: '00',
            exoneracion: '',
            tipoRenta: '18',
            modalidadServicio: '1',
            art76: ''
        }
    ];
    
    // Mostrar datos en tabla
    cargarTablaNoDomiciliados();
    
    // Mostrar sección de registrar
    document.getElementById('seccionRegistrarNoDomiciliados').style.display = 'block';
}

// Cargar tabla de No Domiciliados
function cargarTablaNoDomiciliados() {
    const tbody = document.getElementById('tbodyNoDomiciliados');
    const tfoot = document.getElementById('tfootNoDomiciliados');
    
    if (DATOS_NO_DOMICILIADOS.length === 0) {
        tbody.innerHTML = '<tr><td colspan="45" class="text-center">Ningún registro encontrado</td></tr>';
        if (tfoot) tfoot.style.display = 'none';
        return;
    }
    
    let html = '';
    let totales = {
        valAdq: 0,
        otros: 0,
        totalCP: 0,
        montoRetIGV: 0,
        rtaBruta: 0,
        deduccion: 0,
        rtaNeta: 0,
        imptoRet: 0
    };
    
    // Mapa de códigos de país (Tabla 35 SUNAT)
    const paises = {
        '0840': 'USA',
        '0372': 'IRL',
        '0276': 'DEU',
        '0826': 'GBR',
        '0156': 'CHN',
        '0392': 'JPN',
        '0724': 'ESP',
        '9845': 'URY',
        '0484': 'MEX',
        '0076': 'BRA',
        '0152': 'CHL'
    };
    
    DATOS_NO_DOMICILIADOS.forEach((reg, index) => {
        // Acumular totales
        totales.valAdq += parseFloat(reg.valAdquisiciones) || 0;
        totales.otros += parseFloat(reg.otros) || 0;
        totales.totalCP += parseFloat(reg.totalCP) || 0;
        totales.montoRetIGV += parseFloat(reg.montoRetIGV) || 0;
        totales.rtaBruta += parseFloat(reg.rentaBruta) || 0;
        totales.deduccion += parseFloat(reg.deduccion) || 0;
        totales.rtaNeta += parseFloat(reg.rentaNeta) || 0;
        totales.imptoRet += parseFloat(reg.impuestoRetenido) || 0;
        
        const paisCodigo = reg.pais || '';
        const paisNombre = paises[paisCodigo] || paisCodigo;
        const paisBenefCodigo = reg.paisBeneficiario || '';
        const paisBenefNombre = paises[paisBenefCodigo] || paisBenefCodigo;
        
        html += `
            <tr class="row-nd" data-index="${index}">
                <td class="col-check"><input type="checkbox" class="check-nd" data-index="${index}"></td>
                <td class="col-inc"></td>
                <!-- Datos del CP (3-9) -->
                <td>${reg.fechaEmision || ''}</td>
                <td>${reg.tipoCPDoc || ''}</td>
                <td>${reg.serieCP || ''}</td>
                <td>${reg.nroCPDoc || ''}</td>
                <td class="text-right">${formatearNumero(reg.valAdquisiciones)}</td>
                <td class="text-right">${formatearNumero(reg.otros)}</td>
                <td class="text-right">${formatearNumero(reg.totalCP)}</td>
                <!-- Crédito Fiscal (10-14) -->
                <td>${reg.tipoCPCF || ''}</td>
                <td>${reg.serieCPCF || ''}</td>
                <td>${reg.añoDamDsi || reg.año || ''}</td>
                <td>${reg.nroCPDocCF || ''}</td>
                <td class="text-right">${formatearNumero(reg.montoRetIGV || reg.montoRet)}</td>
                <!-- Moneda (15-16) -->
                <td>${reg.moneda || ''}</td>
                <td>${reg.tipoCambio || ''}</td>
                <!-- Sujeto No Domiciliado (17-20) -->
                <td title="${paisCodigo}">${paisNombre}</td>
                <td title="${reg.razonSocial || ''}">${(reg.razonSocial || '').substring(0, 30)}${(reg.razonSocial || '').length > 30 ? '...' : ''}</td>
                <td title="${reg.domicilio || ''}">${(reg.domicilio || '').substring(0, 25)}${(reg.domicilio || '').length > 25 ? '...' : ''}</td>
                <td>${reg.idSujeto || ''}</td>
                <!-- Beneficiario Efectivo (21-24) -->
                <td>${reg.idBeneficiario || ''}</td>
                <td title="${reg.razonSocialBenef || ''}">${(reg.razonSocialBenef || '').substring(0, 20)}${(reg.razonSocialBenef || '').length > 20 ? '...' : ''}</td>
                <td>${paisBenefNombre}</td>
                <td>${reg.vinculo || ''}</td>
                <!-- Renta e Impuesto (25-29) -->
                <td class="text-right">${formatearNumero(reg.rentaBruta)}</td>
                <td class="text-right">${formatearNumero(reg.deduccion)}</td>
                <td class="text-right">${formatearNumero(reg.rentaNeta)}</td>
                <td class="text-right">${reg.tasa || ''}</td>
                <td class="text-right">${formatearNumero(reg.impuestoRetenido)}</td>
                <!-- Datos Adicionales (30-35) -->
                <td>${reg.convenio || ''}</td>
                <td>${reg.exoneracion || ''}</td>
                <td>${reg.tipoRenta || ''}</td>
                <td>${reg.modalidadServicio || ''}</td>
                <td>${reg.art76 || ''}</td>
                <td>${reg.carOrig || ''}</td>
                <!-- CLU (36-45) -->
                <td>${reg.clu1 || ''}</td>
                <td>${reg.clu2 || ''}</td>
                <td>${reg.clu3 || ''}</td>
                <td>${reg.clu4 || ''}</td>
                <td>${reg.clu5 || ''}</td>
                <td>${reg.clu6 || ''}</td>
                <td>${reg.clu7 || ''}</td>
                <td>${reg.clu8 || ''}</td>
                <td>${reg.clu9 || ''}</td>
                <td>${reg.clu10 || ''}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    // Actualizar totales en el footer
    const actualizarTotal = (id, valor) => {
        const elem = document.getElementById(id);
        if (elem) elem.textContent = formatearNumero(valor);
    };
    
    actualizarTotal('totalValAdqND', totales.valAdq);
    actualizarTotal('totalOtrosND', totales.otros);
    actualizarTotal('totalCPND', totales.totalCP);
    actualizarTotal('totalRtaBrutaND', totales.rtaBruta);
    actualizarTotal('totalDeducND', totales.deduccion);
    actualizarTotal('totalRtaNetaND', totales.rtaNeta);
    actualizarTotal('totalImptoRetND', totales.imptoRet);
    
    if (tfoot) tfoot.style.display = 'table-footer-group';
    
    // Actualizar paginación
    const paginacionInfo = document.getElementById('paginacionInfoNoDomiciliados');
    if (paginacionInfo) {
        paginacionInfo.textContent = `Mostrando del 1 al ${DATOS_NO_DOMICILIADOS.length} de un total de ${DATOS_NO_DOMICILIADOS.length} registros`;
    }
    
    console.log('📋 Tabla No Domiciliados cargada:', DATOS_NO_DOMICILIADOS.length, 'registros');
}

// Toggle checkboxes No Domiciliados
function toggleAllCheckboxesNoDomiciliados(checkbox) {
    document.querySelectorAll('.check-nd').forEach(cb => cb.checked = checkbox.checked);
}

// Eliminar seleccionados No Domiciliados
function eliminarSeleccionadosNoDomiciliados() {
    const checkboxes = document.querySelectorAll('.check-nd:checked');
    if (checkboxes.length === 0) {
        mostrarNotificacion('Seleccione al menos un registro para eliminar', 'warning');
        return;
    }
    
    if (confirm(`¿Está seguro de eliminar ${checkboxes.length} registro(s)?`)) {
        const indices = Array.from(checkboxes).map(cb => parseInt(cb.dataset.index)).sort((a, b) => b - a);
        indices.forEach(i => DATOS_NO_DOMICILIADOS.splice(i, 1));
        cargarTablaNoDomiciliados();
    }
}

// Registrar preliminar No Domiciliados
function registrarPreliminarNoDomiciliados() {
    if (DATOS_NO_DOMICILIADOS.length === 0) {
        mostrarNotificacion('No hay registros para registrar', 'warning');
        return;
    }
    document.getElementById('modalConfirmacionRegistrarND').classList.add('active');
}

// Confirmar registrar preliminar ND
function confirmarRegistrarPreliminarND() {
    cerrarModal('modalConfirmacionRegistrarND');
    
    mostrarNotificacion('No Domiciliados registrado', 'success');
    
    // Limpiar datos
    DATOS_NO_DOMICILIADOS = [];
    cargarTablaNoDomiciliados();
    document.getElementById('seccionRegistrarNoDomiciliados').style.display = 'none';
}

// Eliminar todo No Domiciliados
function eliminarTodoNoDomiciliados() {
    if (DATOS_NO_DOMICILIADOS.length === 0) {
        mostrarNotificacion('No hay registros para eliminar', 'warning');
        return;
    }
    
    if (confirm('¿Está seguro de eliminar todos los registros de No Domiciliados?')) {
        DATOS_NO_DOMICILIADOS = [];
        cargarTablaNoDomiciliados();
        document.getElementById('seccionRegistrarNoDomiciliados').style.display = 'none';
    }
}

// ========== DETALLE PRELIMINAR ==========

// Ver detalle preliminar RCE
function verDetallePreliminarRCE() {
    const preliminar = DATOS_SIRE[periodoActual]?.preliminarCompras || [];
    
    document.getElementById('detallePeriodoRCE').textContent = periodoActual;
    
    const tbody = document.getElementById('tbodyDetallePreliminarRCE');
    let html = '';
    
    preliminar.forEach((reg, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${reg.fechaEmision || ''}</td>
                <td>${reg.tipoComprobante || ''}</td>
                <td>${reg.serie || ''}</td>
                <td>${reg.numero || ''}</td>
                <td>${reg.rucProveedor || ''}</td>
                <td>${reg.razonSocial || ''}</td>
                <td class="text-right">${formatearNumero(reg.baseImponible || 0)}</td>
                <td class="text-right">${formatearNumero(reg.igv || 0)}</td>
                <td class="text-right">${formatearNumero(reg.total || 0)}</td>
            </tr>
        `;
    });
    
    if (html === '') {
        html = '<tr><td colspan="10" class="text-center">No hay registros</td></tr>';
    }
    
    tbody.innerHTML = html;
    document.getElementById('modalDetallePreliminarRCE').classList.add('active');
}

// Ver detalle preliminar RVIE
function verDetallePreliminarRVIE() {
    const preliminar = DATOS_SIRE[periodoActual]?.preliminarVentas || [];
    
    document.getElementById('detallePeriodoRVIE').textContent = periodoActual;
    
    const tbody = document.getElementById('tbodyDetallePreliminarRVIE');
    let html = '';
    
    preliminar.forEach((reg, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${reg.fechaEmision || ''}</td>
                <td>${reg.tipoComprobante || ''}</td>
                <td>${reg.serie || ''}</td>
                <td>${reg.numero || ''}</td>
                <td>${reg.rucCliente || reg.dniCliente || ''}</td>
                <td>${reg.razonSocial || ''}</td>
                <td class="text-right">${formatearNumero(reg.baseImponible || 0)}</td>
                <td class="text-right">${formatearNumero(reg.igv || 0)}</td>
                <td class="text-right">${formatearNumero(reg.total || 0)}</td>
            </tr>
        `;
    });
    
    if (html === '') {
        html = '<tr><td colspan="10" class="text-center">No hay registros</td></tr>';
    }
    
    tbody.innerHTML = html;
    document.getElementById('modalDetallePreliminarRVIE').classList.add('active');
}

console.log('✅ Módulo No Domiciliados y Detalle Preliminar cargado');

// ========================================================================
// FUNCIONES DE IMPORTACIÓN ANEXO 8 - RCE (RS 040-2022/SUNAT)
// ========================================================================

// Mostrar/Ocultar submenu de importar
function mostrarSubmenuImportar() {
    const submenu = document.getElementById('submenuImportarCompras');
    if (submenu) submenu.classList.add('show');
}

function ocultarSubmenuImportar() {
    setTimeout(() => {
        const submenu = document.getElementById('submenuImportarCompras');
        if (submenu && !submenu.matches(':hover')) {
            submenu.classList.remove('show');
        }
    }, 100);
}

// ========== MODAL 1: IMPORTAR NUEVOS COMPROBANTES DE PAGO ==========
function abrirModalImportarNuevosCP() {
    cerrarMenuComplementarCompras();
    document.getElementById('nombreArchivoNuevosCP').value = '';
    document.getElementById('inputArchivoNuevosCP').value = '';
    document.getElementById('modalImportarNuevosCP').classList.add('active');
}

function seleccionarArchivoNuevosCP(input) {
    if (input.files.length > 0) {
        document.getElementById('nombreArchivoNuevosCP').value = input.files[0].name;
    }
}

async function cargarArchivoNuevosCP() {
    const input = document.getElementById('inputArchivoNuevosCP');
    if (!input.files.length) {
        mostrarMensajeImportar('Por favor seleccione un archivo ZIP', '');
        return;
    }
    
    const archivo = input.files[0];
    if (!archivo.name.toLowerCase().endsWith('.zip')) {
        mostrarMensajeImportar('El archivo debe estar en formato ZIP (comprimido)', '');
        return;
    }
    
    try {
        if (!window.JSZip) await cargarJSZip();
        
        const arrayBuffer = await archivo.arrayBuffer();
        const zip = await JSZip.loadAsync(arrayBuffer);
        const archivos = Object.keys(zip.files);
        const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
        
        if (!archivoTxt) {
            mostrarMensajeImportar('No se encontró un archivo TXT dentro del ZIP', '');
            return;
        }
        
        // Validar nombre del archivo (RRRRRRRRRRR-CP-AAAAMM-NN.txt)
        const nombreEsperado = /^\d{11}-CP-\d{6}-\d{2}\.txt$/i;
        const nombreArchivo = archivoTxt.split('/').pop();
        
        const contenido = await zip.files[archivoTxt].async('string');
        const registros = parsearArchivoAnexo8CP(contenido);
        
        if (registros.length === 0) {
            mostrarMensajeImportar('El archivo no contiene registros válidos', '');
            return;
        }
        
        const ticketNumero = generarNumeroTicket();
        cerrarModal('modalImportarNuevosCP');
        
        mostrarMensajeImportar(
            `Estimado Contribuyente, nos encontramos procesando su archivo. El número de ticket generado es <strong>${ticketNumero}</strong>, para verificar el estado del ticket puede consultarlo a través de la sub opción <strong>Estado de Envío de Ticket RCE</strong> de la opción "Consultas y Descargas" de la pestaña "Información de Gestión".`,
            `<strong>${registros.length}</strong> comprobantes de pago procesados exitosamente.`
        );
        
        // Agregar registros a la propuesta de compras
        agregarComprobantesAPropuesta(registros);
        
    } catch (error) {
        console.error('Error procesando archivo:', error);
        mostrarMensajeImportar('Error al procesar el archivo: ' + error.message, '');
    }
}

// Parsear archivo TXT Anexo 8 - Nuevos CP
function parsearArchivoAnexo8CP(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    lineas.forEach((linea, index) => {
        linea = linea.trim();
        if (!linea) return;
        
        const campos = linea.split('|');
        
        // Anexo 8 tiene 37+ campos
        if (campos.length >= 25) {
            const registro = {
                esManual: true,
                importado: true,
                tipoImportacion: 'NUEVOS_CP',
                rucGenerador: campos[0] || '',
                razonSocialGenerador: campos[1] || '',
                periodo: campos[2] || '',
                carSunat: campos[3] || '',
                fechaEmision: campos[4] || '',
                fechaVcto: campos[5] || '',
                tipoCp: campos[6] || '01',
                serie: campos[7] || '',
                anio: campos[8] || '',
                numero: campos[9] || '',
                nroFinal: campos[10] || '',
                tipoDocId: campos[11] || '6',
                ruc: campos[12] || '',
                razonSocial: campos[13] || '',
                baseImponible: parseFloat(campos[14]) || 0,
                igv: parseFloat(campos[15]) || 0,
                biGravadoDGNG: parseFloat(campos[16]) || 0,
                igvDGNG: parseFloat(campos[17]) || 0,
                biGravadoDNG: parseFloat(campos[18]) || 0,
                igvDNG: parseFloat(campos[19]) || 0,
                valorAdqNG: parseFloat(campos[20]) || 0,
                isc: parseFloat(campos[21]) || 0,
                icbper: parseFloat(campos[22]) || 0,
                otrosTributos: parseFloat(campos[23]) || 0,
                total: parseFloat(campos[24]) || 0,
                moneda: campos[25] || 'PEN',
                tipoCambio: campos[26] || '1.000',
                fechaDocMod: campos[27] || '',
                tipoCPMod: campos[28] || '',
                serieCPMod: campos[29] || '',
                codDam: campos[30] || '',
                nroCPMod: campos[31] || '',
                clasificBienes: campos[32] || '',
                idProyecto: campos[33] || '',
                estComp: '1'
            };
            
            // Generar CAR SUNAT si no viene
            if (!registro.carSunat) {
                registro.carSunat = generarCarSunatReal(registro.ruc, registro.tipoCp, registro.serie, registro.numero);
            }
            
            registros.push(registro);
        }
    });
    
    console.log('✅ Registros Anexo 8 (Nuevos CP) parseados:', registros.length);
    return registros;
}

// ========== MODAL 2: IMPORTAR DATOS COMPLEMENTARIOS ==========
function abrirModalImportarDatosComplementarios() {
    cerrarMenuComplementarCompras();
    document.getElementById('nombreArchivoDatosComp').value = '';
    document.getElementById('inputArchivoDatosComp').value = '';
    document.getElementById('modalImportarDatosComplementarios').classList.add('active');
}

function seleccionarArchivoDatosComp(input) {
    if (input.files.length > 0) {
        document.getElementById('nombreArchivoDatosComp').value = input.files[0].name;
    }
}

async function cargarArchivoDatosComp() {
    const input = document.getElementById('inputArchivoDatosComp');
    if (!input.files.length) {
        mostrarMensajeImportar('Por favor seleccione un archivo ZIP', '');
        return;
    }
    
    const archivo = input.files[0];
    if (!archivo.name.toLowerCase().endsWith('.zip')) {
        mostrarMensajeImportar('El archivo debe estar en formato ZIP (comprimido)', '');
        return;
    }
    
    try {
        if (!window.JSZip) await cargarJSZip();
        
        const arrayBuffer = await archivo.arrayBuffer();
        const zip = await JSZip.loadAsync(arrayBuffer);
        const archivos = Object.keys(zip.files);
        const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
        
        if (!archivoTxt) {
            mostrarMensajeImportar('No se encontró un archivo TXT dentro del ZIP', '');
            return;
        }
        
        const contenido = await zip.files[archivoTxt].async('string');
        const registros = parsearArchivoAnexo8DatosComp(contenido);
        
        if (registros.length === 0) {
            mostrarMensajeImportar('El archivo no contiene registros válidos', '');
            return;
        }
        
        const ticketNumero = generarNumeroTicket();
        cerrarModal('modalImportarDatosComplementarios');
        
        mostrarMensajeImportar(
            `Estimado Contribuyente, nos encontramos procesando su archivo. El número de ticket generado es <strong>${ticketNumero}</strong>, para verificar el estado del ticket puede consultarlo a través de la sub opción <strong>Estado de Envío de Ticket RCE</strong>.`,
            `<strong>${registros.length}</strong> comprobantes actualizados con datos complementarios.`
        );
        
        // Actualizar comprobantes existentes con datos complementarios
        actualizarDatosComplementarios(registros);
        
    } catch (error) {
        console.error('Error procesando archivo:', error);
        mostrarMensajeImportar('Error al procesar el archivo: ' + error.message, '');
    }
}

// Parsear archivo TXT Anexo 8 - Datos Complementarios (RCECOM)
function parsearArchivoAnexo8DatosComp(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    lineas.forEach((linea, index) => {
        linea = linea.trim();
        if (!linea) return;
        
        const campos = linea.split('|');
        
        // El archivo RCECOM tiene campos para modificar/reubicar información
        if (campos.length >= 4) {
            registros.push({
                carSunat: campos[3] || '',
                // Campos para modificar destino de crédito fiscal
                biGravadoDG: parseFloat(campos[14]) || null,
                igvDG: parseFloat(campos[15]) || null,
                biGravadoDGNG: parseFloat(campos[16]) || null,
                igvDGNG: parseFloat(campos[17]) || null,
                biGravadoDNG: parseFloat(campos[18]) || null,
                igvDNG: parseFloat(campos[19]) || null,
                // Otros campos modificables
                tipoCambio: campos[26] || null,
                clasificBienes: campos[32] || null
            });
        }
    });
    
    console.log('✅ Registros Anexo 8 (Datos Comp) parseados:', registros.length);
    return registros;
}

// ========== MODAL 3: INCLUIR/EXCLUIR COMPROBANTES ==========
function abrirModalIncluirExcluirCP() {
    cerrarMenuComplementarCompras();
    document.getElementById('nombreArchivoInclExcl').value = '';
    document.getElementById('inputArchivoInclExcl').value = '';
    document.getElementById('modalIncluirExcluirCP').classList.add('active');
}

function seleccionarArchivoInclExcl(input) {
    if (input.files.length > 0) {
        document.getElementById('nombreArchivoInclExcl').value = input.files[0].name;
    }
}

async function cargarArchivoInclExcl() {
    const input = document.getElementById('inputArchivoInclExcl');
    if (!input.files.length) {
        mostrarMensajeImportar('Por favor seleccione un archivo ZIP', '');
        return;
    }
    
    const archivo = input.files[0];
    if (!archivo.name.toLowerCase().endsWith('.zip')) {
        mostrarMensajeImportar('El archivo debe estar en formato ZIP (comprimido)', '');
        return;
    }
    
    try {
        if (!window.JSZip) await cargarJSZip();
        
        const arrayBuffer = await archivo.arrayBuffer();
        const zip = await JSZip.loadAsync(arrayBuffer);
        const archivos = Object.keys(zip.files);
        const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
        
        if (!archivoTxt) {
            mostrarMensajeImportar('No se encontró un archivo TXT dentro del ZIP', '');
            return;
        }
        
        const contenido = await zip.files[archivoTxt].async('string');
        const registros = parsearArchivoAnexo8InclExcl(contenido);
        
        if (registros.length === 0) {
            mostrarMensajeImportar('El archivo no contiene registros válidos', '');
            return;
        }
        
        const excluidos = registros.filter(r => r.accion === '1').length;
        const incluidos = registros.filter(r => r.accion === '2').length;
        
        const ticketNumero = generarNumeroTicket();
        cerrarModal('modalIncluirExcluirCP');
        
        mostrarMensajeImportar(
            `Estimado Contribuyente, nos encontramos procesando su archivo. El número de ticket generado es <strong>${ticketNumero}</strong>, para verificar el estado del ticket puede consultarlo a través de la sub opción <strong>Estado de Envío de Ticket RCE</strong>.`,
            `Procesados: <strong>${excluidos}</strong> comprobantes excluidos, <strong>${incluidos}</strong> comprobantes incluidos.`
        );
        
        // Procesar inclusiones/exclusiones
        procesarInclusionesExclusiones(registros);
        
    } catch (error) {
        console.error('Error procesando archivo:', error);
        mostrarMensajeImportar('Error al procesar el archivo: ' + error.message, '');
    }
}

// Parsear archivo TXT Anexo 8 - Incluir/Excluir (RCEINEX)
function parsearArchivoAnexo8InclExcl(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    lineas.forEach((linea, index) => {
        linea = linea.trim();
        if (!linea) return;
        
        const campos = linea.split('|');
        
        // El archivo RCEINEX tiene: CAR SUNAT en campo 4 (índice 3) y código de acción en campo 37 (índice 36)
        // Formato: |||CAR_SUNAT|||||||||||||||||||||||||||||||||INDICADOR|||||
        if (campos.length >= 37 && campos[3]) {
            const accion = campos[36]?.trim() || '';
            if (accion === '1' || accion === '2') {
                registros.push({
                    carSunat: campos[3],
                    accion: accion  // 1=Excluir, 2=Incluir
                });
            }
        }
    });
    
    console.log('✅ Registros Anexo 8 (Incl/Excl) parseados:', registros.length);
    return registros;
}

// ========== FUNCIONES AUXILIARES ==========

// Cerrar menú complementar compras
function cerrarMenuComplementarCompras() {
    const menu = document.getElementById('menuComplementarCompras');
    if (menu) menu.classList.remove('show');
}

// Agregar comprobantes a la propuesta
function agregarComprobantesAPropuesta(registros) {
    if (!DATOS_SIRE[periodoActual]) {
        DATOS_SIRE[periodoActual] = { propuestaCompras: [], compras: [] };
    }
    if (!DATOS_SIRE[periodoActual].propuestaCompras) {
        DATOS_SIRE[periodoActual].propuestaCompras = [];
    }
    
    registros.forEach(reg => {
        DATOS_SIRE[periodoActual].propuestaCompras.push(reg);
    });
    
    // Recargar tabla
    cargarPropuestaCompras();
    cargarDatosCompras();
}

// Actualizar datos complementarios de CP existentes
function actualizarDatosComplementarios(registros) {
    const propuesta = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
    let actualizados = 0;
    
    registros.forEach(mod => {
        // Buscar CP por CAR SUNAT (usar misma función que el simulador)
        const cpIndex = propuesta.findIndex(cp => {
            const carCP = cp.carSunat || generarCarSunatCompras(cp);
            return carCP === mod.carSunat;
        });
        
        if (cpIndex >= 0) {
            // Actualizar campos si vienen con valor
            if (mod.biGravadoDG !== null && mod.biGravadoDG !== 0) propuesta[cpIndex].baseImponible = mod.biGravadoDG;
            if (mod.igvDG !== null && mod.igvDG !== 0) propuesta[cpIndex].igv = mod.igvDG;
            if (mod.tipoCambio !== null) propuesta[cpIndex].tipoCambio = mod.tipoCambio;
            if (mod.clasificBienes !== null && mod.clasificBienes !== '') propuesta[cpIndex].clasificBienes = mod.clasificBienes;
            actualizados++;
            console.log('✅ Actualizado CP con CAR:', mod.carSunat);
        } else {
            console.log('❌ No encontrado CP con CAR:', mod.carSunat);
        }
    });
    
    console.log(`📊 Total actualizados: ${actualizados} de ${registros.length}`);
    
    // Recargar tabla
    cargarPropuestaCompras();
}

// Procesar inclusiones y exclusiones
function procesarInclusionesExclusiones(registros) {
    const propuesta = DATOS_SIRE[periodoActual]?.propuestaCompras || [];
    let excluidos = 0;
    let incluidos = 0;
    
    // Inicializar array de excluidos si no existe
    if (!DATOS_SIRE[periodoActual].comprobantesExcluidos) {
        DATOS_SIRE[periodoActual].comprobantesExcluidos = [];
    }
    
    registros.forEach(reg => {
        console.log('Procesando:', reg.carSunat, 'Acción:', reg.accion);
        
        if (reg.accion === '1') {
            // Excluir: mover de propuesta a excluidos
            const cpIndex = propuesta.findIndex(cp => {
                const carCP = cp.carSunat || generarCarSunatCompras(cp);
                return carCP === reg.carSunat;
            });
            
            if (cpIndex >= 0) {
                const cpExcluido = propuesta.splice(cpIndex, 1)[0];
                cpExcluido.excluido = true;
                DATOS_SIRE[periodoActual].comprobantesExcluidos.push(cpExcluido);
                excluidos++;
                console.log('✅ Excluido CP con CAR:', reg.carSunat);
            } else {
                console.log('❌ No encontrado para excluir:', reg.carSunat);
                // Debug: mostrar CAR disponibles
                console.log('CAR disponibles:', propuesta.slice(0,5).map(cp => generarCarSunatCompras(cp)));
            }
        } else if (reg.accion === '2') {
            // Incluir: mover de excluidos a propuesta
            const excluidos_arr = DATOS_SIRE[periodoActual].comprobantesExcluidos || [];
            const cpIndex = excluidos_arr.findIndex(cp => {
                const carCP = cp.carSunat || generarCarSunatCompras(cp);
                return carCP === reg.carSunat;
            });
            
            if (cpIndex >= 0) {
                const cpIncluido = excluidos_arr.splice(cpIndex, 1)[0];
                cpIncluido.excluido = false;
                DATOS_SIRE[periodoActual].propuestaCompras.push(cpIncluido);
                incluidos++;
                console.log('✅ Incluido CP con CAR:', reg.carSunat);
            } else {
                console.log('❌ No encontrado para incluir:', reg.carSunat);
            }
        }
    });
    
    console.log(`📊 Resumen: ${excluidos} excluidos, ${incluidos} incluidos`);
    
    // Recargar tabla
    cargarPropuestaCompras();
}

// Generar CAR SUNAT real según Tabla 7
function generarCarSunatReal(ruc, tipoCp, serie, numero) {
    // RUC: 11 dígitos (completar con ceros a la izquierda si es menor)
    const rucPadded = (ruc || '00000000000').toString().padStart(11, '0').slice(-11);
    
    // Tipo CP: 2 dígitos
    const tipoPadded = (tipoCp || '01').toString().padStart(2, '0');
    
    // Serie: 4 caracteres alfanuméricos
    const seriePadded = (serie || '0000').toString().padStart(4, '0').slice(-4);
    
    // Número: 10 dígitos
    const numeroPadded = (numero || '0000000000').toString().padStart(10, '0').slice(-10);
    
    return rucPadded + tipoPadded + seriePadded + numeroPadded;
}

console.log('✅ Módulo Anexo 8 - Importación RCE cargado');
// ========== FUNCIONES AJUSTES POSTERIORES (ANEXO 12/13) ==========

// Variables globales para ajustes
let DATOS_AP_SIRE = [];
let DATOS_AP_PER_ANT = [];
let tipoAjusteActual = 'sire'; // 'sire' o 'perAnt'

// Cambiar subtab en Preliminar Compras (extender función existente)
function cambiarSubtabPreliminarComprasExtendido(btn, subtab) {
    // Desactivar todos los botones
    document.querySelectorAll('.subtabs-preliminar .subtab-prelim-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Ocultar todos los contenidos
    document.querySelectorAll('#content-preliminar-compras .subtab-prelim-content').forEach(c => c.classList.remove('active'));
    
    // Mostrar el contenido seleccionado
    const contenido = document.getElementById(`subtab-${subtab}-compras`);
    if (contenido) contenido.classList.add('active');
}

// Cambiar tipo de ajuste AP SIRE
function cambiarTipoAjusteApSire() {
    const tipo = document.querySelector('input[name="tipoAjusteApSire"]:checked').value;
    console.log('Tipo ajuste AP SIRE:', tipo);
    // Recargar tabla según tipo
    cargarTablaApSire(tipo);
}

// Cambiar tipo de ajuste AP Per Ant
function cambiarTipoAjusteApPerAnt() {
    const tipo = document.querySelector('input[name="tipoAjusteApPerAnt"]:checked').value;
    console.log('Tipo ajuste AP Per Ant:', tipo);
    // Recargar tabla según tipo
    cargarTablaApPerAnt(tipo);
}

// ========== FUNCIONES AP SIRE ==========

// Abrir modal de carga de ajustes SIRE
function abrirModalCargaAjustesSire() {
    document.getElementById('modalConfirmImportarApSire').classList.add('active');
}

// Confirmar importar ajustes SIRE
function confirmarImportarAjustesSire() {
    cerrarModal('modalConfirmImportarApSire');
    document.getElementById('modalCargaAjustesSire').classList.add('active');
    
    // Limpiar input de archivo
    document.getElementById('inputArchivoApSire').value = '';
    document.getElementById('nombreArchivoApSire').value = '';
}

// Evento para mostrar nombre de archivo AP SIRE
document.addEventListener('DOMContentLoaded', function() {
    const inputApSire = document.getElementById('inputArchivoApSire');
    if (inputApSire) {
        inputApSire.addEventListener('change', function() {
            document.getElementById('nombreArchivoApSire').value = this.files[0]?.name || '';
        });
    }
    
    const inputApPerAnt = document.getElementById('inputArchivoApPerAnt');
    if (inputApPerAnt) {
        inputApPerAnt.addEventListener('change', function() {
            document.getElementById('nombreArchivoApPerAnt').value = this.files[0]?.name || '';
        });
    }
});

// Cargar archivo de ajustes SIRE
async function cargarArchivoAjustesSire() {
    const input = document.getElementById('inputArchivoApSire');
    if (!input.files || !input.files[0]) {
        mostrarNotificacion('Por favor seleccione un archivo', 'warning');
        return;
    }
    
    const file = input.files[0];
    
    try {
        if (!window.JSZip) await cargarJSZip();
        
        let contenido = '';
        
        if (file.name.toLowerCase().endsWith('.zip')) {
            const arrayBuffer = await file.arrayBuffer();
            const zip = await JSZip.loadAsync(arrayBuffer);
            const archivos = Object.keys(zip.files);
            const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
            
            if (!archivoTxt) {
                mostrarNotificacion('No se encontró archivo TXT en el ZIP', 'error');
                return;
            }
            contenido = await zip.files[archivoTxt].async('string');
        } else {
            contenido = await file.text();
        }
        
        // Parsear contenido
        const registros = parsearArchivoAjustesRCE(contenido);
        
        if (registros.length === 0) {
            mostrarNotificacion('El archivo no contiene registros válidos', 'error');
            return;
        }
        
        DATOS_AP_SIRE = registros;
        
        cerrarModal('modalCargaAjustesSire');
        
        // Mostrar ticket generado
        const ticket = generarNumeroTicket();
        document.getElementById('numTicketAjustes').textContent = ticket;
        document.getElementById('modalTicketAjustes').classList.add('active');
        tipoAjusteActual = 'sire';
        
        mostrarNotificacion(`${registros.length} registros de ajustes importados`, 'success');
        
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion('Error al procesar el archivo: ' + error.message, 'error');
    }
}

// Parsear archivo de ajustes RCE (Anexo 12)
function parsearArchivoAjustesRCE(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    lineas.forEach((linea, index) => {
        linea = linea.trim();
        if (!linea) return;
        
        const campos = linea.split('|');
        
        if (campos.length >= 24) {
            registros.push({
                ruc: campos[0] || '',
                razonSocialGen: campos[1] || '',
                periodo: campos[2] || '',
                carSunat: campos[3] || '',
                fechaEmision: campos[4] || '',
                fechaVcto: campos[5] || '',
                tipoCp: campos[6] || '',
                serie: campos[7] || '',
                anio: campos[8] || '',
                numero: campos[9] || '',
                nroFinal: campos[10] || '',
                tipoDocId: campos[11] || '6',
                nroDocId: campos[12] || '',
                razonSocial: campos[13] || '',
                biGravadoDG: parseFloat(campos[14]) || 0,
                igvDG: parseFloat(campos[15]) || 0,
                biGravadoDGNG: parseFloat(campos[16]) || 0,
                igvDGNG: parseFloat(campos[17]) || 0,
                biGravadoDNG: parseFloat(campos[18]) || 0,
                igvDNG: parseFloat(campos[19]) || 0,
                valorAdqNG: parseFloat(campos[20]) || 0,
                isc: parseFloat(campos[21]) || 0,
                icbper: parseFloat(campos[22]) || 0,
                otrosTrib: parseFloat(campos[23]) || 0,
                totalCP: parseFloat(campos[24]) || 0,
                moneda: campos[25] || 'PEN',
                tipoCambio: campos[26] || '',
                estado: campos[41] || '9' // Campo 42 = Estado
            });
        }
    });
    
    return registros;
}

// Cargar tabla AP SIRE
function cargarTablaApSire(tipo = 'rc') {
    const tbody = document.getElementById('tbodyApSire');
    const tfoot = document.getElementById('tfootApSire');
    
    if (!tbody) return;
    
    if (DATOS_AP_SIRE.length === 0) {
        tbody.innerHTML = '<tr><td colspan="26" class="text-center">No existe información de Comprobantes de Pago para el período</td></tr>';
        if (tfoot) tfoot.style.display = 'none';
        return;
    }
    
    let html = '';
    let totales = { bi: 0, igv: 0, total: 0 };
    
    DATOS_AP_SIRE.forEach((r, i) => {
        totales.bi += r.biGravadoDG || 0;
        totales.igv += r.igvDG || 0;
        totales.total += r.totalCP || 0;
        
        const estadoClass = r.estado === '1' ? 'estado-registrado' : 'estado-pendiente';
        const estadoText = r.estado === '1' ? 'Registrado' : 'Pendiente';
        
        html += `
            <tr>
                <td><input type="checkbox" class="check-ap-sire" data-index="${i}"></td>
                <td>${r.periodo || ''}</td>
                <td>${r.fechaEmision || ''}</td>
                <td>${r.fechaVcto || ''}</td>
                <td>${r.tipoCp || ''}</td>
                <td>${r.serie || ''}</td>
                <td>${r.anio || ''}</td>
                <td>${r.numero || ''}</td>
                <td>${r.nroFinal || ''}</td>
                <td>${r.tipoDocId || ''}</td>
                <td>${r.nroDocId || ''}</td>
                <td>${r.razonSocial || ''}</td>
                <td class="text-right">${formatearNumero(r.biGravadoDG)}</td>
                <td class="text-right">${formatearNumero(r.igvDG)}</td>
                <td class="text-right">${formatearNumero(r.biGravadoDGNG)}</td>
                <td class="text-right">${formatearNumero(r.igvDGNG)}</td>
                <td class="text-right">${formatearNumero(r.biGravadoDNG)}</td>
                <td class="text-right">${formatearNumero(r.igvDNG)}</td>
                <td class="text-right">${formatearNumero(r.valorAdqNG)}</td>
                <td class="text-right">${formatearNumero(r.isc)}</td>
                <td class="text-right">${formatearNumero(r.icbper)}</td>
                <td class="text-right">${formatearNumero(r.otrosTrib)}</td>
                <td class="text-right">${formatearNumero(r.totalCP)}</td>
                <td>${r.moneda || ''}</td>
                <td>${r.tipoCambio || ''}</td>
                <td class="${estadoClass}">${estadoText}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    if (tfoot) {
        tfoot.style.display = 'table-footer-group';
        document.getElementById('totalBIApSire').textContent = formatearNumero(totales.bi);
        document.getElementById('totalIGVApSire').textContent = formatearNumero(totales.igv);
        document.getElementById('totalCPApSire').textContent = formatearNumero(totales.total);
    }
    
    document.getElementById('paginacionInfoApSire').textContent = 
        `Mostrando del 1 al ${DATOS_AP_SIRE.length} de un total de ${DATOS_AP_SIRE.length} registros`;
}

// Enviar ajustes posteriores SIRE
function enviarAjustesPosterioresSire() {
    if (DATOS_AP_SIRE.length === 0) {
        mostrarNotificacion('No hay registros para enviar', 'warning');
        return;
    }
    
    tipoAjusteActual = 'sire';
    document.getElementById('modalConfirmEnvioAjustes').classList.add('active');
}

// Eliminar seleccionados AP SIRE
function eliminarSeleccionadosApSire() {
    const checkboxes = document.querySelectorAll('.check-ap-sire:checked');
    if (checkboxes.length === 0) {
        mostrarNotificacion('Seleccione al menos un registro', 'warning');
        return;
    }
    
    const indices = Array.from(checkboxes).map(cb => parseInt(cb.dataset.index)).sort((a,b) => b-a);
    indices.forEach(i => DATOS_AP_SIRE.splice(i, 1));
    
    cargarTablaApSire();
    mostrarNotificacion(`${indices.length} registro(s) eliminado(s)`, 'success');
}

// Toggle checkboxes AP SIRE
function toggleAllCheckboxesApSire(master) {
    document.querySelectorAll('.check-ap-sire').forEach(cb => cb.checked = master.checked);
}

// ========== FUNCIONES AP PER ANT ==========

// Abrir modal de carga de ajustes períodos anteriores
function abrirModalCargaAjustesPerAnt() {
    document.getElementById('modalConfirmImportarApPerAnt').classList.add('active');
}

// Confirmar importar ajustes períodos anteriores
function confirmarImportarAjustesPerAnt() {
    cerrarModal('modalConfirmImportarApPerAnt');
    document.getElementById('modalCargaAjustesPerAnt').classList.add('active');
    
    document.getElementById('inputArchivoApPerAnt').value = '';
    document.getElementById('nombreArchivoApPerAnt').value = '';
}

// Cargar archivo de ajustes períodos anteriores
async function cargarArchivoAjustesPerAnt() {
    const input = document.getElementById('inputArchivoApPerAnt');
    if (!input.files || !input.files[0]) {
        mostrarNotificacion('Por favor seleccione un archivo', 'warning');
        return;
    }
    
    const file = input.files[0];
    
    try {
        if (!window.JSZip) await cargarJSZip();
        
        let contenido = '';
        
        if (file.name.toLowerCase().endsWith('.zip')) {
            const arrayBuffer = await file.arrayBuffer();
            const zip = await JSZip.loadAsync(arrayBuffer);
            const archivos = Object.keys(zip.files);
            const archivoTxt = archivos.find(f => f.toLowerCase().endsWith('.txt') && !f.startsWith('__MACOSX'));
            
            if (!archivoTxt) {
                mostrarNotificacion('No se encontró archivo TXT en el ZIP', 'error');
                return;
            }
            contenido = await zip.files[archivoTxt].async('string');
        } else {
            contenido = await file.text();
        }
        
        // Parsear contenido Anexo 13
        const registros = parsearArchivoAjustesPLE(contenido);
        
        if (registros.length === 0) {
            mostrarNotificacion('El archivo no contiene registros válidos', 'error');
            return;
        }
        
        DATOS_AP_PER_ANT = registros;
        
        cerrarModal('modalCargaAjustesPerAnt');
        
        // Mostrar ticket generado
        const ticket = generarNumeroTicket();
        document.getElementById('numTicketAjustes').textContent = ticket;
        document.getElementById('modalTicketAjustes').classList.add('active');
        tipoAjusteActual = 'perAnt';
        
        mostrarNotificacion(`${registros.length} registros de ajustes importados`, 'success');
        
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion('Error al procesar el archivo: ' + error.message, 'error');
    }
}

// Parsear archivo de ajustes PLE (Anexo 13)
function parsearArchivoAjustesPLE(contenido) {
    const lineas = contenido.trim().split('\n');
    const registros = [];
    
    lineas.forEach((linea, index) => {
        linea = linea.trim();
        if (!linea) return;
        
        const campos = linea.split('|');
        
        if (campos.length >= 24) {
            registros.push({
                periodo: campos[0] || '',
                correlativo: campos[1] || '',
                asiento: campos[2] || '',
                fechaEmision: campos[3] || '',
                fechaVcto: campos[4] || '',
                tipoCp: campos[5] || '',
                serie: campos[6] || '',
                anio: campos[7] || '',
                numero: campos[8] || '',
                nroFinal: campos[9] || '',
                tipoDocId: campos[10] || '6',
                nroDocId: campos[11] || '',
                razonSocial: campos[12] || '',
                biGravadoDG: parseFloat(campos[13]) || 0,
                igvDG: parseFloat(campos[14]) || 0,
                biGravadoDGNG: parseFloat(campos[15]) || 0,
                igvDGNG: parseFloat(campos[16]) || 0,
                biGravadoDNG: parseFloat(campos[17]) || 0,
                igvDNG: parseFloat(campos[18]) || 0,
                valorAdqNG: parseFloat(campos[19]) || 0,
                isc: parseFloat(campos[20]) || 0,
                icbper: parseFloat(campos[21]) || 0,
                otrosTrib: parseFloat(campos[22]) || 0,
                totalCP: parseFloat(campos[23]) || 0,
                moneda: campos[24] || 'PEN',
                tipoCambio: campos[25] || '',
                estado: campos[41] || '9'
            });
        }
    });
    
    return registros;
}

// Cargar tabla AP Per Ant
function cargarTablaApPerAnt(tipo = 'rc') {
    const tbody = document.getElementById('tbodyApPerAnt');
    const tfoot = document.getElementById('tfootApPerAnt');
    
    if (!tbody) return;
    
    if (DATOS_AP_PER_ANT.length === 0) {
        tbody.innerHTML = '<tr><td colspan="26" class="text-center">No existe información de Comprobantes de Pago para el período</td></tr>';
        if (tfoot) tfoot.style.display = 'none';
        return;
    }
    
    let html = '';
    let totales = { bi: 0, igv: 0, total: 0 };
    
    DATOS_AP_PER_ANT.forEach((r, i) => {
        totales.bi += r.biGravadoDG || 0;
        totales.igv += r.igvDG || 0;
        totales.total += r.totalCP || 0;
        
        const estadoClass = r.estado === '1' ? 'estado-registrado' : 'estado-pendiente';
        const estadoText = r.estado === '1' ? 'Registrado' : 'Pendiente';
        
        html += `
            <tr>
                <td><input type="checkbox" class="check-ap-perant" data-index="${i}"></td>
                <td>${r.periodo || ''}</td>
                <td>${r.fechaEmision || ''}</td>
                <td>${r.fechaVcto || ''}</td>
                <td>${r.tipoCp || ''}</td>
                <td>${r.serie || ''}</td>
                <td>${r.anio || ''}</td>
                <td>${r.numero || ''}</td>
                <td>${r.nroFinal || ''}</td>
                <td>${r.tipoDocId || ''}</td>
                <td>${r.nroDocId || ''}</td>
                <td>${r.razonSocial || ''}</td>
                <td class="text-right">${formatearNumero(r.biGravadoDG)}</td>
                <td class="text-right">${formatearNumero(r.igvDG)}</td>
                <td class="text-right">${formatearNumero(r.biGravadoDGNG)}</td>
                <td class="text-right">${formatearNumero(r.igvDGNG)}</td>
                <td class="text-right">${formatearNumero(r.biGravadoDNG)}</td>
                <td class="text-right">${formatearNumero(r.igvDNG)}</td>
                <td class="text-right">${formatearNumero(r.valorAdqNG)}</td>
                <td class="text-right">${formatearNumero(r.isc)}</td>
                <td class="text-right">${formatearNumero(r.icbper)}</td>
                <td class="text-right">${formatearNumero(r.otrosTrib)}</td>
                <td class="text-right">${formatearNumero(r.totalCP)}</td>
                <td>${r.moneda || ''}</td>
                <td>${r.tipoCambio || ''}</td>
                <td class="${estadoClass}">${estadoText}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    if (tfoot) {
        tfoot.style.display = 'table-footer-group';
        document.getElementById('totalBIApPerAnt').textContent = formatearNumero(totales.bi);
        document.getElementById('totalIGVApPerAnt').textContent = formatearNumero(totales.igv);
        document.getElementById('totalCPApPerAnt').textContent = formatearNumero(totales.total);
    }
    
    document.getElementById('paginacionInfoApPerAnt').textContent = 
        `Mostrando del 1 al ${DATOS_AP_PER_ANT.length} de un total de ${DATOS_AP_PER_ANT.length} registros`;
}

// Enviar ajustes posteriores períodos anteriores
function enviarAjustesPosterioresPerAnt() {
    if (DATOS_AP_PER_ANT.length === 0) {
        mostrarNotificacion('No hay registros para enviar', 'warning');
        return;
    }
    
    tipoAjusteActual = 'perAnt';
    document.getElementById('modalConfirmEnvioAjustes').classList.add('active');
}

// Eliminar seleccionados AP Per Ant
function eliminarSeleccionadosApPerAnt() {
    const checkboxes = document.querySelectorAll('.check-ap-perant:checked');
    if (checkboxes.length === 0) {
        mostrarNotificacion('Seleccione al menos un registro', 'warning');
        return;
    }
    
    const indices = Array.from(checkboxes).map(cb => parseInt(cb.dataset.index)).sort((a,b) => b-a);
    indices.forEach(i => DATOS_AP_PER_ANT.splice(i, 1));
    
    cargarTablaApPerAnt();
    mostrarNotificacion(`${indices.length} registro(s) eliminado(s)`, 'success');
}

// Toggle checkboxes AP Per Ant
function toggleAllCheckboxesApPerAnt(master) {
    document.querySelectorAll('.check-ap-perant').forEach(cb => cb.checked = master.checked);
}

// ========== FUNCIONES COMUNES ==========

// Aceptar ticket de ajustes
function aceptarTicketAjustes() {
    cerrarModal('modalTicketAjustes');
    
    if (tipoAjusteActual === 'sire') {
        cargarTablaApSire();
    } else {
        cargarTablaApPerAnt();
    }
}

// Confirmar envío de ajustes
function confirmarEnvioAjustes() {
    cerrarModal('modalConfirmEnvioAjustes');
    
    if (tipoAjusteActual === 'sire') {
        // Marcar como enviados
        DATOS_AP_SIRE.forEach(r => r.estado = '1');
        cargarTablaApSire();
        mostrarNotificacion('Ajustes posteriores SIRE enviados correctamente', 'success');
    } else {
        DATOS_AP_PER_ANT.forEach(r => r.estado = '1');
        cargarTablaApPerAnt();
        mostrarNotificacion('Ajustes de períodos anteriores enviados correctamente', 'success');
    }
}

// Exportar AP SIRE
function exportarApSire(formato) {
    if (DATOS_AP_SIRE.length === 0) {
        mostrarNotificacion('No hay datos para exportar', 'warning');
        return;
    }
    
    if (formato === 'txt') {
        const contenido = DATOS_AP_SIRE.map(r => 
            `${r.periodo}|${r.fechaEmision}|${r.tipoCp}|${r.serie}|${r.numero}|${r.nroDocId}|${r.razonSocial}|${r.biGravadoDG}|${r.igvDG}|${r.totalCP}`
        ).join('\n');
        
        descargarArchivo(contenido, `AP_SIRE_${periodoActual}.txt`, 'text/plain');
    }
    
    mostrarNotificacion('Archivo exportado', 'success');
}

// Exportar AP Per Ant
function exportarApPerAnt(formato) {
    if (DATOS_AP_PER_ANT.length === 0) {
        mostrarNotificacion('No hay datos para exportar', 'warning');
        return;
    }
    
    if (formato === 'txt') {
        const contenido = DATOS_AP_PER_ANT.map(r => 
            `${r.periodo}|${r.fechaEmision}|${r.tipoCp}|${r.serie}|${r.numero}|${r.nroDocId}|${r.razonSocial}|${r.biGravadoDG}|${r.igvDG}|${r.totalCP}`
        ).join('\n');
        
        descargarArchivo(contenido, `AP_PER_ANT_${periodoActual}.txt`, 'text/plain');
    }
    
    mostrarNotificacion('Archivo exportado', 'success');
}

console.log('✅ Módulo Ajustes Posteriores (Anexo 12/13) cargado');
// ========== FUNCIÓN CAMBIAR SUBTAB AJUSTES ==========
function cambiarSubtabAjustes(btn, subtab) {
    // Desactivar todos los botones
    document.querySelectorAll('.subtab-ajuste-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Ocultar todos los contenidos
    document.querySelectorAll('.subtab-ajuste-content').forEach(c => c.classList.remove('active'));
    
    // Mostrar el contenido seleccionado
    const contenido = document.getElementById('subtab-' + subtab);
    if (contenido) {
        contenido.classList.add('active');
    }
    
    console.log('Subtab ajustes:', subtab);
}

console.log('✅ Función cambiarSubtabAjustes cargada');
// ========== FUNCIONES MODAL AGREGAR CP COMPRAS ==========

// Variable para almacenar el índice del registro seleccionado
let registroCompraSeleccionado = null;
let modoEdicionCompra = false;

// Cambiar tab en modal agregar CP
function cambiarTabAgregarCP(btn, tab) {
    // Desactivar todos los tabs
    document.querySelectorAll('.tab-agregar-cp').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    
    // Ocultar todos los contenidos
    document.querySelectorAll('.tab-content-agregar-cp').forEach(c => c.classList.remove('active'));
    
    // Mostrar contenido seleccionado
    if (tab === 'comprobante') {
        document.getElementById('tabComprobante').classList.add('active');
    } else {
        document.getElementById('tabCamposLibres').classList.add('active');
    }
}

// Abrir modal agregar CP Compra
function abrirModalAgregarCPCompra() {
    // Cerrar menú dropdown
    const menu = document.getElementById('menuComplementarCompras');
    if (menu) menu.classList.remove('show');
    
    modoEdicionCompra = false;
    registroCompraSeleccionado = null;
    
    // Limpiar formulario
    limpiarFormularioCPCompra();
    
    // Establecer período actual
    const periodo = periodoActual || '202512';
    document.getElementById('cpCompraPeriodo').value = periodo;
    
    // Mostrar modal
    document.getElementById('modalAgregarCPCompras').classList.add('active');
    
    // Activar primer tab
    const primerTab = document.querySelector('.tab-agregar-cp');
    if (primerTab) cambiarTabAgregarCP(primerTab, 'comprobante');
}

// Limpiar formulario CP Compra
function limpiarFormularioCPCompra() {
    // Datos generales
    const camposLimpiar = [
        'cpCompraCarSunat', 'cpCompraFechaEmision', 'cpCompraFechaVcto',
        'cpCompraSerie', 'cpCompraAnio', 'cpCompraNroInicial', 'cpCompraNroFinal',
        'cpCompraNroDocId', 'cpCompraRazonSocialProv', 'cpCompraMarcaDetraccion',
        'cpCompraFechaDocMod', 'cpCompraIdProyecto', 'cpCompraTipoNota',
        'cpCompraEstadoCP', 'cpCompraSerieCPMod', 'cpCompraInconsistencia',
        'cpCompraCarOrig', 'cpCompraNroCPMod'
    ];
    
    camposLimpiar.forEach(id => {
        const elem = document.getElementById(id);
        if (elem) elem.value = '';
    });
    
    // Campos numéricos a 0
    const camposNumericos = [
        'cpCompraBIDestGrav', 'cpCompraValorAdqNoGrav', 'cpCompraTipoCambio',
        'cpCompraIGVDestGrav', 'cpCompraISC', 'cpCompraBIDestGravNoGrav',
        'cpCompraICBPER', 'cpCompraPorcParticipacion', 'cpCompraIGVDestGravNoGrav',
        'cpCompraOtrosTrib', 'cpCompraImpMateriaBenef', 'cpCompraBIDestNoGrav',
        'cpCompraTotalCP', 'cpCompraIGVDestNoGrav'
    ];
    
    camposNumericos.forEach(id => {
        const elem = document.getElementById(id);
        if (elem) elem.value = '0.00';
    });
    
    // Selects
    document.getElementById('cpCompraTipoCP').value = '';
    document.getElementById('cpCompraTipoDocId').value = '6';
    document.getElementById('cpCompraClasifBssSss').value = '';
    document.getElementById('cpCompraTipoCPMod').value = '';
    document.getElementById('cpCompraCodDAM').value = '';
    document.getElementById('cpCompraMoneda').value = 'PEN';
    
    // CLU
    for (let i = 1; i <= 8; i++) {
        const elem = document.getElementById(`cpCompraCLU${i}`);
        if (elem) elem.value = '';
    }
}

// Calcular total CP Compra
function calcularTotalCPCompra() {
    const biDestGrav = parseFloat(document.getElementById('cpCompraBIDestGrav').value) || 0;
    const igvDestGrav = parseFloat(document.getElementById('cpCompraIGVDestGrav').value) || 0;
    const valorAdqNoGrav = parseFloat(document.getElementById('cpCompraValorAdqNoGrav').value) || 0;
    const isc = parseFloat(document.getElementById('cpCompraISC').value) || 0;
    const icbper = parseFloat(document.getElementById('cpCompraICBPER').value) || 0;
    const otrosTrib = parseFloat(document.getElementById('cpCompraOtrosTrib').value) || 0;
    
    const total = biDestGrav + igvDestGrav + valorAdqNoGrav + isc + icbper + otrosTrib;
    document.getElementById('cpCompraTotalCP').value = total.toFixed(2);
}

// Guardar CP Compra
function guardarCPCompra() {
    // Validar campos obligatorios
    const fechaEmision = document.getElementById('cpCompraFechaEmision').value;
    const tipoCP = document.getElementById('cpCompraTipoCP').value;
    const serie = document.getElementById('cpCompraSerie').value;
    const nroInicial = document.getElementById('cpCompraNroInicial').value;
    const nroDocId = document.getElementById('cpCompraNroDocId').value;
    
    if (!fechaEmision || !tipoCP || !serie || !nroInicial) {
        mostrarNotificacion('Complete los campos obligatorios: Fecha, Tipo CP, Serie y Número', 'warning');
        return;
    }
    
    // Crear objeto de comprobante
    const nuevoCP = {
        periodo: document.getElementById('cpCompraPeriodo').value,
        carSunat: document.getElementById('cpCompraCarSunat').value || generarCarSunatReal('20537211092', tipoCP, serie, nroInicial),
        fechaEmision: formatearFechaParaMostrar(fechaEmision),
        fechaVcto: formatearFechaParaMostrar(document.getElementById('cpCompraFechaVcto').value),
        tipoCp: tipoCP,
        serieCp: serie,
        anio: document.getElementById('cpCompraAnio').value,
        numero: nroInicial,
        nroFinal: document.getElementById('cpCompraNroFinal').value,
        tipoDocId: document.getElementById('cpCompraTipoDocId').value,
        nroDocId: nroDocId,
        razonSocial: document.getElementById('cpCompraRazonSocialProv').value,
        biGravadoDG: parseFloat(document.getElementById('cpCompraBIDestGrav').value) || 0,
        igvDG: parseFloat(document.getElementById('cpCompraIGVDestGrav').value) || 0,
        biGravadoDGNG: parseFloat(document.getElementById('cpCompraBIDestGravNoGrav').value) || 0,
        igvDGNG: parseFloat(document.getElementById('cpCompraIGVDestGravNoGrav').value) || 0,
        biGravadoDNG: parseFloat(document.getElementById('cpCompraBIDestNoGrav').value) || 0,
        igvDNG: parseFloat(document.getElementById('cpCompraIGVDestNoGrav').value) || 0,
        valorAdqNG: parseFloat(document.getElementById('cpCompraValorAdqNoGrav').value) || 0,
        isc: parseFloat(document.getElementById('cpCompraISC').value) || 0,
        icbper: parseFloat(document.getElementById('cpCompraICBPER').value) || 0,
        otrosTrib: parseFloat(document.getElementById('cpCompraOtrosTrib').value) || 0,
        totalCP: parseFloat(document.getElementById('cpCompraTotalCP').value) || 0,
        moneda: document.getElementById('cpCompraMoneda').value,
        tipoCambio: document.getElementById('cpCompraTipoCambio').value,
        manual: true,
        estado: '1'
    };
    
    // Asegurar que existe la estructura de datos
    if (!DATOS_SIRE[periodoActual]) {
        DATOS_SIRE[periodoActual] = { propuestaVentas: [], propuestaCompras: [], preliminarVentas: [], preliminarCompras: [] };
    }
    if (!DATOS_SIRE[periodoActual].propuestaCompras) {
        DATOS_SIRE[periodoActual].propuestaCompras = [];
    }
    
    if (modoEdicionCompra && registroCompraSeleccionado !== null) {
        // Editar registro existente
        DATOS_SIRE[periodoActual].propuestaCompras[registroCompraSeleccionado] = nuevoCP;
        mostrarNotificacion('Comprobante actualizado correctamente', 'success');
    } else {
        // Agregar nuevo
        DATOS_SIRE[periodoActual].propuestaCompras.push(nuevoCP);
        mostrarNotificacion('Comprobante agregado correctamente', 'success');
    }
    
    // Cerrar modal y actualizar tabla
    cerrarModal('modalAgregarCPCompras');
    cargarPropuestaCompras();
    
    // Limpiar selección
    registroCompraSeleccionado = null;
    modoEdicionCompra = false;
    actualizarEstadoBotonesCompras();
}

// Formatear fecha para mostrar
function formatearFechaParaMostrar(fecha) {
    if (!fecha) return '';
    const partes = fecha.split('-');
    if (partes.length === 3) {
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
    return fecha;
}

// Formatear fecha para input
function formatearFechaParaInput(fecha) {
    if (!fecha) return '';
    const partes = fecha.split('/');
    if (partes.length === 3) {
        return `${partes[2]}-${partes[1]}-${partes[0]}`;
    }
    return fecha;
}

// ========== SELECCIÓN DE FILAS EN TABLA ==========

// Actualizar estado de botones Editar/Eliminar
function actualizarEstadoBotonesCompras() {
    const btnEditar = document.getElementById('btnEditarCompra');
    const btnEliminar = document.getElementById('btnEliminarCompra');
    
    if (registroCompraSeleccionado !== null) {
        if (btnEditar) {
            btnEditar.classList.remove('disabled');
        }
        if (btnEliminar) {
            btnEliminar.classList.remove('disabled');
        }
    } else {
        if (btnEditar) {
            btnEditar.classList.add('disabled');
        }
        if (btnEliminar) {
            btnEliminar.classList.add('disabled');
        }
    }
}

// Manejar clic en fila de tabla de compras
function seleccionarFilaCompra(fila, index) {
    const tbody = fila.closest('tbody');
    
    // Deseleccionar todas las filas
    tbody.querySelectorAll('tr').forEach(tr => tr.classList.remove('selected'));
    
    // Seleccionar la fila clickeada
    fila.classList.add('selected');
    registroCompraSeleccionado = index;
    
    // Actualizar estado de botones
    actualizarEstadoBotonesCompras();
    
    console.log('Fila seleccionada:', index, 'registroCompraSeleccionado:', registroCompraSeleccionado);
}

// Manejar clic en checkbox de fila
function seleccionarFilaConCheckbox(event, checkbox, index) {
    event.stopPropagation();
    
    const fila = checkbox.closest('tr');
    const tbody = fila.closest('tbody');
    
    // Si el checkbox se marca, seleccionar la fila
    if (checkbox.checked) {
        // Deseleccionar otras filas
        tbody.querySelectorAll('tr').forEach(tr => {
            tr.classList.remove('selected');
            const cb = tr.querySelector('input[type="checkbox"]');
            if (cb && cb !== checkbox) cb.checked = false;
        });
        
        // Seleccionar esta fila
        fila.classList.add('selected');
        registroCompraSeleccionado = index;
    } else {
        // Si se desmarca, deseleccionar
        fila.classList.remove('selected');
        registroCompraSeleccionado = null;
    }
    
    // Actualizar estado de botones
    actualizarEstadoBotonesCompras();
    
    console.log('Checkbox:', checkbox.checked, 'Index:', index, 'registroCompraSeleccionado:', registroCompraSeleccionado);
}

// Editar comprobante seleccionado
function editarCompraSeleccionada() {
    // Cerrar menú dropdown
    const menu = document.getElementById('menuComplementarCompras');
    if (menu) menu.classList.remove('show');
    
    if (registroCompraSeleccionado === null) {
        mostrarNotificacion('Seleccione un registro para editar', 'warning');
        return;
    }
    
    const registro = DATOS_SIRE[periodoActual]?.propuestaCompras?.[registroCompraSeleccionado];
    if (!registro) {
        mostrarNotificacion('No se encontró el registro', 'error');
        return;
    }
    
    modoEdicionCompra = true;
    
    // Llenar formulario con datos del registro
    document.getElementById('cpCompraPeriodo').value = registro.periodo || periodoActual;
    document.getElementById('cpCompraCarSunat').value = registro.carSunat || '';
    document.getElementById('cpCompraFechaEmision').value = formatearFechaParaInput(registro.fechaEmision);
    document.getElementById('cpCompraFechaVcto').value = formatearFechaParaInput(registro.fechaVcto);
    document.getElementById('cpCompraTipoCP').value = registro.tipoCp || '';
    document.getElementById('cpCompraSerie').value = registro.serieCp || '';
    document.getElementById('cpCompraAnio').value = registro.anio || '';
    document.getElementById('cpCompraNroInicial').value = registro.numero || '';
    document.getElementById('cpCompraNroFinal').value = registro.nroFinal || '';
    document.getElementById('cpCompraTipoDocId').value = registro.tipoDocId || '6';
    document.getElementById('cpCompraNroDocId').value = registro.nroDocId || '';
    document.getElementById('cpCompraRazonSocialProv').value = registro.razonSocial || '';
    document.getElementById('cpCompraBIDestGrav').value = registro.biGravadoDG || 0;
    document.getElementById('cpCompraIGVDestGrav').value = registro.igvDG || 0;
    document.getElementById('cpCompraBIDestGravNoGrav').value = registro.biGravadoDGNG || 0;
    document.getElementById('cpCompraIGVDestGravNoGrav').value = registro.igvDGNG || 0;
    document.getElementById('cpCompraBIDestNoGrav').value = registro.biGravadoDNG || 0;
    document.getElementById('cpCompraIGVDestNoGrav').value = registro.igvDNG || 0;
    document.getElementById('cpCompraValorAdqNoGrav').value = registro.valorAdqNG || 0;
    document.getElementById('cpCompraISC').value = registro.isc || 0;
    document.getElementById('cpCompraICBPER').value = registro.icbper || 0;
    document.getElementById('cpCompraOtrosTrib').value = registro.otrosTrib || 0;
    document.getElementById('cpCompraTotalCP').value = registro.totalCP || 0;
    document.getElementById('cpCompraMoneda').value = registro.moneda || 'PEN';
    document.getElementById('cpCompraTipoCambio').value = registro.tipoCambio || '0.000';
    
    // Mostrar modal
    document.getElementById('modalAgregarCPCompras').classList.add('active');
    
    // Activar primer tab
    const primerTab = document.querySelector('.tab-agregar-cp');
    if (primerTab) cambiarTabAgregarCP(primerTab, 'comprobante');
}

// Eliminar comprobante seleccionado
function eliminarCompraSeleccionada() {
    // Cerrar menú dropdown
    const menu = document.getElementById('menuComplementarCompras');
    if (menu) menu.classList.remove('show');
    
    if (registroCompraSeleccionado === null) {
        mostrarNotificacion('Seleccione un registro para eliminar', 'warning');
        return;
    }
    
    // Confirmar eliminación
    if (!confirm('¿Está seguro de eliminar el comprobante seleccionado?')) {
        return;
    }
    
    // Eliminar registro
    DATOS_SIRE[periodoActual].propuestaCompras.splice(registroCompraSeleccionado, 1);
    
    mostrarNotificacion('Comprobante eliminado correctamente', 'success');
    
    // Limpiar selección y actualizar tabla
    registroCompraSeleccionado = null;
    actualizarEstadoBotonesCompras();
    cargarPropuestaCompras();
}

// Deseleccionar registro de compras
function deseleccionarRegistroCompras() {
    document.querySelectorAll('#tablaPropuestaRCE tbody tr').forEach(tr => tr.classList.remove('selected'));
    registroCompraSeleccionado = null;
    actualizarEstadoBotonesCompras();
}

// Inicializar estado de botones al cargar
document.addEventListener('DOMContentLoaded', function() {
    actualizarEstadoBotonesCompras();
});

console.log('✅ Módulo Agregar/Editar/Eliminar CP Compras cargado');