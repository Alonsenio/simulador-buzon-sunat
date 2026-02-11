/**
 * CONSULTAS Y REPORTES T-REGISTRO - JavaScript
 * Módulo de Consultas y Reportes para Trabajadores, Pensionistas, Personal en formación
 * CORREGIDO: Modal de confirmación y descarga TR5/TR6 en formato texto
 * CORREGIDO: Sincronización de localStorage con t-registro.js y carga-masiva.js
 *            Ahora usa clave dinámica 'trabajadores_tregistro_' + RUC
 */

// ========== VARIABLES GLOBALES ==========
let pedidosDescargaTR = [];

// ========== OBTENER RUC ACTUAL (sincronizado con t-registro.js y carga-masiva.js) ==========
function obtenerRucActual() {
    // Intentar obtener de empresaActual (T-Registro)
    var empresaData = sessionStorage.getItem('empresaActual');
    if (empresaData) {
        try {
            var empresa = JSON.parse(empresaData);
            if (empresa.ruc) return empresa.ruc;
        } catch(e) {}
    }
    // Intentar obtener de sunat_usuario
    var usuarioData = sessionStorage.getItem('sunat_usuario');
    if (usuarioData) {
        try {
            var usuario = JSON.parse(usuarioData);
            if (usuario.ruc) return usuario.ruc;
        } catch(e) {}
    }
    // RUC por defecto
    return '20601234567';
}

// ========== TIPOS DE DOCUMENTO ==========
const TIPOS_DOC_TR = {
    '01': 'L.E / DNI',
    '04': 'CARNÉ EXT.',
    '07': 'PASAPORTE'
};

// ========== TIPOS DE DESCARGA ==========
const TIPOS_DESCARGA_TR = {
    'TR3': 'Datos de identificación',
    'TR4': 'Dirección',
    'TR5': 'Datos laborales del trabajador',
    'TR6': 'Datos de seguridad social y adicionales',
    'TR7': 'Pensionistas',
    'TR8': 'Personal en formación',
    'TR9': 'Personal de terceros',
    'TR10': 'Datos de la situación educativa - Pendientes',
    'TR11': 'Datos de la situación educativa - Todos',
    'TR12': 'Datos de trabajadores con inconsistencias en el Régimen Pensionario',
    'INCONS': 'Registros inconsistentes y/o incompletos'
};

// ========== CÓDIGOS CORTOS ==========
const CODIGOS_CORTOS = {
    'TR3': 'IDE', 'TR4': 'DIR', 'TR5': 'TRA', 'TR6': 'SSA',
    'TR7': 'PEN', 'TR8': 'PFL', 'TR9': 'TER', 'TR10': 'SEP',
    'TR11': 'SET', 'TR12': 'RPI', 'INCONS': 'INC'
};

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    actualizarFechaHoraTR();
    setInterval(actualizarFechaHoraTR, 1000);
    cargarDatosUsuarioTR();
    cargarPedidosDescargaTR();
});

function actualizarFechaHoraTR() {
    const ahora = new Date();
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const elemento = document.getElementById('fechaHora');
    if (elemento) elemento.textContent = ahora.toLocaleDateString('es-PE', opciones);
}

function cargarDatosUsuarioTR() {
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const elemento = document.getElementById('nombreUsuario');
    if (elemento) elemento.textContent = usuario.razonSocial || 'EMPRESA DEMO S.A.C.';
}

// ========== MODAL DE CONFIRMACIÓN ==========
function mostrarModalConfirmacion(mensaje, callback) {
    const modal = document.getElementById('modalConfirmacionTR');
    const mensajeEl = document.getElementById('modalMensajeTR');
    
    if (modal && mensajeEl) {
        mensajeEl.innerHTML = mensaje;
        modal.style.display = 'flex';
        
        // Guardar callback para el botón aceptar
        window.modalCallback = callback;
    }
}

function cerrarModalConfirmacion() {
    const modal = document.getElementById('modalConfirmacionTR');
    if (modal) {
        modal.style.display = 'none';
    }
}

function aceptarModalConfirmacion() {
    cerrarModalConfirmacion();
    if (typeof window.modalCallback === 'function') {
        window.modalCallback();
    }
}

// ========== TABS ==========
function cambiarTabTR(tab) {
    document.getElementById('tabContentConsulta').style.display = 'none';
    document.getElementById('tabContentDescarga').style.display = 'none';
    document.getElementById('vistaResultadoConsulta').style.display = 'none';

    document.getElementById('tabConsulta').classList.remove('active');
    document.getElementById('tabDescarga').classList.remove('active');

    if (tab === 'consulta') {
        document.getElementById('tabContentConsulta').style.display = 'block';
        document.getElementById('tabConsulta').classList.add('active');
    } else {
        document.getElementById('tabContentDescarga').style.display = 'block';
        document.getElementById('tabDescarga').classList.add('active');
    }
}

// ========== FORMATEAR FECHA ==========
function formatearFechaInputTR(input) {
    let valor = input.value.replace(/\D/g, '');
    if (valor.length > 8) valor = valor.substring(0, 8);

    let fechaFormateada = '';
    if (valor.length > 0) fechaFormateada = valor.substring(0, 2);
    if (valor.length > 2) fechaFormateada += '/' + valor.substring(2, 4);
    if (valor.length > 4) fechaFormateada += '/' + valor.substring(4, 8);

    input.value = fechaFormateada;
}

// ========== CONSULTAR PRESTADOR ==========
function consultarPrestador() {
    const numDoc = document.getElementById('numDocConsulta').value.trim();
    if (!numDoc) {
        mostrarModalConfirmacion('Por favor, ingrese el número de documento.');
        return;
    }

    const checkboxes = document.querySelectorAll('input[name="infoConsulta"]:checked');
    if (checkboxes.length === 0) {
        mostrarModalConfirmacion('Por favor, seleccione al menos un tipo de información a consultar.');
        return;
    }

    const trabajador = buscarTrabajadorStorage(numDoc);

    if (!trabajador) {
        mostrarModalConfirmacion('No se encontró información del prestador con DNI: ' + numDoc + '<br><br>Registre primero al trabajador en el módulo T-Registro.');
        return;
    }

    mostrarResultadoConsulta(trabajador, checkboxes);
}

function buscarTrabajadorStorage(numDoc) {
    // CORREGIDO: Usar la misma clave que t-registro.js y carga-masiva.js
    var ruc = obtenerRucActual();
    var claveStorage = 'trabajadores_tregistro_' + ruc;
    
    try {
        const data = localStorage.getItem(claveStorage);
        if (data) {
            const trabajadores = JSON.parse(data);
            const encontrado = trabajadores.find(t => t.numDoc === numDoc);
            if (encontrado) return encontrado;
        }
    } catch (e) {
        console.error('Error al buscar trabajador:', e);
    }
    
    // Fallback: intentar buscar en clave antigua (migración)
    try {
        const dataAntigua = localStorage.getItem('trabajadores_tregistro_v2');
        if (dataAntigua) {
            const trabajadores = JSON.parse(dataAntigua);
            const encontrado = trabajadores.find(t => t.numDoc === numDoc);
            if (encontrado) return encontrado;
        }
    } catch (e) {
        console.error('Error al buscar en clave antigua:', e);
    }
    
    return null;
}

function mostrarResultadoConsulta(trabajador, checkboxes) {
    document.getElementById('tabContentConsulta').style.display = 'none';
    document.getElementById('vistaResultadoConsulta').style.display = 'block';

    const mostrarIdentificacion = Array.from(checkboxes).some(c => c.value === 'identificacion');
    const seccionIdentificacion = document.getElementById('seccionIdentificacion');
    seccionIdentificacion.style.display = mostrarIdentificacion ? 'block' : 'none';

    if (mostrarIdentificacion) {
        document.getElementById('resDocumento').textContent = (trabajador.tipoDoc || 'L.E / DNI') + ' - ' + trabajador.numDoc;
        document.getElementById('resPais').textContent = trabajador.paisEmisor || 'PERÚ';
        document.getElementById('resNombre').textContent = (trabajador.apellidos || '') + ', ' + (trabajador.nombres || '');
        document.getElementById('resFechaNac').textContent = trabajador.fechaNac || '-';
        document.getElementById('resSexo').textContent = trabajador.sexo || '-';
        document.getElementById('resEstadoCivil').textContent = trabajador.estadoCivil || '-';
        document.getElementById('resNacionalidad').textContent = trabajador.nacionalidad || 'PERUANA';
        document.getElementById('resSituacion').textContent = trabajador.estado || 'ACTIVO';
    }

    const mostrarLaborales = Array.from(checkboxes).some(c => c.value === 'laborales');
    const seccionLaborales = document.getElementById('seccionLaborales');
    seccionLaborales.style.display = mostrarLaborales ? 'block' : 'none';

    if (mostrarLaborales && trabajador.datosLaborales) {
        document.getElementById('resRegimenLaboral').textContent = trabajador.datosLaborales.regimenLaboralValue || '-';
        document.getElementById('resCategoriaOcup').textContent = trabajador.datosLaborales.categoriaOcupacionalValue || '-';
        document.getElementById('resOcupacion').textContent = trabajador.datosLaborales.ocupacion || '-';
        document.getElementById('resTipoContrato').textContent = trabajador.datosLaborales.tipoContratoValue || '-';
        document.getElementById('resFechaInicio').textContent = trabajador.datosLaborales.fechaInicio || '-';
        document.getElementById('resPeriodicidad').textContent = trabajador.datosLaborales.periodicidadValue || '-';
        document.getElementById('resJornada').textContent = trabajador.datosLaborales.jornadaMaxima === 'SI' ? '8 HORAS' : '-';
        document.getElementById('resSituacionEsp').textContent = trabajador.datosLaborales.situacionEspecialValue || 'NINGUNA';
    }

    const mostrarSeguridad = Array.from(checkboxes).some(c => c.value === 'seguridad');
    const seccionSeguridad = document.getElementById('seccionSeguridad');
    seccionSeguridad.style.display = mostrarSeguridad ? 'block' : 'none';

    if (mostrarSeguridad && trabajador.seguridadSocial) {
        document.getElementById('resRegimenPens').textContent = trabajador.seguridadSocial.regimenPensionarioValue || '-';
        document.getElementById('resCUSPP').textContent = trabajador.seguridadSocial.cuspp || '-';
        document.getElementById('resEPS').textContent = trabajador.seguridadSocial.regimenSaludValue || '-';
        document.getElementById('resSCTRSalud').textContent = trabajador.seguridadSocial.coberturaSalud || 'NO APLICA';
        document.getElementById('resSCTRPension').textContent = trabajador.seguridadSocial.coberturaPension || 'NO APLICA';
    }
}

function volverConsultaTR() {
    document.getElementById('vistaResultadoConsulta').style.display = 'none';
    document.getElementById('tabContentConsulta').style.display = 'block';
}

// ========== LIMPIAR ==========
function limpiarConsultaTR() {
    document.getElementById('numDocConsulta').value = '';
    document.getElementById('fechaNacConsulta').value = '';
    document.getElementById('categoriaConsulta').value = 'trabajador';
    document.getElementById('tipoDocConsulta').value = '01';
    document.getElementById('paisConsulta').value = 'PERU';
    document.querySelectorAll('input[name="infoConsulta"]').forEach(cb => cb.checked = false);
}

function limpiarDescargaTR() {
    document.getElementById('criterioDescarga').value = '';
}

// ========== DESCARGAS ==========
function registrarPedidoDescarga() {
    const criterio = document.getElementById('criterioDescarga').value;
    if (!criterio) {
        mostrarModalConfirmacion('Por favor, seleccione un criterio de descarga.');
        return;
    }

    const ticket = generarTicketTR();
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const ruc = usuario.ruc || '20608521837';

    const nuevoPedido = {
        ticket: ticket,
        criterio: criterio,
        tipo: TIPOS_DESCARGA_TR[criterio],
        estado: 'Registrado',
        archivo: null,
        fechaRegistro: new Date().toISOString(),
        ruc: ruc
    };

    pedidosDescargaTR.unshift(nuevoPedido);

    if (pedidosDescargaTR.length > 8) {
        pedidosDescargaTR = pedidosDescargaTR.slice(0, 8);
    }

    guardarPedidosDescargaTR();
    actualizarTablaPedidosTR();

    // Simular procesamiento
    setTimeout(function () {
        const pedido = pedidosDescargaTR.find(p => p.ticket === ticket);
        if (pedido && pedido.estado === 'Registrado') {
            pedido.estado = 'Terminado';
            const fecha = new Date();
            const dia = String(fecha.getDate()).padStart(2, '0');
            const mes = String(fecha.getMonth() + 1).padStart(2, '0');
            const anio = fecha.getFullYear();
            pedido.archivo = `${ruc}_${CODIGOS_CORTOS[criterio]}_${dia}${mes}${anio}.txt`;
            guardarPedidosDescargaTR();
            actualizarTablaPedidosTR();
        }
    }, 3000);

    // Mostrar modal de confirmación
    const mensaje = `La solicitud ha sido registrada. Si el reporte no figura como terminado en el listado, por favor vuelva a ingresar a la página en unos minutos.<br><br>Si ha seleccionado la descarga de Registros inconsistentes y/o incompletos puede que demore más de 12 horas.`;
    mostrarModalConfirmacion(mensaje);
}

function generarTicketTR() {
    return Math.floor(1000000 + Math.random() * 9000000).toString();
}

function actualizarTablaPedidosTR() {
    const tbody = document.getElementById('tbodyPedidosTR');
    tbody.innerHTML = '';

    if (pedidosDescargaTR.length === 0) {
        tbody.innerHTML = '<tr class="fila-vacia"><td colspan="4">No hay pedidos registrados</td></tr>';
        return;
    }

    pedidosDescargaTR.forEach((pedido, index) => {
        const tr = document.createElement('tr');

        let estadoClass = '';
        if (pedido.estado === 'Registrado') estadoClass = 'estado-registrado';
        else if (pedido.estado === 'Terminado') estadoClass = 'estado-terminado';
        else if (pedido.estado === 'Cancelado') estadoClass = 'estado-cancelado';

        let archivoHTML = '';
        if (pedido.estado === 'Terminado' && pedido.archivo) {
            archivoHTML = `<a href="#" class="link-archivo" onclick="descargarArchivoTR('${pedido.criterio}', '${pedido.ruc}'); return false;">${pedido.archivo}</a>`;
        } else if (pedido.estado === 'Registrado') {
            archivoHTML = `<a href="#" class="link-cancelar" onclick="cancelarPedidoTR('${pedido.ticket}'); return false;">Cancelar</a>`;
        } else {
            archivoHTML = '-';
        }

        tr.innerHTML = `
            <td>${pedido.ticket}</td>
            <td>${pedido.tipo}</td>
            <td><span class="${estadoClass}">${pedido.estado}</span></td>
            <td>${archivoHTML}</td>
        `;
        tbody.appendChild(tr);
    });
}

// ========== GENERAR Y DESCARGAR REPORTES TR5/TR6 ==========
function descargarArchivoTR(criterio, ruc) {
    // CORREGIDO: Usar la misma clave que t-registro.js y carga-masiva.js
    var claveStorage = 'trabajadores_tregistro_' + ruc;
    let trabajadores = JSON.parse(localStorage.getItem(claveStorage) || '[]');
    
    // Fallback: si no hay datos, intentar con clave antigua
    if (trabajadores.length === 0) {
        trabajadores = JSON.parse(localStorage.getItem('trabajadores_tregistro_v2') || '[]');
    }
    
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const razonSocial = usuario.razonSocial || 'EMPRESA DEMO S.A.C.';
    
    let contenido = '';
    const ahora = new Date();
    const fechaGeneracion = formatearFechaHoraReporte(ahora);
    
    if (criterio === 'TR5') {
        contenido = generarReporteTR5(trabajadores, ruc, razonSocial, fechaGeneracion);
    } else if (criterio === 'TR6') {
        contenido = generarReporteTR6(trabajadores, ruc, razonSocial, fechaGeneracion);
    } else {
        contenido = generarReporteGenerico(criterio, trabajadores, ruc, razonSocial, fechaGeneracion);
    }
    
    // Descargar archivo
    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const fecha = new Date();
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    a.download = `${ruc}_${CODIGOS_CORTOS[criterio]}_${dia}${mes}${anio}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function formatearFechaHoraReporte(fecha) {
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    const hora = String(fecha.getHours()).padStart(2, '0');
    const min = String(fecha.getMinutes()).padStart(2, '0');
    const seg = String(fecha.getSeconds()).padStart(2, '0');
    return `${dia}/${mes}/${anio} ${hora}:${min}:${seg}`;
}

function convertirFechaDisplay(fecha) {
    if (!fecha) return '';
    if (fecha.includes('-')) {
        const partes = fecha.split('-');
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
    return fecha;
}

function padRight(str, len) {
    str = String(str || '');
    return str.length >= len ? str.substring(0, len) : str + ' '.repeat(len - str.length);
}

function padLeft(str, len) {
    str = String(str || '');
    return str.length >= len ? str.substring(0, len) : ' '.repeat(len - str.length) + str;
}

// ========== REPORTE TR5: DATOS LABORALES DEL TRABAJADOR ==========
function generarReporteTR5(trabajadores, ruc, razonSocial, fechaGeneracion) {
    let reporte = '';
    
    // Encabezado
    reporte += 'TR5: DATOS LABORALES DEL TRABAJADOR.\n\n';
    reporte += `NRO DE RUC: ${ruc}\n`;
    reporte += `NOMBRE, DENOMINACION O RAZON SOCIAL: ${razonSocial}\n`;
    reporte += `FECHA DE GENERACION: ${fechaGeneracion}\n\n`;
    
    // Línea separadora
    const linea = '='.repeat(180) + '\n';
    reporte += linea;
    
    // Encabezados de columna
    reporte += '     Documento de Identidad      |                  |                  |                  | Periodo Laboral |              |            |             |\n';
    reporte += '---------------------------------|                  |                  |                  |-----------------|              |            |             |\n';
    reporte += '    Tipo      |    Numero        | Apellido paterno | Apellido materno |    Nombres       | Fec. Inicio     | Tipo de Trab | Regimen    | Remuneracion|\n';
    reporte += linea;
    
    // Datos de trabajadores
    const trabActivos = trabajadores.filter(t => t.estado === 'Activo' && t.datosLaborales);
    
    if (trabActivos.length === 0) {
        reporte += 'No se encontraron trabajadores registrados.\n';
    } else {
        trabActivos.forEach(t => {
            const tipoDoc = padRight(t.tipoDoc || 'L.E / DNI', 13);
            const numDoc = padRight(t.numDoc || '', 16);
            const apPaterno = padRight(t.apellidoPaterno || (t.apellidos ? t.apellidos.split(' ')[0] : ''), 16);
            const apMaterno = padRight(t.apellidoMaterno || (t.apellidos ? t.apellidos.split(' ').slice(1).join(' ') : ''), 16);
            const nombres = padRight(t.nombres || '', 16);
            const fechaInicio = padRight(convertirFechaDisplay(t.datosLaborales?.fechaInicio) || '', 15);
            
            // Mapear tipo de trabajador
            let tipoTrab = 'EMPLEADO';
            if (t.datosLaborales?.tipoTrabajador === '19') tipoTrab = 'EJECUTIVO';
            else if (t.datosLaborales?.tipoTrabajador === '20') tipoTrab = 'OBRERO';
            tipoTrab = padRight(tipoTrab, 12);
            
            // Mapear régimen laboral
            let regimen = 'PRIVADO';
            if (t.datosLaborales?.regimenLaboralValue === '16') regimen = 'MICROEMP';
            else if (t.datosLaborales?.regimenLaboralValue === '17') regimen = 'PEQ.EMP';
            else if (t.datosLaborales?.regimenLaboralValue === '01') regimen = 'D.L.728';
            regimen = padRight(regimen, 10);
            
            const remuneracion = padLeft(t.datosLaborales?.remuneracion || '0.00', 11);
            
            reporte += `${tipoDoc}|${numDoc}|${apPaterno}|${apMaterno}|${nombres}|${fechaInicio}|${tipoTrab}|${regimen}|${remuneracion}|\n`;
        });
    }
    
    reporte += linea;
    reporte += `\nTotal de registros: ${trabActivos.length}\n`;
    reporte += '\n*** FIN DEL REPORTE ***\n';
    
    return reporte;
}

// ========== REPORTE TR6: DATOS DE SEGURIDAD SOCIAL Y ADICIONALES ==========
function generarReporteTR6(trabajadores, ruc, razonSocial, fechaGeneracion) {
    let reporte = '';
    
    // Encabezado
    reporte += 'TR6: DATOS DE SEGURIDAD SOCIAL Y ADICIONALES.\n\n';
    reporte += `NRO DE RUC: ${ruc}\n`;
    reporte += `NOMBRE, DENOMINACION O RAZON SOCIAL: ${razonSocial}\n`;
    reporte += `FECHA DE GENERACION: ${fechaGeneracion}\n\n`;
    
    // Línea separadora
    const linea = '='.repeat(180) + '\n';
    reporte += linea;
    
    // Encabezados de columna
    reporte += '     Documento de Identidad      |                  |                  |                  | Reg. Pensionario |  Reg. Salud  |   SCTR    |   CUSPP          |\n';
    reporte += '---------------------------------|                  |                  |                  |------------------|--------------|-----------|------------------|\n';
    reporte += '    Tipo      |    Numero        | Apellido paterno | Apellido materno |    Nombres       |                  |              |           |                  |\n';
    reporte += linea;
    
    // Datos de trabajadores
    const trabActivos = trabajadores.filter(t => t.estado === 'Activo' && t.seguridadSocial);
    
    if (trabActivos.length === 0) {
        reporte += 'No se encontraron trabajadores registrados.\n';
    } else {
        trabActivos.forEach(t => {
            const tipoDoc = padRight(t.tipoDoc || 'L.E / DNI', 13);
            const numDoc = padRight(t.numDoc || '', 16);
            const apPaterno = padRight(t.apellidoPaterno || (t.apellidos ? t.apellidos.split(' ')[0] : ''), 16);
            const apMaterno = padRight(t.apellidoMaterno || (t.apellidos ? t.apellidos.split(' ').slice(1).join(' ') : ''), 16);
            const nombres = padRight(t.nombres || '', 16);
            
            // Mapear régimen pensionario
            let regPens = 'ONP';
            const codPens = t.seguridadSocial?.regimenPensionarioValue;
            if (codPens === '21') regPens = 'AFP INTEGRA';
            else if (codPens === '22') regPens = 'AFP HORIZONTE';
            else if (codPens === '23') regPens = 'AFP PROFUTURO';
            else if (codPens === '24') regPens = 'AFP PRIMA';
            else if (codPens === '25') regPens = 'AFP HABITAT';
            else if (codPens === '02') regPens = 'ONP';
            regPens = padRight(regPens, 16);
            
            // Régimen de salud
            let regSalud = 'ESSALUD';
            if (t.seguridadSocial?.regimenSaludValue === 'SIS_MICROEMPRESA') regSalud = 'SIS';
            else if (t.seguridadSocial?.regimenSaludValue === 'ESSALUD_EPS') regSalud = 'ESSALUD+EPS';
            regSalud = padRight(regSalud, 12);
            
            const sctr = padRight(t.seguridadSocial?.aportaSCTR === 'SI' ? 'SI' : 'NO', 9);
            const cuspp = padRight(t.seguridadSocial?.cuspp || '-', 16);
            
            reporte += `${tipoDoc}|${numDoc}|${apPaterno}|${apMaterno}|${nombres}|${regPens}|${regSalud}|${sctr}|${cuspp}|\n`;
        });
    }
    
    reporte += linea;
    reporte += `\nTotal de registros: ${trabActivos.length}\n`;
    reporte += '\n*** FIN DEL REPORTE ***\n';
    
    return reporte;
}

// ========== REPORTE GENÉRICO ==========
function generarReporteGenerico(criterio, trabajadores, ruc, razonSocial, fechaGeneracion) {
    let reporte = '';
    
    reporte += `${criterio}: ${TIPOS_DESCARGA_TR[criterio]}\n\n`;
    reporte += `NRO DE RUC: ${ruc}\n`;
    reporte += `NOMBRE, DENOMINACION O RAZON SOCIAL: ${razonSocial}\n`;
    reporte += `FECHA DE GENERACION: ${fechaGeneracion}\n\n`;
    reporte += '='.repeat(80) + '\n';
    reporte += 'Este reporte se encuentra en desarrollo.\n';
    reporte += 'Total de registros encontrados: ' + trabajadores.length + '\n';
    reporte += '='.repeat(80) + '\n';
    
    return reporte;
}

function cancelarPedidoTR(ticket) {
    const pedido = pedidosDescargaTR.find(p => p.ticket === ticket);
    if (pedido) {
        pedido.estado = 'Cancelado';
        pedido.archivo = null;
        guardarPedidosDescargaTR();
        actualizarTablaPedidosTR();
    }
}

function actualizarPedidosTR() {
    actualizarTablaPedidosTR();
    mostrarModalConfirmacion('Tabla de pedidos actualizada correctamente.');
}

function guardarPedidosDescargaTR() {
    localStorage.setItem('pedidos_descarga_tr', JSON.stringify(pedidosDescargaTR));
}

function cargarPedidosDescargaTR() {
    try {
        const data = localStorage.getItem('pedidos_descarga_tr');
        if (data) {
            pedidosDescargaTR = JSON.parse(data);
            actualizarTablaPedidosTR();
        }
    } catch (e) {
        console.error('Error al cargar pedidos:', e);
    }
}

// ========== IMPRIMIR ==========
function imprimirResultado() {
    window.print();
}

// ========== SIDEBAR ==========
function toggleSubmenuTR(element) {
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

console.log('Módulo Consultas y Reportes T-Registro cargado');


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