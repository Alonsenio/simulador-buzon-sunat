/**
 * NOTA DE DÉBITO ELECTRÓNICA - JavaScript
 * Basado en la estructura de nota-credito.js
 */

let boletaSeleccionada = null;
let correlativoND = 1;
let datosND = {};
let itemsND = [];
let itemSeleccionadoIndex = -1;

const TIPOS_ND = {
    '01': 'INTERESES POR MORA',
    '02': 'AUMENTO EN EL VALOR',
    '03': 'PENALIDAD'
};

document.addEventListener('DOMContentLoaded', function () {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php?redirect=nota-debito';
        return;
    }
    cargarDatosUsuario();
    inicializarFechaHora();
    cargarCorrelativoND();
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

function cargarCorrelativoND() {
    const guardado = localStorage.getItem('correlativo_nd_boleta');
    if (guardado) correlativoND = parseInt(guardado) || 1;
}

function guardarCorrelativoND() {
    localStorage.setItem('correlativo_nd_boleta', correlativoND.toString());
}

function toggleSubmenuND(elemento) {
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

function setText(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
}

// ========== MODAL VER BOLETA (igual que nota-credito.js) ==========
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

// ========== PASO 1 ==========
function cambiarTipoND() {
    const tipo = document.getElementById('tipoNotaDebito').value;
    document.getElementById('filaIntereses').style.display = (tipo === '01') ? '' : 'none';
    const motivoEl = document.getElementById('motivoND');
    if (tipo === '01') motivoEl.value = 'INTERESES POR MORA';
    else if (tipo === '02') motivoEl.value = 'AUMENTO DE VALOR';
    else if (tipo === '03') motivoEl.value = 'PENALIDAD';
    else motivoEl.value = '';
}

function continuarND() {
    const tipo = document.getElementById('tipoNotaDebito').value;
    const serie = document.getElementById('serieBVE').value.trim().toUpperCase();
    const numero = document.getElementById('numeroBVE').value.trim();
    const motivo = document.getElementById('motivoND').value.trim().toUpperCase();
    
    if (!tipo) { mostrarNotificacion('Seleccione el tipo de Nota de Débito', 'warning'); return; }
    if (!numero) { mostrarNotificacion('Ingrese el número de boleta', 'warning'); return; }
    if (!motivo) { mostrarNotificacion('Ingrese el motivo', 'warning'); return; }
    
    const boleta = buscarBoleta(serie, numero);
    if (!boleta) { mostrarNotificacion('No se encontró la boleta de venta', 'error'); return; }
    
    boletaSeleccionada = boleta;
    datosND = {
        tipo: tipo,
        tipoTexto: TIPOS_ND[tipo],
        serie: serie,
        numero: numero,
        motivo: motivo,
        montoIntereses: (tipo === '01') ? parseFloat(document.getElementById('montoIntereses').value) || 0 : 0
    };
    
    mostrarPaso2();
}

function cancelarND() {
    if (confirm('¿Está seguro de cancelar?')) window.location.reload();
}

// ========== PASO 2 ==========
function mostrarPaso2() {
    setText('resumenTipoND', datosND.tipoTexto);
    setText('resumenSerie', datosND.serie);
    setText('resumenNumero', datosND.numero);
    setText('resumenMotivo', datosND.motivo);
    
    const tbody = document.getElementById('tbodyItemsND');
    tbody.innerHTML = '';
    itemsND = [];
    
    boletaSeleccionada.items.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.onclick = () => abrirModalCaptura(index);
        tr.innerHTML = `
            <td style="text-align:center;"><i class="fas fa-hand-pointer" style="color:#4CAF50;font-size:16px;"></i></td>
            <td>${item.unidadMedidaTexto || 'UNIDAD'}</td>
            <td>${item.cantidad.toFixed(2)}</td>
            <td>${item.descripcion}</td>
            <td>${item.valorUnitario.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
        itemsND.push({ ...item, aumento: 0, igvAumento: 0, importeAumento: 0 });
    });
    
    document.getElementById('paso1DatosND').style.display = 'none';
    document.getElementById('paso2ItemsND').style.display = 'flex';
}

function retrocederAPaso1() {
    document.getElementById('paso2ItemsND').style.display = 'none';
    document.getElementById('paso1DatosND').style.display = 'flex';
}

// ========== MODAL CAPTURA ==========
function abrirModalCaptura(index) {
    itemSeleccionadoIndex = index;
    const item = itemsND[index];
    document.getElementById('modalTituloTipo').textContent = datosND.tipoTexto.toLowerCase();
    document.getElementById('capturaCantidad').value = item.cantidad.toFixed(2);
    document.getElementById('capturaUnidad').value = item.unidadMedidaTexto || 'UNIDAD';
    document.getElementById('capturaDescripcion').value = item.descripcion;
    document.getElementById('capturaAumento').value = item.aumento || '';
    actualizarCalculosModal();
    document.getElementById('modalCapturaND').style.display = 'flex';
    document.getElementById('capturaAumento').oninput = actualizarCalculosModal;
}

function actualizarCalculosModal() {
    const aumento = parseFloat(document.getElementById('capturaAumento').value) || 0;
    const cantidad = parseFloat(document.getElementById('capturaCantidad').value) || 1;
    const valorBase = aumento * cantidad;
    const igv = valorBase * 0.18;
    const importe = valorBase + igv;
    document.getElementById('capturaISC').value = 'S/ 0.00';
    document.getElementById('capturaIGV').value = `S/ ${igv.toFixed(2)}`;
    document.getElementById('capturaImporte').value = `S/ ${importe.toFixed(2)}`;
}

function aceptarCaptura() {
    const aumento = parseFloat(document.getElementById('capturaAumento').value) || 0;
    if (aumento <= 0) { mostrarNotificacion('Ingrese un valor mayor a cero', 'warning'); return; }
    const cantidad = itemsND[itemSeleccionadoIndex].cantidad || 1;
    const valorBase = aumento * cantidad;
    const igv = valorBase * 0.18;
    itemsND[itemSeleccionadoIndex].aumento = aumento;
    itemsND[itemSeleccionadoIndex].igvAumento = igv;
    itemsND[itemSeleccionadoIndex].importeAumento = valorBase + igv;
    cerrarModalCaptura();
    mostrarNotificacion('Valor capturado correctamente', 'success');
}

function cerrarModalCaptura() {
    document.getElementById('modalCapturaND').style.display = 'none';
    itemSeleccionadoIndex = -1;
}

function continuarAPreliminar() {
    const tieneAumento = itemsND.some(item => item.aumento > 0);
    if (!tieneAumento && datosND.tipo === '02') {
        mostrarNotificacion('Debe seleccionar al menos un item y registrar el aumento', 'warning');
        return;
    }
    mostrarPaso3();
}

// ========== PASO 3: PRELIMINAR ==========
function mostrarPaso3() {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const ahora = new Date();
    const fechaEmision = `${String(ahora.getDate()).padStart(2,'0')}/${String(ahora.getMonth()+1).padStart(2,'0')}/${ahora.getFullYear()}`;
    
    setText('ndEmisorNombre', usuarioData.nombreComercial || 'DISTRIBUIDORA');
    setText('ndEmisorRazon', usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.');
    setText('ndEmisorDireccion', usuarioData.direccion || 'AV. SIMULADOR 123');
    setText('ndEmisorUbigeo', usuarioData.ubigeo || 'LIMA - LIMA - LIMA');
    setText('ndFechaEmision', fechaEmision);
    setText('ndRUC', 'RUC: ' + (usuarioData.ruc || '20000000000'));
    setText('ndTipoTexto', datosND.tipoTexto);
    setText('ndBoletaRef', `${datosND.serie} - ${String(datosND.numero).padStart(4, '0')}`);
    setText('ndCliente', boletaSeleccionada.cliente.nombre || '-');
    setText('ndClienteDoc', boletaSeleccionada.cliente.numDoc || '-');
    setText('ndMoneda', boletaSeleccionada.moneda || 'SOLES');
    setText('ndMotivo', datosND.motivo);
    
    const tbody = document.getElementById('tbodyPreliminarND');
    tbody.innerHTML = '';
    let totalValorVenta = 0, totalIGV = 0;
    
    if (datosND.tipo === '01' && datosND.montoIntereses > 0) {
        totalValorVenta = datosND.montoIntereses;
        totalIGV = totalValorVenta * 0.18;
        tbody.innerHTML = `<tr><td>1</td><td>UNIDAD</td><td>-</td><td>INTERESES POR MORA</td><td>${datosND.montoIntereses.toFixed(2)}</td></tr>`;
    } else {
        itemsND.forEach(item => {
            if (item.aumento > 0) {
                tbody.innerHTML += `<tr><td>${item.cantidad.toFixed(2)}</td><td>${item.unidadMedidaTexto || 'UNIDAD'}</td><td>${item.codigo || '-'}</td><td>${item.descripcion}</td><td>${item.aumento.toFixed(2)}</td></tr>`;
                totalValorVenta += item.aumento * item.cantidad;
                totalIGV += item.igvAumento;
            }
        });
    }
    
    const totalImporte = totalValorVenta + totalIGV;
    setText('ndValorVenta', `S/ ${totalValorVenta.toFixed(2)}`);
    setText('ndISC', 'S/ 0.00');
    setText('ndIGV', `S/ ${totalIGV.toFixed(2)}`);
    setText('ndImporteTotal', `S/ ${totalImporte.toFixed(2)}`);
    
    datosND.totalValorVenta = totalValorVenta;
    datosND.totalIGV = totalIGV;
    datosND.totalImporte = totalImporte;
    
    document.getElementById('paso2ItemsND').style.display = 'none';
    document.getElementById('paso3PreliminarND').style.display = 'flex';
}

function retrocederAPaso2() {
    document.getElementById('paso3PreliminarND').style.display = 'none';
    document.getElementById('paso2ItemsND').style.display = 'flex';
}

// ========== EMISIÓN ==========
function emitirND() { document.getElementById('modalConfirmarND').style.display = 'flex'; }
function cerrarModalConfirmarND() { document.getElementById('modalConfirmarND').style.display = 'none'; }

function confirmarEmisionND() {
    cerrarModalConfirmarND();
    mostrarNotificacion('Procesando emisión...', 'info');
    setTimeout(() => {
        const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
        const ahora = new Date();
        const fechaEmision = `${String(ahora.getDate()).padStart(2,'0')}/${String(ahora.getMonth()+1).padStart(2,'0')}/${ahora.getFullYear()}`;
        const serieND = 'FB01';
        const numeroND = String(correlativoND).padStart(8, '0');
        correlativoND++;
        guardarCorrelativoND();
        guardarNDEmitida(serieND, numeroND);
        
        setText('ndEmitidaEmisorNombre', usuarioData.nombreComercial || 'DISTRIBUIDORA');
        setText('ndEmitidaEmisorRazon', usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.');
        setText('ndEmitidaEmisorDireccion', usuarioData.direccion || 'AV. SIMULADOR 123');
        setText('ndEmitidaEmisorUbigeo', usuarioData.ubigeo || 'LIMA - LIMA - LIMA');
        setText('ndEmitidaFechaEmision', fechaEmision);
        setText('ndEmitidaRUC', 'RUC: ' + (usuarioData.ruc || '20000000000'));
        setText('ndEmitidaSerie', `${serieND}-${numeroND}`);
        setText('ndEmitidaTipoTexto', datosND.tipoTexto);
        setText('ndEmitidaBoletaRef', `${datosND.serie} - ${String(datosND.numero).padStart(4, '0')}`);
        setText('ndEmitidaCliente', boletaSeleccionada.cliente.nombre || '-');
        setText('ndEmitidaClienteDoc', boletaSeleccionada.cliente.numDoc || '-');
        setText('ndEmitidaMoneda', boletaSeleccionada.moneda || 'SOLES');
        setText('ndEmitidaMotivo', datosND.motivo);
        document.getElementById('tbodyEmitidaND').innerHTML = document.getElementById('tbodyPreliminarND').innerHTML;
        setText('ndEmitidaValorVenta', `S/ ${datosND.totalValorVenta.toFixed(2)}`);
        setText('ndEmitidaISC', 'S/ 0.00');
        setText('ndEmitidaIGV', `S/ ${datosND.totalIGV.toFixed(2)}`);
        setText('ndEmitidaImporteTotal', `S/ ${datosND.totalImporte.toFixed(2)}`);
        setText('ndEmitidaMontoLetras', numeroALetras(datosND.totalImporte));
        
        document.getElementById('paso3PreliminarND').style.display = 'none';
        document.getElementById('paso4EmitidaND').style.display = 'flex';
        mostrarNotificacion('¡Nota de Débito emitida exitosamente!', 'success');
    }, 1500);
}

function guardarNDEmitida(serie, numero) {
    const nds = JSON.parse(localStorage.getItem('notas_debito_boleta') || '[]');
    nds.push({
        serie: serie, numero: numero, tipo: datosND.tipo, tipoTexto: datosND.tipoTexto,
        boletaRef: `${datosND.serie}-${String(datosND.numero).padStart(4, '0')}`,
        motivo: datosND.motivo, cliente: boletaSeleccionada.cliente,
        items: itemsND.filter(i => i.aumento > 0),
        moneda: boletaSeleccionada.moneda, importeTotal: datosND.totalImporte,
        valorVenta: datosND.totalValorVenta, totalIGV: datosND.totalIGV,
        fechaCreacion: new Date().toISOString()
    });
    localStorage.setItem('notas_debito_boleta', JSON.stringify(nds));
}

// ========== PDF/IMPRIMIR (igual que nota-credito.js) ==========
function descargarPDFND() { generarPDFND(true); }
function descargarXMLND() { mostrarNotificacion('Archivo XML descargado', 'success'); }
function imprimirND() { generarPDFND(true); }

function cerrarYNuevaND() {
    if (confirm('¿Desea emitir una nueva Nota de Débito?')) {
        window.location.reload();
    }
}

function generarPDFND(autoImprimir = false) {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const serieNumero = document.getElementById('ndEmitidaSerie').textContent;
    let filasItems = '';
    
    if (datosND.tipo === '01' && datosND.montoIntereses > 0) {
        filasItems = `<tr><td class="center">1.00</td><td class="center">UNIDAD</td><td class="center">-</td><td class="left">INTERESES POR MORA</td><td class="right">${datosND.montoIntereses.toFixed(2)}</td></tr>`;
    } else {
        itemsND.forEach(item => {
            if (item.aumento > 0) {
                filasItems += `<tr><td class="center">${item.cantidad.toFixed(2)}</td><td class="center">${item.unidadMedidaTexto || 'UNIDAD'}</td><td class="center">${item.codigo || '-'}</td><td class="left">${item.descripcion.toUpperCase()}</td><td class="right">${item.aumento.toFixed(2)}</td></tr>`;
            }
        });
    }
    
    const scriptImpresion = autoImprimir ? `<script>window.onload = function() { window.print(); };</script>` : '';
    const ventanaPDF = window.open('', '_blank');
    ventanaPDF.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Nota de Débito Electrónica - ${serieNumero}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:Arial,sans-serif;font-size:10px;padding:15px;background:#fff}.nc-container{max-width:800px;margin:0 auto;border:2px solid #000;padding:15px}.cabecera{display:flex;justify-content:space-between;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #000}.emisor-info{flex:1}.emisor-nombre{font-size:11px;font-weight:bold}.emisor-direccion{font-size:9px;margin-top:2px}.recuadro-nc{border:2px solid #000;padding:8px 15px;text-align:center;min-width:180px}.recuadro-titulo{font-size:10px;font-weight:bold}.recuadro-ruc{font-size:10px;font-weight:bold;margin-top:3px}.recuadro-serie{font-size:10px;font-weight:bold;margin-top:3px}.tipo-nc{text-align:right;padding:8px 0;font-size:11px;font-weight:bold;border-bottom:1px solid #000}.datos-comprobante{padding:8px 0;border-bottom:1px solid #000}.dato-fila{display:flex;margin-bottom:3px;font-size:10px}.dato-label{min-width:160px;font-weight:normal}.dato-separador{width:10px;text-align:center}.dato-valor{font-weight:bold}.tabla-items{width:100%;border-collapse:collapse;margin:10px 0;font-size:9px}.tabla-items th{background:#e8e8e8;border:1px solid #000;padding:4px;font-weight:normal;text-align:center}.tabla-items td{border:1px solid #000;padding:4px}.tabla-items td.center{text-align:center}.tabla-items td.left{text-align:left}.tabla-items td.right{text-align:right}.seccion-totales{display:flex;justify-content:flex-end;margin-bottom:5px}.totales-caja{min-width:200px}.fila-total{display:flex;justify-content:space-between;font-size:10px;margin-bottom:2px}.fila-total span:last-child{min-width:80px;text-align:right;border:1px solid #000;padding:1px 3px;background:#fff}.fila-total.destacado span:last-child{font-weight:bold}.monto-letras{padding:8px 0;font-size:10px;font-weight:bold;text-align:right;border-bottom:1px solid #000}.footer-validacion{margin-top:10px;padding:8px;border:1px solid #000;font-size:8px;text-align:center;line-height:1.4}.footer-validacion a{color:blue;text-decoration:underline}.marca-agua{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-45deg);font-size:60px;color:rgba(200,200,200,0.25);font-weight:bold;z-index:-1;pointer-events:none;white-space:nowrap}@media print{body{padding:0}.nc-container{border:2px solid #000}.marca-agua{color:rgba(200,200,200,0.2)!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}}</style></head>
<body><div class="marca-agua">DOCUMENTO EDUCATIVO</div><div class="nc-container">
<div class="cabecera"><div class="emisor-info"><div class="emisor-nombre">${usuarioData.nombreComercial || 'DISTRIBUIDORA'}</div><div class="emisor-nombre">${usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.'}</div><div class="emisor-direccion">${usuarioData.direccion || 'AV. SIMULADOR 123'}</div><div class="emisor-direccion">${usuarioData.ubigeo || 'LIMA - LIMA - LIMA'}</div></div>
<div class="recuadro-nc"><div class="recuadro-titulo">NOTA DE DÉBITO<br>ELECTRÓNICA</div><div class="recuadro-ruc">RUC: ${usuarioData.ruc || '20000000000'}</div><div class="recuadro-serie">${serieNumero}</div></div></div>
<div class="tipo-nc">${datosND.tipoTexto}</div>
<div class="datos-comprobante"><div class="dato-fila"><span class="dato-label">Boleta de Venta Electrónica</span><span class="dato-separador">:</span><span class="dato-valor">${datosND.serie} - ${String(datosND.numero).padStart(4, '0')}</span></div>
<div class="dato-fila"><span class="dato-label">Señor(es)</span><span class="dato-separador">:</span><span class="dato-valor">${boletaSeleccionada.cliente.nombre || '-'}</span></div>
<div class="dato-fila"><span class="dato-label">Tipo de Moneda</span><span class="dato-separador">:</span><span class="dato-valor">${boletaSeleccionada.moneda}</span></div>
<div class="dato-fila"><span class="dato-label">Motivo o Sustento</span><span class="dato-separador">:</span><span class="dato-valor">${datosND.motivo}</span></div></div>
<table class="tabla-items"><thead><tr><th>Cantidad</th><th>Unidad Medida</th><th>Código</th><th>Descripción</th><th>Valor Unitario</th></tr></thead><tbody>${filasItems}</tbody></table>
<div class="seccion-totales"><div class="totales-caja"><div class="fila-total"><span>Valor Venta :</span><span>S/ ${datosND.totalValorVenta.toFixed(2)}</span></div><div class="fila-total"><span>ISC :</span><span>S/ 0.00</span></div><div class="fila-total"><span>IGV :</span><span>S/ ${datosND.totalIGV.toFixed(2)}</span></div><div class="fila-total"><span>Otros Cargos :</span><span>S/ 0.00</span></div><div class="fila-total"><span>Otros Tributos :</span><span>S/ 0.00</span></div><div class="fila-total destacado"><span>Importe Total :</span><span>S/ ${datosND.totalImporte.toFixed(2)}</span></div></div></div>
<div class="monto-letras">SON: ${numeroALetras(datosND.totalImporte)}</div>
<div class="footer-validacion">Esta es una representación impresa de la Nota de Débito Electrónica, generada en el Sistema de la SUNAT. El Emisor Electrónico puede verificarla utilizando su clave SOL, el Adquirente o Usuario puede consultar su validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe">www.sunat.gob.pe</a>, en Opciones sin Clave SOL/ Consulta de Validez del CPE.</div>
</div>${scriptImpresion}</body></html>`);
    ventanaPDF.document.close();
}

// ========== UTILIDADES ==========
function numeroALetras(numero) {
    const unidades = ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
    const decenas = ['', 'DIEZ', 'VEINTE', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
    const especiales = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE'];
    const centenas = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];
    
    const parteEntera = Math.floor(numero);
    const parteDecimal = Math.round((numero - parteEntera) * 100);
    
    if (parteEntera === 0) return `CERO Y ${String(parteDecimal).padStart(2, '0')}/100 SOLES`;
    
    let letras = '';
    if (parteEntera >= 1000) {
        const miles = Math.floor(parteEntera / 1000);
        if (miles === 1) letras += 'MIL ';
        else letras += unidades[miles] + ' MIL ';
    }
    
    const resto = parteEntera % 1000;
    if (resto >= 100) {
        if (resto === 100) letras += 'CIEN ';
        else letras += centenas[Math.floor(resto / 100)] + ' ';
    }
    
    const decena = resto % 100;
    if (decena >= 10 && decena <= 15) {
        letras += especiales[decena - 10] + ' ';
    } else if (decena >= 16 && decena < 20) {
        letras += 'DIECI' + unidades[decena - 10] + ' ';
    } else if (decena >= 20) {
        if (decena === 20) letras += 'VEINTE ';
        else if (decena < 30) letras += 'VEINTI' + unidades[decena - 20] + ' ';
        else {
            letras += decenas[Math.floor(decena / 10)] + ' ';
            if (decena % 10 !== 0) letras += 'Y ' + unidades[decena % 10] + ' ';
        }
    } else if (decena > 0) {
        letras += unidades[decena] + ' ';
    }
    
    return letras.trim() + ` Y ${String(parteDecimal).padStart(2, '0')}/100 SOLES`;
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