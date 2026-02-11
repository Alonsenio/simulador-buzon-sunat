/**
 * BOLETA DE VENTA ELECTRÓNICA - JavaScript
 * Corregido: usa .value para inputs, fechas type=date
 */

let itemsBoleta = [];
let itemSeleccionado = null;
let itemEditandoIndex = null;
let correlativoBoleta = 1;
let datosCliente = { tipoDoc: '', numDoc: '', nombre: '', direccion: '' };
let configuracionBoleta = {};

// Base de datos simulada
const CLIENTES_RUC = {
    '20601234567': { nombre: 'EMPRESA DEMO MYPE S.A.C.', direccion: 'AV. SIMULADOR 123 - LIMA' },
    '20609876543': { nombre: 'COMERCIAL EJEMPLO MYPE E.I.R.L.', direccion: 'JR. COMERCIO 456 - LIMA' },
    '20501122334': { nombre: 'SERVICIOS ESPECIAL S.R.L.', direccion: 'AV. SERVICIOS 789 - LIMA' },
    '20507788990': { nombre: 'DISTRIBUIDORA RER S.A.C.', direccion: 'CALLE DISTRIBUCION 321 - LIMA' },
    '20100123456': { nombre: 'CORPORACION GENERAL S.A.', direccion: 'AV. CORPORATIVA 555 - LIMA' },
    '20100047218': { nombre: 'TELEFONICA DEL PERU S.A.A.', direccion: 'AV. AREQUIPA 1155 - LIMA' },
    '20100130204': { nombre: 'BANCO DE CREDITO DEL PERU', direccion: 'CALLE CENTENARIO 156 - LA MOLINA' }
};

const CLIENTES_DNI = {
    '02394932': { nombre: 'GUTIERREZ SANCHEZ ROBERTO CARLOS', direccion: 'JR. CUSCO 456 - LIMA' },
    '03847261': { nombre: 'FERNANDEZ TORRES MARIA ISABEL', direccion: 'AV. BRASIL 789 - LIMA' },
    '46992400': { nombre: 'LOPEZ ALBURQUEQUE PATRICIA GRACIELA', direccion: 'AV. ABANCAY 123 - LIMA' },
    '71234567': { nombre: 'RAMIREZ CASTRO ANDREA MARIA', direccion: 'AV. ABANCAY 123 - LIMA' },
    '72345678': { nombre: 'MENDOZA RUIZ JORGE LUIS', direccion: 'AV. ABANCAY 123 - LIMA' }
};

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php?redirect=boleta-venta';
        return;
    }

    cargarDatosUsuario();
    cargarCorrelativoBoleta(); // Cargar correlativo guardado
    inicializarFechaHora();
    setFechaEmision();
    inicializarEventos();
    inicializarTotales();
});

// Cargar correlativo desde localStorage
function cargarCorrelativoBoleta() {
    const guardado = localStorage.getItem('correlativo_boleta');
    if (guardado) {
        correlativoBoleta = parseInt(guardado) || 1;
    }
}

// Guardar correlativo en localStorage
function guardarCorrelativoBoleta() {
    localStorage.setItem('correlativo_boleta', correlativoBoleta.toString());
}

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

// Establecer fecha de emisión en input type="date"
function setFechaEmision() {
    const ahora = new Date();
    const year = ahora.getFullYear();
    const month = String(ahora.getMonth() + 1).padStart(2, '0');
    const day = String(ahora.getDate()).padStart(2, '0');
    const fechaISO = `${year}-${month}-${day}`;
    const fechaMostrar = `${day}/${month}/${year}`;

    // Input date en paso 2
    const inputFecha = document.getElementById('fechaEmision');
    if (inputFecha) inputFecha.value = fechaISO;

    // Span en paso 5
    const spanFecha = document.getElementById('fechaEmisionFinal');
    if (spanFecha) spanFecha.textContent = fechaMostrar;
}

// Inicializar todos los campos de totales con valores
function inicializarTotales() {
    const simbolo = 'S/';
    const valorInicial = `${simbolo} 0.00`;

    const camposTotales = [
        'totalOtrosCargos', 'totalOtrosTributos', 'totalICBPER', 'importeTotal',
        'opGravada', 'opExonerada', 'opInafecta', 'totalISC', 'totalIGV',
        'totalICBPER2', 'totalOtrosCargos2', 'totalOtrosTributos2', 'montoRedondeo', 'importeTotal2'
    ];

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

    const iscSelect = document.getElementById('itemTipoISC');
    if (iscSelect) iscSelect.addEventListener('change', calcularTotalesItem);
}

// ========== NAVEGACIÓN SIDEBAR ==========
function toggleSubmenuBV(elemento) {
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

// ========== NAVEGACIÓN ENTRE PASOS ==========
function continuarPaso2() {
    const tipoDoc = document.getElementById('tipoDocCliente').value;
    const numDoc = document.getElementById('numDocCliente').value;
    const nombre = document.getElementById('nombreCliente').value;

    if (!tipoDoc) {
        mostrarNotificacion('Debe seleccionar el tipo de documento del cliente', 'warning');
        return;
    }

    if (tipoDoc !== '0' && !numDoc) {
        mostrarNotificacion('Debe ingresar el número de documento del cliente', 'warning');
        return;
    }

    configuracionBoleta = {
        esExportacion: document.querySelector('input[name="esExportacion"]:checked')?.value || 'NO',
        tipoDocCliente: tipoDoc,
        numDocCliente: numDoc,
        nombreCliente: nombre,
        pagoAnticipado: document.querySelector('input[name="pagoAnticipado"]:checked')?.value || 'NO',
        tipoMoneda: document.getElementById('tipoMoneda').value,
        tieneDescuentos: document.querySelector('input[name="tieneDescuentos"]:checked')?.value || 'NO',
        tieneISC: document.querySelector('input[name="tieneISC"]:checked')?.value || 'NO',
        opGratuitas: document.querySelector('input[name="opGratuitas"]:checked')?.value || 'NO',
        otrosCargos: document.querySelector('input[name="otrosCargos"]:checked')?.value || 'NO'
    };

    datosCliente = { tipoDoc, numDoc, nombre, direccion: '' };

    if (tipoDoc === '6' && CLIENTES_RUC[numDoc]) {
        datosCliente.direccion = CLIENTES_RUC[numDoc].direccion;
    } else if (tipoDoc === '1' && CLIENTES_DNI[numDoc]) {
        datosCliente.direccion = CLIENTES_DNI[numDoc].direccion;
    }

    actualizarCabeceraBoleta();

    const campoISC = document.getElementById('campoISC');
    if (campoISC) campoISC.style.display = configuracionBoleta.tieneISC === 'SI' ? 'flex' : 'none';

    document.getElementById('paso1Configuracion').style.display = 'none';
    document.getElementById('paso2DatosBoleta').style.display = 'flex';
}

function retrocederPaso1() {
    document.getElementById('paso2DatosBoleta').style.display = 'none';
    document.getElementById('paso1Configuracion').style.display = 'flex';
}

function continuarPaso3() {
    if (itemsBoleta.length === 0) {
        mostrarNotificacion('Debe agregar al menos un ítem a la boleta', 'warning');
        return;
    }
    document.getElementById('paso2DatosBoleta').style.display = 'none';
    document.getElementById('paso3Observaciones').style.display = 'flex';
}

function retrocederPaso2() {
    document.getElementById('paso3Observaciones').style.display = 'none';
    document.getElementById('paso2DatosBoleta').style.display = 'flex';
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

    // Datos del emisor
    setText('prelEmisorNombre', usuarioData.nombreComercial || 'DISTRIBUIDORA');
    setText('prelEmisorRazon', usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.');
    setText('prelEmisorDireccion', usuarioData.direccion || 'AV. SIMULADOR 123');
    setText('prelEmisorUbigeo', usuarioData.ubigeo || 'LIMA - LIMA - LIMA');
    setText('prelRUC', 'RUC: ' + (usuarioData.ruc || '20000000000'));

    // Fechas
    const fechaEmision = document.getElementById('fechaEmision');
    const fechaVencimiento = document.getElementById('fechaVencimiento');

    if (fechaEmision && fechaEmision.value) {
        const partes = fechaEmision.value.split('-');
        setText('prelFechaEmision', partes[2] + '/' + partes[1] + '/' + partes[0]);
    }

    if (fechaVencimiento && fechaVencimiento.value) {
        const partes = fechaVencimiento.value.split('-');
        setText('prelFechaVenc', partes[2] + '/' + partes[1] + '/' + partes[0]);
    }

    // Datos del cliente
    setText('prelCliente', datosCliente.nombre || '');
    setText('prelDocumento', datosCliente.numDoc || '');
    setText('prelMoneda', obtenerTextoMoneda(configuracionBoleta.tipoMoneda));
    setText('prelObservacion', document.getElementById('observaciones')?.value || '');
}

function retrocederPaso3() {
    document.getElementById('paso4Resumen').style.display = 'none';
    document.getElementById('paso3Observaciones').style.display = 'flex';
}

function cancelarEmision() {
    if (confirm('¿Está seguro de cancelar la emisión?')) {
        itemsBoleta = [];
        datosCliente = { tipoDoc: '', numDoc: '', nombre: '', direccion: '' };
        configuracionBoleta = {};

        document.getElementById('tipoDocCliente').value = '6';
        document.getElementById('numDocCliente').value = '';
        document.getElementById('nombreCliente').value = '';
        document.getElementById('tbodyItems').innerHTML = '';

        document.querySelectorAll('.paso-contenido').forEach(p => p.style.display = 'none');
        document.getElementById('paso1Configuracion').style.display = 'flex';

        inicializarTotales();
        mostrarNotificacion('Emisión cancelada', 'info');
    }
}

// ========== BÚSQUEDA DE CLIENTE ==========
function cambiarTipoDocumento() {
    const tipoDoc = document.getElementById('tipoDocCliente').value;
    const inputNum = document.getElementById('numDocCliente');

    if (tipoDoc === '6') {
        inputNum.maxLength = 11;
        inputNum.placeholder = 'Ingrese RUC (11 dígitos)';
    } else if (tipoDoc === '1') {
        inputNum.maxLength = 8;
        inputNum.placeholder = 'Ingrese DNI (8 dígitos)';
    } else if (tipoDoc === '0') {
        inputNum.maxLength = 0;
        inputNum.placeholder = 'Sin documento';
        inputNum.value = '';
    } else {
        inputNum.maxLength = 15;
        inputNum.placeholder = 'Ingrese número de documento';
    }
}

function buscarCliente() {
    const tipoDoc = document.getElementById('tipoDocCliente').value;
    const numDoc = document.getElementById('numDocCliente').value.trim();
    const inputNombre = document.getElementById('nombreCliente');

    if (!tipoDoc || tipoDoc === '0') {
        mostrarNotificacion('Seleccione un tipo de documento válido', 'warning');
        return;
    }

    if (!numDoc) {
        mostrarNotificacion('Ingrese el número de documento', 'warning');
        return;
    }

    if (tipoDoc === '6' && numDoc.length !== 11) {
        mostrarNotificacion('El RUC debe tener 11 dígitos', 'warning');
        return;
    }

    if (tipoDoc === '1' && numDoc.length !== 8) {
        mostrarNotificacion('El DNI debe tener 8 dígitos', 'warning');
        return;
    }

    let cliente = tipoDoc === '6' ? CLIENTES_RUC[numDoc] : (tipoDoc === '1' ? CLIENTES_DNI[numDoc] : null);

    if (cliente) {
        inputNombre.value = cliente.nombre;
        datosCliente = { tipoDoc, numDoc, nombre: cliente.nombre, direccion: cliente.direccion };
        mostrarNotificacion('Cliente encontrado', 'success');
    } else {
        inputNombre.value = '';
        mostrarNotificacion('Cliente no encontrado. Ingrese los datos manualmente.', 'info');
    }
}

// CORREGIDO: Usar .value para inputs
function actualizarCabeceraBoleta() {
    document.getElementById('mostrarNumDoc').value = datosCliente.numDoc || '';
    document.getElementById('mostrarNombreCliente').value = datosCliente.nombre || '';
    document.getElementById('mostrarDireccionCliente').value = datosCliente.direccion || '';
    document.getElementById('mostrarTipoMoneda').value = obtenerTextoMoneda(configuracionBoleta.tipoMoneda);
}

function obtenerTextoMoneda(codigo) {
    const monedas = { 'PEN': 'SOLES', 'USD': 'DÓLARES AMERICANOS', 'EUR': 'EUROS' };
    return monedas[codigo] || codigo;
}

// ========== GESTIÓN DE ITEMS ==========
function abrirModalItem() {
    itemEditandoIndex = null;
    limpiarFormularioItem();
    document.getElementById('modalItem').style.display = 'flex';
}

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

    // Función para extraer número de string con S/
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
        itemsBoleta[itemEditandoIndex] = item;
        mostrarNotificacion('Ítem actualizado', 'success');
    } else {
        itemsBoleta.push(item);
        mostrarNotificacion('Ítem agregado', 'success');
    }

    actualizarTablaItems();
    actualizarTotalesBoleta();
    cerrarModalItem();
}

function actualizarTablaItems() {
    const tbody = document.getElementById('tbodyItems');
    tbody.innerHTML = '';

    itemsBoleta.forEach((item, index) => {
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
            <td class="col-numero">${item.montoIGV.toFixed(4)}</td>
            <td class="col-numero">${(item.montoISC || 0).toFixed(2)}</td>
            <td class="col-numero">${item.importeTotal.toFixed(4)}</td>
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

function editarItemClick(event, index) {
    event.stopPropagation();
    editarItemPorIndice(index);
}

function editarItemPorIndice(index) {
    const item = itemsBoleta[index];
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

function editarItem() { if (itemSeleccionado !== null) editarItemPorIndice(itemSeleccionado); }

function eliminarItemClick(event, index) {
    event.stopPropagation();
    eliminarItemPorIndice(index);
}

function eliminarItemPorIndice(index) {
    if (confirm('¿Está seguro de eliminar este ítem?')) {
        itemsBoleta.splice(index, 1);
        itemSeleccionado = null;
        actualizarTablaItems();
        actualizarTotalesBoleta();
        mostrarNotificacion('Ítem eliminado', 'info');
    }
}

function eliminarItem() { if (itemSeleccionado !== null) eliminarItemPorIndice(itemSeleccionado); }

// ========== CÁLCULO DE TOTALES ==========
function actualizarTotalesBoleta() {
    let opGravada = 0, opExonerada = 0, opInafecta = 0, totalIGV = 0, totalICBPER = 0, importeTotal = 0;

    itemsBoleta.forEach(item => {
        switch (item.tipoIGV) {
            case 'GRAVADO': opGravada += item.valorVenta; break;
            case 'EXONERADO': opExonerada += item.valorVenta; break;
            case 'INAFECTO': opInafecta += item.valorVenta; break;
        }
        totalIGV += item.montoIGV;
        totalICBPER += item.montoICBPER;
        importeTotal += item.importeTotal;
    });

    // CORREGIDO: Usar .value para inputs
    setInputValue('opGravada', opGravada);
    setInputValue('opExonerada', opExonerada);
    setInputValue('opInafecta', opInafecta);
    setInputValue('totalIGV', totalIGV);
    setInputValue('totalICBPER', totalICBPER);
    setInputValue('totalICBPER2', totalICBPER);
    setInputValue('totalOtrosCargos', 0);
    setInputValue('totalOtrosTributos', 0);
    setInputValue('totalOtrosCargos2', 0);
    setInputValue('totalOtrosTributos2', 0);
    setInputValue('montoRedondeo', 0);
    setInputValue('importeTotal', importeTotal);
    setInputValue('importeTotal2', importeTotal);
    setInputValue('totalISC', 0);
}

function setInputValue(id, valor) {
    const el = document.getElementById(id);
    if (el) el.value = formatearMoneda(valor);
}

function formatearMoneda(valor) {
    const simbolo = configuracionBoleta.tipoMoneda === 'USD' ? '$' : 'S/';
    return `${simbolo} ${valor.toFixed(2)}`;
}

// ========== RESUMEN FINAL ==========
function actualizarTablaResumen() {
    const tbody = document.getElementById('tbodyResumen');
    tbody.innerHTML = '';

    itemsBoleta.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.cantidad.toFixed(2)}</td>
            <td>${item.unidadMedidaTexto}</td>
            <td style="text-align:left;">${item.descripcion.toUpperCase()}</td>
            <td>${item.valorUnitario.toFixed(5)}</td>
            <td>${item.descuento.toFixed(2)}</td>
            <td>${item.importeTotal.toFixed(8)}</td>
            <td>${item.montoICBPER.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });
}

function actualizarTotalesResumen() {
    let opGravada = 0, opExonerada = 0, opInafecta = 0, totalIGV = 0, totalICBPER = 0, importeTotal = 0;

    itemsBoleta.forEach(item => {
        switch (item.tipoIGV) {
            case 'GRAVADO': opGravada += item.valorVenta; break;
            case 'EXONERADO': opExonerada += item.valorVenta; break;
            case 'INAFECTO': opInafecta += item.valorVenta; break;
        }
        totalIGV += item.montoIGV;
        totalICBPER += item.montoICBPER;
        importeTotal += item.importeTotal;
    });

    // Spans usan textContent
    setText('resOpGravada', formatearMoneda(opGravada));
    setText('resOpExonerada', formatearMoneda(opExonerada));
    setText('resOpInafecta', formatearMoneda(opInafecta));
    setText('resIGV', formatearMoneda(totalIGV));
    setText('resICBPER', formatearMoneda(totalICBPER));
    setText('resICBPER2', formatearMoneda(totalICBPER));
    setText('resOtrosCargos', formatearMoneda(0));
    setText('resOtrosTributos', formatearMoneda(0));
    setText('resOtrosCargos2', formatearMoneda(0));
    setText('resOtrosTributos2', formatearMoneda(0));
    setText('resRedondeo', formatearMoneda(0));
    setText('resISC', formatearMoneda(0));
    setText('resImporteTotal', formatearMoneda(importeTotal));
    setText('resImporteTotal2', formatearMoneda(importeTotal));
    setText('montoEnLetras', numeroALetras(importeTotal));
}

function setText(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
}

// ========== EMISIÓN ==========
function emitirBoleta() {
    document.getElementById('modalConfirmar').style.display = 'flex';
}

function cerrarModalConfirmar() {
    document.getElementById('modalConfirmar').style.display = 'none';
}

function confirmarEmision() {
    cerrarModalConfirmar();
    mostrarNotificacion('Procesando emisión...', 'info');

    setTimeout(() => {
        const serie = 'EB01';
        const numero = String(correlativoBoleta).padStart(4, '0');
        correlativoBoleta++;
        guardarCorrelativoBoleta(); // Guardar el nuevo correlativo

        let importeTotal = 0;
        let opGravada = 0, opExonerada = 0, opInafecta = 0, totalIGV = 0, totalICBPER = 0;

        itemsBoleta.forEach(item => {
            importeTotal += item.importeTotal;
            switch (item.tipoIGV) {
                case 'GRAVADO': opGravada += item.valorVenta; break;
                case 'EXONERADO': opExonerada += item.valorVenta; break;
                case 'INAFECTO': opInafecta += item.valorVenta; break;
            }
            totalIGV += item.montoIGV;
            totalICBPER += item.montoICBPER;
        });

        // Datos emisor
        const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
        setText('emitidaEmisorNombre', usuarioData.nombreComercial || 'DISTRIBUIDORA');
        setText('emitidaEmisorRazon', usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.');
        setText('emitidaEmisorDireccion', usuarioData.direccion || 'AV. SIMULADOR 123');
        setText('emitidaEmisorUbigeo', usuarioData.ubigeo || 'LIMA - LIMA - LIMA');
        setText('emitidaRUC', 'RUC: ' + (usuarioData.ruc || '20000000000'));

        // Serie y número
        document.getElementById('serieNumero').textContent = `${serie}-${numero}`;

        // Fechas
        const fechaEmision = document.getElementById('fechaEmision');
        const fechaVencimiento = document.getElementById('fechaVencimiento');

        if (fechaEmision && fechaEmision.value) {
            const partes = fechaEmision.value.split('-');
            setText('fechaEmisionFinal', partes[2] + '/' + partes[1] + '/' + partes[0]);
        }

        if (fechaVencimiento && fechaVencimiento.value) {
            const partes = fechaVencimiento.value.split('-');
            setText('emitidaFechaVenc', partes[2] + '/' + partes[1] + '/' + partes[0]);
        }

        // Datos del cliente
        setText('emitidaCliente', datosCliente.nombre || '');
        setText('emitidaDocumento', datosCliente.numDoc || '');
        setText('emitidaMoneda', obtenerTextoMoneda(configuracionBoleta.tipoMoneda));
        setText('emitidaObservacion', document.getElementById('observaciones')?.value || '');

        // Tabla de items emitida
        actualizarTablaEmitida();

        // Totales
        setText('emitidaOtrosCargos', formatearMoneda(0));
        setText('emitidaOtrosTributos', formatearMoneda(0));
        setText('emitidaICBPER', formatearMoneda(totalICBPER));
        setText('importeTotalFinal', formatearMoneda(importeTotal));
        setText('emitidaMontoLetras', numeroALetras(importeTotal));

        // Operaciones
        setText('emitidaOpGravada', formatearMoneda(opGravada));
        setText('emitidaOpExonerada', formatearMoneda(opExonerada));
        setText('emitidaOpInafecta', formatearMoneda(opInafecta));
        setText('emitidaISC', formatearMoneda(0));
        setText('emitidaIGV', formatearMoneda(totalIGV));
        setText('emitidaICBPER2', formatearMoneda(totalICBPER));
        setText('emitidaOtrosCargos2', formatearMoneda(0));
        setText('emitidaOtrosTributos2', formatearMoneda(0));
        setText('emitidaRedondeo', formatearMoneda(0));
        setText('emitidaImporteTotal2', formatearMoneda(importeTotal));

        document.getElementById('paso4Resumen').style.display = 'none';
        document.getElementById('paso5Emitida').style.display = 'flex';

        // Guardar boleta en localStorage para Nota de Crédito
        guardarBoletaEmitida(serie, numero, importeTotal, opGravada, opExonerada, opInafecta, totalIGV, totalICBPER);

        mostrarNotificacion('¡Boleta de Venta emitida exitosamente!', 'success');
    }, 1500);
}

// Función para guardar boleta emitida en localStorage
function guardarBoletaEmitida(serie, numero, importeTotal, opGravada, opExonerada, opInafecta, totalIGV, totalICBPER) {
    const boletas = JSON.parse(localStorage.getItem('boletas_emitidas') || '[]');
    
    const fechaEmisionEl = document.getElementById('fechaEmision');
    const fechaVencimientoEl = document.getElementById('fechaVencimiento');
    
    let fechaEmisionFormateada = '';
    if (fechaEmisionEl && fechaEmisionEl.value) {
        const partes = fechaEmisionEl.value.split('-');
        fechaEmisionFormateada = partes[2] + '/' + partes[1] + '/' + partes[0];
    }
    
    let fechaVencimientoFormateada = '';
    if (fechaVencimientoEl && fechaVencimientoEl.value) {
        const partes = fechaVencimientoEl.value.split('-');
        fechaVencimientoFormateada = partes[2] + '/' + partes[1] + '/' + partes[0];
    }
    
    const boleta = {
        serie: serie,
        numero: numero,
        fechaEmision: fechaEmisionFormateada,
        fechaVencimiento: fechaVencimientoFormateada,
        cliente: {
            tipoDoc: datosCliente.tipoDoc,
            numDoc: datosCliente.numDoc,
            nombre: datosCliente.nombre
        },
        items: itemsBoleta.map(item => ({
            cantidad: item.cantidad,
            unidadMedida: item.unidadMedida,
            unidadMedidaTexto: item.unidadMedidaTexto,
            codigo: item.codigo,
            descripcion: item.descripcion,
            valorUnitario: item.valorUnitario,
            descuento: item.descuento,
            montoIGV: item.montoIGV,
            montoICBPER: item.montoICBPER,
            importeTotal: item.importeTotal,
            tipoIGV: item.tipoIGV
        })),
        moneda: obtenerTextoMoneda(configuracionBoleta.tipoMoneda),
        observacion: document.getElementById('observaciones')?.value || '',
        importeTotal: importeTotal,
        opGravada: opGravada,
        opExonerada: opExonerada,
        opInafecta: opInafecta,
        totalIGV: totalIGV,
        totalICBPER: totalICBPER,
        montoLetras: numeroALetras(importeTotal),
        anulada: false,
        ncAnulacion: null,
        fechaCreacion: new Date().toISOString()
    };
    
    boletas.push(boleta);
    localStorage.setItem('boletas_emitidas', JSON.stringify(boletas));
}

function actualizarTablaEmitida() {
    const tbody = document.getElementById('tbodyEmitida');
    if (!tbody) return;
    tbody.innerHTML = '';

    itemsBoleta.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.cantidad.toFixed(2)}</td>
            <td>${item.unidadMedidaTexto}</td>
            <td style="text-align:left;">${item.descripcion.toUpperCase()}</td>
            <td>${item.valorUnitario.toFixed(2)}</td>
            <td>${item.descuento.toFixed(2)}</td>
            <td>${item.importeTotal.toFixed(4)}</td>
            <td>${item.montoICBPER.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });
}

// ========== ACCIONES POST-EMISIÓN ==========
function enviarCorreo() {
    const email = document.getElementById('emailEnvio').value.trim();
    if (!email) { mostrarNotificacion('Ingrese un correo electrónico', 'warning'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { mostrarNotificacion('Correo electrónico inválido', 'warning'); return; }
    mostrarNotificacion(`Boleta enviada a ${email}`, 'success');
}

function descargarPDF() { generarPDFBoleta(true); }
function descargarXML() { mostrarNotificacion('Archivo XML descargado', 'success'); }
function imprimirBoleta() { generarPDFBoleta(true); }

function cerrarYNueva() {
    if (confirm('¿Desea emitir una nueva boleta?')) {
        itemsBoleta = [];
        itemSeleccionado = null;
        datosCliente = { tipoDoc: '', numDoc: '', nombre: '', direccion: '' };
        configuracionBoleta = {};

        document.getElementById('tipoDocCliente').value = '6';
        document.getElementById('numDocCliente').value = '';
        document.getElementById('nombreCliente').value = '';
        document.getElementById('tbodyItems').innerHTML = '';

        document.querySelectorAll('.paso-contenido').forEach(p => p.style.display = 'none');
        document.getElementById('paso1Configuracion').style.display = 'flex';

        inicializarTotales();
        mostrarNotificacion('Listo para nueva emisión', 'info');
    }
}

// ========== GENERAR PDF ==========
function generarPDFBoleta(autoImprimir = false) {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const serieNumero = document.getElementById('serieNumero').textContent;
    const fechaEmision = document.getElementById('fechaEmisionFinal')?.textContent || '';
    const fechaVencimiento = document.getElementById('emitidaFechaVenc')?.textContent || '';
    const observacion = document.getElementById('emitidaObservacion')?.textContent || '';

    // Calcular totales
    let opGravada = 0, opExonerada = 0, opInafecta = 0, totalIGV = 0, totalICBPER = 0, importeTotal = 0;

    itemsBoleta.forEach(item => {
        switch (item.tipoIGV) {
            case 'GRAVADO': opGravada += item.valorVenta; break;
            case 'EXONERADO': opExonerada += item.valorVenta; break;
            case 'INAFECTO': opInafecta += item.valorVenta; break;
        }
        totalIGV += item.montoIGV;
        totalICBPER += item.montoICBPER;
        importeTotal += item.importeTotal;
    });

    // Generar filas de items
    let filasItems = '';
    itemsBoleta.forEach(item => {
        filasItems += `
            <tr>
                <td class="center">${item.cantidad.toFixed(2)}</td>
                <td class="center">${item.unidadMedidaTexto}</td>
                <td class="left">${item.descripcion.toUpperCase()}</td>
                <td class="right">${item.valorUnitario.toFixed(6)}</td>
                <td class="right">${item.descuento.toFixed(2)}</td>
                <td class="right">${item.importeTotal.toFixed(8)}</td>
                <td class="right">${item.montoICBPER.toFixed(2)}</td>
            </tr>`;
    });

    const simbolo = configuracionBoleta.tipoMoneda === 'USD' ? '$' : 'S/';
    const monedaTexto = configuracionBoleta.tipoMoneda === 'USD' ? 'DÓLARES AMERICANOS' : 'SOLES';

    const scriptImpresion = autoImprimir ? `
    <script>
        window.onload = function() {
            window.print();
        };
    </script>` : '';

    const ventanaPDF = window.open('', '_blank');
    ventanaPDF.document.write(`
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Boleta de Venta Electrónica - ${serieNumero}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: Arial, sans-serif; 
            font-size: 10px; 
            padding: 15px;
            background: #fff;
        }
        .boleta-container {
            max-width: 800px;
            margin: 0 auto;
            border: 2px solid #000;
            padding: 15px;
        }
        
        /* Cabecera */
        .cabecera {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            padding-bottom: 10px;
            border-bottom: 1px solid #000;
        }
        .emisor-info {
            flex: 1;
        }
        .emisor-nombre {
            font-size: 11px;
            font-weight: bold;
        }
        .emisor-direccion {
            font-size: 9px;
            margin-top: 2px;
        }
        .recuadro-boleta {
            border: 2px solid #000;
            padding: 8px 15px;
            text-align: center;
            min-width: 180px;
        }
        .recuadro-titulo {
            font-size: 10px;
            font-weight: bold;
        }
        .recuadro-ruc {
            font-size: 10px;
            font-weight: bold;
            margin-top: 3px;
        }
        .recuadro-serie {
            font-size: 10px;
            font-weight: bold;
            margin-top: 3px;
        }
        
        /* Datos del comprobante */
        .datos-comprobante {
            display: flex;
            flex-wrap: wrap;
            padding: 8px 0;
            border-bottom: 1px solid #000;
        }
        .dato-fila {
            display: flex;
            width: 50%;
            margin-bottom: 3px;
            font-size: 10px;
        }
        .dato-fila.full {
            width: 100%;
        }
        .dato-label {
            min-width: 100px;
            font-weight: normal;
        }
        .dato-separador {
            width: 10px;
            text-align: center;
        }
        .dato-valor {
            font-weight: bold;
        }
        
        /* Tabla de items */
        .tabla-items {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 9px;
        }
        .tabla-items th {
            background: #fff;
            border: 1px solid #000;
            padding: 4px;
            font-weight: normal;
            text-align: center;
        }
        .tabla-items td {
            border: 1px solid #000;
            padding: 4px;
        }
        .tabla-items td.center { text-align: center; }
        .tabla-items td.left { text-align: left; }
        .tabla-items td.right { text-align: right; }
        
        /* Sección de totales derecha */
        .seccion-totales-superior {
            display: flex;
            justify-content: flex-end;
            margin-bottom: 5px;
        }
        .totales-caja {
            min-width: 200px;
        }
        .fila-total {
            display: flex;
            justify-content: space-between;
            font-size: 10px;
            margin-bottom: 2px;
        }
        .fila-total span:first-child {
            text-align: right;
            min-width: 100px;
        }
        .fila-total span:last-child {
            min-width: 80px;
            text-align: right;
            border: 1px solid #000;
            padding: 1px 3px;
            background: #fff;
        }
        .fila-total.destacado span:last-child {
            font-weight: bold;
        }
        
        /* Monto en letras */
        .monto-letras {
            padding: 8px 0;
            font-size: 10px;
            font-weight: bold;
            text-align: right;
            border-bottom: 1px solid #000;
        }
        
        /* Sección inferior */
        .seccion-inferior {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            border-bottom: 1px solid #000;
        }
        .notas-izq {
            font-size: 9px;
        }
        .operaciones-der {
            min-width: 220px;
        }
        .fila-operacion {
            display: flex;
            justify-content: space-between;
            font-size: 9px;
            margin-bottom: 2px;
        }
        .fila-operacion span:first-child {
            text-align: right;
            min-width: 110px;
        }
        .fila-operacion span:last-child {
            min-width: 70px;
            text-align: right;
            border: 1px solid #000;
            padding: 1px 3px;
            background: #fff;
        }
        .fila-operacion.total-final {
            font-weight: bold;
        }
        .fila-operacion.total-final span:last-child {
            font-weight: bold;
        }
        
        /* Footer */
        .footer-validacion {
            margin-top: 10px;
            padding: 8px;
            border: 1px solid #000;
            font-size: 8px;
            text-align: center;
            line-height: 1.4;
        }
        .footer-validacion a {
            color: blue;
            text-decoration: underline;
        }
        
        /* Marca de agua */
        .marca-agua {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 60px;
            color: rgba(200, 200, 200, 0.25);
            font-weight: bold;
            z-index: -1;
            pointer-events: none;
            white-space: nowrap;
        }
        
        @media print {
            body { padding: 0; }
            .boleta-container { border: 2px solid #000; }
            .marca-agua { 
                color: rgba(200, 200, 200, 0.2) !important; 
                -webkit-print-color-adjust: exact !important; 
                print-color-adjust: exact !important;
            }
        }
    </style>
</head>
<body>
    <div class="marca-agua">DOCUMENTO EDUCATIVO</div>
    <div class="boleta-container">
        <!-- Cabecera -->
        <div class="cabecera">
            <div class="emisor-info">
                <div class="emisor-nombre">${usuarioData.razonSocial || 'CORPORACION DE FORMACION CONTINUA DEL PERU S.A.C.'}</div>
                <div class="emisor-direccion">${usuarioData.direccion || 'AV. RICARDO RIVERA NAVARRETE 451 INT. 601 URB. JARDIN'}</div>
                <div class="emisor-direccion">${usuarioData.ubigeo || 'SAN ISIDRO - LIMA - LIMA'}</div>
            </div>
            <div class="recuadro-boleta">
                <div class="recuadro-titulo">BOLETA DE VENTA ELECTRONICA</div>
                <div class="recuadro-ruc">RUC: ${usuarioData.ruc || '20603401574'}</div>
                <div class="recuadro-serie">${serieNumero}</div>
            </div>
        </div>
        
        <!-- Datos del comprobante -->
        <div class="datos-comprobante">
            <div class="dato-fila">
                <span class="dato-label">Fecha de Vencimiento</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${fechaVencimiento}</span>
            </div>
            <div class="dato-fila">
            </div>
            <div class="dato-fila">
                <span class="dato-label">Fecha de Emisión</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${fechaEmision}</span>
            </div>
            <div class="dato-fila">
            </div>
            <div class="dato-fila">
                <span class="dato-label">Señor(es)</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${datosCliente.nombre || ''}</span>
            </div>
            <div class="dato-fila">
            </div>
            <div class="dato-fila">
                <span class="dato-label">DNI</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${datosCliente.numDoc || ''}</span>
            </div>
            <div class="dato-fila">
            </div>
            <div class="dato-fila">
                <span class="dato-label">Tipo de Moneda</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${monedaTexto}</span>
            </div>
            <div class="dato-fila">
            </div>
            <div class="dato-fila full">
                <span class="dato-label">Observación</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${observacion}</span>
            </div>
        </div>
        
        <!-- Tabla de items -->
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
                ${filasItems}
            </tbody>
        </table>
        
        <!-- Totales superiores -->
        <div class="seccion-totales-superior">
            <div class="totales-caja">
                <div class="fila-total">
                    <span>Otros Cargos :</span>
                    <span>${simbolo} 0.00</span>
                </div>
                <div class="fila-total">
                    <span>Otros Tributos :</span>
                    <span>${simbolo} 0.00</span>
                </div>
                <div class="fila-total">
                    <span>ICBPER :</span>
                    <span>${simbolo} ${totalICBPER.toFixed(2)}</span>
                </div>
                <div class="fila-total destacado">
                    <span>Importe Total :</span>
                    <span>${simbolo}${importeTotal.toFixed(2)}</span>
                </div>
            </div>
        </div>
        
        <!-- Monto en letras -->
        <div class="monto-letras">
            SON: ${numeroALetras(importeTotal)}
        </div>
        
        <!-- Sección inferior -->
        <div class="seccion-inferior">
            <div class="notas-izq">
                <p>(*) Sin impuestos.</p>
                <p>(**) Incluye impuestos, de ser Op. Gravada.</p>
            </div>
            <div class="operaciones-der">
                <div class="fila-operacion">
                    <span>Op. Gravada :</span>
                    <span>${simbolo} ${opGravada.toFixed(2)}</span>
                </div>
                <div class="fila-operacion">
                    <span>Op. Exonerada :</span>
                    <span>${simbolo} ${opExonerada.toFixed(2)}</span>
                </div>
                <div class="fila-operacion">
                    <span>Op. Inafecta :</span>
                    <span>${simbolo} ${opInafecta.toFixed(2)}</span>
                </div>
                <div class="fila-operacion">
                    <span>ISC :</span>
                    <span>${simbolo} 0.00</span>
                </div>
                <div class="fila-operacion">
                    <span>IGV :</span>
                    <span>${simbolo} ${totalIGV.toFixed(2)}</span>
                </div>
                <div class="fila-operacion">
                    <span>ICBPER :</span>
                    <span>${simbolo} ${totalICBPER.toFixed(2)}</span>
                </div>
                <div class="fila-operacion">
                    <span>Otros Cargos :</span>
                    <span>${simbolo} 0.00</span>
                </div>
                <div class="fila-operacion">
                    <span>Otros Tributos :</span>
                    <span>${simbolo} 0.00</span>
                </div>
                <div class="fila-operacion">
                    <span>Monto de Redondeo :</span>
                    <span>${simbolo} 0.00</span>
                </div>
                <div class="fila-operacion total-final">
                    <span>Importe Total :</span>
                    <span>${simbolo} ${importeTotal.toFixed(2)}</span>
                </div>
            </div>
        </div>
        
        <!-- Footer de validación -->
        <div class="footer-validacion">
            Esta es una representación impresa de la Boleta de Venta Electrónica, generada en el Sistema de la SUNAT. El Emisor Electrónico puede verificarla utilizando su clave SOL, el Adquirente o Usuario puede consultar su validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe">www.sunat.gob.pe</a>, en Opciones sin Clave SOL/ Consulta de Validez del CPE.
        </div>
    </div>
    ${scriptImpresion}
</body>
</html>`);
    ventanaPDF.document.close();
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
    if (resto > 0) {
        resultado += resto === 100 ? 'CIEN' : convertirCentenas(resto, unidades, especiales, decenas, centenas);
    }

    const moneda = configuracionBoleta.tipoMoneda === 'USD' ? 'DÓLARES AMERICANOS' : 'SOLES';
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

// Funciones auxiliares
function abrirDocumentosRelacionados() { mostrarNotificacion('Documentos relacionados - En desarrollo', 'info'); }
function abrirInfoRelacionada() { mostrarNotificacion('Información relacionada - En desarrollo', 'info'); }
function abrirRegistroCliente() { mostrarNotificacion('Registro de cliente - En desarrollo', 'info'); }
function mostrarVistaEmision(e) { if (e) e.preventDefault(); }
function mostrarVistaNotaCredito(e) { if (e) e.preventDefault(); mostrarNotificacion('Nota de Crédito - En desarrollo', 'info'); }
function mostrarVistaNotaDebito(e) { if (e) e.preventDefault(); mostrarNotificacion('Nota de Débito - En desarrollo', 'info'); }
function mostrarVistaConsulta(e) { if (e) e.preventDefault(); mostrarNotificacion('Consulta de Boletas - En desarrollo', 'info'); }