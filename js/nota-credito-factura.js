/**
 * NOTA DE CRÉDITO ELECTRÓNICA - FACTURA - JavaScript
 * Sistema para anular facturas electrónicas
 */

let facturaSeleccionada = null;
let correlativoNCF = 1;
let datosNCF = {};

const TIPOS_NCF = {
    '01': 'ANULACIÓN DE LA OPERACIÓN',
    '02': 'ANULACIÓN POR ERROR EN EL RUC',
    '03': 'DESCUENTO GLOBAL',
    '04': 'DEVOLUCIÓN TOTAL',
    '05': 'CORRECCIÓN POR ERROR EN LA DESCRIPCIÓN',
    '06': 'DEVOLUCIÓN POR ITEM',
    '07': 'DESCUENTO POR ITEM',
    '08': 'OTROS CONCEPTOS',
    '09': 'AJUSTES - MONTOS Y/O FECHAS DE PAGO'
};

const MENSAJES_NCF = {
    '01': 'Este tipo de nota de crédito electrónica puede ser utilizada cuando se requiera anular una venta o transacción comercial. Sólo necesita ingresar el número de factura electrónica correspondiente, y seguir las instrucciones que el sistema le indique.',
    '02': 'Este tipo de nota de crédito se utiliza cuando hay un error en el RUC del cliente.',
    '03': 'Este tipo de nota de crédito se utiliza para aplicar descuentos globales.',
    '04': 'Este tipo de nota de crédito se utiliza para devoluciones totales del producto o servicio.',
    '05': 'Este tipo de nota de crédito se utiliza para corregir errores en la descripción de los items.',
    '06': 'Este tipo de nota de crédito se utiliza para devoluciones parciales de items específicos.',
    '07': 'Este tipo de nota de crédito se utiliza para descuentos por item.',
    '08': 'Este tipo de nota de crédito se utiliza para otros conceptos.',
    '09': 'Este tipo de nota de crédito se utiliza para ajustes de montos y/o fechas de pago.'
};

document.addEventListener('DOMContentLoaded', function () {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php?redirect=nota-credito-factura';
        return;
    }
    cargarDatosUsuario();
    inicializarFechaHora();
    inicializarFechaEmision();
    cargarCorrelativoNCF();
});

function cargarDatosUsuario() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (usuario) {
        const datos = JSON.parse(usuario);
        const nombreEl = document.getElementById('nombreUsuario');
        if (nombreEl && datos.razonSocial) nombreEl.textContent = datos.razonSocial;
        const estadoEl = document.getElementById('estadoDomicilio');
        if (estadoEl) estadoEl.textContent = datos.condicionDomicilio || 'Habido';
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

function inicializarFechaEmision() {
    const selectFecha = document.getElementById('fechaEmisionNC');
    if (!selectFecha) return;
    const ahora = new Date();
    for (let i = 0; i < 7; i++) {
        const fecha = new Date(ahora);
        fecha.setDate(fecha.getDate() - i);
        const dia = String(fecha.getDate()).padStart(2, '0');
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const anio = fecha.getFullYear();
        const option = document.createElement('option');
        option.value = `${anio}-${mes}-${dia}`;
        option.textContent = `${dia}/${mes}/${anio}`;
        if (i === 0) option.selected = true;
        selectFecha.appendChild(option);
    }
}

function cargarCorrelativoNCF() {
    const guardado = localStorage.getItem('correlativo_nc_factura');
    if (guardado) correlativoNCF = parseInt(guardado) || 1;
}

function guardarCorrelativoNCF() {
    localStorage.setItem('correlativo_nc_factura', correlativoNCF.toString());
}

function toggleSubmenuNCF(elemento) {
    const submenu = elemento.nextElementSibling;
    const icono = elemento.querySelector('i');
    if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
        const isVisible = submenu.style.display === 'block';
        submenu.style.display = isVisible ? 'none' : 'block';
        if (icono) {
            icono.classList.toggle('fa-caret-right', isVisible);
            icono.classList.toggle('fa-caret-down', !isVisible);
        }
    }
}

function volverMenuSOL() { window.location.href = 'menu-sol.php'; }

function cerrarSesion() {
    if (confirm('¿Está seguro de cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = 'sol.php';
    }
}

function obtenerFacturasEmitidas() {
    const facturas = localStorage.getItem('facturas_emitidas');
    console.log('Facturas en localStorage:', facturas);
    return facturas ? JSON.parse(facturas) : [];
}

function buscarFactura(serie, numero) {
    const facturas = obtenerFacturasEmitidas();
    console.log('Buscando factura:', serie, numero);
    console.log('Total facturas:', facturas.length);
    
    // Limpiar el número (quitar guiones, espacios, etc.)
    const numLimpio = String(numero).replace(/[-\s]/g, '').trim();
    const numFormateado4 = String(numLimpio).padStart(4, '0');
    const numFormateado8 = String(numLimpio).padStart(8, '0');
    const numSinCeros = String(parseInt(numLimpio, 10));
    
    // Buscar con diferentes formatos de número
    const encontrada = facturas.find(f => {
        const serieCoincide = f.serie === serie.toUpperCase();
        const numCoincide = f.numero === numLimpio || 
                           f.numero === numFormateado4 || 
                           f.numero === numFormateado8 ||
                           f.numero === numSinCeros ||
                           String(f.numero) === numLimpio ||
                           String(f.numero).padStart(4, '0') === numFormateado4;
        return serieCoincide && numCoincide;
    });
    
    console.log('Factura encontrada:', encontrada);
    return encontrada;
}

function cambiarTipoNC() {
    const tipo = document.getElementById('tipoNotaCredito').value;
    const mensajeDiv = document.getElementById('mensajeInfoNC');
    const textoInfo = document.getElementById('textoInfoNC');
    if (tipo && MENSAJES_NCF[tipo]) {
        textoInfo.textContent = MENSAJES_NCF[tipo];
        mensajeDiv.style.display = 'block';
    } else {
        mensajeDiv.style.display = 'none';
    }
}

function verFacturaVenta() {
    const serie = document.getElementById('serieFE').value.trim().toUpperCase();
    const numero = document.getElementById('numeroFE').value.trim();
    if (!serie || !numero) {
        mostrarNotificacion('Debe ingresar la serie y número de la factura', 'warning');
        return;
    }
    const factura = buscarFactura(serie, numero);
    if (!factura) {
        mostrarNotificacion('No se encontró la factura especificada', 'error');
        return;
    }
    if (factura.anulada) {
        mostrarNotificacion('Esta factura ya fue anulada con la NC ' + factura.ncAnulacion, 'warning');
        return;
    }
    facturaSeleccionada = factura;
    mostrarModalFactura(factura);
}

function mostrarModalFactura(factura) {
    const contenido = document.getElementById('modalFacturaContenido');
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    
    let filasItems = '';
    factura.items.forEach(item => {
        const valorUnitario = item.valorUnitario || 0;
        const cantidad = item.cantidad || 0;
        const descuento = item.descuento || 0;
        const importeVenta = item.importeTotal || (cantidad * valorUnitario);
        
        filasItems += `
            <tr>
                <td>${cantidad.toFixed(2)}</td>
                <td>${item.unidadMedidaTexto || 'UNIDAD (BIENES)'}</td>
                <td>${item.descripcion.toUpperCase()}</td>
                <td>${valorUnitario.toFixed(2)}</td>
                <td>${descuento.toFixed(2)}</td>
                <td>${importeVenta.toFixed(2)}</td>
            </tr>`;
    });
    
    contenido.innerHTML = `
        <div class="modal-factura-preview">
            <!-- Cabecera -->
            <div class="modal-factura-cabecera">
                <div class="modal-factura-emisor">
                    <div class="modal-factura-emisor-nombre">${usuarioData.nombreComercial || 'SERVICIOS GENERALES'}</div>
                    <div class="modal-factura-emisor-razon">${usuarioData.razonSocial || 'EMPRESA DEMO MYPE S.A.C.'}</div>
                    <div class="modal-factura-emisor-direccion">${usuarioData.direccion || 'AV. SIMULADOR 123, LIMA'}</div>
                    <div class="modal-factura-emisor-ubigeo">${usuarioData.ubigeo || 'BELLAVISTA - PROV. CONST. DEL CALLAO'}</div>
                </div>
                <div class="modal-factura-recuadro">
                    <div class="modal-factura-recuadro-titulo">FACTURA ELECTRÓNICA</div>
                    <div class="modal-factura-recuadro-ruc">RUC: ${usuarioData.ruc || '20601234567'}</div>
                    <div class="modal-factura-recuadro-serie">${factura.serie}-${factura.numero}</div>
                </div>
            </div>
            
            <!-- Datos del comprobante -->
            <div class="modal-factura-datos">
                <div class="modal-factura-dato">
                    <span class="modal-factura-dato-label">Fecha de Emisión</span>
                    <span class="modal-factura-dato-valor">: ${factura.fechaEmision || '-'}</span>
                </div>
                <div class="modal-factura-dato">
                    <span class="modal-factura-dato-label">Forma de Pago</span>
                    <span class="modal-factura-dato-valor">: ${factura.tipoTransaccion || 'Contado'}</span>
                </div>
                <div class="modal-factura-dato">
                    <span class="modal-factura-dato-label">Señor(es)</span>
                    <span class="modal-factura-dato-valor">: ${factura.cliente?.razonSocial || '-'}</span>
                </div>
                <div class="modal-factura-dato">
                    <span class="modal-factura-dato-label">RUC</span>
                    <span class="modal-factura-dato-valor">: ${factura.cliente?.ruc || '-'}</span>
                </div>
                <div class="modal-factura-dato">
                    <span class="modal-factura-dato-label">Dirección</span>
                    <span class="modal-factura-dato-valor">: ${factura.cliente?.direccion || '-'}</span>
                </div>
                <div class="modal-factura-dato">
                    <span class="modal-factura-dato-label">Tipo de Moneda</span>
                    <span class="modal-factura-dato-valor">: ${factura.moneda || 'SOLES'}</span>
                </div>
            </div>
            
            <!-- Tabla de items -->
            <table class="modal-factura-tabla">
                <thead>
                    <tr>
                        <th>Cantidad</th>
                        <th>Unidad Medida</th>
                        <th>Descripción</th>
                        <th>Valor Unitario(*)</th>
                        <th>Descuento</th>
                        <th>Importe Venta(**)</th>
                    </tr>
                </thead>
                <tbody>${filasItems}</tbody>
            </table>
            
            <!-- Totales -->
            <div class="modal-factura-totales">
                <div class="modal-factura-totales-box">
                    <div class="modal-factura-total-fila">
                        <span>Sub Total Ventas :</span>
                        <span>S/ ${factura.subTotal?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div class="modal-factura-total-fila">
                        <span>Anticipos :</span>
                        <span>S/ 0.00</span>
                    </div>
                    <div class="modal-factura-total-fila">
                        <span>Descuentos :</span>
                        <span>S/ 0.00</span>
                    </div>
                    <div class="modal-factura-total-fila">
                        <span>Valor Venta :</span>
                        <span>S/ ${factura.subTotal?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div class="modal-factura-total-fila">
                        <span>IGV :</span>
                        <span>S/ ${factura.totalIGV?.toFixed(2) || '0.00'}</span>
                    </div>
                    <div class="modal-factura-total-fila total-final">
                        <span>Importe Total :</span>
                        <span>S/ ${factura.importeTotal?.toFixed(2) || '0.00'}</span>
                    </div>
                </div>
            </div>
        </div>`;
    
    document.getElementById('modalVerFactura').style.display = 'flex';
}

function cerrarModalFactura() {
    document.getElementById('modalVerFactura').style.display = 'none';
}

function continuarNC() {
    const tipoNC = document.getElementById('tipoNotaCredito').value;
    const serie = document.getElementById('serieFE').value.trim().toUpperCase();
    const numero = document.getElementById('numeroFE').value.trim();
    const motivo = document.getElementById('motivoNC').value.trim().toUpperCase();
    if (!tipoNC) { mostrarNotificacion('Debe seleccionar el tipo de Nota de Crédito', 'warning'); return; }
    if (!serie || !numero) { mostrarNotificacion('Debe ingresar la serie y número de la factura', 'warning'); return; }
    if (!motivo) { mostrarNotificacion('Debe ingresar el motivo o sustento', 'warning'); return; }
    const factura = buscarFactura(serie, numero);
    if (!factura) { mostrarNotificacion('No se encontró la factura especificada', 'error'); return; }
    if (factura.anulada) { mostrarNotificacion('Esta factura ya fue anulada con la NC ' + factura.ncAnulacion, 'warning'); return; }
    facturaSeleccionada = factura;
    datosNCF = { tipo: tipoNC, tipoTexto: TIPOS_NCF[tipoNC], serie: serie, numero: numero, motivo: motivo, fechaEmision: document.getElementById('fechaEmisionNC').value };
    mostrarResumenNC();
}

function setText(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
}

function mostrarResumenNC() {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const serieNC = 'FF01';
    const numeroNC = String(correlativoNCF).padStart(4, '0');
    setText('ncEmisorNombre', usuarioData.nombreComercial || 'SERVICIOS GENERALES');
    setText('ncEmisorRazon', usuarioData.razonSocial || 'EMPRESA DEMO MYPE S.A.C.');
    setText('ncEmisorDireccion', usuarioData.direccion || 'AV. SIMULADOR 123, LIMA');
    setText('ncEmisorUbigeo', usuarioData.ubigeo || 'BELLAVISTA - PROV. CONST. DEL CALLAO');
    setText('ncRUC', 'RUC: ' + (usuarioData.ruc || '20601234567'));
    setText('ncSerieNumero', `${serieNC}-${numeroNC}`);
    setText('ncTipoTexto', datosNCF.tipoTexto);
    setText('ncFacturaRef', `${datosNCF.serie} - ${String(datosNCF.numero).padStart(4, '0')}`);
    setText('ncCliente', facturaSeleccionada.cliente.razonSocial || '-');
    setText('ncMoneda', facturaSeleccionada.moneda);
    setText('ncMotivo', datosNCF.motivo);
    actualizarTablaItemsNC('ncTbodyItems');
    setText('ncOtrosCargos', 'S/0.00');
    setText('ncOtrosTributos', 'S/0.00');
    setText('ncImporteTotal', `S/${facturaSeleccionada.importeTotal.toFixed(2)}`);
    setText('ncMontoLetras', facturaSeleccionada.montoLetras || numeroALetras(facturaSeleccionada.importeTotal));
    setText('ncOpGravada', `S/ ${facturaSeleccionada.subTotal.toFixed(2)}`);
    setText('ncOpExonerada', 'S/ 0.00');
    setText('ncOpInafecta', 'S/ 0.00');
    setText('ncISC', 'S/ 0.00');
    setText('ncIGV', `S/ ${facturaSeleccionada.totalIGV.toFixed(2)}`);
    setText('ncOtrosCargos2', 'S/ 0.00');
    setText('ncOtrosTributos2', 'S/ 0.00');
    setText('ncRedondeo', 'S/ 0.00');
    setText('ncImporteTotal2', `S/ ${facturaSeleccionada.importeTotal.toFixed(2)}`);
    document.getElementById('paso1DatosNC').style.display = 'none';
    document.getElementById('paso2ResumenNC').style.display = 'flex';
}

function actualizarTablaItemsNC(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    tbody.innerHTML = '';
    facturaSeleccionada.items.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${item.cantidad.toFixed(2)}</td><td>${item.unidadMedidaTexto || 'UNIDAD'}</td><td>${item.codigo || '-'}</td><td style="text-align:left;">${item.descripcion.toUpperCase()}</td><td style="text-align:right;">${item.valorUnitario.toFixed(2)}</td><td style="text-align:right;">${item.importeTotal.toFixed(2)}</td>`;
        tbody.appendChild(tr);
    });
}

function retrocederNC() {
    document.getElementById('paso2ResumenNC').style.display = 'none';
    document.getElementById('paso1DatosNC').style.display = 'flex';
}

function cancelarNC() {
    if (confirm('¿Está seguro de cancelar? Se perderán los datos ingresados.')) limpiarFormularioNC();
}

function cerrarNC() { cancelarNC(); }

function limpiarFormularioNC() {
    document.getElementById('tipoNotaCredito').value = '';
    document.getElementById('serieFE').value = 'E001';
    document.getElementById('numeroFE').value = '';
    document.getElementById('motivoNC').value = '';
    document.getElementById('mensajeInfoNC').style.display = 'none';
    facturaSeleccionada = null;
    datosNCF = {};
    document.getElementById('paso2ResumenNC').style.display = 'none';
    document.getElementById('paso3EmitidaNC').style.display = 'none';
    document.getElementById('paso1DatosNC').style.display = 'flex';
}

function emitirNC() { document.getElementById('modalConfirmarNC').style.display = 'flex'; }

function cerrarModalConfirmarNC() { document.getElementById('modalConfirmarNC').style.display = 'none'; }

function confirmarEmisionNC() {
    cerrarModalConfirmarNC();
    mostrarNotificacion('Procesando emisión...', 'info');
    setTimeout(() => {
        const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
        const serieNC = 'FF01';
        const numeroNC = String(correlativoNCF).padStart(4, '0');
        correlativoNCF++;
        guardarCorrelativoNCF();
        marcarFacturaAnulada(datosNCF.serie, datosNCF.numero, `${serieNC}-${numeroNC}`);
        guardarNCEmitida(serieNC, numeroNC);
        setText('ncEmitidaEmisorNombre', usuarioData.nombreComercial || 'SERVICIOS GENERALES');
        setText('ncEmitidaEmisorRazon', usuarioData.razonSocial || 'EMPRESA DEMO MYPE S.A.C.');
        setText('ncEmitidaEmisorDireccion', usuarioData.direccion || 'AV. SIMULADOR 123, LIMA');
        setText('ncEmitidaEmisorUbigeo', usuarioData.ubigeo || 'BELLAVISTA - PROV. CONST. DEL CALLAO');
        setText('ncEmitidaRUC', 'RUC: ' + (usuarioData.ruc || '20601234567'));
        setText('ncEmitidaSerieNumero', `${serieNC}-${numeroNC}`);
        setText('ncEmitidaTipoTexto', datosNCF.tipoTexto);
        setText('ncEmitidaFacturaRef', `${datosNCF.serie} - ${String(datosNCF.numero).padStart(4, '0')}`);
        setText('ncEmitidaCliente', facturaSeleccionada.cliente.razonSocial || '-');
        setText('ncEmitidaMoneda', facturaSeleccionada.moneda);
        setText('ncEmitidaMotivo', datosNCF.motivo);
        actualizarTablaItemsNC('ncEmitidaTbodyItems');
        setText('ncEmitidaOtrosCargos', 'S/0.00');
        setText('ncEmitidaOtrosTributos', 'S/0.00');
        setText('ncEmitidaImporteTotal', `S/${facturaSeleccionada.importeTotal.toFixed(2)}`);
        setText('ncEmitidaMontoLetras', facturaSeleccionada.montoLetras || numeroALetras(facturaSeleccionada.importeTotal));
        setText('ncEmitidaOpGravada', `S/ ${facturaSeleccionada.subTotal.toFixed(2)}`);
        setText('ncEmitidaOpExonerada', 'S/ 0.00');
        setText('ncEmitidaOpInafecta', 'S/ 0.00');
        setText('ncEmitidaISC', 'S/ 0.00');
        setText('ncEmitidaIGV', `S/ ${facturaSeleccionada.totalIGV.toFixed(2)}`);
        setText('ncEmitidaOtrosCargos2', 'S/ 0.00');
        setText('ncEmitidaOtrosTributos2', 'S/ 0.00');
        setText('ncEmitidaRedondeo', 'S/ 0.00');
        setText('ncEmitidaImporteTotal2', `S/ ${facturaSeleccionada.importeTotal.toFixed(2)}`);
        document.getElementById('paso2ResumenNC').style.display = 'none';
        document.getElementById('paso3EmitidaNC').style.display = 'flex';
        mostrarNotificacion('¡Nota de Crédito emitida exitosamente!', 'success');
    }, 1500);
}

function marcarFacturaAnulada(serie, numero, ncNumero) {
    const facturas = obtenerFacturasEmitidas();
    const numFormateado = String(numero).padStart(4, '0');
    const index = facturas.findIndex(f => f.serie === serie.toUpperCase() && f.numero === numFormateado);
    if (index !== -1) {
        facturas[index].anulada = true;
        facturas[index].ncAnulacion = ncNumero;
        facturas[index].fechaAnulacion = new Date().toISOString();
        localStorage.setItem('facturas_emitidas', JSON.stringify(facturas));
    }
}

function guardarNCEmitida(serie, numero) {
    const ncs = JSON.parse(localStorage.getItem('notas_credito_factura_emitidas') || '[]');
    ncs.push({
        serie: serie, numero: numero, tipo: datosNCF.tipo, tipoTexto: datosNCF.tipoTexto,
        facturaRef: `${datosNCF.serie}-${String(datosNCF.numero).padStart(4, '0')}`,
        motivo: datosNCF.motivo, cliente: facturaSeleccionada.cliente, items: facturaSeleccionada.items,
        moneda: facturaSeleccionada.moneda, importeTotal: facturaSeleccionada.importeTotal,
        subTotal: facturaSeleccionada.subTotal, totalIGV: facturaSeleccionada.totalIGV,
        montoLetras: facturaSeleccionada.montoLetras || numeroALetras(facturaSeleccionada.importeTotal),
        fechaEmision: datosNCF.fechaEmision, fechaCreacion: new Date().toISOString()
    });
    localStorage.setItem('notas_credito_factura_emitidas', JSON.stringify(ncs));
}

function descargarPDFNC() { window.print(); }
function descargarXMLNC() { mostrarNotificacion('Archivo XML descargado', 'success'); }
function imprimirNC() { window.print(); }

function cerrarYNuevaNC() {
    if (confirm('¿Desea emitir una nueva Nota de Crédito?')) {
        limpiarFormularioNC();
        mostrarNotificacion('Listo para nueva emisión', 'info');
    }
}

function mostrarNotificacion(mensaje, tipo = 'info') {
    const existente = document.querySelector('.notificacion');
    if (existente) existente.remove();
    const iconos = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-triangle', info: 'info-circle' };
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion ${tipo}`;
    notificacion.innerHTML = `<i class="fas fa-${iconos[tipo]}"></i><span>${mensaje}</span>`;
    document.body.appendChild(notificacion);
    setTimeout(() => {
        notificacion.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}

function numeroALetras(numero) {
    const unidades = ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
    const especiales = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE'];
    const decenas = ['', '', 'VEINTE', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
    const centenas = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];
    
    function convertirGrupo(n) {
        if (n === 0) return '';
        if (n === 100) return 'CIEN';
        let resultado = '';
        const c = Math.floor(n / 100);
        const resto = n % 100;
        if (c > 0) resultado += centenas[c] + ' ';
        if (resto > 0) {
            if (resto < 10) resultado += unidades[resto];
            else if (resto < 16) resultado += especiales[resto - 10];
            else if (resto < 20) resultado += 'DIECI' + unidades[resto - 10];
            else {
                const d = Math.floor(resto / 10);
                const u = resto % 10;
                if (d === 2 && u > 0) resultado += 'VEINTI' + unidades[u];
                else resultado += decenas[d] + (u > 0 ? ' Y ' + unidades[u] : '');
            }
        }
        return resultado.trim();
    }
    
    const parteEntera = Math.floor(numero);
    const parteDecimal = Math.round((numero - parteEntera) * 100);
    let letras = '';
    if (parteEntera === 0) letras = 'CERO';
    else {
        const miles = Math.floor(parteEntera / 1000);
        const resto = parteEntera % 1000;
        if (miles > 0) letras += (miles === 1 ? 'MIL ' : convertirGrupo(miles) + ' MIL ');
        if (resto > 0) letras += convertirGrupo(resto);
    }
    return `${letras.trim()} Y ${String(parteDecimal).padStart(2, '0')}/100 SOLES`;
}