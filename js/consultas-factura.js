/**
 * CONSULTAS FACTURA - JavaScript
 * Lee datos de localStorage:
 * - facturas_emitidas (FE)
 * - notas_credito_factura_emitidas (NC)
 * - notas_debito_factura (ND)
 * 
 * CORRECCIONES:
 * - Mejorado parseo de fechas para manejar múltiples formatos (dd/mm/yyyy, yyyy-mm-dd, ISO)
 * - Items sin fecha ahora se incluyen por defecto en los resultados
 * - Agregados logs de debug en consola para diagnóstico
 * - Mejorada función obtenerFechaEmision para buscar en múltiples campos
 */

let resultadosFiltrados = [];
let tipoConsultaActual = '';

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function() {
    inicializarFechaHora();
    cargarDatosUsuario();
    inicializarFechasDefecto();
});

function inicializarFechaHora() {
    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);
}

function actualizarFechaHora() {
    const ahora = new Date();
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const fechaHoraStr = ahora.toLocaleDateString('es-PE', opciones);
    const elemento = document.getElementById('fechaHora');
    if (elemento) elemento.textContent = fechaHoraStr.charAt(0).toUpperCase() + fechaHoraStr.slice(1);
}

function cargarDatosUsuario() {
    const usuarioGuardado = sessionStorage.getItem('sunat_usuario');
    if (usuarioGuardado) {
        const usuario = JSON.parse(usuarioGuardado);
        document.getElementById('nombreUsuario').textContent = usuario.razonSocial || 'USUARIO';
    }
}

function inicializarFechasDefecto() {
    const hoy = new Date();
    const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    document.getElementById('fechaInicio').value = formatearFecha(primerDiaMes);
    document.getElementById('fechaFin').value = formatearFecha(hoy);
}

function formatearFecha(fecha) {
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${dia}/${mes}/${anio}`;
}

function formatearFechaInput(input) {
    let valor = input.value.replace(/\D/g, '');
    if (valor.length >= 2) valor = valor.substring(0, 2) + '/' + valor.substring(2);
    if (valor.length >= 5) valor = valor.substring(0, 5) + '/' + valor.substring(5, 9);
    input.value = valor;
}

// ========== SIDEBAR ==========
function toggleSubmenuCF(element) {
    const icon = element.querySelector('i');
    const submenu = element.nextElementSibling;
    if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
        const isOpen = submenu.style.display === 'block';
        submenu.style.display = isOpen ? 'none' : 'block';
        icon.classList.toggle('fa-caret-right', isOpen);
        icon.classList.toggle('fa-caret-down', !isOpen);
        element.classList.toggle('collapsed', isOpen);
    }
}

function volverMenuSOL() { window.location.href = 'menu-sol.php'; }

function cerrarSesion() {
    if (confirm('¿Está seguro que desea cerrar sesión?')) {
        sessionStorage.removeItem('sunat_usuario');
        window.location.href = 'index.php';
    }
}

// ========== CONSULTA ==========
function ejecutarConsulta() {
    const fechaInicio = document.getElementById('fechaInicio').value;
    const fechaFin = document.getElementById('fechaFin').value;
    const tipoConsulta = document.getElementById('tipoConsulta').value;
    
    if (!fechaInicio || !fechaFin) {
        mostrarNotificacion('Debe ingresar las fechas de inicio y fin', 'error');
        return;
    }
    if (!validarFormatoFecha(fechaInicio) || !validarFormatoFecha(fechaFin)) {
        mostrarNotificacion('El formato de fecha debe ser dd/mm/yyyy', 'error');
        return;
    }
    
    tipoConsultaActual = tipoConsulta;
    mostrarResultados(fechaInicio, fechaFin, tipoConsulta);
}

function validarFormatoFecha(fecha) {
    return /^\d{2}\/\d{2}\/\d{4}$/.test(fecha);
}

function parsearFecha(fechaStr) {
    if (!fechaStr) return null;
    
    // Formato dd/mm/yyyy
    if (fechaStr.includes('/')) {
        const partes = fechaStr.split('/');
        if (partes.length === 3) return new Date(partes[2], partes[1] - 1, partes[0]);
    }
    
    // Formato yyyy-mm-dd o ISO
    if (fechaStr.includes('-')) {
        const fecha = new Date(fechaStr);
        if (!isNaN(fecha.getTime())) return fecha;
    }
    
    return null;
}

// Extraer fecha de ISO string (para ND que no tiene fechaEmision)
function extraerFechaDeISO(isoStr) {
    if (!isoStr) return '';
    try {
        const fecha = new Date(isoStr);
        if (isNaN(fecha.getTime())) return '';
        const dia = String(fecha.getDate()).padStart(2, '0');
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const anio = fecha.getFullYear();
        return `${dia}/${mes}/${anio}`;
    } catch (e) {
        return '';
    }
}

// Obtener fecha de emisión (maneja diferentes estructuras)
function obtenerFechaEmision(item) {
    // Primero intentar fechaEmision en formato dd/mm/yyyy
    if (item.fechaEmision) {
        // Si ya está en formato dd/mm/yyyy, retornar
        if (item.fechaEmision.includes('/')) return item.fechaEmision;
        // Si está en otro formato, convertir
        return extraerFechaDeISO(item.fechaEmision);
    }
    // Luego intentar fechaCreacion (ISO)
    if (item.fechaCreacion) return extraerFechaDeISO(item.fechaCreacion);
    // Finalmente intentar fecha
    if (item.fecha) {
        if (item.fecha.includes('/')) return item.fecha;
        return extraerFechaDeISO(item.fecha);
    }
    return '';
}

function obtenerDatos(tipoConsulta) {
    let datos = [];
    let clave = '';
    
    switch(tipoConsulta) {
        case 'FE_EMITIDAS':
            clave = 'facturas_emitidas';
            break;
        case 'NC_EMITIDAS':
            clave = 'notas_credito_factura_emitidas';
            break;
        case 'ND_EMITIDAS':
            clave = 'notas_debito_factura';
            break;
        case 'FE_RECIBIDAS':
        case 'FE_RECHAZADAS':
        case 'NC_RECIBIDAS':
        case 'ND_RECIBIDAS':
            return [];
        default:
            return [];
    }
    
    try {
        const datosRaw = localStorage.getItem(clave);
        console.log(`Leyendo ${clave}:`, datosRaw);
        
        if (datosRaw) {
            datos = JSON.parse(datosRaw);
            console.log(`Datos parseados de ${clave}:`, datos);
            console.log(`Total de registros en ${clave}: ${datos.length}`);
        } else {
            console.log(`No hay datos en localStorage para la clave: ${clave}`);
        }
    } catch (e) {
        console.error(`Error al leer ${clave}:`, e);
    }
    
    return datos;
}

function filtrarPorFechas(datos, fechaInicio, fechaFin) {
    const inicio = parsearFecha(fechaInicio);
    const fin = parsearFecha(fechaFin);
    
    // Si no hay fechas válidas de filtro, retornar todos los datos
    if (!inicio || !fin) return datos;
    
    fin.setHours(23, 59, 59, 999);
    inicio.setHours(0, 0, 0, 0);
    
    return datos.filter(item => {
        const fechaStr = obtenerFechaEmision(item);
        
        // Si el item no tiene fecha, incluirlo de todos modos
        if (!fechaStr) {
            console.log('Item sin fecha, incluido por defecto:', item);
            return true;
        }
        
        const fechaItem = parsearFecha(fechaStr);
        
        // Si no se puede parsear la fecha, incluir el item
        if (!fechaItem) {
            console.log('No se pudo parsear fecha, incluido por defecto:', fechaStr, item);
            return true;
        }
        
        return fechaItem >= inicio && fechaItem <= fin;
    });
}

function mostrarResultados(fechaInicio, fechaFin, tipoConsulta) {
    const titulos = {
        'FE_EMITIDAS': 'Facturas Electrónicas Emitidas del Periodo',
        'FE_RECIBIDAS': 'Facturas Electrónicas Recibidas del Periodo',
        'FE_RECHAZADAS': 'Facturas Electrónicas Rechazadas del Periodo',
        'NC_EMITIDAS': 'Notas de Crédito Emitidas del Periodo',
        'NC_RECIBIDAS': 'Notas de Crédito Recibidas del Periodo',
        'ND_EMITIDAS': 'Notas de Débito Emitidas del Periodo',
        'ND_RECIBIDAS': 'Notas de Débito Recibidas del Periodo'
    };
    
    document.getElementById('tituloResultado').textContent = titulos[tipoConsulta] || 'Resultados';
    document.getElementById('periodoResultado').textContent = `${fechaInicio} - ${fechaFin}`;
    
    const datosCompletos = obtenerDatos(tipoConsulta);
    console.log('=== CONSULTA DE COMPROBANTES (FACTURA) ===');
    console.log('Tipo de consulta:', tipoConsulta);
    console.log('Fecha inicio:', fechaInicio);
    console.log('Fecha fin:', fechaFin);
    console.log('Datos obtenidos del localStorage:', datosCompletos);
    console.log('Cantidad de registros encontrados:', datosCompletos.length);
    
    resultadosFiltrados = filtrarPorFechas(datosCompletos, fechaInicio, fechaFin);
    console.log('Datos filtrados por fecha:', resultadosFiltrados);
    console.log('Cantidad después del filtro:', resultadosFiltrados.length);
    
    cargarTablaResultados(tipoConsulta);
    
    document.getElementById('vistaFormulario').style.display = 'none';
    document.getElementById('vistaResultados').style.display = 'flex';
}

function cargarTablaResultados(tipoConsulta) {
    const tbody = document.getElementById('tbodyResultados');
    tbody.innerHTML = '';
    
    if (resultadosFiltrados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align:center; padding:20px;">No se encontraron registros en el periodo seleccionado</td></tr>';
        return;
    }
    
    resultadosFiltrados.forEach((item, index) => {
        const tr = document.createElement('tr');
        
        let numeroCP = `${item.serie} - ${item.numero}`;
        let receptor = '';
        const fechaEmision = obtenerFechaEmision(item);
        
        // Cliente puede tener diferentes estructuras (ruc/razonSocial o numDoc/nombre)
        if (item.cliente) {
            const numDoc = item.cliente.ruc || item.cliente.numDoc || '';
            const nombre = item.cliente.razonSocial || item.cliente.nombre || '';
            receptor = `${numDoc} - ${nombre}`;
        }
        
        // Etiqueta según tipo
        let tipoLabel = 'Factura';
        if (tipoConsulta === 'NC_EMITIDAS') tipoLabel = 'NC';
        if (tipoConsulta === 'ND_EMITIDAS') tipoLabel = 'ND';
        
        tr.innerHTML = `
            <td>${fechaEmision}</td>
            <td>${numeroCP}</td>
            <td title="${receptor}">${receptor}</td>
            <td>S/${(item.importeTotal || 0).toFixed(2)}</td>
            <td>${item.ncAnulacion ? '<i class="fas fa-check resultado-check"></i>' : ''}</td>
            <td>${item.fechaRechazo || ''}</td>
            <td>${item.anulada ? '<i class="fas fa-check resultado-check"></i>' : ''}</td>
            <td><i class="fas fa-file-alt icono-ver" onclick="verComprobante(${index})" title="Ver comprobante"></i></td>
            <td><a href="#" onclick="descargarXML(${index}); return false;"><i class="fas fa-download"></i> Descargar ${tipoLabel} (XML)</a></td>
            <td><a href="#" onclick="descargarPDF(${index}); return false;"><i class="fas fa-file-pdf"></i> Descargar PDF</a></td>
        `;
        tbody.appendChild(tr);
    });
}

function cerrarResultados() {
    document.getElementById('vistaResultados').style.display = 'none';
    document.getElementById('vistaFormulario').style.display = 'flex';
}

// ========== VER COMPROBANTE (MODAL) ==========
function verComprobante(index) {
    const datos = resultadosFiltrados[index];
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const modal = document.getElementById('modalVerCP');
    const contenido = document.getElementById('contenidoModalCP');
    
    const fechaEmision = obtenerFechaEmision(datos);
    
    // Generar filas de items
    let filasItems = '';
    if (datos.items && datos.items.length > 0) {
        datos.items.forEach(item => {
            // Para ND los items tienen estructura diferente (aumento en vez de importeTotal)
            const importe = item.importeTotal || item.aumento || 0;
            filasItems += `
                <tr>
                    <td style="text-align:center; border:1px solid #000; padding:4px;">${(item.cantidad || 1).toFixed(2)}</td>
                    <td style="text-align:center; border:1px solid #000; padding:4px;">${item.unidadMedidaTexto || item.unidadMedida || 'NIU'}</td>
                    <td style="text-align:left; border:1px solid #000; padding:4px;">${(item.descripcion || '').toUpperCase()}</td>
                    <td style="text-align:right; border:1px solid #000; padding:4px;">${(item.valorUnitario || importe || 0).toFixed(2)}</td>
                    <td style="text-align:right; border:1px solid #000; padding:4px;">${(item.descuento || 0).toFixed(2)}</td>
                    <td style="text-align:right; border:1px solid #000; padding:4px;">${importe.toFixed(2)}</td>
                    <td style="text-align:right; border:1px solid #000; padding:4px;">${(item.montoICBPER || 0).toFixed(2)}</td>
                </tr>`;
        });
    }
    
    // Determinar tipo de documento
    let tipoDoc = 'FACTURA ELECTRÓNICA';
    let docRef = '';
    if (tipoConsultaActual === 'NC_EMITIDAS') {
        tipoDoc = 'NOTA DE CRÉDITO ELECTRÓNICA';
        docRef = datos.facturaRef ? `<div><strong>Documento Referencia:</strong> ${datos.facturaRef}</div>` : '';
    }
    if (tipoConsultaActual === 'ND_EMITIDAS') {
        tipoDoc = 'NOTA DE DÉBITO ELECTRÓNICA';
        docRef = datos.facturaRef ? `<div><strong>Documento Referencia:</strong> ${datos.facturaRef}</div>` : '';
    }
    
    // Cliente (factura usa ruc/razonSocial)
    const ruc = datos.cliente?.ruc || datos.cliente?.numDoc || '';
    const razonSocial = datos.cliente?.razonSocial || datos.cliente?.nombre || '';
    const direccion = datos.cliente?.direccion || '';
    
    contenido.innerHTML = `
        <div style="border: 2px solid #000; padding: 15px; font-size: 10px;">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 10px;">
                <div style="flex: 1;">
                    <div style="font-weight: bold; font-size: 11px;">${usuarioData.razonSocial || 'EMPRESA EMISORA S.A.C.'}</div>
                    <div style="font-size: 9px; margin-top: 3px;">${usuarioData.direccion || 'Dirección del emisor'}</div>
                    <div style="font-size: 9px;">${usuarioData.ubigeo || ''}</div>
                </div>
                <div style="border: 2px solid #000; padding: 8px 15px; text-align: center; min-width: 180px;">
                    <div style="font-weight: bold;">${tipoDoc}</div>
                    <div style="font-weight: bold;">RUC: ${usuarioData.ruc || '20123456789'}</div>
                    <div style="font-weight: bold;">${datos.serie} - ${datos.numero}</div>
                </div>
            </div>
            
            <div style="margin-bottom: 10px;">
                <div><strong>Fecha de Emisión:</strong> ${fechaEmision}</div>
                ${docRef}
                ${datos.motivo ? `<div><strong>Motivo:</strong> ${datos.motivo}</div>` : ''}
                ${datos.tipoTexto ? `<div><strong>Tipo:</strong> ${datos.tipoTexto}</div>` : ''}
                <div><strong>Señor(es):</strong> ${razonSocial}</div>
                <div><strong>RUC:</strong> ${ruc}</div>
                ${direccion ? `<div><strong>Dirección:</strong> ${direccion}</div>` : ''}
                <div><strong>Tipo de Moneda:</strong> ${datos.moneda || 'SOLES'}</div>
            </div>
            
            <table style="width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 9px;">
                <thead>
                    <tr style="background: #f0f0f0;">
                        <th style="border: 1px solid #000; padding: 4px;">Cantidad</th>
                        <th style="border: 1px solid #000; padding: 4px;">Unidad</th>
                        <th style="border: 1px solid #000; padding: 4px;">Descripción</th>
                        <th style="border: 1px solid #000; padding: 4px;">V. Unit.</th>
                        <th style="border: 1px solid #000; padding: 4px;">Desc.</th>
                        <th style="border: 1px solid #000; padding: 4px;">Importe</th>
                        <th style="border: 1px solid #000; padding: 4px;">ICBPER</th>
                    </tr>
                </thead>
                <tbody>
                    ${filasItems || '<tr><td colspan="7" style="text-align:center; padding:10px;">Sin items</td></tr>'}
                </tbody>
            </table>
            
            <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
                <div style="min-width: 200px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span>Sub Total:</span>
                        <span style="border: 1px solid #000; padding: 2px 5px; min-width: 80px; text-align: right;">S/ ${(datos.subTotal || datos.valorVenta || 0).toFixed(2)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                        <span>IGV (18%):</span>
                        <span style="border: 1px solid #000; padding: 2px 5px; min-width: 80px; text-align: right;">S/ ${(datos.totalIGV || 0).toFixed(2)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-weight: bold;">
                        <span>IMPORTE TOTAL:</span>
                        <span style="border: 1px solid #000; padding: 2px 5px; min-width: 80px; text-align: right;">S/ ${(datos.importeTotal || 0).toFixed(2)}</span>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 10px; font-weight: bold; text-align: right;">
                SON: ${datos.montoLetras || numeroALetras(datos.importeTotal || 0)}
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
}

function cerrarModalCP() {
    document.getElementById('modalVerCP').style.display = 'none';
}

// ========== DESCARGAR XML ==========
function descargarXML(index) {
    const datos = resultadosFiltrados[index];
    const fechaEmision = obtenerFechaEmision(datos);
    mostrarNotificacion('Descargando archivo XML...', 'info');
    
    let tipoDoc = '01'; // Factura
    let tipoNombre = 'Factura';
    if (tipoConsultaActual === 'NC_EMITIDAS') { tipoDoc = '07'; tipoNombre = 'NC'; }
    if (tipoConsultaActual === 'ND_EMITIDAS') { tipoDoc = '08'; tipoNombre = 'ND'; }
    
    const ruc = datos.cliente?.ruc || '';
    const razonSocial = datos.cliente?.razonSocial || '';
    
    const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2">
    <cbc:ID>${datos.serie}-${datos.numero}</cbc:ID>
    <cbc:IssueDate>${fechaEmision}</cbc:IssueDate>
    <cbc:InvoiceTypeCode>${tipoDoc}</cbc:InvoiceTypeCode>
    ${datos.facturaRef ? `<cac:BillingReference><cac:InvoiceDocumentReference><cbc:ID>${datos.facturaRef}</cbc:ID></cac:InvoiceDocumentReference></cac:BillingReference>` : ''}
    <cac:AccountingCustomerParty>
        <cac:Party>
            <cac:PartyIdentification><cbc:ID schemeID="6">${ruc}</cbc:ID></cac:PartyIdentification>
            <cac:PartyLegalEntity><cbc:RegistrationName>${razonSocial}</cbc:RegistrationName></cac:PartyLegalEntity>
        </cac:Party>
    </cac:AccountingCustomerParty>
    <cac:TaxTotal>
        <cbc:TaxAmount currencyID="PEN">${(datos.totalIGV || 0).toFixed(2)}</cbc:TaxAmount>
    </cac:TaxTotal>
    <cac:LegalMonetaryTotal>
        <cbc:PayableAmount currencyID="PEN">${(datos.importeTotal || 0).toFixed(2)}</cbc:PayableAmount>
    </cac:LegalMonetaryTotal>
</Invoice>`;
    
    const blob = new Blob([xmlContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tipoNombre}_${datos.serie}-${datos.numero}.xml`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setTimeout(() => mostrarNotificacion('Archivo XML descargado correctamente', 'success'), 500);
}

// ========== DESCARGAR PDF ==========
function descargarPDF(index) {
    const datos = resultadosFiltrados[index];
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const fechaEmision = obtenerFechaEmision(datos);
    
    mostrarNotificacion('Generando PDF...', 'info');
    
    // Generar filas de items
    let filasItems = '';
    if (datos.items && datos.items.length > 0) {
        datos.items.forEach(item => {
            const importe = item.importeTotal || item.aumento || 0;
            filasItems += `
                <tr>
                    <td class="center">${(item.cantidad || 1).toFixed(2)}</td>
                    <td class="center">${item.unidadMedidaTexto || item.unidadMedida || 'NIU'}</td>
                    <td class="left">${(item.descripcion || '').toUpperCase()}</td>
                    <td class="right">${(item.valorUnitario || importe || 0).toFixed(6)}</td>
                    <td class="right">${(item.descuento || 0).toFixed(2)}</td>
                    <td class="right">${importe.toFixed(2)}</td>
                    <td class="right">${(item.montoICBPER || 0).toFixed(2)}</td>
                </tr>`;
        });
    }
    
    // Tipo de documento
    let tipoDoc = 'FACTURA ELECTRONICA';
    let docRefHTML = '';
    if (tipoConsultaActual === 'NC_EMITIDAS') {
        tipoDoc = 'NOTA DE CREDITO ELECTRONICA';
        if (datos.facturaRef) docRefHTML = `<div class="dato-fila full"><span class="dato-label">Doc. Referencia</span><span class="dato-separador">:</span><span class="dato-valor">${datos.facturaRef}</span></div>`;
    }
    if (tipoConsultaActual === 'ND_EMITIDAS') {
        tipoDoc = 'NOTA DE DEBITO ELECTRONICA';
        if (datos.facturaRef) docRefHTML = `<div class="dato-fila full"><span class="dato-label">Doc. Referencia</span><span class="dato-separador">:</span><span class="dato-valor">${datos.facturaRef}</span></div>`;
    }
    
    const ruc = datos.cliente?.ruc || '';
    const razonSocial = datos.cliente?.razonSocial || '';
    const direccion = datos.cliente?.direccion || '';
    
    const ventanaPDF = window.open('', '_blank');
    ventanaPDF.document.write(`
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>${tipoDoc} - ${datos.serie}-${datos.numero}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; font-size: 10px; padding: 15px; background: #fff; }
        .container { max-width: 800px; margin: 0 auto; border: 2px solid #000; padding: 15px; }
        .cabecera { display: flex; justify-content: space-between; margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid #000; }
        .emisor-info { flex: 1; }
        .emisor-nombre { font-size: 11px; font-weight: bold; }
        .emisor-direccion { font-size: 9px; margin-top: 2px; }
        .recuadro { border: 2px solid #000; padding: 8px 15px; text-align: center; min-width: 180px; }
        .recuadro-titulo { font-size: 10px; font-weight: bold; }
        .recuadro-ruc { font-size: 10px; font-weight: bold; margin-top: 3px; }
        .recuadro-serie { font-size: 10px; font-weight: bold; margin-top: 3px; }
        .datos-comprobante { display: flex; flex-wrap: wrap; padding: 8px 0; border-bottom: 1px solid #000; }
        .dato-fila { display: flex; width: 50%; margin-bottom: 3px; font-size: 10px; }
        .dato-fila.full { width: 100%; }
        .dato-label { min-width: 120px; }
        .dato-separador { width: 10px; text-align: center; }
        .dato-valor { font-weight: bold; }
        .tabla-items { width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 9px; }
        .tabla-items th { background: #fff; border: 1px solid #000; padding: 4px; text-align: center; }
        .tabla-items td { border: 1px solid #000; padding: 4px; }
        .tabla-items td.center { text-align: center; }
        .tabla-items td.left { text-align: left; }
        .tabla-items td.right { text-align: right; }
        .seccion-totales { display: flex; justify-content: flex-end; margin-bottom: 5px; }
        .totales-caja { min-width: 220px; }
        .fila-total { display: flex; justify-content: space-between; font-size: 10px; margin-bottom: 2px; }
        .fila-total span:first-child { text-align: right; min-width: 110px; }
        .fila-total span:last-child { min-width: 80px; text-align: right; border: 1px solid #000; padding: 1px 3px; }
        .fila-total.destacado span:last-child { font-weight: bold; }
        .monto-letras { padding: 8px 0; font-size: 10px; font-weight: bold; text-align: right; border-bottom: 1px solid #000; }
        .footer-validacion { margin-top: 10px; padding: 8px; border: 1px solid #000; font-size: 8px; text-align: center; }
        .marca-agua { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-45deg); font-size: 60px; color: rgba(200, 200, 200, 0.25); font-weight: bold; z-index: -1; }
        @media print { body { padding: 0; } .container { border: 2px solid #000; } }
    </style>
</head>
<body>
    <div class="marca-agua">DOCUMENTO EDUCATIVO</div>
    <div class="container">
        <div class="cabecera">
            <div class="emisor-info">
                <div class="emisor-nombre">${usuarioData.razonSocial || 'EMPRESA EMISORA S.A.C.'}</div>
                <div class="emisor-direccion">${usuarioData.direccion || 'Dirección del emisor'}</div>
                <div class="emisor-direccion">${usuarioData.ubigeo || ''}</div>
            </div>
            <div class="recuadro">
                <div class="recuadro-titulo">${tipoDoc}</div>
                <div class="recuadro-ruc">RUC: ${usuarioData.ruc || '20123456789'}</div>
                <div class="recuadro-serie">${datos.serie} - ${datos.numero}</div>
            </div>
        </div>
        
        <div class="datos-comprobante">
            <div class="dato-fila">
                <span class="dato-label">Fecha de Emisión</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${fechaEmision}</span>
            </div>
            <div class="dato-fila"></div>
            ${docRefHTML}
            ${datos.motivo ? `<div class="dato-fila full"><span class="dato-label">Motivo</span><span class="dato-separador">:</span><span class="dato-valor">${datos.motivo}</span></div>` : ''}
            <div class="dato-fila full">
                <span class="dato-label">Señor(es)</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${razonSocial}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">RUC</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${ruc}</span>
            </div>
            <div class="dato-fila"></div>
            ${direccion ? `<div class="dato-fila full"><span class="dato-label">Dirección</span><span class="dato-separador">:</span><span class="dato-valor">${direccion}</span></div>` : ''}
            <div class="dato-fila">
                <span class="dato-label">Tipo de Moneda</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${datos.moneda || 'SOLES'}</span>
            </div>
        </div>
        
        <table class="tabla-items">
            <thead>
                <tr>
                    <th>Cantidad</th>
                    <th>Unidad<br>Medida</th>
                    <th>Descripción</th>
                    <th>Valor Unitario(*)</th>
                    <th>Descuento(*)</th>
                    <th>Importe de Venta(**)</th>
                    <th>ICBPER</th>
                </tr>
            </thead>
            <tbody>
                ${filasItems || '<tr><td colspan="7" style="text-align:center;">Sin items</td></tr>'}
            </tbody>
        </table>
        
        <div class="seccion-totales">
            <div class="totales-caja">
                <div class="fila-total">
                    <span>Sub Total :</span>
                    <span>S/ ${(datos.subTotal || datos.valorVenta || 0).toFixed(2)}</span>
                </div>
                <div class="fila-total">
                    <span>IGV (18%) :</span>
                    <span>S/ ${(datos.totalIGV || 0).toFixed(2)}</span>
                </div>
                <div class="fila-total">
                    <span>ICBPER :</span>
                    <span>S/ ${(datos.totalICBPER || 0).toFixed(2)}</span>
                </div>
                <div class="fila-total destacado">
                    <span>Importe Total :</span>
                    <span>S/ ${(datos.importeTotal || 0).toFixed(2)}</span>
                </div>
            </div>
        </div>
        
        <div class="monto-letras">
            SON: ${datos.montoLetras || numeroALetras(datos.importeTotal || 0)}
        </div>
        
        <div class="footer-validacion">
            Esta es una representación impresa del Comprobante Electrónico, generada en el Sistema de la SUNAT.
            Consulte su validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe">www.sunat.gob.pe</a>
        </div>
    </div>
    <script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
    ventanaPDF.document.close();
    
    setTimeout(() => mostrarNotificacion('PDF generado correctamente', 'success'), 500);
}

function solicitarDescargaMasiva() {
    const fechaInicio = document.getElementById('fechaInicio').value;
    const fechaFin = document.getElementById('fechaFin').value;
    
    if (!fechaInicio || !fechaFin) {
        mostrarNotificacion('Debe ingresar las fechas de inicio y fin', 'error');
        return;
    }
    
    mostrarNotificacion('Solicitud de descarga masiva registrada. Recibirá una notificación cuando esté lista.', 'success');
}

// ========== UTILIDADES ==========
function numeroALetras(numero) {
    const unidades = ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
    const especiales = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISÉIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE'];
    const decenas = ['', '', 'VEINTE', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
    const centenas = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];

    if (numero === 0) return 'CERO Y 00/100 SOLES';
    const entero = Math.floor(numero);
    const decimales = Math.round((numero - entero) * 100);
    let resultado = '';
    if (entero >= 1000) {
        const miles = Math.floor(entero / 1000);
        resultado += miles === 1 ? 'MIL ' : convertirCentenas(miles, unidades, especiales, decenas, centenas) + ' MIL ';
    }
    const resto = entero % 1000;
    if (resto > 0) resultado += resto === 100 ? 'CIEN' : convertirCentenas(resto, unidades, especiales, decenas, centenas);
    return `${resultado.trim()} Y ${decimales.toString().padStart(2, '0')}/100 SOLES`;
}

function convertirCentenas(numero, unidades, especiales, decenas, centenas) {
    let resultado = '';
    if (numero >= 100) { resultado += centenas[Math.floor(numero / 100)] + ' '; numero %= 100; }
    if (numero >= 20) { resultado += decenas[Math.floor(numero / 10)]; if (numero % 10 > 0) resultado += ' Y ' + unidades[numero % 10]; }
    else if (numero >= 10) { resultado += especiales[numero - 10]; }
    else if (numero > 0) { resultado += unidades[numero]; }
    return resultado.trim();
}

function imprimirResultados() { window.print(); }
function salirConsulta() { window.location.href = 'menu-sol.php'; }

function mostrarNotificacion(mensaje, tipo = 'info') {
    const notificacionExistente = document.querySelector('.notificacion');
    if (notificacionExistente) notificacionExistente.remove();
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion ${tipo}`;
    const iconos = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
    notificacion.innerHTML = `<i class="fas ${iconos[tipo]}"></i><span>${mensaje}</span>`;
    document.body.appendChild(notificacion);
    setTimeout(() => {
        notificacion.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notificacion.remove(), 300);
    }, 4000);
}