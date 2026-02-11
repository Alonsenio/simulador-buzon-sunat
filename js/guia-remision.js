/**
 * GUÍA DE REMISIÓN ELECTRÓNICA - JavaScript
 * Flujo: Paso 1 → Paso 2 → Paso 3 → Paso 4 → Paso 5 (Ubicaciones) → Paso 6 (Transporte) → Paso 7 (Resumen) → Paso 8 (Emitida)
 */

let bienesGuia = [];
let documentosRelacionados = [];
let bienEditandoIndex = null;
let correlativoGuia = 1;
let tipoGuiaSeleccionado = '';
let motivoTraslado = '';
let datosGuia = {};

// Variables para paso 5 y 6
let puntoPartida = null;
let puntoLlegada = null;
let transportistaData = null;
let modalidadTransporte = '';
let tipoUbicacionActual = '';

// Base de datos simulada
const EMPRESAS_RUC = {
    '20606951559': { nombre: 'GANADERIA CORAZON DE JESUS S.A.C.', direccion: 'AV. GRAU 123 - JUNIN' },
    '20601234567': { nombre: 'TRANSPORTES PERU S.A.C.', direccion: 'AV. INDUSTRIAL 456 - LIMA' },
    '20509876543': { nombre: 'LOGISTICA NACIONAL E.I.R.L.', direccion: 'JR. COMERCIO 789 - LIMA' },
    '20100123456': { nombre: 'DISTRIBUIDORA CENTRAL S.A.', direccion: 'AV. AREQUIPA 321 - LIMA' },
    '20507788990': { nombre: 'SERVICIOS LOGISTICOS S.R.L.', direccion: 'CALLE LOS PINOS 555 - LIMA' },
    '10226566690': { nombre: 'HUAMAN REMIGIO MAXIMILIANA', direccion: 'JR. JUNIN 123 - HUANCAYO' },
    '20123456789': { nombre: 'TRANSPORTES ROMERO S.A.C.', direccion: 'AV. TUPAC AMARU 500 - LIMA' }
};

const CLIENTES_DNI = {
    '02394932': { nombre: 'GUTIERREZ SANCHEZ ROBERTO CARLOS' },
    '03847261': { nombre: 'FERNANDEZ TORRES MARIA ISABEL' },
    '46992400': { nombre: 'LOPEZ ALBURQUEQUE PATRICIA GRACIELA' }
};

// Establecimientos del remitente
const ESTABLECIMIENTOS = [
    { id: 1, tipo: 'DOMICILIO FISCAL', ubigeo: '250305', direccion: 'JR. CHANCHAMAYO NRO. S/N - OXAPAMPA - OXAPAMPA - PASCO' },
    { id: 2, tipo: '-', ubigeo: '150119', direccion: 'CAL. GENARO DELGADO NRO. S/N URB. HUERTOS DE LURIN - LIMA - LIMA - LURIN' },
    { id: 3, tipo: '-', ubigeo: '250102', direccion: 'CAR. CARRETERA OXAPAMPA KM 0.5 - UCAYALI - CAMPOVERDE - PASCO' },
    { id: 4, tipo: '-', ubigeo: '120101', direccion: 'AV. HUANCAVELICA NRO. 456 - JUNIN - HUANCAYO - HUANCAYO' },
    { id: 5, tipo: '-', ubigeo: '150140', direccion: 'AV. LOS FRUTALES NRO. 789 URB. CAMACHO - LIMA - LIMA - SANTIAGO DE SURCO' }
];

const MOTIVOS_TRASLADO = {
    '01': 'Venta', '02': 'Compra', '03': 'Venta con entrega a terceros',
    '04': 'Traslado entre establecimientos de la misma empresa', '05': 'Consignación',
    '06': 'Devolución', '07': 'Recojo de bienes transformados', '08': 'Importación',
    '09': 'Exportación', '13': 'Otros'
};

const TIPOS_DOCUMENTO_RELACIONADO = {
    '01': 'Constancia de Depósito - Detracción',
    '02': 'Código de autorización emitida por el SCOP',
    '99': 'Otros, de acuerdo con selección'
};

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) { window.location.href = 'login.php?redirect=guia-remision'; return; }
    cargarDatosUsuario();
    cargarCorrelativoGuia();
    inicializarFechaHora();
    setFechaEntrega();
    
    const tipoDocSelect = document.getElementById('tipoDocRelacionado');
    if (tipoDocSelect) {
        tipoDocSelect.addEventListener('change', function() {
            const mostrar = this.value !== '';
            document.getElementById('campoNumDocRelacionado').style.display = mostrar ? 'block' : 'none';
            document.getElementById('campoEmisorRelacionado').style.display = mostrar ? 'block' : 'none';
        });
    }
});

function cargarCorrelativoGuia() {
    const guardado = localStorage.getItem('correlativo_guia');
    if (guardado) correlativoGuia = parseInt(guardado) || 1;
}

function guardarCorrelativoGuia() { localStorage.setItem('correlativo_guia', correlativoGuia.toString()); }

function cargarDatosUsuario() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (usuario) {
        const datos = JSON.parse(usuario);
        const nombreEl = document.getElementById('nombreUsuario');
        if (nombreEl && datos.razonSocial) nombreEl.textContent = datos.razonSocial;
        const estadoEl = document.getElementById('estadoDomicilio');
        if (estadoEl) estadoEl.textContent = datos.condicionDomicilio || 'Habido';
        if (datos.ruc) { const rucEl = document.getElementById('rucEmisor'); if (rucEl) rucEl.textContent = datos.ruc; }
        if (datos.razonSocial) { const razonEl = document.getElementById('razonSocialEmisor'); if (razonEl) razonEl.textContent = datos.razonSocial; }
    }
}

function inicializarFechaHora() { actualizarFechaHora(); setInterval(actualizarFechaHora, 1000); }

function actualizarFechaHora() {
    const ahora = new Date();
    const opciones = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    const fechaHora = ahora.toLocaleDateString('es-PE', opciones).replace(',', '');
    const elemento = document.getElementById('fechaHora');
    if (elemento) elemento.textContent = fechaHora;
}

function setFechaEntrega() {
    const ahora = new Date();
    const fechaISO = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, '0')}-${String(ahora.getDate()).padStart(2, '0')}`;
    const inputFecha = document.getElementById('fechaEntregaTransportista');
    if (inputFecha) inputFecha.value = fechaISO;
}

// ========== NAVEGACIÓN SIDEBAR ==========
function toggleSubmenuGRE(elemento) {
    const submenu = elemento.nextElementSibling;
    const icono = elemento.querySelector('i');
    if (submenu && submenu.classList.contains('submenu-items')) {
        const isVisible = submenu.style.display === 'block';
        submenu.style.display = isVisible ? 'none' : 'block';
        if (icono) { icono.classList.toggle('fa-caret-right', isVisible); icono.classList.toggle('fa-caret-down', !isVisible); }
    }
}

function volverMenuSOL() { window.location.href = 'menu-sol.php'; }
function cerrarSesion() { if (confirm('¿Está seguro de cerrar sesión?')) { sessionStorage.clear(); window.location.href = 'sol.php'; } }

// ========== PASO 1: TIPO DE GUÍA ==========
function seleccionarTipoGuia(tipo) {
    tipoGuiaSeleccionado = tipo;
    document.getElementById('btnRemitente').classList.toggle('active', tipo === 'remitente');
    document.getElementById('btnTransportista').classList.toggle('active', tipo === 'transportista');
    document.getElementById('opcionesEmision').style.display = 'block';
    validarPaso1();
}

function validarMotivoTraslado() { validarPaso1(); }
function validarPaso1() {
    const motivo = document.getElementById('motivoTraslado').value;
    document.getElementById('btnSiguiente1').disabled = !(tipoGuiaSeleccionado && motivo);
}

// ========== PASO 2: TÉRMINOS ==========
function continuarPasoTerminos() {
    motivoTraslado = document.getElementById('motivoTraslado').value;
    if (!tipoGuiaSeleccionado || !motivoTraslado) { mostrarNotificacion('Complete los datos requeridos', 'warning'); return; }
    document.getElementById('paso1DatosEmision').style.display = 'none';
    document.getElementById('paso2Terminos').style.display = 'block';
    document.getElementById('stepIndicator1').classList.add('completed');
    document.getElementById('stepIndicator2').classList.add('active');
}

function validarTerminos() {
    const checkbox = document.getElementById('aceptoTerminos');
    const btn = document.getElementById('btnSiguiente2');
    if (btn) btn.disabled = !(checkbox && checkbox.checked);
}

function volverPaso1() {
    document.getElementById('paso2Terminos').style.display = 'none';
    document.getElementById('paso1DatosEmision').style.display = 'block';
    document.getElementById('stepIndicator2').classList.remove('active');
    document.getElementById('stepIndicator1').classList.remove('completed');
    document.getElementById('stepIndicator1').classList.add('active');
}

// ========== PASO 3: DOCUMENTOS ==========
function continuarPaso2() {
    const checkbox = document.getElementById('aceptoTerminos');
    if (!checkbox || !checkbox.checked) { mostrarNotificacion('Debe aceptar los términos', 'warning'); return; }
    localStorage.setItem('gre_terminos_aceptados', 'true');
    document.getElementById('modalAtencion').style.display = 'flex';
}

function cerrarModalAtencion() {
    document.getElementById('modalAtencion').style.display = 'none';
    document.getElementById('paso2Terminos').style.display = 'none';
    document.getElementById('paso3Documentos').style.display = 'block';
    document.getElementById('motivoDisplay').textContent = MOTIVOS_TRASLADO[motivoTraslado] || '';
    document.getElementById('stepIndicator2').classList.add('completed');
    document.getElementById('stepIndicator3').classList.add('active');
}

function volverPasoTerminos() {
    document.getElementById('paso3Documentos').style.display = 'none';
    document.getElementById('paso2Terminos').style.display = 'block';
    document.getElementById('stepIndicator3').classList.remove('active');
    document.getElementById('stepIndicator2').classList.remove('completed');
    document.getElementById('stepIndicator2').classList.add('active');
}

function abrirModalDocumento() {
    document.getElementById('tipoDocRelacionado').value = '';
    document.getElementById('numDocRelacionado').value = '';
    document.getElementById('emisorRelacionado').value = '';
    document.getElementById('campoNumDocRelacionado').style.display = 'none';
    document.getElementById('campoEmisorRelacionado').style.display = 'none';
    document.getElementById('modalDocumento').style.display = 'flex';
}

function cerrarModalDocumento() { document.getElementById('modalDocumento').style.display = 'none'; }

function agregarDocumento() {
    const tipo = document.getElementById('tipoDocRelacionado').value;
    const numero = document.getElementById('numDocRelacionado').value.trim();
    const emisor = document.getElementById('emisorRelacionado').value.trim();
    if (!tipo) { mostrarNotificacion('Seleccione tipo', 'warning'); return; }
    if (!numero) { mostrarNotificacion('Ingrese número', 'warning'); return; }
    documentosRelacionados.push({ tipo, tipoTexto: TIPOS_DOCUMENTO_RELACIONADO[tipo], numero, emisor });
    renderizarTablaDocumentos();
    cerrarModalDocumento();
    mostrarNotificacion('Documento agregado', 'success');
}

function renderizarTablaDocumentos() {
    const tbody = document.getElementById('tbodyDocumentos');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (documentosRelacionados.length === 0) { tbody.innerHTML = '<tr class="fila-vacia"><td colspan="4">No hay documentos agregados</td></tr>'; return; }
    documentosRelacionados.forEach((doc, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${doc.tipoTexto}</td><td>${doc.numero}</td><td>${doc.emisor || '-'}</td><td><button class="btn-eliminar-doc" onclick="eliminarDocumento(${i})"><i class="fas fa-trash"></i></button></td>`;
        tbody.appendChild(tr);
    });
}

function eliminarDocumento(index) { documentosRelacionados.splice(index, 1); renderizarTablaDocumentos(); }

function verificarDocumentos() {
    if (documentosRelacionados.length === 0) { document.getElementById('modalSinDocumentos').style.display = 'flex'; }
    else { irPaso4(); }
}

function cerrarModalSinDocumentos() { document.getElementById('modalSinDocumentos').style.display = 'none'; }

function continuarSinDocumentos() {
    document.getElementById('modalSinDocumentos').style.display = 'none';
    document.getElementById('modalAtencionSinDoc').style.display = 'flex';
}

function cerrarModalAtencionSinDoc() { document.getElementById('modalAtencionSinDoc').style.display = 'none'; irPaso4(); }

function irPaso4() {
    document.getElementById('paso3Documentos').style.display = 'none';
    document.getElementById('paso4Bienes').style.display = 'block';
    document.getElementById('motivoDisplayBienes').textContent = MOTIVOS_TRASLADO[motivoTraslado] || '';
    document.getElementById('stepIndicator3').classList.add('completed');
    document.getElementById('stepIndicator4').classList.add('active');
}

// ========== PASO 4: BIENES ==========
function volverPaso3() {
    document.getElementById('paso4Bienes').style.display = 'none';
    document.getElementById('paso3Documentos').style.display = 'block';
    document.getElementById('stepIndicator4').classList.remove('active');
    document.getElementById('stepIndicator3').classList.remove('completed');
    document.getElementById('stepIndicator3').classList.add('active');
}

function abrirModalBien() {
    document.getElementById('bienNormalizado').checked = false;
    document.getElementById('itemCodigoBien').value = '';
    document.getElementById('itemSubpartida').value = '';
    document.getElementById('itemCodSunat').value = '';
    document.getElementById('itemGTIN').value = '';
    document.getElementById('itemDescripcion').value = '';
    document.getElementById('itemUnidad').value = 'NIU';
    document.getElementById('itemCantidad').value = '';
    document.getElementById('guardarBienFrecuente').checked = false;
    bienEditandoIndex = null;
    document.getElementById('modalBien').style.display = 'flex';
}

function cerrarModalBien() { document.getElementById('modalBien').style.display = 'none'; }

function agregarBien() {
    const descripcion = document.getElementById('itemDescripcion').value.trim();
    const cantidad = parseInt(document.getElementById('itemCantidad').value);
    const unidad = document.getElementById('itemUnidad').value;
    if (!descripcion) { mostrarNotificacion('Ingrese descripción', 'warning'); return; }
    if (!cantidad || cantidad <= 0) { mostrarNotificacion('Ingrese cantidad válida', 'warning'); return; }
    if (!unidad) { mostrarNotificacion('Seleccione unidad', 'warning'); return; }
    
    const selectUnidad = document.getElementById('itemUnidad');
    const bien = {
        normalizado: document.getElementById('bienNormalizado').checked,
        codigoBien: document.getElementById('itemCodigoBien').value.trim(),
        subpartida: document.getElementById('itemSubpartida').value.trim(),
        codSunat: document.getElementById('itemCodSunat').value.trim(),
        gtin: document.getElementById('itemGTIN').value.trim(),
        descripcion, unidad,
        unidadTexto: selectUnidad.options[selectUnidad.selectedIndex].text,
        cantidad
    };
    
    if (bienEditandoIndex !== null) { bienesGuia[bienEditandoIndex] = bien; }
    else { bienesGuia.push(bien); }
    
    renderizarTablaBienes();
    cerrarModalBien();
    mostrarNotificacion('Bien agregado', 'success');
}

function renderizarTablaBienes() {
    const tbody = document.getElementById('tbodyBienesGRE');
    tbody.innerHTML = '';
    if (bienesGuia.length === 0) { tbody.innerHTML = '<tr class="fila-vacia"><td colspan="9">No hay registros disponibles</td></tr>'; return; }
    bienesGuia.forEach((bien, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${i+1}</td><td>${bien.normalizado ? 'SI' : 'NO'}</td><td>${bien.codigoBien || '-'}</td><td>${bien.codSunat || '-'}</td><td>${bien.subpartida || '-'}</td><td>${bien.gtin || '-'}</td><td>${bien.descripcion}</td><td>${bien.unidadTexto}</td><td>${bien.cantidad}</td>`;
        tbody.appendChild(tr);
    });
}

function mostrarBienesFrecuentes() { mostrarNotificacion('Funcionalidad en desarrollo', 'info'); }
function mostrarListaBienes() { mostrarNotificacion('Funcionalidad en desarrollo', 'info'); }

function continuarPaso5() {
    if (bienesGuia.length === 0) { mostrarNotificacion('Agregue al menos un bien', 'warning'); return; }
    const unidadPeso = document.getElementById('unidadPesoBruto').value;
    const pesoBruto = document.getElementById('pesoBrutoTotal').value;
    if (!unidadPeso) { mostrarNotificacion('Seleccione unidad de peso', 'warning'); return; }
    if (!pesoBruto || parseFloat(pesoBruto) <= 0) { mostrarNotificacion('Ingrese peso bruto', 'warning'); return; }
    
    document.getElementById('paso4Bienes').style.display = 'none';
    document.getElementById('paso5Ubicaciones').style.display = 'block';
    document.getElementById('motivoDisplayUbicaciones').textContent = MOTIVOS_TRASLADO[motivoTraslado] || '';
    document.getElementById('stepIndicator4').classList.add('completed');
    document.getElementById('stepIndicator5').classList.add('active');
}

// ========== PASO 5: UBICACIONES ==========
function volverPaso4() {
    document.getElementById('paso5Ubicaciones').style.display = 'none';
    document.getElementById('paso4Bienes').style.display = 'block';
    document.getElementById('stepIndicator5').classList.remove('active');
    document.getElementById('stepIndicator4').classList.remove('completed');
    document.getElementById('stepIndicator4').classList.add('active');
}

function abrirModalUbicacion(tipo) {
    tipoUbicacionActual = tipo;
    document.getElementById('tituloModalUbicacion').textContent = tipo === 'partida' ? 'Punto de partida' : 'Punto de llegada';
    document.getElementById('buscarEstablecimiento').value = '';
    cargarEstablecimientos();
    document.getElementById('modalUbicacion').style.display = 'flex';
}

function cerrarModalUbicacion() { document.getElementById('modalUbicacion').style.display = 'none'; }

function cargarEstablecimientos(filtro = '') {
    const tbody = document.getElementById('tbodyEstablecimientos');
    tbody.innerHTML = '';
    const filtrados = ESTABLECIMIENTOS.filter(est => 
        filtro === '' || est.tipo.toLowerCase().includes(filtro.toLowerCase()) ||
        est.ubigeo.includes(filtro) || est.direccion.toLowerCase().includes(filtro.toLowerCase())
    );
    filtrados.forEach(est => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td><input type="radio" name="establecimiento" value="${est.id}" data-tipo="${est.tipo}" data-ubigeo="${est.ubigeo}" data-direccion="${est.direccion}"></td><td>${est.tipo}</td><td>${est.ubigeo}</td><td>${est.direccion}</td>`;
        tbody.appendChild(tr);
    });
}

function filtrarEstablecimientos() { cargarEstablecimientos(document.getElementById('buscarEstablecimiento').value); }

function agregarUbicacion() {
    const seleccionado = document.querySelector('input[name="establecimiento"]:checked');
    if (!seleccionado) { mostrarNotificacion('Seleccione un establecimiento', 'warning'); return; }
    
    const ubicacion = { id: seleccionado.value, tipo: seleccionado.dataset.tipo, ubigeo: seleccionado.dataset.ubigeo, direccion: seleccionado.dataset.direccion };
    
    if (tipoUbicacionActual === 'partida') {
        puntoPartida = ubicacion;
        document.getElementById('partidaTexto').textContent = ubicacion.direccion;
        document.getElementById('partidaSeleccionada').style.display = 'flex';
        document.getElementById('btnAgregarPartida').style.display = 'none';
    } else {
        puntoLlegada = ubicacion;
        document.getElementById('llegadaTexto').textContent = ubicacion.direccion;
        document.getElementById('llegadaSeleccionada').style.display = 'flex';
        document.getElementById('btnAgregarLlegada').style.display = 'none';
    }
    
    cerrarModalUbicacion();
    validarPaso5();
    mostrarNotificacion('Ubicación agregada', 'success');
}

function quitarUbicacion(tipo) {
    if (tipo === 'partida') {
        puntoPartida = null;
        document.getElementById('partidaSeleccionada').style.display = 'none';
        document.getElementById('btnAgregarPartida').style.display = 'inline-flex';
    } else {
        puntoLlegada = null;
        document.getElementById('llegadaSeleccionada').style.display = 'none';
        document.getElementById('btnAgregarLlegada').style.display = 'inline-flex';
    }
    validarPaso5();
}

function validarPaso5() {
    const btnSiguiente = document.getElementById('btnSiguiente5');
    if (btnSiguiente) btnSiguiente.disabled = !(puntoPartida && puntoLlegada);
}

function continuarPaso6() {
    if (!puntoPartida || !puntoLlegada) { mostrarNotificacion('Agregue punto de partida y llegada', 'warning'); return; }
    document.getElementById('paso5Ubicaciones').style.display = 'none';
    document.getElementById('paso6Transporte').style.display = 'block';
    document.getElementById('motivoDisplayTransporte').textContent = MOTIVOS_TRASLADO[motivoTraslado] || '';
    document.getElementById('stepIndicator5').classList.add('completed');
    document.getElementById('stepIndicator6').classList.add('active');
}

// ========== PASO 6: DATOS DE TRANSPORTE ==========
function volverPaso5() {
    document.getElementById('paso6Transporte').style.display = 'none';
    document.getElementById('paso5Ubicaciones').style.display = 'block';
    document.getElementById('stepIndicator6').classList.remove('active');
    document.getElementById('stepIndicator5').classList.remove('completed');
    document.getElementById('stepIndicator5').classList.add('active');
}

function seleccionarModalidad(tipo) {
    modalidadTransporte = tipo;
    document.getElementById('btnPrivado').classList.toggle('active', tipo === 'privado');
    document.getElementById('btnPublico').classList.toggle('active', tipo === 'publico');
    document.getElementById('seccionPrivado').style.display = tipo === 'privado' ? 'block' : 'none';
    document.getElementById('seccionPublico').style.display = tipo === 'publico' ? 'block' : 'none';
    validarPaso6();
}

function validarPaso6() {
    const btnSiguiente = document.getElementById('btnSiguiente6');
    if (btnSiguiente) {
        if (modalidadTransporte === 'privado') { btnSiguiente.disabled = false; }
        else if (modalidadTransporte === 'publico') { btnSiguiente.disabled = !transportistaData; }
        else { btnSiguiente.disabled = true; }
    }
}

function abrirModalTransportista() {
    document.getElementById('rucTransportistaModal').value = '';
    document.getElementById('nombreTransportistaModal').value = '';
    document.getElementById('registroMtcModal').value = '';
    document.getElementById('entidadAutorizacion').value = '';
    document.getElementById('numAutorizacionModal').value = '';
    document.getElementById('guardarTransportistaFrecuente').checked = false;
    document.getElementById('modalTransportista').style.display = 'flex';
}

function cerrarModalTransportista() { document.getElementById('modalTransportista').style.display = 'none'; }

function buscarTransportistaRUC() {
    const ruc = document.getElementById('rucTransportistaModal').value;
    if (ruc.length === 11) {
        const resultado = EMPRESAS_RUC[ruc];
        if (resultado) { document.getElementById('nombreTransportistaModal').value = resultado.nombre; }
        else { document.getElementById('nombreTransportistaModal').value = ''; document.getElementById('nombreTransportistaModal').readOnly = false; }
    }
}

function agregarTransportista() {
    const ruc = document.getElementById('rucTransportistaModal').value.trim();
    const nombre = document.getElementById('nombreTransportistaModal').value.trim();
    const mtc = document.getElementById('registroMtcModal').value.trim();
    const entidad = document.getElementById('entidadAutorizacion').value;
    const numAutorizacion = document.getElementById('numAutorizacionModal').value.trim();
    
    if (!ruc || ruc.length !== 11) { mostrarNotificacion('Ingrese RUC válido', 'warning'); return; }
    if (entidad && !numAutorizacion) { document.getElementById('modalSinAutorizacion').style.display = 'flex'; return; }
    finalizarAgregarTransportista();
}

function continuarSinAutorizacion() { document.getElementById('modalSinAutorizacion').style.display = 'none'; finalizarAgregarTransportista(); }
function cerrarModalSinAutorizacion() { document.getElementById('modalSinAutorizacion').style.display = 'none'; }

function finalizarAgregarTransportista() {
    const ruc = document.getElementById('rucTransportistaModal').value.trim();
    const nombre = document.getElementById('nombreTransportistaModal').value.trim();
    const mtc = document.getElementById('registroMtcModal').value.trim();
    const entidad = document.getElementById('entidadAutorizacion').value;
    const numAutorizacion = document.getElementById('numAutorizacionModal').value.trim();
    
    transportistaData = { ruc, nombre, mtc, entidad, numAutorizacion };
    document.getElementById('transportistaRucDisplay').textContent = ruc;
    document.getElementById('transportistaNombreDisplay').textContent = nombre;
    if (mtc) { document.getElementById('transportistaMtcLabel').style.display = 'inline'; document.getElementById('transportistaMtcLabel').textContent = 'MTC'; }
    document.getElementById('transportistaSeleccionado').style.display = 'flex';
    document.getElementById('transportistaAcciones').style.display = 'none';
    cerrarModalTransportista();
    validarPaso6();
    mostrarNotificacion('Transportista agregado', 'success');
}

function eliminarTransportista() {
    transportistaData = null;
    document.getElementById('transportistaSeleccionado').style.display = 'none';
    document.getElementById('transportistaAcciones').style.display = 'flex';
    validarPaso6();
}

function mostrarTransportistasFrecuentes() { mostrarNotificacion('Funcionalidad en desarrollo', 'info'); }
function abrirModalAutorizacion() { mostrarNotificacion('Funcionalidad en desarrollo', 'info'); }

// ========== PASO 7: RESUMEN ==========
function mostrarResumen() {
    if (!modalidadTransporte) { mostrarNotificacion('Seleccione modalidad de transporte', 'warning'); return; }
    if (modalidadTransporte === 'publico' && !transportistaData) { mostrarNotificacion('Agregue datos del transportista', 'warning'); return; }
    
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const selectUnidadPeso = document.getElementById('unidadPesoBruto');
    
    datosGuia = {
        tipoGuia: tipoGuiaSeleccionado, motivo: motivoTraslado, motivoTexto: MOTIVOS_TRASLADO[motivoTraslado],
        pesoBruto: document.getElementById('pesoBrutoTotal').value,
        unidadPeso: selectUnidadPeso.options[selectUnidadPeso.selectedIndex].text,
        unidadPesoCode: selectUnidadPeso.value, modalidad: modalidadTransporte,
        modalidadTexto: modalidadTransporte === 'publico' ? 'Público' : 'Privado',
        puntoPartida, puntoLlegada, transportista: transportistaData,
        transbordo: document.getElementById('chkTransbordo')?.checked || false,
        vehiculoM1: document.getElementById('chkVehiculoM1')?.checked || false,
        registrarVehiculos: document.getElementById('chkRegistrarVehiculos')?.checked || false,
        retornoVehiculo: document.getElementById('chkRetornoVehiculo')?.checked || false,
        fechaEntrega: document.getElementById('fechaEntregaTransportista')?.value || '',
        observaciones: '', emisor: usuario
    };
    
    document.getElementById('resumenPartida').textContent = puntoPartida.direccion;
    document.getElementById('resumenLlegada').textContent = puntoLlegada.direccion;
    
    const tbodyResumen = document.getElementById('tbodyResumenBienes');
    tbodyResumen.innerHTML = '';
    bienesGuia.forEach((bien, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${i+1}</td><td>${bien.normalizado ? 'NO' : 'NO'}</td><td>${bien.codigoBien || ''}</td><td>${bien.codSunat || ''}</td><td>${bien.subpartida || ''}</td><td>${bien.gtin || ''}</td><td>${bien.descripcion}</td><td>${bien.unidadTexto}</td><td>${bien.cantidad}</td>`;
        tbodyResumen.appendChild(tr);
    });
    
    document.getElementById('resumenUnidadPeso').textContent = datosGuia.unidadPesoCode;
    document.getElementById('resumenPesoBruto').textContent = datosGuia.pesoBruto;
    document.getElementById('resumenModalidad').textContent = datosGuia.modalidadTexto;
    document.getElementById('resumenM1').textContent = datosGuia.vehiculoM1 ? 'Si' : 'No';
    document.getElementById('resumenFechaEntrega').textContent = formatearFecha(datosGuia.fechaEntrega);
    document.getElementById('resumenTransbordo').textContent = datosGuia.transbordo ? 'Si' : 'No';
    document.getElementById('resumenRetorno').textContent = datosGuia.retornoVehiculo ? 'Si' : 'No';
    document.getElementById('resumenRegistrarVehiculos').textContent = datosGuia.registrarVehiculos ? 'Si' : 'No';
    
    if (transportistaData) {
        document.getElementById('resumenTransportistaInfo').textContent = `RUC N° ${transportistaData.ruc} - ${transportistaData.nombre}`;
        document.getElementById('resumenMTC').textContent = transportistaData.mtc || '-';
        document.getElementById('resumenEntidadAutorizacion').textContent = transportistaData.entidad || '-';
        document.getElementById('resumenSeccionTransportista').style.display = 'block';
    } else { document.getElementById('resumenSeccionTransportista').style.display = 'none'; }
    
    document.getElementById('paso6Transporte').style.display = 'none';
    document.getElementById('paso7Resumen').style.display = 'block';
    document.getElementById('stepIndicator6').classList.add('completed');
}

function volverPaso6() {
    document.getElementById('paso7Resumen').style.display = 'none';
    document.getElementById('paso6Transporte').style.display = 'block';
    document.getElementById('stepIndicator6').classList.remove('completed');
    document.getElementById('stepIndicator6').classList.add('active');
}

// ========== EMISIÓN ==========
function emitirGuia() { document.getElementById('modalConfirmar').style.display = 'flex'; }
function cerrarModalConfirmar() { document.getElementById('modalConfirmar').style.display = 'none'; }

function confirmarEmision() {
    cerrarModalConfirmar();
    document.getElementById('modalAtencionEmision').style.display = 'flex';
}

function cerrarModalAtencionEmision() {
    document.getElementById('modalAtencionEmision').style.display = 'none';
    
    const serie = `T001-${String(correlativoGuia).padStart(8, '0')}`;
    correlativoGuia++;
    guardarCorrelativoGuia();
    datosGuia.observaciones = document.getElementById('observacionesGRE')?.value || '';

    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    
    // Guardar guía en localStorage
    const ahora = new Date();
    const guiaEmitida = {
        serie: serie,
        tipo: tipoGuiaSeleccionado,
        tipoTexto: tipoGuiaSeleccionado === 'remitente' ? 'GRE-Remitente' : 'GRE-Transportista',
        motivo: motivoTraslado,
        motivoTexto: MOTIVOS_TRASLADO[motivoTraslado],
        modalidad: datosGuia.modalidad,
        modalidadTexto: datosGuia.modalidadTexto,
        puntoPartida: datosGuia.puntoPartida,
        puntoLlegada: datosGuia.puntoLlegada,
        bienes: bienesGuia,
        transportista: transportistaData,
        pesoBruto: datosGuia.pesoBruto,
        unidadPeso: datosGuia.unidadPeso,
        fechaEmision: ahora.toISOString(),
        fechaEmisionTexto: `${String(ahora.getDate()).padStart(2,'0')}/${String(ahora.getMonth()+1).padStart(2,'0')}/${ahora.getFullYear()} ${String(ahora.getHours()).padStart(2,'0')}:${String(ahora.getMinutes()).padStart(2,'0')}`,
        emisor: usuario,
        estado: 'EMITIDA'
    };
    guardarGuiaEmitida(guiaEmitida);
    
    document.getElementById('emitidaEmisorNombre').textContent = usuario.razonSocial || 'EMPRESA';
    document.getElementById('emitidaRUC').textContent = `RUC: ${usuario.ruc || '00000000000'}`;
    document.getElementById('emitidaSerie').textContent = serie;

    const cont = document.getElementById('datosEmitidosContainer');
    cont.innerHTML = `<div class="datos-columna"><div class="dato-fila-gre"><span class="dato-label-gre">Serie - Número</span><span class="dato-separador">:</span><span class="dato-valor-gre" style="color:#0066cc;font-weight:bold;">${serie}</span></div><div class="dato-fila-gre"><span class="dato-label-gre">Modalidad</span><span class="dato-separador">:</span><span class="dato-valor-gre">${datosGuia.modalidadTexto}</span></div><div class="dato-fila-gre"><span class="dato-label-gre">Motivo</span><span class="dato-separador">:</span><span class="dato-valor-gre">${datosGuia.motivoTexto}</span></div></div><div class="datos-columna"><div class="dato-fila-gre"><span class="dato-label-gre">Partida</span><span class="dato-separador">:</span><span class="dato-valor-gre">${datosGuia.puntoPartida.direccion}</span></div><div class="dato-fila-gre"><span class="dato-label-gre">Llegada</span><span class="dato-separador">:</span><span class="dato-valor-gre">${datosGuia.puntoLlegada.direccion}</span></div></div>`;

    const tbodyEmitida = document.getElementById('tbodyEmitidaBienes');
    tbodyEmitida.innerHTML = '';
    bienesGuia.forEach((bien, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${i+1}</td><td>${bien.codigoBien || '-'}</td><td>${bien.descripcion}</td><td>${bien.cantidad}</td><td>${bien.unidadTexto}</td>`;
        tbodyEmitida.appendChild(tr);
    });

    document.getElementById('paso7Resumen').style.display = 'none';
    document.getElementById('paso8Emitida').style.display = 'block';
    mostrarNotificacion('Guía emitida correctamente', 'success');
}

// Guardar guía emitida en localStorage
function guardarGuiaEmitida(guia) {
    let guias = JSON.parse(localStorage.getItem('guias_remision') || '[]');
    guias.push(guia);
    localStorage.setItem('guias_remision', JSON.stringify(guias));
}

// Obtener guías emitidas
function obtenerGuiasEmitidas() {
    return JSON.parse(localStorage.getItem('guias_remision') || '[]');
}

// Buscar guía por serie
function buscarGuiaPorSerie(serie) {
    const guias = obtenerGuiasEmitidas();
    return guias.find(g => g.serie === serie && g.estado === 'EMITIDA');
}

// Dar de baja una guía
function darBajaGuia(serie) {
    let guias = JSON.parse(localStorage.getItem('guias_remision') || '[]');
    const index = guias.findIndex(g => g.serie === serie);
    if (index !== -1) {
        guias[index].estado = 'BAJA';
        guias[index].fechaBaja = new Date().toISOString();
        localStorage.setItem('guias_remision', JSON.stringify(guias));
        return true;
    }
    return false;
}

// ========== POST-EMISIÓN ==========
function descargarPDF() { generarPDFGuia(true); }
function descargarXML() { mostrarNotificacion('Archivo XML descargado', 'success'); }
function imprimirGuia() { generarPDFGuia(true); }

function generarPDFGuia(autoImprimir = false) {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const serieNumero = document.getElementById('emitidaSerie').textContent;
    
    // Generar filas de items
    let filasItems = '';
    bienesGuia.forEach((bien, i) => {
        filasItems += `
            <tr>
                <td class="center">${i + 1}</td>
                <td class="center">${bien.codigoBien || '-'}</td>
                <td class="left">${bien.descripcion.toUpperCase()}</td>
                <td class="center">${bien.cantidad}</td>
                <td class="left">${bien.unidadTexto}</td>
            </tr>`;
    });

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
    <title>Guía de Remisión Electrónica - ${serieNumero}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: Arial, sans-serif; 
            font-size: 10px; 
            padding: 15px;
            background: #fff;
        }
        .guia-container {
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
        .recuadro-guia {
            border: 2px solid #000;
            padding: 8px 15px;
            text-align: center;
            min-width: 180px;
        }
        .recuadro-titulo {
            font-size: 9px;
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
            background: #d9d9d9;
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
            .guia-container { border: 2px solid #000; }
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
    <div class="guia-container">
        <!-- Cabecera -->
        <div class="cabecera">
            <div class="emisor-info">
                <div class="emisor-nombre">${usuarioData.razonSocial || 'EMPRESA DEMO MYPE S.A.C.'}</div>
            </div>
            <div class="recuadro-guia">
                <div class="recuadro-titulo">GUÍA DE REMISIÓN<br>ELECTRÓNICA - REMITENTE</div>
                <div class="recuadro-ruc">RUC: ${usuarioData.ruc || '20601234567'}</div>
                <div class="recuadro-serie">${serieNumero}</div>
            </div>
        </div>
        
        <!-- Datos del comprobante -->
        <div class="datos-comprobante">
            <div class="dato-fila">
                <span class="dato-label">Serie - Número</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${serieNumero}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Partida</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${datosGuia.puntoPartida?.direccion || '-'}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Modalidad</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${datosGuia.modalidadTexto || '-'}</span>
            </div>
            <div class="dato-fila">
                <span class="dato-label">Llegada</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${datosGuia.puntoLlegada?.direccion || '-'}</span>
            </div>
            <div class="dato-fila full">
                <span class="dato-label">Motivo</span>
                <span class="dato-separador">:</span>
                <span class="dato-valor">${datosGuia.motivoTexto || '-'}</span>
            </div>
        </div>
        
        <!-- Tabla de items -->
        <table class="tabla-items">
            <thead>
                <tr>
                    <th style="width:40px">Item</th>
                    <th style="width:80px">Código</th>
                    <th>Descripción</th>
                    <th style="width:60px">Cantidad</th>
                    <th style="width:120px">Unidad de medida</th>
                </tr>
            </thead>
            <tbody>
                ${filasItems}
            </tbody>
        </table>
        
        <!-- Footer -->
        <div class="footer-validacion">
            Esta es una representación impresa de la Guía de Remisión Electrónica, generada en el Sistema de Emisión Electrónico de la SUNAT. 
            Consulta de validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe">www.sunat.gob.pe</a>
        </div>
    </div>
    ${scriptImpresion}
</body>
</html>
    `);
    ventanaPDF.document.close();
}

function nuevaGuia() {
    if (confirm('¿Emitir nueva Guía?')) {
        bienesGuia = []; documentosRelacionados = []; tipoGuiaSeleccionado = ''; motivoTraslado = ''; datosGuia = {};
        puntoPartida = null; puntoLlegada = null; transportistaData = null; modalidadTransporte = '';
        
        document.querySelectorAll('.paso-contenido').forEach(p => p.style.display = 'none');
        document.getElementById('paso1DatosEmision').style.display = 'block';
        document.querySelectorAll('.step').forEach(s => s.classList.remove('active', 'completed'));
        document.getElementById('stepIndicator1').classList.add('active');
        
        document.getElementById('btnRemitente').classList.remove('active');
        document.getElementById('btnTransportista').classList.remove('active');
        document.getElementById('opcionesEmision').style.display = 'none';
        document.getElementById('btnSiguiente1').disabled = true;
        document.getElementById('motivoTraslado').value = '';
        
        const cb = document.getElementById('aceptoTerminos'); if (cb) cb.checked = false;
        const btn2 = document.getElementById('btnSiguiente2'); if (btn2) btn2.disabled = true;
        
        document.getElementById('partidaSeleccionada').style.display = 'none';
        document.getElementById('llegadaSeleccionada').style.display = 'none';
        document.getElementById('btnAgregarPartida').style.display = 'inline-flex';
        document.getElementById('btnAgregarLlegada').style.display = 'inline-flex';
        document.getElementById('btnPrivado').classList.remove('active');
        document.getElementById('btnPublico').classList.remove('active');
        document.getElementById('seccionPrivado').style.display = 'none';
        document.getElementById('seccionPublico').style.display = 'none';
        document.getElementById('transportistaSeleccionado').style.display = 'none';
        document.getElementById('transportistaAcciones').style.display = 'flex';
        
        ['unidadPesoBruto','pesoBrutoTotal'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        setFechaEntrega(); renderizarTablaBienes(); renderizarTablaDocumentos();
    }
}

function cerrarGuia() { window.location.href = 'menu-sol.php'; }
function cancelarEmision() { if (confirm('¿Cancelar emisión?')) window.location.href = 'menu-sol.php'; }

// ========== UTILIDADES ==========
function formatearFecha(fechaISO) { if (!fechaISO) return '-'; const [y, m, d] = fechaISO.split('-'); return `${d}/${m}/${y}`; }

function mostrarNotificacion(mensaje, tipo = 'info') {
    const existente = document.querySelector('.notificacion'); if (existente) existente.remove();
    const iconos = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-triangle', info: 'info-circle' };
    const colores = { success: { bg: '#e8f5e9', border: '#4caf50', color: '#2e7d32' }, error: { bg: '#ffebee', border: '#f44336', color: '#c62828' }, warning: { bg: '#fff3e0', border: '#ff9800', color: '#e65100' }, info: { bg: '#e3f2fd', border: '#2196f3', color: '#1565c0' } };
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.style.cssText = `position:fixed;top:20px;right:20px;padding:15px 20px;border-radius:5px;display:flex;align-items:center;gap:10px;font-size:13px;z-index:2000;animation:slideIn 0.3s ease;background:${colores[tipo].bg};border:1px solid ${colores[tipo].border};color:${colores[tipo].color};`;
    notificacion.innerHTML = `<i class="fas fa-${iconos[tipo]}"></i><span>${mensaje}</span>`;
    document.body.appendChild(notificacion);
    setTimeout(() => { notificacion.style.animation = 'slideIn 0.3s ease reverse'; setTimeout(() => notificacion.remove(), 300); }, 3000);
}