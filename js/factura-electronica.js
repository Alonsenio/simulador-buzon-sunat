/**
 * FACTURA ELECTRÓNICA - JavaScript
 * Basado en boleta-venta.js
 */

let itemsFactura = [];
let itemSeleccionado = null;
let itemEditandoIndex = null;
let correlativoFactura = 1;
let datosCliente = { ruc: '', razonSocial: '', direccion: '' };
let configuracionFactura = {};

const CLIENTES_RUC = {
    '20601234567': { razonSocial: 'EMPRESA DEMO MYPE S.A.C.', direccion: 'AV. SIMULADOR 123 - LIMA' },
    '20609876543': { razonSocial: 'COMERCIAL EJEMPLO MYPE E.I.R.L.', direccion: 'JR. COMERCIO 456 - LIMA' },
    '20501122334': { razonSocial: 'SERVICIOS ESPECIAL S.R.L.', direccion: 'AV. SERVICIOS 789 - LIMA' },
    '20603401574': { razonSocial: 'CORPORACION DE FORMACION CONTINUA DEL PERU S.A.C.', direccion: 'AV. RICARDO RIVERA NAVARRETE 451 URB. JARDIN INT. 601 - SAN ISIDRO' },
    '20615030172': { razonSocial: 'INVERSIONES Y SERVICIOS GENERALES JORZAK INVERSIONES GENERALES E.I.R.L.', direccion: 'CAL. ZAGUAN DEL CIELO 8 URB. ZAGUAN DEL CIELO INT. 8 CUSCO-CUSCO-CUSCO' }
};

document.addEventListener('DOMContentLoaded', function () {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php?redirect=factura-electronica';
        return;
    }
    cargarDatosUsuario();
    cargarCorrelativoFactura();
    inicializarFechaHora();
    setFechaEmision();
    inicializarEventos();
    inicializarTotales();
});

function cargarCorrelativoFactura() {
    const guardado = localStorage.getItem('correlativo_factura');
    if (guardado) correlativoFactura = parseInt(guardado) || 1;
}

function guardarCorrelativoFactura() {
    localStorage.setItem('correlativo_factura', correlativoFactura.toString());
}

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

function setFechaEmision() {
    const ahora = new Date();
    const year = ahora.getFullYear();
    const month = String(ahora.getMonth() + 1).padStart(2, '0');
    const day = String(ahora.getDate()).padStart(2, '0');
    const fechaISO = `${year}-${month}-${day}`;
    const inputFecha = document.getElementById('fechaEmision');
    if (inputFecha) inputFecha.value = fechaISO;
}

function inicializarTotales() {
    const simbolo = 'S/';
    const valorInicial = `${simbolo} 0.00`;
    const camposTotales = ['subTotalVentas', 'totalAnticipos', 'totalDescuentos', 'valorVenta',
        'totalISC', 'totalIGV', 'totalICBPER', 'totalOtrosCargos', 'totalOtrosTributos', 'montoRedondeo', 'importeTotal'];
    camposTotales.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = valorInicial;
    });
}

function inicializarEventos() {
    const campos = ['itemCantidad', 'itemValorUnitario', 'itemPorcentajeISC'];
    campos.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', calcularTotalesItem);
            el.addEventListener('change', calcularTotalesItem);
        }
    });
    document.querySelectorAll('input[name="itemIGVPorcentaje"]').forEach(r => r.addEventListener('change', calcularTotalesItem));
    document.querySelectorAll('input[name="itemTipoIGV"]').forEach(r => r.addEventListener('change', calcularTotalesItem));
    const icbperSelect = document.getElementById('itemICBPER');
    if (icbperSelect) icbperSelect.addEventListener('change', calcularTotalesItem);
}

function toggleSubmenuFE(elemento) {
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

function continuarPaso2() {
    const ruc = document.getElementById('rucCliente').value.trim();
    if (!ruc) { mostrarNotificacion('Debe ingresar el RUC del cliente', 'warning'); return; }
    if (ruc.length !== 11) { mostrarNotificacion('El RUC debe tener 11 dígitos', 'warning'); return; }

    configuracionFactura = {
        tipoTransaccion: document.querySelector('input[name="tipoTransaccion"]:checked')?.value || 'CONTADO',
        sujetaDetraccion: document.querySelector('input[name="sujetaDetraccion"]:checked')?.value || 'NO',
        esExportacion: document.querySelector('input[name="esExportacion"]:checked')?.value || 'NO',
        pagoAnticipado: document.querySelector('input[name="pagoAnticipado"]:checked')?.value || 'NO',
        tipoMoneda: document.getElementById('tipoMoneda').value,
        tieneISC: document.querySelector('input[name="tieneISC"]:checked')?.value || 'NO'
    };

    const cliente = CLIENTES_RUC[ruc];
    datosCliente = cliente ? { ruc, razonSocial: cliente.razonSocial, direccion: cliente.direccion } : { ruc, razonSocial: '', direccion: '' };

    actualizarCabeceraFactura();
    const campoISC = document.getElementById('campoISC');
    if (campoISC) campoISC.style.display = configuracionFactura.tieneISC === 'SI' ? 'flex' : 'none';

    document.getElementById('paso1Configuracion').style.display = 'none';
    document.getElementById('paso2DatosFactura').style.display = 'flex';
}

function retrocederPaso1() {
    document.getElementById('paso2DatosFactura').style.display = 'none';
    document.getElementById('paso1Configuracion').style.display = 'flex';
}

function continuarPaso3() {
    if (itemsFactura.length === 0) { mostrarNotificacion('Debe agregar al menos un ítem', 'warning'); return; }
    document.getElementById('paso2DatosFactura').style.display = 'none';
    document.getElementById('paso3Observaciones').style.display = 'flex';
}

function retrocederPaso2() {
    document.getElementById('paso3Observaciones').style.display = 'none';
    document.getElementById('paso2DatosFactura').style.display = 'flex';
}

function continuarPaso4() {
    actualizarTablaResumen();
    actualizarTotalesResumen();
    actualizarDatosPreliminar();
    document.getElementById('paso3Observaciones').style.display = 'none';
    document.getElementById('paso4Resumen').style.display = 'flex';
}

function actualizarDatosPreliminar() {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    setText('prelEmisorNombre', usuarioData.nombreComercial || 'SERVICIOS GENERALES EDWARD');
    setText('prelEmisorRazon', usuarioData.razonSocial || 'ORTIZ BERNAL EDWARD JOSE');
    setText('prelEmisorDireccion', usuarioData.direccion || 'AV. VENEZUELA URB. CIUDAD DEL PESCADOR MZA. F 4 LOTE. 6');
    setText('prelEmisorUbigeo', usuarioData.ubigeo || 'BELLAVISTA - PROV. CONST. DEL CALLAO');
    setText('prelRUC', 'RUC: ' + (usuarioData.ruc || '20000000001'));

    const fechaEmision = document.getElementById('fechaEmision');
    if (fechaEmision && fechaEmision.value) {
        const partes = fechaEmision.value.split('-');
        setText('prelFechaEmision', partes[2] + '/' + partes[1] + '/' + partes[0]);
    }

    setText('prelFormaPago', configuracionFactura.tipoTransaccion === 'CREDITO' ? 'Crédito' : 'Contado');
    setText('prelCliente', datosCliente.razonSocial || '');
    setText('prelDocumento', datosCliente.ruc || '');
    setText('prelDireccionCliente', datosCliente.direccion || '');
    setText('prelEstablecimiento', usuarioData.direccion || '');
    setText('prelMoneda', obtenerTextoMoneda(configuracionFactura.tipoMoneda));
    setText('prelObservacion', document.getElementById('observaciones')?.value || '');
}

function retrocederPaso3() {
    document.getElementById('paso4Resumen').style.display = 'none';
    document.getElementById('paso3Observaciones').style.display = 'flex';
}

function cancelarEmision() {
    if (confirm('¿Está seguro de cancelar la emisión?')) {
        itemsFactura = [];
        datosCliente = { ruc: '', razonSocial: '', direccion: '' };
        configuracionFactura = {};
        document.getElementById('rucCliente').value = '';
        document.getElementById('tbodyItems').innerHTML = '';
        document.querySelectorAll('.paso-contenido').forEach(p => p.style.display = 'none');
        document.getElementById('paso1Configuracion').style.display = 'flex';
        inicializarTotales();
        mostrarNotificacion('Emisión cancelada', 'info');
    }
}

function buscarCliente() {
    const ruc = document.getElementById('rucCliente').value.trim();
    if (!ruc) { mostrarNotificacion('Ingrese el RUC del cliente', 'warning'); return; }
    if (ruc.length !== 11) { mostrarNotificacion('El RUC debe tener 11 dígitos', 'warning'); return; }
    const cliente = CLIENTES_RUC[ruc];
    if (cliente) {
        datosCliente = { ruc, razonSocial: cliente.razonSocial, direccion: cliente.direccion };
        mostrarNotificacion('Cliente encontrado: ' + cliente.razonSocial, 'success');
    } else {
        mostrarNotificacion('Cliente no encontrado. Puede continuar con el RUC ingresado.', 'info');
    }
}

function actualizarCabeceraFactura() {
    document.getElementById('mostrarNumDoc').value = datosCliente.ruc || '';
    document.getElementById('mostrarRazonSocial').value = datosCliente.razonSocial || '';
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    document.getElementById('mostrarEstablecimiento').value = usuarioData.direccion || '';
    document.getElementById('mostrarTipoMoneda').value = obtenerTextoMoneda(configuracionFactura.tipoMoneda);
}

function obtenerTextoMoneda(codigo) {
    const monedas = { 'PEN': 'SOLES', 'USD': 'DÓLARES AMERICANOS', 'EUR': 'EUROS' };
    return monedas[codigo] || codigo;
}

function abrirModalItem() {
    itemEditandoIndex = null;
    limpiarFormularioItem();
    document.getElementById('modalItem').style.display = 'flex';
}

function abrirModalItemExistente() { mostrarNotificacion('Función en desarrollo', 'info'); }

function cerrarModalItem() {
    document.getElementById('modalItem').style.display = 'none';
    limpiarFormularioItem();
}

function limpiarFormularioItem() {
    document.querySelector('input[name="tipoBienServicio"][value="BIEN"]').checked = true;
    document.getElementById('itemCantidad').value = '1';
    document.getElementById('itemUnidadMedida').value = 'NIU';
    document.getElementById('itemCodigo').value = '';
    document.getElementById('itemDescripcion').value = '';
    document.querySelector('input[name="impBolsas"][value="NO"]').checked = true;
    document.getElementById('itemValorUnitario').value = '0.00';
    document.getElementById('itemDescuento').value = 'S/ 0.00';
    document.getElementById('itemTipoISC').value = '';
    document.getElementById('itemPorcentajeISC').value = '0';
    document.getElementById('itemMontoISC').value = 'S/ 0.00';
    document.querySelector('input[name="itemIGVPorcentaje"][value="18"]').checked = true;
    document.querySelector('input[name="itemTipoIGV"][value="GRAVADO"]').checked = true;
    document.getElementById('itemMontoIGV').value = 'S/ 0.00';
    document.getElementById('itemICBPER').value = '';
    document.getElementById('itemMontoICBPER').value = 'S/ 0.00';
    document.getElementById('itemImpuestoICBPER').value = 'S/ 0.00';
    document.getElementById('itemImporteTotal').value = 'S/ 0.00';
}

function calcularTotalesItem() {
    const cantidad = parseFloat(document.getElementById('itemCantidad').value) || 0;
    const valorUnitario = parseFloat(document.getElementById('itemValorUnitario').value) || 0;
    const porcentajeIGV = parseFloat(document.querySelector('input[name="itemIGVPorcentaje"]:checked')?.value) || 18;
    const tipoIGV = document.querySelector('input[name="itemTipoIGV"]:checked')?.value || 'GRAVADO';
    const porcentajeISC = parseFloat(document.getElementById('itemPorcentajeISC').value) || 0;

    const subtotal = cantidad * valorUnitario;
    let montoISC = porcentajeISC > 0 ? subtotal * (porcentajeISC / 100) : 0;
    let montoIGV = tipoIGV === 'GRAVADO' ? (subtotal + montoISC) * (porcentajeIGV / 100) : 0;
    const icbperSelect = document.getElementById('itemICBPER');
    let montoICBPER = icbperSelect.value ? parseFloat(icbperSelect.value) * cantidad : 0;
    const importeTotal = subtotal + montoISC + montoIGV + montoICBPER;

    document.getElementById('itemDescuento').value = 'S/ 0.00';
    document.getElementById('itemMontoISC').value = `S/ ${montoISC.toFixed(2)}`;
    document.getElementById('itemMontoIGV').value = `S/ ${montoIGV.toFixed(2)}`;
    document.getElementById('itemMontoICBPER').value = `S/ ${montoICBPER.toFixed(2)}`;
    document.getElementById('itemImpuestoICBPER').value = `S/ ${montoICBPER.toFixed(2)}`;
    document.getElementById('itemImporteTotal').value = `S/ ${importeTotal.toFixed(2)}`;
}

function agregarItem() {
    const descripcion = document.getElementById('itemDescripcion').value.trim().toUpperCase();
    const valorUnitario = parseFloat(document.getElementById('itemValorUnitario').value) || 0;
    const cantidad = parseFloat(document.getElementById('itemCantidad').value) || 0;

    if (!descripcion) { mostrarNotificacion('Debe ingresar la descripción del ítem', 'warning'); return; }
    if (valorUnitario <= 0) { mostrarNotificacion('El valor unitario debe ser mayor a 0', 'warning'); return; }
    if (cantidad <= 0) { mostrarNotificacion('La cantidad debe ser mayor a 0', 'warning'); return; }

    const selectUnidad = document.getElementById('itemUnidadMedida');
    const parseMoneda = (str) => parseFloat(String(str).replace('S/', '').trim()) || 0;

    const item = {
        tipo: document.querySelector('input[name="tipoBienServicio"]:checked').value,
        cantidad,
        unidadMedida: selectUnidad.value,
        unidadMedidaTexto: selectUnidad.options[selectUnidad.selectedIndex].text,
        codigo: document.getElementById('itemCodigo').value.trim().toUpperCase(),
        descripcion,
        valorUnitario,
        descuento: parseMoneda(document.getElementById('itemDescuento').value),
        porcentajeISC: parseFloat(document.getElementById('itemPorcentajeISC').value) || 0,
        montoISC: parseMoneda(document.getElementById('itemMontoISC').value),
        porcentajeIGV: parseFloat(document.querySelector('input[name="itemIGVPorcentaje"]:checked').value),
        tipoIGV: document.querySelector('input[name="itemTipoIGV"]:checked').value,
        montoIGV: parseMoneda(document.getElementById('itemMontoIGV').value),
        montoICBPER: parseMoneda(document.getElementById('itemMontoICBPER').value),
        importeTotal: parseMoneda(document.getElementById('itemImporteTotal').value)
    };
    item.valorVenta = (item.cantidad * item.valorUnitario) - item.descuento;

    if (itemEditandoIndex !== null) {
        itemsFactura[itemEditandoIndex] = item;
        mostrarNotificacion('Ítem actualizado', 'success');
    } else {
        itemsFactura.push(item);
        mostrarNotificacion('Ítem agregado', 'success');
    }

    actualizarTablaItems();
    actualizarTotalesFactura();
    cerrarModalItem();
}

function actualizarTablaItems() {
    const tbody = document.getElementById('tbodyItems');
    tbody.innerHTML = '';

    itemsFactura.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.onclick = () => seleccionarItem(index);
        if (itemSeleccionado === index) tr.classList.add('selected');
        tr.innerHTML = `
            <td><i class="fas fa-edit icono-editar" onclick="editarItemClick(event, ${index})"></i></td>
            <td><i class="fas fa-trash icono-eliminar" onclick="eliminarItemClick(event, ${index})"></i></td>
            <td>${item.tipo === 'BIEN' ? 'Bien' : 'Servicio'}</td>
            <td>${item.tipoIGV}</td>
            <td>${item.unidadMedidaTexto}</td>
            <td class="col-numero">${item.cantidad.toFixed(2)}</td>
            <td>${(item.codigo || '-').toUpperCase()}</td>
            <td class="col-descripcion">${item.descripcion.toUpperCase()}</td>
            <td class="col-numero">${item.valorUnitario.toFixed(2)}</td>
            <td class="col-numero">${item.descuento.toFixed(2)}</td>
            <td class="col-numero">${item.montoIGV.toFixed(2)}</td>
            <td class="col-numero">${(item.montoISC || 0).toFixed(2)}</td>
            <td class="col-numero">${item.importeTotal.toFixed(2)}</td>
            <td class="col-numero">${item.montoICBPER.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('btnEditarItem').disabled = itemSeleccionado === null;
    document.getElementById('btnEliminarItem').disabled = itemSeleccionado === null;
}

function seleccionarItem(index) {
    itemSeleccionado = itemSeleccionado === index ? null : index;
    actualizarTablaItems();
}

function editarItem() {
    if (itemSeleccionado !== null) {
        editarItemPorIndice(itemSeleccionado);
    } else {
        mostrarNotificacion('Seleccione un ítem para editar', 'warning');
    }
}

function eliminarItem() {
    if (itemSeleccionado !== null) {
        eliminarItemPorIndice(itemSeleccionado);
    } else {
        mostrarNotificacion('Seleccione un ítem para eliminar', 'warning');
    }
}

function editarItemClick(event, index) { event.stopPropagation(); editarItemPorIndice(index); }

function editarItemPorIndice(index) {
    const item = itemsFactura[index];
    if (!item) return;
    itemEditandoIndex = index;
    document.querySelector(`input[name="tipoBienServicio"][value="${item.tipo}"]`).checked = true;
    document.getElementById('itemCantidad').value = item.cantidad;
    document.getElementById('itemUnidadMedida').value = item.unidadMedida;
    document.getElementById('itemCodigo').value = item.codigo;
    document.getElementById('itemDescripcion').value = item.descripcion;
    document.getElementById('itemValorUnitario').value = item.valorUnitario.toFixed(2);
    document.getElementById('itemDescuento').value = `S/ ${item.descuento.toFixed(2)}`;
    document.getElementById('itemPorcentajeISC').value = item.porcentajeISC || 0;
    document.querySelector(`input[name="itemIGVPorcentaje"][value="${item.porcentajeIGV}"]`).checked = true;
    document.querySelector(`input[name="itemTipoIGV"][value="${item.tipoIGV}"]`).checked = true;
    calcularTotalesItem();
    document.getElementById('modalItem').style.display = 'flex';
}

function eliminarItemClick(event, index) { event.stopPropagation(); eliminarItemPorIndice(index); }

function eliminarItemPorIndice(index) {
    if (confirm('¿Está seguro de eliminar este ítem?')) {
        itemsFactura.splice(index, 1);
        itemSeleccionado = null;
        actualizarTablaItems();
        actualizarTotalesFactura();
        mostrarNotificacion('Ítem eliminado', 'info');
    }
}

function actualizarTotalesFactura() {
    let subTotal = 0, totalIGV = 0, totalICBPER = 0, importeTotal = 0;
    itemsFactura.forEach(item => {
        subTotal += item.valorVenta;
        totalIGV += item.montoIGV;
        totalICBPER += item.montoICBPER;
        importeTotal += item.importeTotal;
    });

    setInputValue('subTotalVentas', subTotal);
    setInputValue('totalAnticipos', 0);
    setInputValue('totalDescuentos', 0);
    setInputValue('valorVenta', subTotal);
    setInputValue('totalISC', 0);
    setInputValue('totalIGV', totalIGV);
    setInputValue('totalICBPER', totalICBPER);
    setInputValue('totalOtrosCargos', 0);
    setInputValue('totalOtrosTributos', 0);
    setInputValue('montoRedondeo', 0);
    setInputValue('importeTotal', importeTotal);
}

function setInputValue(id, valor) {
    const el = document.getElementById(id);
    if (el) el.value = formatearMoneda(valor);
}

function formatearMoneda(valor) {
    const simbolo = configuracionFactura.tipoMoneda === 'USD' ? '$' : 'S/';
    return `${simbolo} ${valor.toFixed(2)}`;
}

function actualizarTablaResumen() {
    const tbody = document.getElementById('tbodyResumen');
    tbody.innerHTML = '';
    itemsFactura.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.cantidad.toFixed(2)}</td>
            <td>${item.unidadMedidaTexto}</td>
            <td style="text-align:left;">${item.descripcion.toUpperCase()}</td>
            <td>${item.valorUnitario.toFixed(2)}</td>
            <td>${item.descuento.toFixed(2)}</td>
            <td>${item.importeTotal.toFixed(2)}</td>
            <td>${item.montoICBPER.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });
}

function actualizarTotalesResumen() {
    let subTotal = 0, totalIGV = 0, totalICBPER = 0, importeTotal = 0;
    itemsFactura.forEach(item => {
        subTotal += item.valorVenta;
        totalIGV += item.montoIGV;
        totalICBPER += item.montoICBPER;
        importeTotal += item.importeTotal;
    });

    setText('resSubTotal', formatearMoneda(subTotal));
    setText('resAnticipos', formatearMoneda(0));
    setText('resDescuentos', formatearMoneda(0));
    setText('resValorVenta', formatearMoneda(subTotal));
    setText('resISC', formatearMoneda(0));
    setText('resIGV', formatearMoneda(totalIGV));
    setText('resICBPER', formatearMoneda(totalICBPER));
    setText('resOtrosCargos', formatearMoneda(0));
    setText('resOtrosTributos', formatearMoneda(0));
    setText('resRedondeo', formatearMoneda(0));
    setText('resImporteTotal', formatearMoneda(importeTotal));
    setText('montoEnLetras', numeroALetras(importeTotal));
}

function setText(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
}

function emitirFactura() { document.getElementById('modalConfirmar').style.display = 'flex'; }
function cerrarModalConfirmar() { document.getElementById('modalConfirmar').style.display = 'none'; }

function confirmarEmision() {
    cerrarModalConfirmar();
    mostrarNotificacion('Procesando emisión...', 'info');

    setTimeout(() => {
        const serie = 'E001';
        const numero = String(correlativoFactura);
        correlativoFactura++;
        guardarCorrelativoFactura();

        let importeTotal = 0, subTotal = 0, totalIGV = 0, totalICBPER = 0;
        itemsFactura.forEach(item => {
            importeTotal += item.importeTotal;
            subTotal += item.valorVenta;
            totalIGV += item.montoIGV;
            totalICBPER += item.montoICBPER;
        });

        const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
        setText('emitidaEmisorNombre', usuarioData.nombreComercial || 'SERVICIOS GENERALES EDWARD');
        setText('emitidaEmisorRazon', usuarioData.razonSocial || 'ORTIZ BERNAL EDWARD JOSE');
        setText('emitidaEmisorDireccion', usuarioData.direccion || 'AV. VENEZUELA URB. CIUDAD DEL PESCADOR MZA. F 4 LOTE. 6');
        setText('emitidaEmisorUbigeo', usuarioData.ubigeo || 'BELLAVISTA - PROV. CONST. DEL CALLAO');
        setText('emitidaRUC', 'RUC: ' + (usuarioData.ruc || '20000000001'));

        document.getElementById('serieNumero').textContent = `${serie}-${numero}`;

        const fechaEmision = document.getElementById('fechaEmision');
        if (fechaEmision && fechaEmision.value) {
            const partes = fechaEmision.value.split('-');
            setText('fechaEmisionFinal', partes[2] + '/' + partes[1] + '/' + partes[0]);
        }

        setText('emitidaFormaPago', configuracionFactura.tipoTransaccion === 'CREDITO' ? 'Crédito' : 'Contado');
        setText('emitidaCliente', datosCliente.razonSocial || '');
        setText('emitidaDocumento', datosCliente.ruc || '');
        setText('emitidaDireccionCliente', datosCliente.direccion || '');
        setText('emitidaEstablecimiento', usuarioData.direccion || '');
        setText('emitidaMoneda', obtenerTextoMoneda(configuracionFactura.tipoMoneda));
        setText('emitidaObservacion', document.getElementById('observaciones')?.value || '');

        actualizarTablaEmitida();

        setText('emitidaSubTotal', formatearMoneda(subTotal));
        setText('emitidaAnticipos', formatearMoneda(0));
        setText('emitidaDescuentos', formatearMoneda(0));
        setText('emitidaValorVenta', formatearMoneda(subTotal));
        setText('emitidaISC', formatearMoneda(0));
        setText('emitidaIGV', formatearMoneda(totalIGV));
        setText('emitidaICBPER', formatearMoneda(totalICBPER));
        setText('emitidaOtrosCargos', formatearMoneda(0));
        setText('emitidaOtrosTributos', formatearMoneda(0));
        setText('emitidaRedondeo', formatearMoneda(0));
        setText('importeTotalFinal', formatearMoneda(importeTotal));
        setText('emitidaMontoLetras', numeroALetras(importeTotal));

        document.getElementById('paso4Resumen').style.display = 'none';
        document.getElementById('paso5Emitida').style.display = 'flex';

        guardarFacturaEmitida(serie, numero, importeTotal, subTotal, totalIGV, totalICBPER);
        mostrarNotificacion('¡Factura Electrónica emitida exitosamente!', 'success');
    }, 1500);
}

function guardarFacturaEmitida(serie, numero, importeTotal, subTotal, totalIGV, totalICBPER) {
    const facturas = JSON.parse(localStorage.getItem('facturas_emitidas') || '[]');
    const fechaEmisionEl = document.getElementById('fechaEmision');
    let fechaEmisionFormateada = '';
    if (fechaEmisionEl && fechaEmisionEl.value) {
        const partes = fechaEmisionEl.value.split('-');
        fechaEmisionFormateada = partes[2] + '/' + partes[1] + '/' + partes[0];
    }

    const factura = {
        serie, numero, fechaEmision: fechaEmisionFormateada,
        cliente: { ruc: datosCliente.ruc, razonSocial: datosCliente.razonSocial, direccion: datosCliente.direccion },
        items: itemsFactura.map(item => ({
            cantidad: item.cantidad, unidadMedida: item.unidadMedida, unidadMedidaTexto: item.unidadMedidaTexto,
            codigo: item.codigo, descripcion: item.descripcion, valorUnitario: item.valorUnitario,
            descuento: item.descuento, montoIGV: item.montoIGV, montoICBPER: item.montoICBPER,
            importeTotal: item.importeTotal, tipoIGV: item.tipoIGV
        })),
        moneda: obtenerTextoMoneda(configuracionFactura.tipoMoneda),
        tipoTransaccion: configuracionFactura.tipoTransaccion,
        observacion: document.getElementById('observaciones')?.value || '',
        importeTotal, subTotal, totalIGV, totalICBPER,
        montoLetras: numeroALetras(importeTotal), anulada: false, fechaCreacion: new Date().toISOString()
    };

    facturas.push(factura);
    localStorage.setItem('facturas_emitidas', JSON.stringify(facturas));
}

function actualizarTablaEmitida() {
    const tbody = document.getElementById('tbodyEmitida');
    if (!tbody) return;
    tbody.innerHTML = '';
    itemsFactura.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.cantidad.toFixed(2)}</td>
            <td>${item.unidadMedidaTexto}</td>
            <td style="text-align:left;">${item.descripcion.toUpperCase()}</td>
            <td>${item.valorUnitario.toFixed(2)}</td>
            <td>${item.descuento.toFixed(2)}</td>
            <td>${item.importeTotal.toFixed(2)}</td>
            <td>${item.montoICBPER.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });
}

function enviarCorreo() {
    const email = document.getElementById('emailEnvio').value.trim();
    if (!email) { mostrarNotificacion('Ingrese un correo electrónico', 'warning'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { mostrarNotificacion('Correo electrónico inválido', 'warning'); return; }
    mostrarNotificacion(`Factura enviada a ${email}`, 'success');
}

function descargarPDF() { mostrarNotificacion('Generando PDF...', 'info'); setTimeout(() => window.print(), 500); }
function descargarXML() { mostrarNotificacion('Archivo XML descargado', 'success'); }
function imprimirFactura() { window.print(); }

function cerrarYNueva() {
    if (confirm('¿Desea emitir una nueva factura?')) {
        itemsFactura = [];
        itemSeleccionado = null;
        datosCliente = { ruc: '', razonSocial: '', direccion: '' };
        configuracionFactura = {};
        document.getElementById('rucCliente').value = '';
        document.getElementById('tbodyItems').innerHTML = '';
        document.querySelectorAll('.paso-contenido').forEach(p => p.style.display = 'none');
        document.getElementById('paso1Configuracion').style.display = 'flex';
        setFechaEmision();
        inicializarTotales();
        mostrarNotificacion('Listo para nueva factura', 'info');
    }
}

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

    const moneda = configuracionFactura.tipoMoneda === 'USD' ? 'DÓLARES AMERICANOS' : 'SOLES';
    return `${resultado.trim()} Y ${decimales.toString().padStart(2, '0')}/100 ${moneda}`;
}

function convertirCentenas(numero, unidades, especiales, decenas, centenas) {
    let resultado = '';
    if (numero >= 100) { resultado += centenas[Math.floor(numero / 100)] + ' '; numero %= 100; }
    if (numero >= 20) { resultado += decenas[Math.floor(numero / 10)]; if (numero % 10 > 0) resultado += ' Y ' + unidades[numero % 10]; }
    else if (numero >= 10) { resultado += especiales[numero - 10]; }
    else if (numero > 0) { resultado += unidades[numero]; }
    return resultado.trim();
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

function abrirDocumentosRelacionados() { mostrarNotificacion('Documentos relacionados - En desarrollo', 'info'); }
function abrirInfoRelacionada() { mostrarNotificacion('Información relacionada - En desarrollo', 'info'); }
function abrirRegistroCliente() { mostrarNotificacion('Registro de cliente - En desarrollo', 'info'); }