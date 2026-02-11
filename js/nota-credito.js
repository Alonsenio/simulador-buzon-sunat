/**
 * NOTA DE CRÉDITO ELECTRÓNICA - JavaScript
 * Sistema para anular boletas de venta electrónicas
 */

let boletaSeleccionada = null;
let correlativoNC = 1;
let datosNC = {};

const TIPOS_NC = {
    '01': 'ANULACIÓN DE LA OPERACIÓN',
    '02': 'ANULACIÓN POR ERROR EN EL RUC',
    '03': 'DEVOLUCIÓN TOTAL',
    '04': 'CORRECCIÓN POR ERROR EN LA DESCRIPCIÓN',
    '05': 'DEVOLUCIÓN POR ITEM'
};

const MENSAJES_NC = {
    '01': 'Este tipo de nota de crédito electrónica puede ser utilizada cuando se requiera anular una venta o transacción comercial. Sólo necesita ingresar el número de Boleta de Venta electrónica correspondiente, y seguir las instrucciones que el sistema le indique.',
    '02': 'Este tipo de nota de crédito se utiliza cuando hay un error en el RUC del cliente.',
    '03': 'Este tipo de nota de crédito se utiliza para devoluciones totales del producto o servicio.',
    '04': 'Este tipo de nota de crédito se utiliza para corregir errores en la descripción de los items.',
    '05': 'Este tipo de nota de crédito se utiliza para devoluciones parciales de items específicos.'
};

document.addEventListener('DOMContentLoaded', function () {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php?redirect=nota-credito';
        return;
    }
    cargarDatosUsuario();
    inicializarFechaHora();
    inicializarFechaEmision();
    cargarCorrelativoNC();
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

function cargarCorrelativoNC() {
    const guardado = localStorage.getItem('correlativo_nc');
    if (guardado) correlativoNC = parseInt(guardado) || 1;
}

function guardarCorrelativoNC() {
    localStorage.setItem('correlativo_nc', correlativoNC.toString());
}

function toggleSubmenuNC(elemento) {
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

function obtenerBoletasEmitidas() {
    const boletas = localStorage.getItem('boletas_emitidas');
    return boletas ? JSON.parse(boletas) : [];
}

function buscarBoleta(serie, numero) {
    const boletas = obtenerBoletasEmitidas();
    const numFormateado = String(numero).padStart(4, '0');
    return boletas.find(b => b.serie === serie.toUpperCase() && b.numero === numFormateado);
}

function cambiarTipoNC() {
    const tipo = document.getElementById('tipoNotaCredito').value;
    const mensajeDiv = document.getElementById('mensajeInfoNC');
    const textoInfo = document.getElementById('textoInfoNC');
    if (tipo && MENSAJES_NC[tipo]) {
        textoInfo.textContent = MENSAJES_NC[tipo];
        mensajeDiv.style.display = 'block';
    } else {
        mensajeDiv.style.display = 'none';
    }
}

function verBoletaVenta() {
    const serie = document.getElementById('serieBVE').value.trim().toUpperCase();
    const numero = document.getElementById('numeroBVE').value.trim();
    if (!serie || !numero) {
        mostrarNotificacion('Debe ingresar la serie y número de la boleta', 'warning');
        return;
    }
    const boleta = buscarBoleta(serie, numero);
    if (!boleta) {
        mostrarNotificacion('No se encontró la boleta de venta especificada', 'error');
        return;
    }
    if (boleta.anulada) {
        mostrarNotificacion('Esta boleta ya fue anulada con la NC ' + boleta.ncAnulacion, 'warning');
        return;
    }
    boletaSeleccionada = boleta;
    mostrarModalBoleta(boleta);
}

function mostrarModalBoleta(boleta) {
    const contenido = document.getElementById('modalBoletaContenido');
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    let filasItems = '';
    boleta.items.forEach(item => {
        filasItems += `<tr><td>${item.cantidad.toFixed(2)}</td><td>${item.descripcion}</td><td>${item.valorUnitario.toFixed(2)}</td><td>${item.descuento.toFixed(2)}</td><td>${item.importeTotal.toFixed(3)}</td></tr>`;
    });
    contenido.innerHTML = `
        <div class="modal-boleta-preview">
            <div class="modal-boleta-cabecera">
                <div class="modal-boleta-emisor">
                    <div style="font-weight:700;">${usuarioData.nombreComercial || 'EMPRESA'}</div>
                    <div>${usuarioData.razonSocial || ''}</div>
                    <div style="font-size:9px;">${usuarioData.direccion || ''}</div>
                </div>
                <div class="modal-boleta-recuadro">
                    <div style="font-weight:700;">BOLETA DE VENTA ELECTRÓNICA</div>
                    <div style="font-weight:700;">RUC: ${usuarioData.ruc || ''}</div>
                    <div style="font-weight:700;color:#1565c0;">${boleta.serie}-${boleta.numero}</div>
                </div>
            </div>
            <div class="modal-boleta-datos">
                <div class="modal-boleta-dato"><span>Fecha Vencimiento:</span><span>${boleta.fechaVencimiento || ''}</span></div>
                <div class="modal-boleta-dato"><span>Fecha Emisión:</span><span>${boleta.fechaEmision}</span></div>
                <div class="modal-boleta-dato"><span>Señor(es):</span><span>${boleta.cliente.nombre || '-'}</span></div>
                <div class="modal-boleta-dato"><span>Tipo de Moneda:</span><span>${boleta.moneda}</span></div>
            </div>
            <table class="modal-boleta-tabla">
                <thead><tr><th>Cantidad</th><th>Descripción</th><th>Valor Unitario(*)</th><th>Descuento(*)</th><th>Importe de Venta(**)</th></tr></thead>
                <tbody>${filasItems}</tbody>
            </table>
            <div class="modal-boleta-totales">
                <div class="modal-boleta-totales-box">
                    <div class="modal-boleta-total-fila"><span>Otros Cargos :</span><span>0.00</span></div>
                    <div class="modal-boleta-total-fila"><span>Otros Tributos :</span><span>0.00</span></div>
                    <div class="modal-boleta-total-fila" style="font-weight:700;"><span>Importe Total :</span><span>S/${boleta.importeTotal.toFixed(2)}</span></div>
                </div>
            </div>
            <div style="text-align:right;padding:10px 0;border-top:1px solid #333;margin-top:10px;">
                <strong>SON:</strong> ${boleta.montoLetras}
            </div>
            <div class="modal-boleta-totales" style="border-top:1px solid #333;padding-top:10px;">
                <div class="modal-boleta-totales-box">
                    <div class="modal-boleta-total-fila"><span>Op. Gravada :</span><span>S/ ${boleta.opGravada.toFixed(2)}</span></div>
                    <div class="modal-boleta-total-fila"><span>Op. Exonerada :</span><span>S/ ${boleta.opExonerada.toFixed(2)}</span></div>
                    <div class="modal-boleta-total-fila"><span>Op. Inafecta :</span><span>S/ ${boleta.opInafecta.toFixed(2)}</span></div>
                    <div class="modal-boleta-total-fila"><span>IGV :</span><span>S/ ${boleta.totalIGV.toFixed(2)}</span></div>
                    <div class="modal-boleta-total-fila" style="font-weight:700;"><span>Importe Total :</span><span>S/ ${boleta.importeTotal.toFixed(2)}</span></div>
                </div>
            </div>
        </div>`;
    document.getElementById('modalVerBoleta').style.display = 'flex';
}

function cerrarModalBoleta() {
    document.getElementById('modalVerBoleta').style.display = 'none';
}

function continuarNC() {
    const tipoNC = document.getElementById('tipoNotaCredito').value;
    const serie = document.getElementById('serieBVE').value.trim().toUpperCase();
    const numero = document.getElementById('numeroBVE').value.trim();
    const motivo = document.getElementById('motivoNC').value.trim().toUpperCase();
    if (!tipoNC) { mostrarNotificacion('Debe seleccionar el tipo de Nota de Crédito', 'warning'); return; }
    if (!serie || !numero) { mostrarNotificacion('Debe ingresar la serie y número de la boleta', 'warning'); return; }
    if (!motivo) { mostrarNotificacion('Debe ingresar el motivo o sustento', 'warning'); return; }
    const boleta = buscarBoleta(serie, numero);
    if (!boleta) { mostrarNotificacion('No se encontró la boleta de venta especificada', 'error'); return; }
    if (boleta.anulada) { mostrarNotificacion('Esta boleta ya fue anulada con la NC ' + boleta.ncAnulacion, 'warning'); return; }
    boletaSeleccionada = boleta;
    datosNC = { tipo: tipoNC, tipoTexto: TIPOS_NC[tipoNC], serie: serie, numero: numero, motivo: motivo, fechaEmision: document.getElementById('fechaEmisionNC').value };
    mostrarResumenNC();
}

function setText(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
}

function mostrarResumenNC() {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const serieNC = 'EB01';
    const numeroNC = String(correlativoNC).padStart(4, '0');
    setText('ncEmisorNombre', usuarioData.nombreComercial || 'DISTRIBUIDORA');
    setText('ncEmisorRazon', usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.');
    setText('ncEmisorDireccion', usuarioData.direccion || 'AV. SIMULADOR 123');
    setText('ncEmisorUbigeo', usuarioData.ubigeo || 'LIMA - LIMA - LIMA');
    setText('ncRUC', 'RUC: ' + (usuarioData.ruc || '20000000000'));
    setText('ncSerieNumero', `${serieNC}-${numeroNC}`);
    setText('ncTipoTexto', datosNC.tipoTexto);
    setText('ncBoletaRef', `${datosNC.serie} - ${String(datosNC.numero).padStart(4, '0')}`);
    setText('ncCliente', boletaSeleccionada.cliente.nombre || '-');
    setText('ncMoneda', boletaSeleccionada.moneda);
    setText('ncMotivo', datosNC.motivo);
    actualizarTablaItemsNC('ncTbodyItems');
    setText('ncOtrosCargos', 'S/0.00');
    setText('ncOtrosTributos', 'S/0.00');
    setText('ncImporteTotal', `S/${boletaSeleccionada.importeTotal.toFixed(2)}`);
    setText('ncMontoLetras', boletaSeleccionada.montoLetras);
    setText('ncOpGravada', `S/ ${boletaSeleccionada.opGravada.toFixed(2)}`);
    setText('ncOpExonerada', `S/ ${boletaSeleccionada.opExonerada.toFixed(2)}`);
    setText('ncOpInafecta', `S/ ${boletaSeleccionada.opInafecta.toFixed(2)}`);
    setText('ncISC', 'S/ 0.00');
    setText('ncIGV', `S/ ${boletaSeleccionada.totalIGV.toFixed(2)}`);
    setText('ncOtrosCargos2', 'S/ 0.00');
    setText('ncOtrosTributos2', 'S/ 0.00');
    setText('ncRedondeo', 'S/ 0.00');
    setText('ncImporteTotal2', `S/ ${boletaSeleccionada.importeTotal.toFixed(2)}`);
    document.getElementById('paso1DatosNC').style.display = 'none';
    document.getElementById('paso2ResumenNC').style.display = 'flex';
}

function actualizarTablaItemsNC(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    tbody.innerHTML = '';
    boletaSeleccionada.items.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${item.cantidad.toFixed(2)}</td><td>${item.unidadMedidaTexto || 'UNIDAD'}</td><td>${item.codigo || '001'}</td><td style="text-align:left;">${item.descripcion.toUpperCase()}</td><td style="text-align:right;">${item.valorUnitario.toFixed(2)}</td><td style="text-align:right;">${item.importeTotal.toFixed(3)}</td>`;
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
    document.getElementById('serieBVE').value = 'EB01';
    document.getElementById('numeroBVE').value = '';
    document.getElementById('motivoNC').value = '';
    document.getElementById('mensajeInfoNC').style.display = 'none';
    boletaSeleccionada = null;
    datosNC = {};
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
        const serieNC = 'EB01';
        const numeroNC = String(correlativoNC).padStart(4, '0');
        correlativoNC++;
        guardarCorrelativoNC();
        marcarBoletaAnulada(datosNC.serie, datosNC.numero, `${serieNC}-${numeroNC}`);
        guardarNCEmitida(serieNC, numeroNC);
        setText('ncEmitidaEmisorNombre', usuarioData.nombreComercial || 'DISTRIBUIDORA');
        setText('ncEmitidaEmisorRazon', usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.');
        setText('ncEmitidaEmisorDireccion', usuarioData.direccion || 'AV. SIMULADOR 123');
        setText('ncEmitidaEmisorUbigeo', usuarioData.ubigeo || 'LIMA - LIMA - LIMA');
        setText('ncEmitidaRUC', 'RUC: ' + (usuarioData.ruc || '20000000000'));
        setText('ncEmitidaSerieNumero', `${serieNC}-${numeroNC}`);
        setText('ncEmitidaTipoTexto', datosNC.tipoTexto);
        setText('ncEmitidaBoletaRef', `${datosNC.serie} - ${String(datosNC.numero).padStart(4, '0')}`);
        setText('ncEmitidaCliente', boletaSeleccionada.cliente.nombre || '-');
        setText('ncEmitidaMoneda', boletaSeleccionada.moneda);
        setText('ncEmitidaMotivo', datosNC.motivo);
        actualizarTablaItemsNC('ncEmitidaTbodyItems');
        setText('ncEmitidaOtrosCargos', 'S/0.00');
        setText('ncEmitidaOtrosTributos', 'S/0.00');
        setText('ncEmitidaImporteTotal', `S/${boletaSeleccionada.importeTotal.toFixed(2)}`);
        setText('ncEmitidaMontoLetras', boletaSeleccionada.montoLetras);
        setText('ncEmitidaOpGravada', `S/ ${boletaSeleccionada.opGravada.toFixed(2)}`);
        setText('ncEmitidaOpExonerada', `S/ ${boletaSeleccionada.opExonerada.toFixed(2)}`);
        setText('ncEmitidaOpInafecta', `S/ ${boletaSeleccionada.opInafecta.toFixed(2)}`);
        setText('ncEmitidaISC', 'S/ 0.00');
        setText('ncEmitidaIGV', `S/ ${boletaSeleccionada.totalIGV.toFixed(2)}`);
        setText('ncEmitidaOtrosCargos2', 'S/ 0.00');
        setText('ncEmitidaOtrosTributos2', 'S/ 0.00');
        setText('ncEmitidaRedondeo', 'S/ 0.00');
        setText('ncEmitidaImporteTotal2', `S/ ${boletaSeleccionada.importeTotal.toFixed(2)}`);
        document.getElementById('paso2ResumenNC').style.display = 'none';
        document.getElementById('paso3EmitidaNC').style.display = 'flex';
        mostrarNotificacion('¡Nota de Crédito emitida exitosamente!', 'success');
    }, 1500);
}

function marcarBoletaAnulada(serie, numero, ncNumero) {
    const boletas = obtenerBoletasEmitidas();
    const numFormateado = String(numero).padStart(4, '0');
    const index = boletas.findIndex(b => b.serie === serie.toUpperCase() && b.numero === numFormateado);
    if (index !== -1) {
        boletas[index].anulada = true;
        boletas[index].ncAnulacion = ncNumero;
        boletas[index].fechaAnulacion = new Date().toISOString();
        localStorage.setItem('boletas_emitidas', JSON.stringify(boletas));
    }
}

function guardarNCEmitida(serie, numero) {
    const ncs = JSON.parse(localStorage.getItem('notas_credito_emitidas') || '[]');
    ncs.push({
        serie: serie, numero: numero, tipo: datosNC.tipo, tipoTexto: datosNC.tipoTexto,
        boletaRef: `${datosNC.serie}-${String(datosNC.numero).padStart(4, '0')}`,
        motivo: datosNC.motivo, cliente: boletaSeleccionada.cliente, items: boletaSeleccionada.items,
        moneda: boletaSeleccionada.moneda, importeTotal: boletaSeleccionada.importeTotal,
        opGravada: boletaSeleccionada.opGravada, opExonerada: boletaSeleccionada.opExonerada,
        opInafecta: boletaSeleccionada.opInafecta, totalIGV: boletaSeleccionada.totalIGV,
        montoLetras: boletaSeleccionada.montoLetras, fechaEmision: datosNC.fechaEmision,
        fechaCreacion: new Date().toISOString()
    });
    localStorage.setItem('notas_credito_emitidas', JSON.stringify(ncs));
}

function descargarPDFNC() { generarPDFNC(true); }
function descargarXMLNC() { mostrarNotificacion('Archivo XML descargado', 'success'); }
function imprimirNC() { generarPDFNC(true); }

function cerrarYNuevaNC() {
    if (confirm('¿Desea emitir una nueva Nota de Crédito?')) {
        limpiarFormularioNC();
        mostrarNotificacion('Listo para nueva emisión', 'info');
    }
}

function generarPDFNC(autoImprimir = false) {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const serieNumero = document.getElementById('ncEmitidaSerieNumero').textContent;
    let filasItems = '';
    boletaSeleccionada.items.forEach(item => {
        filasItems += `<tr><td class="center">${item.cantidad.toFixed(2)}</td><td class="center">${item.unidadMedidaTexto || 'UNIDAD'}</td><td class="center">${item.codigo || '001'}</td><td class="left">${item.descripcion.toUpperCase()}</td><td class="right">${item.valorUnitario.toFixed(2)}</td><td class="right">${item.importeTotal.toFixed(3)}</td></tr>`;
    });
    const scriptImpresion = autoImprimir ? `<script>window.onload = function() { window.print(); };</script>` : '';
    const ventanaPDF = window.open('', '_blank');
    ventanaPDF.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Nota de Crédito Electrónica - ${serieNumero}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:Arial,sans-serif;font-size:10px;padding:15px;background:#fff}.nc-container{max-width:800px;margin:0 auto;border:2px solid #000;padding:15px}.cabecera{display:flex;justify-content:space-between;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #000}.emisor-info{flex:1}.emisor-nombre{font-size:11px;font-weight:bold}.emisor-direccion{font-size:9px;margin-top:2px}.recuadro-nc{border:2px solid #000;padding:8px 15px;text-align:center;min-width:180px}.recuadro-titulo{font-size:10px;font-weight:bold}.recuadro-ruc{font-size:10px;font-weight:bold;margin-top:3px}.recuadro-serie{font-size:10px;font-weight:bold;margin-top:3px}.tipo-nc{text-align:right;padding:8px 0;font-size:11px;font-weight:bold;border-bottom:1px solid #000}.datos-comprobante{padding:8px 0;border-bottom:1px solid #000}.dato-fila{display:flex;margin-bottom:3px;font-size:10px}.dato-label{min-width:160px;font-weight:normal}.dato-separador{width:10px;text-align:center}.dato-valor{font-weight:bold}.tabla-items{width:100%;border-collapse:collapse;margin:10px 0;font-size:9px}.tabla-items th{background:#e8e8e8;border:1px solid #000;padding:4px;font-weight:normal;text-align:center}.tabla-items td{border:1px solid #000;padding:4px}.tabla-items td.center{text-align:center}.tabla-items td.left{text-align:left}.tabla-items td.right{text-align:right}.seccion-totales{display:flex;justify-content:flex-end;margin-bottom:5px}.totales-caja{min-width:200px}.fila-total{display:flex;justify-content:space-between;font-size:10px;margin-bottom:2px}.fila-total span:last-child{min-width:80px;text-align:right;border:1px solid #000;padding:1px 3px;background:#fff}.fila-total.destacado span:last-child{font-weight:bold}.monto-letras{padding:8px 0;font-size:10px;font-weight:bold;text-align:right;border-bottom:1px solid #000}.seccion-inferior{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #000}.notas-izq{font-size:9px}.operaciones-der{min-width:220px}.fila-operacion{display:flex;justify-content:space-between;font-size:9px;margin-bottom:2px}.fila-operacion span:first-child{text-align:right;min-width:110px}.fila-operacion span:last-child{min-width:70px;text-align:right;border:1px solid #000;padding:1px 3px;background:#fff}.fila-operacion.total-final{font-weight:bold}.footer-validacion{margin-top:10px;padding:8px;border:1px solid #000;font-size:8px;text-align:center;line-height:1.4}.footer-validacion a{color:blue;text-decoration:underline}.marca-agua{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-45deg);font-size:60px;color:rgba(200,200,200,0.25);font-weight:bold;z-index:-1;pointer-events:none;white-space:nowrap}@media print{body{padding:0}.nc-container{border:2px solid #000}.marca-agua{color:rgba(200,200,200,0.2)!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}</style></head>
<body><div class="marca-agua">DOCUMENTO EDUCATIVO</div><div class="nc-container">
<div class="cabecera"><div class="emisor-info"><div class="emisor-nombre">${usuarioData.nombreComercial || 'DISTRIBUIDORA'}</div><div class="emisor-nombre">${usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.'}</div><div class="emisor-direccion">${usuarioData.direccion || 'AV. SIMULADOR 123'}</div><div class="emisor-direccion">${usuarioData.ubigeo || 'LIMA - LIMA - LIMA'}</div></div>
<div class="recuadro-nc"><div class="recuadro-titulo">NOTA DE CRÉDITO<br>ELECTRÓNICA</div><div class="recuadro-ruc">RUC: ${usuarioData.ruc || '20000000000'}</div><div class="recuadro-serie">${serieNumero}</div></div></div>
<div class="tipo-nc">${datosNC.tipoTexto}</div>
<div class="datos-comprobante"><div class="dato-fila"><span class="dato-label">Boleta de Venta Electrónica</span><span class="dato-separador">:</span><span class="dato-valor">${datosNC.serie} - ${String(datosNC.numero).padStart(4, '0')}</span></div>
<div class="dato-fila"><span class="dato-label">Señor(es)</span><span class="dato-separador">:</span><span class="dato-valor">${boletaSeleccionada.cliente.nombre || '-'}</span></div>
<div class="dato-fila"><span class="dato-label">Tipo de Moneda</span><span class="dato-separador">:</span><span class="dato-valor">${boletaSeleccionada.moneda}</span></div>
<div class="dato-fila"><span class="dato-label">Motivo o Sustento</span><span class="dato-separador">:</span><span class="dato-valor">${datosNC.motivo}</span></div></div>
<table class="tabla-items"><thead><tr><th>Cantidad</th><th>Unidad Medida</th><th>Código</th><th>Descripción</th><th>Valor Unitario(*)</th><th>Importe de Venta(**)</th></tr></thead><tbody>${filasItems}</tbody></table>
<div class="seccion-totales"><div class="totales-caja"><div class="fila-total"><span>Otros Cargos :</span><span>S/ 0.00</span></div><div class="fila-total"><span>Otros Tributos :</span><span>S/ 0.00</span></div><div class="fila-total destacado"><span>Importe Total :</span><span>S/${boletaSeleccionada.importeTotal.toFixed(2)}</span></div></div></div>
<div class="monto-letras">SON: ${boletaSeleccionada.montoLetras}</div>
<div class="seccion-inferior"><div class="notas-izq"><p>(*) Sin impuestos.</p><p>(**) Incluye impuestos, de ser Op. Gravada.</p></div>
<div class="operaciones-der"><div class="fila-operacion"><span>Op. Gravada :</span><span>S/ ${boletaSeleccionada.opGravada.toFixed(2)}</span></div><div class="fila-operacion"><span>Op. Exonerada :</span><span>S/ ${boletaSeleccionada.opExonerada.toFixed(2)}</span></div><div class="fila-operacion"><span>Op. Inafecta :</span><span>S/ ${boletaSeleccionada.opInafecta.toFixed(2)}</span></div><div class="fila-operacion"><span>ISC :</span><span>S/ 0.00</span></div><div class="fila-operacion"><span>IGV :</span><span>S/ ${boletaSeleccionada.totalIGV.toFixed(2)}</span></div><div class="fila-operacion"><span>Otros Cargos :</span><span>S/ 0.00</span></div><div class="fila-operacion"><span>Otros Tributos :</span><span>S/ 0.00</span></div><div class="fila-operacion"><span>Monto de Redondeo :</span><span>S/ 0.00</span></div><div class="fila-operacion total-final"><span>Importe Total :</span><span>S/ ${boletaSeleccionada.importeTotal.toFixed(2)}</span></div></div></div>
<div class="footer-validacion">Esta es una representación impresa de la Nota de Crédito Electrónica, generada en el Sistema de la SUNAT. El Emisor Electrónico puede verificarla utilizando su clave SOL, el Adquirente o Usuario puede consultar su validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe">www.sunat.gob.pe</a>, en Opciones sin Clave SOL/ Consulta de Validez del CPE.</div>
</div>${scriptImpresion}</body></html>`);
    ventanaPDF.document.close();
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