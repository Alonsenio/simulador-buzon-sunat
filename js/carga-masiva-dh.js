/**
 * CARGA MASIVA DERECHOHABIENTES - JavaScript
 * Módulo de Carga Masiva de Derechohabientes
 * CORREGIDO: Guarda en sessionStorage con estructura compatible con derechohabientes.js
 */

// ========== VARIABLES GLOBALES ==========
let archivoActual = null;
let cargasRealizadas = [];
let paginaActual = 1;
let filasPorPagina = 10;
let pvsLoggedIn = false;
let pvsRucActual = '';
let pvsArchivoValidar = null;
let pvsArchivosValidar = [];
let pvsArchivoSeleccionadoIdx = null;
let pvsDirectorioDescarga = '';
let derechohabientesProcesados = [];
let cargaActualDetalle = null;

const VINCULOS_FAMILIARES = {
    '02': 'CONYUGE', '03': 'CONCUBINO(A)', '04': 'GESTANTE',
    '05': 'HIJO MENOR DE EDAD', '06': 'HIJO MAYOR INCAP. PERM.'
};

const MOTIVOS_BAJA = {
    '01': 'FALLECIMIENTO', '02': 'DIVORCIO O SEPARACIÓN', '03': 'MAYORÍA DE EDAD',
    '04': 'FIN DE UNIÓN DE HECHO', '05': 'OTROS'
};

// ========== CARGAR JSZIP ==========
(function cargarJSZip() {
    if (typeof JSZip === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
        script.onload = () => console.log('JSZip cargado');
        document.head.appendChild(script);
    }
})();

// ========== INICIALIZACION ==========
document.addEventListener('DOMContentLoaded', function () {
    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);
    cargarDatosUsuario();
    cargarHistorialCargas();
    // Modal del validador ya no se abre por defecto - solo cuando el usuario haga clic en "Abrir Validador"
});

// ========== UTILIDADES ==========
function actualizarFechaHora() {
    const ahora = new Date();
    const el = document.getElementById('fechaHora');
    if (el) el.textContent = ahora.toLocaleDateString('es-PE', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
}

function cargarDatosUsuario() {
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const el = document.getElementById('nombreUsuario');
    if (el) el.textContent = usuario.razonSocial || 'EMPRESA DEMO S.A.C.';
    const pvsRucInput = document.getElementById('pvsRuc');
    if (pvsRucInput && usuario.ruc) pvsRucInput.value = usuario.ruc;
}

function generarNumeroTicket() {
    const ahora = new Date();
    return ahora.getFullYear().toString() + String(ahora.getMonth() + 1).padStart(2, '0') +
           String(ahora.getDate()).padStart(2, '0') + (Math.floor(Math.random() * 9000) + 1000);
}

function formatearFechaHora(fecha) {
    return String(fecha.getDate()).padStart(2, '0') + '/' + 
           String(fecha.getMonth() + 1).padStart(2, '0') + '/' + 
           fecha.getFullYear() + ' ' + 
           String(fecha.getHours()).padStart(2, '0') + ':' + 
           String(fecha.getMinutes()).padStart(2, '0') + ':' + 
           String(fecha.getSeconds()).padStart(2, '0');
}

function generarHashSimulado() {
    const chars = '0123456789abcdef';
    let hash = '';
    for (let i = 0; i < 32; i++) hash += chars[Math.floor(Math.random() * chars.length)];
    return hash;
}

// ========== FUNCIONES DE ARCHIVO ==========
function archivoSeleccionado(input) {
    if (input.files && input.files[0]) {
        archivoActual = input.files[0];
        document.getElementById('nombreArchivoSeleccionado').textContent = archivoActual.name;
        if (archivoActual.size > 10 * 1024 * 1024) {
            alert('El archivo excede el tamaño máximo permitido de 10MB');
            archivoActual = null;
            document.getElementById('nombreArchivoSeleccionado').textContent = 'Ningún archivo seleccionado';
            input.value = '';
        }
    }
}

function cargarArchivo() {
    if (!archivoActual) { alert('Por favor, seleccione un archivo primero.'); return; }
    document.getElementById('modalProgreso').style.display = 'flex';
    let progreso = 0;
    const intervalo = setInterval(function () {
        progreso += Math.random() * 15;
        if (progreso >= 100) {
            progreso = 100;
            clearInterval(intervalo);
            setTimeout(function () {
                document.getElementById('modalProgreso').style.display = 'none';
                procesarArchivoCargado();
            }, 500);
        }
        document.getElementById('barraProgresoFill').style.width = progreso + '%';
        document.getElementById('textoProgreso').textContent = Math.round(progreso) + '%';
    }, 200);
}

async function procesarArchivoCargado() {
    const ahora = new Date();
    const ticket = generarNumeroTicket();
    let derechohabientes = [];
    
    if (archivoActual.name.endsWith('.zip')) {
        try { derechohabientes = await extraerDatosDeZip(archivoActual); }
        catch (error) { console.error('Error procesando ZIP:', error); }
    }
    
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const ruc = usuario.ruc || '20604321361';
    const fechaStr = ahora.getFullYear().toString() + String(ahora.getMonth() + 1).padStart(2, '0') + String(ahora.getDate()).padStart(2, '0');
    const horaStr = String(ahora.getHours()).padStart(2, '0') + String(ahora.getMinutes()).padStart(2, '0') + String(ahora.getSeconds()).padStart(2, '0');
    const nombreArchivoSunat = 'RD_' + ruc + '_SDI_' + generarHashSimulado() + '_' + fechaStr + '_' + horaStr + '.zip';

    const nuevaCarga = {
        ticket, nombreArchivo: archivoActual.name, nombreArchivoSunat, tamano: archivoActual.size, numArchivos: 1,
        fechaInicioCarga: formatearFechaHora(ahora), fechaFinCarga: formatearFechaHora(ahora),
        fechaInicioProceso: formatearFechaHora(new Date(ahora.getTime() + 1000)),
        fechaFinProceso: formatearFechaHora(new Date(ahora.getTime() + 3000)),
        estado: 'Terminado correctamente', detalle: 'Ver detalle', derechohabientes, ruc
    };

    cargasRealizadas.unshift(nuevaCarga);
    guardarHistorialCargas();
    
    // *** GUARDAR EN SESSIONSTORAGE CON ESTRUCTURA COMPATIBLE ***
    guardarDerechohabientesEnTRegistro(derechohabientes, ruc);
    
    actualizarInfoCarga(nuevaCarga);
    actualizarListaCargas();

    document.getElementById('estadoCargaPaquetes').textContent = 'Completo';
    document.getElementById('btnCancelarCarga').disabled = false;
    archivoActual = null;
    document.getElementById('nombreArchivoSeleccionado').textContent = 'Ningún archivo seleccionado';
    document.getElementById('inputArchivo').value = '';
    alert('Archivo cargado exitosamente.\nTicket: ' + ticket + '\nSe registraron ' + derechohabientes.length + ' derechohabientes en el T-Registro.\n\nPuede verificarlos en: Derechohabientes > Registro');
}

/**
 * Extraer datos de derechohabientes de un archivo ZIP
 */
async function extraerDatosDeZip(archivo) {
    const derechohabientes = [];
    try {
        const zip = await JSZip.loadAsync(archivo);
        
        for (const nombreArchivo of Object.keys(zip.files)) {
            const file = zip.files[nombreArchivo];
            if (file.dir) continue;
            
            const ext = nombreArchivo.split('.').pop().toLowerCase();
            const nombre = nombreArchivo.toLowerCase();
            
            if (ext === 'dha' || ext === 'dhb' || ext === 'txt') {
                const contenido = await file.async('string');
                const esAlta = ext === 'dha' || (!nombre.includes('baja') && ext !== 'dhb');
                
                contenido.trim().split('\n').forEach((linea, index) => {
                    const c = linea.trim().split('|');
                    if (c.length >= 4 && c[1]) {
                        const tipoDocTitular = c[0] || '01';
                        const tipoDocDH = c[2] || '01';
                        
                        if (esAlta && c.length >= 11) {
                            derechohabientes.push({
                                orden: derechohabientes.length + 1,
                                tipoTransaccion: 'ALTA',
                                numDocTitular: c[1],
                                tipoDocDH: tipoDocDH,
                                numDocDH: c[3],
                                fechaNacimiento: c[5] || '',
                                apellidoPaterno: (c[6] || '').toUpperCase(),
                                apellidoMaterno: (c[7] || '').toUpperCase(),
                                nombres: (c[8] || '').toUpperCase(),
                                sexoCodigo: c[9] || '1',
                                vinculoCodigo: c[10] || '05',
                                telefono: c[42] || '',
                                email: c[43] || '',
                                estado: 'Correcto'
                            });
                        } else if (!esAlta && c.length >= 12) {
                            derechohabientes.push({
                                orden: derechohabientes.length + 1,
                                tipoTransaccion: 'BAJA',
                                numDocTitular: c[1],
                                tipoDocDH: tipoDocDH,
                                numDocDH: c[3],
                                fechaNacimiento: c[5] || '',
                                apellidoPaterno: (c[6] || '').toUpperCase(),
                                apellidoMaterno: (c[7] || '').toUpperCase(),
                                nombres: (c[8] || '').toUpperCase(),
                                vinculoCodigo: c[9] || '05',
                                fechaBaja: c[10] || '',
                                motivoBaja: c[11] || '05',
                                estado: 'Correcto'
                            });
                        }
                    }
                });
            }
        }
    } catch (error) { console.error('Error extrayendo datos del ZIP:', error); }
    return derechohabientes;
}

/**
 * CORREGIDO: Guardar en sessionStorage con estructura compatible con derechohabientes.js
 * Usa clave 'derechohabientes' y estructura: titularNumDoc, tipoDoc, numDoc, apellidoPaterno, etc.
 */
function guardarDerechohabientesEnTRegistro(derechohabientes, ruc) {
    // Leer derechohabientes existentes del sessionStorage (igual que derechohabientes.js)
    let dhExistentes = JSON.parse(sessionStorage.getItem('derechohabientes') || '[]');
    let nuevosAgregados = 0;
    
    derechohabientes.forEach(dh => {
        if (dh.tipoTransaccion === 'ALTA') {
            // Verificar si ya existe
            const yaExiste = dhExistentes.find(d => 
                d.titularNumDoc === dh.numDocTitular && d.numDoc === dh.numDocDH
            );
            
            if (!yaExiste) {
                // Convertir tipo documento a texto
                let tipoDocTexto = 'L.E / DNI';
                if (dh.tipoDocDH === '04') tipoDocTexto = 'CARNET DE EXTRANJERIA';
                else if (dh.tipoDocDH === '07') tipoDocTexto = 'PASAPORTE';
                
                // Convertir sexo
                const sexoTexto = dh.sexoCodigo === '2' ? 'FEMENINO' : 'MASCULINO';
                
                // Convertir vínculo
                const vinculoTexto = VINCULOS_FAMILIARES[dh.vinculoCodigo] || 'HIJO MENOR DE EDAD';
                
                // Estructura EXACTA que espera derechohabientes.js
                dhExistentes.push({
                    id: Date.now() + Math.random(),
                    titularNumDoc: dh.numDocTitular,    // Campo clave para filtrar
                    tipoDoc: tipoDocTexto,
                    numDoc: dh.numDocDH,
                    apellidoPaterno: dh.apellidoPaterno,
                    apellidoMaterno: dh.apellidoMaterno,
                    nombres: dh.nombres,
                    fechaNac: dh.fechaNacimiento,
                    sexo: sexoTexto,
                    paisDoc: 'PERU',
                    vinculo: vinculoTexto,
                    vinculoValue: dh.vinculoCodigo,
                    docVinculo: 'ACTA DE NACIMIENTO',
                    docVinculoValue: '01',
                    numDocVinculo: '',
                    direccion: '',
                    telefono: dh.telefono || '',
                    codCiudad: '',
                    correo: dh.email || '',
                    situacion: 'Activo',
                    fechaRegistro: new Date().toLocaleDateString('es-PE'),
                    origen: 'CARGA_MASIVA'
                });
                nuevosAgregados++;
            }
        } else if (dh.tipoTransaccion === 'BAJA') {
            // Buscar y dar de baja
            const idx = dhExistentes.findIndex(d => 
                d.titularNumDoc === dh.numDocTitular && d.numDoc === dh.numDocDH
            );
            if (idx !== -1) {
                dhExistentes[idx].situacion = 'Baja';
                dhExistentes[idx].fechaBaja = dh.fechaBaja;
                dhExistentes[idx].motivoBaja = MOTIVOS_BAJA[dh.motivoBaja] || 'OTROS';
            }
        }
    });
    
    // Guardar en sessionStorage con la misma clave que usa derechohabientes.js
    sessionStorage.setItem('derechohabientes', JSON.stringify(dhExistentes));
    console.log('✅ Derechohabientes guardados en sessionStorage:', nuevosAgregados, 'nuevos');
}

// ========== INFO Y LISTA DE CARGAS ==========
function actualizarInfoCarga(carga) {
    document.getElementById('infoNumTicket').textContent = carga.ticket || '';
    document.getElementById('infoFechaInicio').textContent = carga.fechaInicioCarga || '';
    document.getElementById('infoFechaFin').textContent = carga.fechaFinCarga || '';
    document.getElementById('infoFechaInicioProceso').textContent = carga.fechaInicioProceso || '';
    document.getElementById('infoFechaFinProceso').textContent = carga.fechaFinProceso || '';
    document.getElementById('infoEstadoProceso').textContent = carga.estado || '';
    document.getElementById('infoNumArchivos').textContent = carga.numArchivos || 1;
    document.getElementById('infoDetalle').innerHTML = '<a href="#" class="link-ver-detalle" onclick="verDetalleCarga(\'' + carga.ticket + '\'); return false;">Ver detalle</a>';
}

function actualizarListaCargas() {
    const tbody = document.getElementById('tbodyListaCargas');
    tbody.innerHTML = '';
    
    const inicio = (paginaActual - 1) * filasPorPagina;
    const fin = Math.min(inicio + filasPorPagina, cargasRealizadas.length);
    
    for (let i = inicio; i < fin; i++) {
        const c = cargasRealizadas[i];
        const tr = document.createElement('tr');
        tr.innerHTML = '<td>' + c.fechaInicioCarga + '</td><td>' + c.ticket + '</td><td>' + (c.numArchivos || 1) + '</td><td>' + c.estado + '</td><td><a href="#" class="link-ver-detalle" onclick="verDetalleCarga(\'' + c.ticket + '\'); return false;">Ver detalle</a></td>';
        tbody.appendChild(tr);
    }
    
    const total = cargasRealizadas.length;
    document.getElementById('infoPaginacionLista').textContent = (total > 0 ? (inicio + 1) : 0) + ' - ' + fin + ' de ' + total + ' elementos';
    document.getElementById('paginaActualLista').textContent = paginaActual;
}

function verDetalleCarga(ticket) {
    const carga = cargasRealizadas.find(c => c.ticket === ticket);
    if (!carga) return;
    
    cargaActualDetalle = carga;
    document.querySelector('.carga-masiva-container').style.display = 'none';
    document.getElementById('vistaDetalleCarga').style.display = 'block';
    
    document.getElementById('detalleTicket').textContent = carga.ticket;
    document.getElementById('detalleFechaInicio').textContent = carga.fechaInicioCarga;
    document.getElementById('detalleFechaFin').textContent = carga.fechaFinCarga;
    document.getElementById('detalleFechaInicioProceso').textContent = carga.fechaInicioProceso;
    document.getElementById('detalleFechaFinProceso').textContent = carga.fechaFinProceso;
    document.getElementById('detalleEstado').textContent = carga.estado;
    document.getElementById('detalleNumArchivos').textContent = carga.numArchivos || 1;
    document.getElementById('detalleNombreArchivo').textContent = carga.nombreArchivo;
    
    const tbody = document.getElementById('tbodyCirDerechohabientes');
    tbody.innerHTML = '';
    
    if (carga.derechohabientes && carga.derechohabientes.length > 0) {
        carga.derechohabientes.forEach(dh => {
            const vinculoTexto = VINCULOS_FAMILIARES[dh.vinculoCodigo] || 'HIJO MENOR DE EDAD';
            const nombreCompleto = (dh.apellidoPaterno + ' ' + dh.apellidoMaterno + ', ' + dh.nombres).trim();
            const tr = document.createElement('tr');
            tr.innerHTML = '<td>' + dh.orden + '</td><td>DNI - ' + dh.numDocTitular + '</td><td>' + nombreCompleto + '<br><small>DNI - ' + dh.numDocDH + '</small></td><td>' + vinculoTexto + '</td><td>' + dh.estado + '</td><td><a href="#" class="link-cir" onclick="generarCIRIndividual(\'' + carga.ticket + '\', ' + dh.orden + '); return false;">Generar CIR</a></td>';
            tbody.appendChild(tr);
        });
    }
}

function retornarDeDetalle() {
    document.getElementById('vistaDetalleCarga').style.display = 'none';
    document.querySelector('.carga-masiva-container').style.display = 'block';
}

function generarCIRIndividual(ticket, orden) {
    const carga = cargasRealizadas.find(c => c.ticket === ticket);
    if (!carga) return;
    const dh = carga.derechohabientes.find(d => d.orden === orden);
    if (!dh) return;
    
    const vinculoTexto = VINCULOS_FAMILIARES[dh.vinculoCodigo] || 'HIJO MENOR DE EDAD';
    const sexoTexto = dh.sexoCodigo === '2' ? 'FEMENINO' : 'MASCULINO';
    
    const html = '<!DOCTYPE html><html><head><title>CIR - Derechohabiente</title><style>body{font-family:Arial;padding:20px;font-size:12px}.header{text-align:center;border-bottom:2px solid #0e2b6d;padding-bottom:15px;margin-bottom:20px}.header h1{color:#0e2b6d;font-size:16px;margin:0}.header h2{color:#333;font-size:14px;margin:5px 0}.seccion{margin-bottom:15px}.seccion h3{background:#e0e0e0;padding:5px 10px;margin:0 0 10px 0;font-size:12px}.fila{display:flex;margin-bottom:5px}.label{width:200px;font-weight:bold}.valor{flex:1}.footer{margin-top:30px;text-align:center;font-size:10px;color:#666}</style></head><body><div class="header"><h1>SUNAT - T-REGISTRO</h1><h2>CONSTANCIA DE INFORMACIÓN REGISTRADA - CIR</h2><h2>Registro de Derechohabientes</h2></div><div class="seccion"><h3>Datos de la Carga</h3><div class="fila"><span class="label">Número de Ticket:</span><span class="valor">' + carga.ticket + '</span></div><div class="fila"><span class="label">Archivo:</span><span class="valor">' + carga.nombreArchivo + '</span></div><div class="fila"><span class="label">Fecha de Carga:</span><span class="valor">' + carga.fechaInicioCarga + '</span></div></div><div class="seccion"><h3>Datos del Titular</h3><div class="fila"><span class="label">Tipo y N° de Documento:</span><span class="valor">L.E / DNI - ' + dh.numDocTitular + '</span></div></div><div class="seccion"><h3>Datos del Derechohabiente</h3><div class="fila"><span class="label">Tipo y N° de Documento:</span><span class="valor">L.E / DNI - ' + dh.numDocDH + '</span></div><div class="fila"><span class="label">Apellido Paterno:</span><span class="valor">' + dh.apellidoPaterno + '</span></div><div class="fila"><span class="label">Apellido Materno:</span><span class="valor">' + (dh.apellidoMaterno || '-') + '</span></div><div class="fila"><span class="label">Nombres:</span><span class="valor">' + dh.nombres + '</span></div><div class="fila"><span class="label">Fecha de Nacimiento:</span><span class="valor">' + dh.fechaNacimiento + '</span></div><div class="fila"><span class="label">Sexo:</span><span class="valor">' + sexoTexto + '</span></div><div class="fila"><span class="label">Vínculo Familiar:</span><span class="valor">' + vinculoTexto + '</span></div><div class="fila"><span class="label">Situación:</span><span class="valor">Activo</span></div></div><div class="footer"><p>Simulador SUNAT</p><p>Generado: ' + new Date().toLocaleString('es-PE') + '</p></div></body></html>';
    
    const ventana = window.open('', '_blank', 'width=800,height=600');
    ventana.document.write(html);
    ventana.document.close();
    ventana.print();
}

function solicitarProcesoCIR() {
    alert('Proceso de generación masiva de CIR iniciado.\nLas constancias se descargarán en un archivo ZIP.');
}

// ========== PAGINACION ==========
function cambiarFilasPagina() {
    filasPorPagina = parseInt(document.getElementById('selectFilasPagina').value);
    paginaActual = 1;
    actualizarListaCargas();
}

function paginaAnteriorLista() {
    if (paginaActual > 1) { paginaActual--; actualizarListaCargas(); }
}

function paginaSiguienteLista() {
    const totalPaginas = Math.ceil(cargasRealizadas.length / filasPorPagina);
    if (paginaActual < totalPaginas) { paginaActual++; actualizarListaCargas(); }
}

function mostrarUltimaCarga() {
    const checked = document.getElementById('chkMostrarUltima').checked;
    if (checked && cargasRealizadas.length > 0) actualizarInfoCarga(cargasRealizadas[0]);
}

function cancelarCarga() { alert('No hay carga en proceso para cancelar.'); }

// ========== PERSISTENCIA ==========
function guardarHistorialCargas() {
    try { localStorage.setItem('historial_cargas_dh', JSON.stringify(cargasRealizadas)); }
    catch (e) { console.error('Error guardando historial:', e); }
}

function cargarHistorialCargas() {
    try {
        const datos = localStorage.getItem('historial_cargas_dh');
        if (datos) { cargasRealizadas = JSON.parse(datos); actualizarListaCargas(); }
    } catch (e) { console.error('Error cargando historial:', e); }
}

// ========== NAVEGACION ==========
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

function volverMenuSOL() { window.location.href = 'menu-sol.php'; }
function cerrarSesion() { if (confirm('¿Está seguro que desea cerrar sesión?')) { sessionStorage.clear(); window.location.href = 'index.php'; } }

// ========== PVS VALIDADOR ==========
function abrirValidadorPVS() {
    document.getElementById('pvsModalOverlay').style.display = 'flex';
    document.getElementById('pvsLoginView').style.display = 'block';
    document.getElementById('pvsWelcomeView').style.display = 'none';
    document.getElementById('pvsValidationView').style.display = 'none';
    document.getElementById('pvsValidadorFullscreen').style.display = 'none';
    document.getElementById('pvsResultadosFullscreen').style.display = 'none';
    document.querySelector('.pvs-content').style.display = 'flex';
}

function cerrarValidadorPVS() { document.getElementById('pvsModalOverlay').style.display = 'none'; }
function minimizarPVS() { document.getElementById('pvsModalOverlay').style.display = 'none'; }

function toggleRemypeOptions() {
    const si = document.querySelector('input[name="pvsRemype"][value="SI"]').checked;
    document.getElementById('pvsRemypeOptions').style.display = si ? 'block' : 'none';
}

function ingresarPVS() {
    const ruc = document.getElementById('pvsRuc').value.trim();
    if (!ruc || ruc.length !== 11) { alert('Ingrese un RUC válido de 11 dígitos'); return; }
    pvsLoggedIn = true;
    pvsRucActual = ruc;
    const empleador = document.getElementById('pvsEmpleador');
    const empleadorTexto = empleador.options[empleador.selectedIndex].text;
    
    document.getElementById('pvsRucMostrar').textContent = ruc;
    document.getElementById('pvsEmpleadorTipo').textContent = empleadorTexto;
    document.getElementById('pvsLoginView').style.display = 'none';
    document.getElementById('pvsWelcomeView').style.display = 'block';
}

function cerrarSesionPVS() {
    pvsLoggedIn = false;
    pvsRucActual = '';
    pvsArchivosValidar = [];
    document.getElementById('pvsLoginView').style.display = 'block';
    document.getElementById('pvsWelcomeView').style.display = 'none';
    document.getElementById('pvsValidadorFullscreen').style.display = 'none';
    document.getElementById('pvsResultadosFullscreen').style.display = 'none';
    document.querySelector('.pvs-content').style.display = 'flex';
}

function seleccionarValidador() {
    if (!pvsLoggedIn) { alert('Debe ingresar primero'); return; }
    document.querySelector('.pvs-content').style.display = 'none';
    document.getElementById('pvsValidadorFullscreen').style.display = 'block';
    document.getElementById('pvsRucValidador').textContent = pvsRucActual;
    document.getElementById('pvsMenuText').innerHTML = '<span class="pvs-menu-regresar" onclick="regresarMenuPVS()"><i class="fas fa-arrow-left"></i> Regresar al Menú</span>&nbsp;&nbsp;&nbsp;Validar Archivos de Derechohabientes';
    actualizarTablaArchivosPVS();
}

function regresarMenuPVS() {
    document.getElementById('pvsValidadorFullscreen').style.display = 'none';
    document.getElementById('pvsResultadosFullscreen').style.display = 'none';
    document.querySelector('.pvs-content').style.display = 'flex';
    document.getElementById('pvsMenuText').textContent = 'Menú del Registro de Derechohabientes';
}

function volverMenuPVS() { regresarMenuPVS(); }

function abrirSelectorArchivos() { document.getElementById('pvsFileInput').click(); }

function agregarArchivosPVS(input) {
    if (!input.files || input.files.length === 0) return;
    for (let i = 0; i < input.files.length; i++) {
        const archivo = input.files[i];
        const ext = archivo.name.split('.').pop().toLowerCase();
        const nombre = archivo.name.toLowerCase();
        
        let estructura;
        if (ext === 'dha' || (!nombre.includes('baja') && ext === 'txt')) {
            estructura = { codigo: 'E13', nombre: 'Alta de Derechohabientes' };
        } else {
            estructura = { codigo: 'E24', nombre: 'Baja de Derechohabientes' };
        }
        
        pvsArchivosValidar.push({ archivo, nombre: archivo.name, estructura });
    }
    actualizarTablaArchivosPVS();
    input.value = '';
}

function actualizarTablaArchivosPVS() {
    const tbody = document.getElementById('pvsTablaArchivosBody');
    tbody.innerHTML = '';
    if (pvsArchivosValidar.length > 0) {
        const trParent = document.createElement('tr');
        trParent.innerHTML = '<td class="pvs-estructura-parent"><i class="fas fa-folder-open"></i> 1) Archivos para validación de Derechohabientes (' + pvsArchivosValidar.length + '/2)</td><td></td>';
        tbody.appendChild(trParent);
        pvsArchivosValidar.forEach((item, idx) => {
            const tr = document.createElement('tr');
            tr.dataset.index = idx;
            tr.onclick = function() { seleccionarFilaArchivo(idx); };
            tr.innerHTML = '<td class="pvs-estructura-child"><i class="fas fa-file-alt"></i> ' + item.estructura.codigo + ') ' + item.estructura.nombre + '</td><td>' + item.nombre + '</td>';
            tbody.appendChild(tr);
        });
    }
    document.getElementById('pvsTotalArchivos').textContent = pvsArchivosValidar.length;
}

function seleccionarFilaArchivo(idx) {
    document.querySelectorAll('#pvsTablaArchivosBody tr').forEach(f => f.classList.remove('selected'));
    const filas = document.querySelectorAll('#pvsTablaArchivosBody tr');
    if (filas[idx + 1]) filas[idx + 1].classList.add('selected');
    pvsArchivoSeleccionadoIdx = idx;
}

function removerArchivoSeleccionado() {
    if (pvsArchivoSeleccionadoIdx !== null && pvsArchivosValidar[pvsArchivoSeleccionadoIdx]) {
        pvsArchivosValidar.splice(pvsArchivoSeleccionadoIdx, 1);
        pvsArchivoSeleccionadoIdx = null;
        actualizarTablaArchivosPVS();
    } else { alert('Seleccione un archivo para remover'); }
}

function validarArchivosPVS() {
    if (pvsArchivosValidar.length === 0) { alert('No hay archivos para validar.'); return; }
    const btn = document.querySelector('.pvs-btn-validar-main');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Validando...';
    setTimeout(function() {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-check-circle"></i> Validar';
        mostrarResultadosValidacion();
    }, 1500);
}

function mostrarResultadosValidacion() {
    document.getElementById('pvsValidadorFullscreen').style.display = 'none';
    document.getElementById('pvsResultadosFullscreen').style.display = 'block';
    document.getElementById('pvsMenuText').innerHTML = '<span class="pvs-menu-regresar" onclick="regresarMenuPVS()"><i class="fas fa-arrow-left"></i> Regresar al Menú</span>&nbsp;&nbsp;&nbsp;Generar Archivos de Derechohabientes';
    document.getElementById('pvsRucResultados').textContent = pvsRucActual;
    const tbody = document.getElementById('pvsTablaResultadosBody');
    tbody.innerHTML = '';
    const trParent = document.createElement('tr');
    trParent.innerHTML = '<td class="pvs-estructura-parent"><i class="fas fa-folder-open"></i> 1) Archivos para validación de Derechohabientes (' + pvsArchivosValidar.length + '/2)</td><td class="pvs-estado-completo"><i class="fas fa-check"></i> Completo</td>';
    tbody.appendChild(trParent);
    pvsArchivosValidar.forEach(function(item) {
        const tr = document.createElement('tr');
        tr.innerHTML = '<td class="pvs-estructura-child"><i class="fas fa-file-alt"></i> ' + item.estructura.codigo + ') ' + item.estructura.nombre + '</td><td><span class="pvs-estado-sin-errores"><i class="fas fa-check"></i> Sin Errores</span> <a class="pvs-link-errores" onclick="verErrores(\'' + item.estructura.codigo + '\')">Ver errores</a></td>';
        tbody.appendChild(tr);
    });
    document.getElementById('pvsTotalArchivosRes').textContent = pvsArchivosValidar.length;
}

function verErrores(codigo) { alert('Archivo ' + codigo + ': Sin errores encontrados.'); }

function seleccionarDirectorio() {
    document.getElementById('pvsDialogDirectorioSeleccion').style.display = 'flex';
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const nombreUsuario = usuario.razonSocial ? usuario.razonSocial.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20) : 'Usuario';
    document.getElementById('pvsInputDirectorio').value = pvsDirectorioDescarga || 'C:\\Users\\' + nombreUsuario + '\\Downloads\\T-REGISTRO';
}

function confirmarDirectorio() {
    const dir = document.getElementById('pvsInputDirectorio').value.trim();
    if (dir) { pvsDirectorioDescarga = dir; document.getElementById('pvsDirectorioZip').value = dir; }
    document.getElementById('pvsDialogDirectorioSeleccion').style.display = 'none';
}

function cancelarSeleccionDirectorio() { document.getElementById('pvsDialogDirectorioSeleccion').style.display = 'none'; }
function cerrarDialogDirectorio() { document.getElementById('pvsDialogDirectorio').style.display = 'none'; }

function generarArchivoZIP() {
    if (pvsArchivosValidar.length === 0) { alert('No hay archivos para generar'); return; }
    if (typeof JSZip === 'undefined') { alert('Error: JSZip no cargado.'); return; }
    document.getElementById('pvsDialogGenerando').style.display = 'flex';
    let segundos = 0;
    const timer = setInterval(function() {
        segundos++;
        document.getElementById('pvsTiempoTranscurrido').textContent = '00:00:' + String(segundos).padStart(2, '0');
    }, 1000);
    generarZIPReal().then(function(blob) {
        clearInterval(timer);
        document.getElementById('pvsDialogGenerando').style.display = 'none';
        document.getElementById('pvsTiempoFinal').textContent = '00:00:' + String(segundos).padStart(2, '0');
        descargarZIPGenerado(blob);
        document.getElementById('pvsDialogGenerado').style.display = 'flex';
    }).catch(function(error) {
        clearInterval(timer);
        document.getElementById('pvsDialogGenerando').style.display = 'none';
        alert('Error al generar el archivo ZIP: ' + error.message);
    });
}

async function generarZIPReal() {
    const zip = new JSZip();
    const ahora = new Date();
    const fechaStr = ahora.getFullYear().toString() + String(ahora.getMonth() + 1).padStart(2, '0') + String(ahora.getDate()).padStart(2, '0');
    const horaStr = String(ahora.getHours()).padStart(2, '0') + String(ahora.getMinutes()).padStart(2, '0') + String(ahora.getSeconds()).padStart(2, '0');
    const carpetaNombre = 'RD_' + pvsRucActual + '_' + fechaStr + '_' + horaStr;
    const carpeta = zip.folder(carpetaNombre);
    for (let i = 0; i < pvsArchivosValidar.length; i++) {
        const item = pvsArchivosValidar[i];
        const contenido = await leerArchivoComoTexto(item.archivo);
        const ext = item.archivo.name.split('.').pop().toLowerCase();
        carpeta.file('RD_' + pvsRucActual + '.' + ext, contenido);
    }
    carpeta.file('CONTROL.txt', generarArchivoControl());
    return await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
}

function leerArchivoComoTexto(archivo) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target.result);
        reader.onerror = () => reject(new Error('Error al leer: ' + archivo.name));
        reader.readAsText(archivo);
    });
}

function generarArchivoControl() {
    let c = '===========================================\nARCHIVO DE CONTROL - PVS T-REGISTRO\nDERECHOHABIENTES\n===========================================\n\n';
    c += 'RUC Empleador: ' + pvsRucActual + '\nFecha: ' + formatearFechaHora(new Date()) + '\nTotal archivos: ' + pvsArchivosValidar.length + '\n\n';
    pvsArchivosValidar.forEach((item, idx) => {
        c += (idx + 1) + '. ' + item.nombre + ' - ' + item.estructura.codigo + '\n';
    });
    return c;
}

function descargarZIPGenerado(blob) {
    const ahora = new Date();
    const fechaStr = ahora.getFullYear().toString() + String(ahora.getMonth() + 1).padStart(2, '0') + String(ahora.getDate()).padStart(2, '0');
    const horaStr = String(ahora.getHours()).padStart(2, '0') + String(ahora.getMinutes()).padStart(2, '0');
    const nombreZip = 'RD_' + pvsRucActual + '_' + fechaStr + '_' + horaStr + '.zip';
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nombreZip;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function cerrarDialogGenerado() { document.getElementById('pvsDialogGenerado').style.display = 'none'; }
function descargarReporteErrores() { alert('No se encontraron errores en los archivos validados.'); }

// Funciones legacy
function pvsArchivoSeleccionado(input) { agregarArchivosPVS(input); }
function validarArchivoPVS() { validarArchivosPVS(); }
function generarArchivoPVS() { generarArchivoZIP(); }

console.log('✅ Módulo Carga Masiva Derechohabientes cargado');
console.log('✅ CORREGIDO: Guarda en sessionStorage con clave "derechohabientes"');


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