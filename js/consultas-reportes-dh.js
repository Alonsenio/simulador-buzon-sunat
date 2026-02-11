/**
 * CONSULTAS Y REPORTES DE DERECHOHABIENTES - JavaScript
 * Módulo de Consultas y Reportes - Integración con datos reales
 * ACTUALIZADO: Generación real de archivos TXT/ZIP de descarga
 */

// ========== VARIABLES GLOBALES ==========
let resultadosBusquedaCR = [];
let dhTitularActual = [];
let seleccionadoIndexCR = null;
let vistaAnterior = 'consulta';

// ========== TIPOS DE DOCUMENTO ==========
const TIPOS_DOCUMENTO_CR = {
    '01': 'LIBRETA ELECTORAL O DNI',
    '04': 'CARNÉ EXT.',
    '07': 'PASAPORTE'
};

// ========== CÓDIGOS DE VÍNCULO FAMILIAR ==========
const VINCULOS_FAMILIARES_CR = {
    '02': 'CÓNYUGE',
    '03': 'CONCUBINO(A)',
    '04': 'GESTANTE',
    '05': 'HIJO MENOR DE EDAD',
    '06': 'HIJO MAYOR INCAP. PERM.'
};

// Códigos inversos para el archivo TXT
const VINCULOS_CODIGO = {
    'CONYUGE': '02',
    'CÓNYUGE': '02',
    'CONCUBINO(A)': '03',
    'GESTANTE': '04',
    'HIJO MENOR DE EDAD': '05',
    'HIJO MAYOR INCAP. PERM.': '06'
};

const TIPO_DOC_CODIGO = {
    'L.E / DNI': '01',
    'LIBRETA ELECTORAL O DNI': '01',
    'CARNET DE EXTRANJERIA': '04',
    'CARNÉ EXT.': '04',
    'PASAPORTE': '07'
};

// ========== DESCARGAS ==========
let descargasPendientesCR = [];

// ========== CARGAR JSZIP ==========
(function cargarJSZip() {
    if (typeof JSZip === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
        script.onload = () => console.log('JSZip cargado para descargas');
        document.head.appendChild(script);
    }
})();

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    actualizarFechaHoraCR();
    setInterval(actualizarFechaHoraCR, 1000);
    cargarDatosUsuarioCR();
    cargarDescargasPendientesCR();
    establecerFechasDefecto();
});

function actualizarFechaHoraCR() {
    const ahora = new Date();
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const elemento = document.getElementById('fechaHora');
    if (elemento) elemento.textContent = ahora.toLocaleDateString('es-PE', opciones);
}

function cargarDatosUsuarioCR() {
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const elemento = document.getElementById('nombreUsuario');
    if (elemento) elemento.textContent = usuario.razonSocial || 'EMPRESA DEMO S.A.C.';
}

function establecerFechasDefecto() {
    const hoy = new Date();
    const hace30Dias = new Date(hoy);
    hace30Dias.setDate(hace30Dias.getDate() - 30);

    const fechaDesde = document.getElementById('fechaDesdeCR');
    const fechaHasta = document.getElementById('fechaHastaCR');

    if (fechaDesde) fechaDesde.value = formatearFechaDD_MM_YYYY(hace30Dias);
    if (fechaHasta) fechaHasta.value = formatearFechaDD_MM_YYYY(hoy);
}

function formatearFechaDD_MM_YYYY(fecha) {
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${dia}/${mes}/${anio}`;
}

function formatearFechaInput(input) {
    let valor = input.value.replace(/\D/g, '');
    if (valor.length > 8) valor = valor.substring(0, 8);

    let fechaFormateada = '';
    if (valor.length > 0) fechaFormateada = valor.substring(0, 2);
    if (valor.length > 2) fechaFormateada += '/' + valor.substring(2, 4);
    if (valor.length > 4) fechaFormateada += '/' + valor.substring(4, 8);

    input.value = fechaFormateada;
}

// ========== OBTENER DERECHOHABIENTES DEL STORAGE ==========
function obtenerDerechohabientesStorage() {
    try {
        const data = sessionStorage.getItem('derechohabientes');
        if (data) return JSON.parse(data);
    } catch (e) {
        console.error('Error al obtener derechohabientes:', e);
    }
    return [];
}

function obtenerTitularesDinamicos() {
    try {
        const data = sessionStorage.getItem('titulares_dinamicos');
        if (data) return JSON.parse(data);
    } catch (e) { }
    return [];
}

// ========== BÚSQUEDA POR TITULAR ==========
function buscarPorTitular() {
    const numDoc = document.getElementById('numDocTitularCR').value.trim();
    if (!numDoc) {
        alert('Por favor, ingrese el número de documento del titular.');
        return;
    }

    const todosLosDerechohabientes = obtenerDerechohabientesStorage();
    dhTitularActual = todosLosDerechohabientes.filter(dh => dh.titularNumDoc === numDoc);

    if (dhTitularActual.length === 0) {
        alert('No se encontraron derechohabientes para el titular con DNI: ' + numDoc);
        return;
    }

    const titulares = obtenerTitularesDinamicos();
    const titular = titulares.find(t => t.numDoc === numDoc);
    mostrarVistaDhTitular(numDoc, titular);
}

function mostrarVistaDhTitular(numDoc, titular) {
    ocultarTodasLasVistas();

    const tipoDoc = document.getElementById('tipoDocTitularCR').value;
    document.getElementById('titularTipoNumDoc').textContent =
        (TIPOS_DOCUMENTO_CR[tipoDoc] || 'L.E / DNI') + ' - ' + numDoc;

    if (titular) {
        document.getElementById('titularNombreCompleto').textContent =
            titular.apellidoPaterno + ' ' + titular.apellidoMaterno + ', ' + titular.nombres;
    } else {
        document.getElementById('titularNombreCompleto').textContent =
            'TITULAR CARGA MASIVA - DNI ' + numDoc;
    }

    vistaAnterior = 'consulta';
    cargarTablaDhTitular();
    document.getElementById('vistaDhTitular').style.display = 'block';
}

function cargarTablaDhTitular() {
    const tbody = document.getElementById('tbodyDhTitular');
    const verBaja = document.getElementById('verDadosBajaCR').checked;

    let dhFiltrados = [...dhTitularActual];
    if (!verBaja) dhFiltrados = dhFiltrados.filter(dh => dh.situacion !== 'Baja');

    tbody.innerHTML = '';

    if (dhFiltrados.length === 0) {
        tbody.innerHTML = '<tr class="fila-vacia"><td colspan="8">No hay derechohabientes registrados</td></tr>';
        return;
    }

    dhFiltrados.forEach((dh, index) => {
        const tr = document.createElement('tr');
        tr.className = seleccionadoIndexCR === index ? 'seleccionada' : '';
        tr.onclick = () => seleccionarFilaDH(index, tr);

        tr.innerHTML = `
            <td><input type="radio" name="selDH" ${seleccionadoIndexCR === index ? 'checked' : ''}></td>
            <td>${dh.tipoDoc} - ${dh.numDoc}</td>
            <td>${dh.apellidoPaterno}</td>
            <td>${dh.apellidoMaterno || ''}</td>
            <td>${dh.nombres}</td>
            <td>${dh.fechaNac}</td>
            <td>${dh.vinculo}</td>
            <td>${dh.situacion}</td>
        `;
        tbody.appendChild(tr);
    });
}

function seleccionarFilaDH(index, row) {
    seleccionadoIndexCR = index;
    document.querySelectorAll('.tabla-dh-titular tbody tr').forEach(tr => tr.classList.remove('seleccionada'));
    row.classList.add('seleccionada');
    row.querySelector('input[type="radio"]').checked = true;
}

// ========== BÚSQUEDA POR DERECHOHABIENTE ==========
function buscarPorDerechohabiente() {
    const numDoc = document.getElementById('numDocDHCR').value.trim();
    if (!numDoc) {
        alert('Por favor, ingrese el número de documento del derechohabiente.');
        return;
    }

    const todosLosDerechohabientes = obtenerDerechohabientesStorage();
    resultadosBusquedaCR = todosLosDerechohabientes.filter(dh => dh.numDoc === numDoc);

    if (resultadosBusquedaCR.length === 0) {
        alert('No se encontró el derechohabiente con DNI: ' + numDoc);
        return;
    }

    if (resultadosBusquedaCR.length === 1) {
        mostrarDetalleDH(resultadosBusquedaCR[0]);
        vistaAnterior = 'consulta';
    } else {
        mostrarVistaListado(resultadosBusquedaCR);
    }
}

// ========== BÚSQUEDA POR FECHAS ==========
function buscarPorFechas() {
    const fechaDesde = document.getElementById('fechaDesdeCR').value;
    const fechaHasta = document.getElementById('fechaHastaCR').value;

    if (!fechaDesde || !fechaHasta) {
        alert('Por favor, ingrese las fechas de búsqueda.');
        return;
    }

    const todosLosDerechohabientes = obtenerDerechohabientesStorage();

    // Filtrar por rango de fechas de registro
    resultadosBusquedaCR = todosLosDerechohabientes.filter(dh => {
        if (!dh.fechaRegistro) return true; // Si no tiene fecha, incluir
        // Parsear fecha de registro (formato dd/mm/yyyy)
        const partesFecha = dh.fechaRegistro.split('/');
        if (partesFecha.length !== 3) return true;
        const fechaReg = new Date(partesFecha[2], partesFecha[1] - 1, partesFecha[0]);

        const partesDesde = fechaDesde.split('/');
        const partesHasta = fechaHasta.split('/');
        const desde = new Date(partesDesde[2], partesDesde[1] - 1, partesDesde[0]);
        const hasta = new Date(partesHasta[2], partesHasta[1] - 1, partesHasta[0]);

        return fechaReg >= desde && fechaReg <= hasta;
    });

    if (resultadosBusquedaCR.length === 0) {
        alert('No se encontraron derechohabientes en el rango de fechas seleccionado.');
        return;
    }

    mostrarVistaListado(resultadosBusquedaCR);
}

function mostrarVistaListado(resultados) {
    ocultarTodasLasVistas();
    seleccionadoIndexCR = null;

    const tbody = document.getElementById('tbodyListadoFecha');
    tbody.innerHTML = '';

    resultados.forEach((dh, index) => {
        const tr = document.createElement('tr');
        tr.onclick = () => seleccionarFilaListado(index, tr);
        tr.innerHTML = `
            <td><input type="radio" name="selListado"></td>
            <td>${dh.titularNumDoc}</td>
            <td>${dh.tipoDoc} - ${dh.numDoc}</td>
            <td>${dh.apellidoPaterno} ${dh.apellidoMaterno || ''}, ${dh.nombres}</td>
            <td>${dh.fechaNac}</td>
            <td>${dh.vinculo}</td>
            <td>${dh.situacion}</td>
        `;
        tbody.appendChild(tr);
    });

    vistaAnterior = 'consulta';
    document.getElementById('vistaListadoFecha').style.display = 'block';
}

function seleccionarFilaListado(index, row) {
    seleccionadoIndexCR = index;
    document.querySelectorAll('#tbodyListadoFecha tr').forEach(tr => tr.classList.remove('seleccionada'));
    row.classList.add('seleccionada');
    row.querySelector('input[type="radio"]').checked = true;
}

function consultarDHTitular() {
    if (seleccionadoIndexCR === null) {
        alert('Por favor, seleccione un derechohabiente.');
        return;
    }

    const verBaja = document.getElementById('verDadosBajaCR').checked;
    let dhFiltrados = [...dhTitularActual];
    if (!verBaja) dhFiltrados = dhFiltrados.filter(dh => dh.situacion !== 'Baja');

    const dh = dhFiltrados[seleccionadoIndexCR];
    if (dh) {
        vistaAnterior = 'dhTitular';
        mostrarDetalleDH(dh);
    }
}

function consultarDHListado() {
    if (seleccionadoIndexCR === null) {
        alert('Por favor, seleccione un derechohabiente.');
        return;
    }

    const dh = resultadosBusquedaCR[seleccionadoIndexCR];
    if (dh) {
        vistaAnterior = 'listado';
        mostrarDetalleDH(dh);
    }
}

// ========== MOSTRAR DETALLE DH ==========
function mostrarDetalleDH(dh) {
    ocultarTodasLasVistas();

    document.getElementById('detTipoDoc').textContent = dh.tipoDoc || 'L.E / DNI';
    document.getElementById('detPaisDoc').textContent = dh.paisDoc || 'PERÚ';
    document.getElementById('detNumDoc').textContent = dh.numDoc;
    document.getElementById('detFechaNac').textContent = dh.fechaNac;
    document.getElementById('detApPaterno').textContent = dh.apellidoPaterno;
    document.getElementById('detApMaterno').textContent = dh.apellidoMaterno || '';
    document.getElementById('detNombres').textContent = dh.nombres;
    document.getElementById('detSexo').textContent = dh.sexo || '';
    document.getElementById('detEstadoCivil').textContent = dh.vinculo === 'CÓNYUGE' ? 'CASADO' : 'SOLTERO';

    document.getElementById('detVinculo').textContent = dh.vinculo;
    document.getElementById('detSituacion').textContent = dh.situacion || 'Activo';
    document.getElementById('detDocVinculo').textContent = dh.docVinculo || '-';
    document.getElementById('detNumDocVinculo').textContent = dh.numDocVinculo || '-';

    document.getElementById('detDireccion1').textContent = dh.direccion || '-';
    document.getElementById('detDireccion2').textContent = '-';
    document.getElementById('detCodCiudad').textContent = dh.codCiudad || '';
    document.getElementById('detTelefono').textContent = dh.telefono || '';
    document.getElementById('detTelefonoCompleto').textContent =
        (dh.codCiudad && dh.telefono) ? dh.codCiudad + ' ' + dh.telefono : '-';
    document.getElementById('detCorreo').textContent = dh.correo || '-';

    document.getElementById('vistaConsultaDH').style.display = 'block';
}

// ========== NAVEGACIÓN ==========
function ocultarTodasLasVistas() {
    document.getElementById('consultaContainer').style.display = 'none';
    document.getElementById('vistaDhTitular').style.display = 'none';
    document.getElementById('vistaListadoFecha').style.display = 'none';
    document.getElementById('vistaConsultaDH').style.display = 'none';
}

function volverConsulta() {
    seleccionadoIndexCR = null;
    ocultarTodasLasVistas();
    document.getElementById('consultaContainer').style.display = 'block';
}

function volverDesdeDetal() {
    if (vistaAnterior === 'dhTitular') {
        ocultarTodasLasVistas();
        document.getElementById('vistaDhTitular').style.display = 'block';
    } else if (vistaAnterior === 'listado') {
        ocultarTodasLasVistas();
        document.getElementById('vistaListadoFecha').style.display = 'block';
    } else {
        volverConsulta();
    }
}

// ========== DESCARGAS - GENERACIÓN REAL ==========
function generarTicketDescarga() {
    const ahora = new Date();
    const random = Math.floor(Math.random() * 9000000) + 1000000;
    return random.toString();
}

function registrarPedidoDescarga() {
    const tipoDescarga = document.querySelector('input[name="tipoDescarga"]:checked');
    if (!tipoDescarga) {
        alert('Por favor, seleccione un tipo de descarga.');
        return;
    }

    const tipos = {
        'activos': { nombre: 'Derechohabientes Activos', sufijo: 'SIT_ACTIVOS' },
        'baja': { nombre: 'Derechohabientes de Baja', sufijo: 'SIT_BAJAS' },
        'observados': { nombre: 'Derechohabientes Observados', sufijo: 'SIT_OBSERVADOS' }
    };

    const tipoInfo = tipos[tipoDescarga.value];
    const ticket = generarTicketDescarga();
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const ruc = usuario.ruc || '20601234567';
    const ahora = new Date();
    const fechaArchivo = String(ahora.getDate()).padStart(2, '0') +
                         String(ahora.getMonth() + 1).padStart(2, '0') +
                         ahora.getFullYear();
    
    const nombreArchivo = `${ruc}_${tipoInfo.sufijo}_${fechaArchivo}.zip`;

    const nuevaDescarga = {
        ticket: ticket,
        tipo: tipoInfo.nombre,
        tipoValor: tipoDescarga.value,
        estado: 'Registrado',
        archivo: 'No disponible',
        nombreArchivoFinal: nombreArchivo,
        ruc: ruc,
        fechaSolicitud: ahora.toLocaleString('es-PE')
    };

    descargasPendientesCR.unshift(nuevaDescarga);
    guardarDescargasPendientesCR();
    actualizarTablaDescargas();

    // Simular procesamiento después de 2 segundos
    setTimeout(function () {
        procesarDescarga(ticket);
    }, 2000);

    alert(`Pedido de descarga registrado.\nTicket: ${ticket}\n\nEl archivo estará disponible en unos momentos.`);
}

/**
 * PROCESAR DESCARGA - Genera el archivo TXT real dentro de un ZIP
 */
async function procesarDescarga(ticket) {
    const descarga = descargasPendientesCR.find(d => d.ticket === ticket);
    if (!descarga) return;

    // Obtener derechohabientes según el tipo
    const todosLosDerechohabientes = obtenerDerechohabientesStorage();
    let dhFiltrados = [];

    if (descarga.tipoValor === 'activos') {
        dhFiltrados = todosLosDerechohabientes.filter(dh => dh.situacion === 'Activo');
    } else if (descarga.tipoValor === 'baja') {
        dhFiltrados = todosLosDerechohabientes.filter(dh => dh.situacion === 'Baja');
    } else if (descarga.tipoValor === 'observados') {
        // Simular algunos observados (vacío por defecto)
        dhFiltrados = [];
    }

    // Generar contenido TXT con estructura SUNAT
    const contenidoTXT = generarContenidoTXT(dhFiltrados, descarga.tipoValor);
    
    // Crear archivo de control
    const contenidoControl = generarArchivoControl(descarga, dhFiltrados.length);

    // Crear ZIP
    if (typeof JSZip !== 'undefined') {
        try {
            const zip = new JSZip();
            const nombreTXT = descarga.nombreArchivoFinal.replace('.zip', '.txt');
            
            zip.file(nombreTXT, contenidoTXT);
            zip.file('CONTROL.txt', contenidoControl);
            
            const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
            
            // Guardar blob para descarga posterior
            descarga.blobData = blob;
            descarga.estado = 'Terminado';
            descarga.archivo = descarga.nombreArchivoFinal;
            
            guardarDescargasPendientesCR();
            actualizarTablaDescargas();
            
            console.log('✅ Archivo generado:', descarga.nombreArchivoFinal);
        } catch (error) {
            console.error('Error generando ZIP:', error);
            descarga.estado = 'Error';
            guardarDescargasPendientesCR();
            actualizarTablaDescargas();
        }
    } else {
        // JSZip no disponible, marcar como error
        descarga.estado = 'Error - JSZip no disponible';
        guardarDescargasPendientesCR();
        actualizarTablaDescargas();
    }
}

/**
 * GENERAR CONTENIDO TXT - Estructura real de SUNAT T-Registro
 * Formato: campos separados por pipe (|)
 * 
 * ESTRUCTURA ARCHIVO DERECHOHABIENTES ACTIVOS:
 * Campo 1: Tipo Doc Titular (01=DNI, 04=CE, 07=PAS)
 * Campo 2: N° Doc Titular
 * Campo 3: Tipo Doc DH
 * Campo 4: N° Doc DH
 * Campo 5: País Emisor (604=PERU)
 * Campo 6: Fecha Nacimiento (dd/mm/yyyy)
 * Campo 7: Apellido Paterno
 * Campo 8: Apellido Materno
 * Campo 9: Nombres
 * Campo 10: Sexo (1=M, 2=F)
 * Campo 11: Tipo Vínculo (02=CONYUGE, 03=CONCUBINO, 04=GESTANTE, 05=HIJO MENOR, 06=HIJO MAYOR INCAP)
 * Campo 12: Situación (A=Activo, B=Baja)
 * Campo 13: Fecha Registro (dd/mm/yyyy)
 * Campo 14: Tipo Doc Sustenta Vínculo
 * Campo 15: N° Doc Sustenta Vínculo
 * Campo 16: Dirección 1
 * Campo 17: Ubigeo Dir 1
 * Campo 18: Dirección 2
 * Campo 19: Ubigeo Dir 2
 * Campo 20: Teléfono
 * Campo 21: Correo Electrónico
 * Campo 22: Centro Asistencial Asignado
 */
function generarContenidoTXT(derechohabientes, tipo) {
    if (derechohabientes.length === 0) {
        return ''; // Archivo vacío si no hay derechohabientes
    }

    let lineas = [];

    derechohabientes.forEach(dh => {
        // Obtener códigos
        const tipoDocTitular = '01'; // DNI por defecto
        const tipoDocDH = TIPO_DOC_CODIGO[dh.tipoDoc] || '01';
        const sexoCodigo = (dh.sexo === 'FEMENINO' || dh.sexo === 'F') ? '2' : '1';
        const vinculoCodigo = VINCULOS_CODIGO[dh.vinculo] || '05';
        const situacionCodigo = dh.situacion === 'Activo' ? 'A' : 'B';

        // Construir línea con 22 campos
        const campos = [
            tipoDocTitular,                           // 1. Tipo Doc Titular
            dh.titularNumDoc || '',                   // 2. N° Doc Titular
            tipoDocDH,                                // 3. Tipo Doc DH
            dh.numDoc || '',                          // 4. N° Doc DH
            '604',                                    // 5. País Emisor (PERU)
            dh.fechaNac || '',                        // 6. Fecha Nacimiento
            dh.apellidoPaterno || '',                 // 7. Apellido Paterno
            dh.apellidoMaterno || '',                 // 8. Apellido Materno
            dh.nombres || '',                         // 9. Nombres
            sexoCodigo,                               // 10. Sexo
            vinculoCodigo,                            // 11. Tipo Vínculo
            situacionCodigo,                          // 12. Situación
            dh.fechaRegistro || '',                   // 13. Fecha Registro
            dh.docVinculoValue || '01',               // 14. Tipo Doc Sustenta Vínculo
            dh.numDocVinculo || '',                   // 15. N° Doc Sustenta Vínculo
            dh.direccion || '',                       // 16. Dirección 1
            '150101',                                 // 17. Ubigeo Dir 1 (Lima por defecto)
            '',                                       // 18. Dirección 2
            '',                                       // 19. Ubigeo Dir 2
            dh.telefono || '',                        // 20. Teléfono
            dh.correo || '',                          // 21. Correo Electrónico
            ''                                        // 22. Centro Asistencial Asignado
        ];

        lineas.push(campos.join('|'));
    });

    return lineas.join('\n');
}

/**
 * GENERAR ARCHIVO DE CONTROL
 */
function generarArchivoControl(descarga, totalRegistros) {
    const ahora = new Date();
    const fechaHora = ahora.toLocaleString('es-PE');
    
    let control = '';
    control += '===========================================\n';
    control += 'SUNAT - T-REGISTRO\n';
    control += 'REPORTE DE DERECHOHABIENTES\n';
    control += '===========================================\n\n';
    control += `Ticket: ${descarga.ticket}\n`;
    control += `RUC Empleador: ${descarga.ruc}\n`;
    control += `Tipo de Reporte: ${descarga.tipo}\n`;
    control += `Fecha de Generación: ${fechaHora}\n`;
    control += `Total de Registros: ${totalRegistros}\n\n`;
    control += '===========================================\n';
    control += 'ESTRUCTURA DEL ARCHIVO TXT\n';
    control += '===========================================\n';
    control += 'Campo 1: Tipo Doc Titular\n';
    control += 'Campo 2: N° Doc Titular\n';
    control += 'Campo 3: Tipo Doc Derechohabiente\n';
    control += 'Campo 4: N° Doc Derechohabiente\n';
    control += 'Campo 5: País Emisor Documento\n';
    control += 'Campo 6: Fecha Nacimiento\n';
    control += 'Campo 7: Apellido Paterno\n';
    control += 'Campo 8: Apellido Materno\n';
    control += 'Campo 9: Nombres\n';
    control += 'Campo 10: Sexo (1=M, 2=F)\n';
    control += 'Campo 11: Tipo Vínculo\n';
    control += 'Campo 12: Situación (A=Activo, B=Baja)\n';
    control += 'Campo 13: Fecha Registro\n';
    control += 'Campo 14-22: Datos adicionales\n';
    control += '\nSeparador de campos: | (pipe)\n';
    
    return control;
}

function actualizarTablaDescargas() {
    const tbody = document.getElementById('tbodyDescargas');
    tbody.innerHTML = '';

    if (descargasPendientesCR.length === 0) {
        tbody.innerHTML = '<tr class="fila-vacia"><td colspan="4">No hay descargas registradas</td></tr>';
        return;
    }

    descargasPendientesCR.forEach((desc, index) => {
        const tr = document.createElement('tr');
        
        let estadoHTML = '';
        let archivoHTML = 'No disponible';
        
        if (desc.estado === 'Terminado') {
            estadoHTML = 'Terminado';
            archivoHTML = `<a href="#" class="link-descarga" onclick="descargarArchivoReal(${index}); return false;">${desc.archivo}</a>`;
        } else if (desc.estado === 'Registrado') {
            estadoHTML = 'Registrado';
        } else {
            estadoHTML = desc.estado;
        }

        tr.innerHTML = `
            <td>${desc.ticket}</td>
            <td>${desc.tipo}</td>
            <td>${estadoHTML}</td>
            <td>${archivoHTML}</td>
        `;
        tbody.appendChild(tr);
    });
}

/**
 * DESCARGAR ARCHIVO REAL - Genera y descarga el ZIP con el TXT
 */
async function descargarArchivoReal(index) {
    const descarga = descargasPendientesCR[index];
    if (!descarga || descarga.estado !== 'Terminado') {
        alert('El archivo aún no está disponible para descarga.');
        return;
    }

    // Regenerar el archivo si no hay blob guardado
    const todosLosDerechohabientes = obtenerDerechohabientesStorage();
    let dhFiltrados = [];

    if (descarga.tipoValor === 'activos') {
        dhFiltrados = todosLosDerechohabientes.filter(dh => dh.situacion === 'Activo');
    } else if (descarga.tipoValor === 'baja') {
        dhFiltrados = todosLosDerechohabientes.filter(dh => dh.situacion === 'Baja');
    }

    const contenidoTXT = generarContenidoTXT(dhFiltrados, descarga.tipoValor);
    const contenidoControl = generarArchivoControl(descarga, dhFiltrados.length);

    if (typeof JSZip !== 'undefined') {
        try {
            const zip = new JSZip();
            const nombreTXT = descarga.nombreArchivoFinal.replace('.zip', '.txt');
            
            zip.file(nombreTXT, contenidoTXT);
            zip.file('CONTROL.txt', contenidoControl);
            
            const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
            
            // Descargar
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = descarga.nombreArchivoFinal;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            console.log('✅ Archivo descargado:', descarga.nombreArchivoFinal);
        } catch (error) {
            console.error('Error descargando:', error);
            alert('Error al generar el archivo de descarga.');
        }
    } else {
        alert('Error: JSZip no está disponible. Recargue la página e intente de nuevo.');
    }
}

function limpiarDescargas() {
    if (confirm('¿Está seguro de limpiar el historial de descargas?')) {
        descargasPendientesCR = [];
        guardarDescargasPendientesCR();
        actualizarTablaDescargas();
    }
}

function actualizarListaDescargas() {
    actualizarTablaDescargas();
    alert('Lista de descargas actualizada.');
}

function cambiarFilasPaginaDescargas() {
    actualizarTablaDescargas();
}

function guardarDescargasPendientesCR() {
    // Guardar sin el blob (no se puede serializar)
    const datosGuardar = descargasPendientesCR.map(d => ({
        ticket: d.ticket,
        tipo: d.tipo,
        tipoValor: d.tipoValor,
        estado: d.estado,
        archivo: d.archivo,
        nombreArchivoFinal: d.nombreArchivoFinal,
        ruc: d.ruc,
        fechaSolicitud: d.fechaSolicitud
    }));
    localStorage.setItem('descargas_pendientes_dh', JSON.stringify(datosGuardar));
}

function cargarDescargasPendientesCR() {
    const datos = localStorage.getItem('descargas_pendientes_dh');
    if (datos) {
        descargasPendientesCR = JSON.parse(datos);
        actualizarTablaDescargas();
    }
}

// ========== LIMPIAR ==========
function limpiarFormularios() {
    document.getElementById('numDocTitularCR').value = '';
    document.getElementById('numDocDHCR').value = '';
    establecerFechasDefecto();
    seleccionadoIndexCR = null;
    resultadosBusquedaCR = [];
    dhTitularActual = [];
}

// ========== IMPRIMIR ==========
function imprimirDetalle() {
    window.print();
}

// ========== SIDEBAR ==========
function toggleSubmenuCR(element) {
    const submenu = element.nextElementSibling;
    const icon = element.querySelector('i');

    if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
        if (submenu.style.display === 'none' || !submenu.style.display) {
            submenu.style.display = 'block';
            if (icon) { icon.classList.remove('fa-caret-right'); icon.classList.add('fa-caret-down'); }
            element.classList.remove('collapsed');
        } else {
            submenu.style.display = 'none';
            if (icon) { icon.classList.remove('fa-caret-down'); icon.classList.add('fa-caret-right'); }
            element.classList.add('collapsed');
        }
    }
}

function volverMenuSOL() {
    window.location.href = 'menu-sol.php';
}

function cerrarSesion() {
    if (confirm('¿Está seguro que desea cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = 'index.php';
    }
}

console.log('✅ Módulo Consultas y Reportes de Derechohabientes cargado');
console.log('✅ Generación de archivos TXT/ZIP habilitada');
// ========== MENÚ DESPLEGABLE DE EMPRESA ==========
/**
 * Toggle del menú desplegable de empresa
 */
function toggleMenuEmpresa(event) {
    event.stopPropagation();
    var menu = document.getElementById('menuEmpresa');
    var link = document.querySelector('.empresa-link');
    
    if (menu.classList.contains('show')) {
        menu.classList.remove('show');
        if (link) link.classList.remove('active');
    } else {
        menu.classList.add('show');
        if (link) link.classList.add('active');
        // Actualizar datos del dropdown con la información de sesión
        actualizarDatosDropdown();
    }
}

/**
 * Actualizar datos del dropdown con información de la empresa
 */
function actualizarDatosDropdown() {
    var nombreEl = document.getElementById('dropdownEmpresaNombre');
    var rucEl = document.getElementById('dropdownEmpresaRuc');
    var usuarioEl = document.getElementById('dropdownUsuario');
    
    // Intentar obtener de empresaActual primero
    var empresaData = sessionStorage.getItem('empresaActual');
    if (empresaData) {
        try {
            var empresa = JSON.parse(empresaData);
            if (nombreEl && empresa.razonSocial) nombreEl.textContent = empresa.razonSocial;
            if (rucEl && empresa.ruc) rucEl.textContent = empresa.ruc;
            if (usuarioEl && empresa.usuario) usuarioEl.textContent = empresa.usuario;
            return;
        } catch(e) {
            console.log('Error parsing empresaActual:', e);
        }
    }
    
    // Si no hay empresaActual, intentar con sunat_usuario
    var usuarioData = sessionStorage.getItem('sunat_usuario');
    if (usuarioData) {
        try {
            var usuario = JSON.parse(usuarioData);
            if (nombreEl && usuario.razonSocial) nombreEl.textContent = usuario.razonSocial;
            if (rucEl && usuario.ruc) rucEl.textContent = usuario.ruc;
            if (usuarioEl && usuario.usuario) usuarioEl.textContent = usuario.usuario;
            return;
        } catch(e) {
            console.log('Error parsing sunat_usuario:', e);
        }
    }
    
    // Si no hay datos de sesión, mostrar que no hay sesión
    if (nombreEl) nombreEl.textContent = 'Sin sesión activa';
    if (rucEl) rucEl.textContent = '---';
    if (usuarioEl) usuarioEl.textContent = '---';
}

/**
 * Cerrar menú al hacer clic fuera
 */
document.addEventListener('click', function(e) {
    var menu = document.getElementById('menuEmpresa');
    var container = document.querySelector('.empresa-dropdown-container');
    var link = document.querySelector('.empresa-link');
    
    if (menu && container && !container.contains(e.target)) {
        menu.classList.remove('show');
        if (link) link.classList.remove('active');
    }
});

/**
 * Funciones de operaciones del menú
 */
function verFichaRuc() {
    mostrarNotificacion('Abriendo Ficha RUC...', 'info');
    // Aquí se abriría la ficha RUC en una nueva ventana o modal
    toggleMenuEmpresa(event);
}

function actualizarDatosRuc() {
    mostrarNotificacion('Función de actualizar datos del RUC', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function adminUsuariosSecundarios() {
    mostrarNotificacion('Administración de usuarios secundarios', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function cambiarClave() {
    mostrarNotificacion('Función de cambiar clave', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function modificarPreguntaSegura() {
    mostrarNotificacion('Función de modificar pregunta segura', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}