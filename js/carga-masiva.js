/**
 * CARGA MASIVA - JavaScript
 * Módulo de Carga Masiva de Prestadores de Servicios
 * CORREGIDO: Mapeo completo compatible con t-registro.js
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
let prestadoresProcesados = [];
let cargaActualDetalle = null;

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

/**
 * Convertir fecha de dd/mm/yyyy a yyyy-mm-dd (formato input date)
 */
function convertirFechaParaInput(fecha) {
    if (!fecha) return '';
    if (fecha.includes('-') && fecha.length === 10) return fecha;
    if (fecha.includes('/')) {
        const partes = fecha.split('/');
        if (partes.length === 3) {
            return partes[2] + '-' + partes[1].padStart(2, '0') + '-' + partes[0].padStart(2, '0');
        }
    }
    return fecha;
}

/**
 * Extraer año de una fecha (dd/mm/yyyy o yyyy)
 */
function extraerAnio(fecha) {
    if (!fecha) return '';
    if (fecha.includes('/')) {
        const partes = fecha.split('/');
        return partes[2] || '';
    }
    if (fecha.length === 4) return fecha;
    return '';
}

// ========== FUNCIONES DE ARCHIVO ==========
function archivoSeleccionado(input) {
    if (input.files && input.files[0]) {
        archivoActual = input.files[0];
        document.getElementById('nombreArchivoSeleccionado').textContent = archivoActual.name;
        if (archivoActual.size > 10 * 1024 * 1024) {
            alert('El archivo excede el tamano maximo permitido de 10MB');
            archivoActual = null;
            document.getElementById('nombreArchivoSeleccionado').textContent = 'Ningun archivo seleccionado';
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
    let prestadores = [];
    
    if (archivoActual.name.endsWith('.zip')) {
        try { prestadores = await extraerDatosDeZip(archivoActual); }
        catch (error) { console.error('Error procesando ZIP:', error); }
    }
    
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const ruc = usuario.ruc || '20604321361';
    const fechaStr = ahora.getFullYear().toString() + String(ahora.getMonth() + 1).padStart(2, '0') + String(ahora.getDate()).padStart(2, '0');
    const horaStr = String(ahora.getHours()).padStart(2, '0') + String(ahora.getMinutes()).padStart(2, '0') + String(ahora.getSeconds()).padStart(2, '0');
    const nombreArchivoSunat = 'RP_' + ruc + '_SDI_' + generarHashSimulado() + '_' + fechaStr + '_' + horaStr + '.zip';

    const nuevaCarga = {
        ticket, nombreArchivo: archivoActual.name, nombreArchivoSunat, tamano: archivoActual.size, numArchivos: 1,
        fechaInicioCarga: formatearFechaHora(ahora), fechaFinCarga: formatearFechaHora(ahora),
        fechaInicioProceso: formatearFechaHora(new Date(ahora.getTime() + 1000)),
        fechaFinProceso: formatearFechaHora(new Date(ahora.getTime() + 3000)),
        estado: 'Terminado correctamente', detalle: 'Ver detalle', prestadores, ruc
    };

    cargasRealizadas.unshift(nuevaCarga);
    guardarHistorialCargas();
    guardarPrestadoresEnTRegistro(prestadores, ruc);
    actualizarInfoCarga(nuevaCarga);
    actualizarListaCargas();

    document.getElementById('estadoCargaPaquetes').textContent = 'Completo';
    document.getElementById('btnCancelarCarga').disabled = false;
    archivoActual = null;
    document.getElementById('nombreArchivoSeleccionado').textContent = 'Ningun archivo seleccionado';
    document.getElementById('inputArchivo').value = '';
    alert('Archivo cargado exitosamente.\nTicket: ' + ticket + '\nSe registraron ' + prestadores.length + ' prestadores en el T-Registro.');
}

/**
 * Extraer datos de prestadores de un archivo ZIP
 */
async function extraerDatosDeZip(archivo) {
    const prestadores = [];
    try {
        const zip = await JSZip.loadAsync(archivo);
        let contenidoIde = null, contenidoTra = null, contenidoPer = null, contenidoEst = null, contenidoEdu = null;
        
        for (const nombreArchivo of Object.keys(zip.files)) {
            const file = zip.files[nombreArchivo];
            if (file.dir) continue;
            const ext = nombreArchivo.split('.').pop().toLowerCase();
            if (ext === 'ide') contenidoIde = await file.async('string');
            else if (ext === 'tra') contenidoTra = await file.async('string');
            else if (ext === 'per') contenidoPer = await file.async('string');
            else if (ext === 'est') contenidoEst = await file.async('string');
            else if (ext === 'edu') contenidoEdu = await file.async('string');
        }
        
        // Procesar .ide (DATOS PERSONALES)
        // Estructura SUNAT: TipoDoc|NumDoc|Pais|FechaNac|ApPaterno|ApMaterno|Nombres|Sexo|Nacionalidad|CodLD|Telefono|Email|TipoVia|NombreVia|NumVia|Departamento|Interior|Manzana|Lote|Km|Block|Etapa|TipoZona|NombreZona|Referencia|Ubigeo|...
        if (contenidoIde) {
            contenidoIde.trim().split('\n').forEach((linea, index) => {
                const c = linea.trim().split('|');
                if (c.length >= 7 && c[1]) {
                    const tipoDoc = c[0] || '01';
                    prestadores.push({
                        orden: index + 1,
                        tipoDoc: tipoDoc,
                        tipoDocTexto: tipoDoc === '04' ? 'C.E' : tipoDoc === '07' ? 'PAS' : 'L.E / DNI',
                        numDoc: c[1],
                        paisEmisor: c[2] || '604',
                        fechaNacimiento: c[3] || '',
                        apellidoPaterno: (c[4] || '').toUpperCase().trim(),
                        apellidoMaterno: (c[5] || '').toUpperCase().trim(),
                        nombres: (c[6] || '').toUpperCase().trim(),
                        nombreCompleto: ((c[4] || '') + ' ' + (c[5] || '') + ' ' + (c[6] || '')).toUpperCase().trim(),
                        sexo: c[7] === '2' ? 'Femenino' : 'Masculino',
                        sexoCodigo: c[7] || '1',
                        nacionalidad: c[8] || '',
                        codLD: c[9] || '',
                        telefono: c[10] || '',
                        email: c[11] || '',
                        tipoVia: c[12] || '',
                        nombreVia: c[13] || '',
                        numVia: c[14] || '',
                        departamento: c[15] || '',
                        interior: c[16] || '',
                        manzana: c[17] || '',
                        lote: c[18] || '',
                        km: c[19] || '',
                        block: c[20] || '',
                        etapa: c[21] || '',
                        tipoZona: c[22] || '',
                        nombreZona: c[23] || '',
                        referencia: c[24] || '',
                        ubigeo: c[25] || '',
                        categoria: 'TRA',
                        estado: 'Correcto'
                    });
                }
            });
        }
        
        // Procesar .tra (DATOS LABORALES)
        // Estructura: TipoDoc|NumDoc|Pais|RegimenLaboral|CatOcupacional|CodOcupacion|EsSalud|CUSPP|SitEspecial|TipoContrato|JornadaMax|JornadaAtipica|HorarioNocturno|Sindicalizado|Discapacidad|Remuneracion|TipoPago|Periodicidad|NroEntidadBancaria|CuentaBancaria|TipoPagoMasivo|AportaSCTR|RegimenSalud|
        if (contenidoTra) {
            contenidoTra.trim().split('\n').forEach(linea => {
                const c = linea.trim().split('|');
                if (c.length >= 7 && c[1]) {
                    const p = prestadores.find(x => x.numDoc === c[1]);
                    if (p) {
                        p.regimenLaboral = c[3] || '';
                        p.categoriaOcupacional = c[4] || '';
                        p.codigoOcupacion = c[5] || '';
                        p.essalud = c[6] || '0';
                        p.cuspp = c[7] || '';
                        p.situacionEspecial = c[8] || '';
                        p.tipoContrato = c[9] || '';
                        p.jornadaMaxima = c[10] || '1';
                        p.jornadaAtipica = c[11] || '0';
                        p.horarioNocturno = c[12] || '0';
                        p.sindicalizado = c[13] || '0';
                        p.discapacidad = c[14] || '0';
                        p.remuneracion = c[15] || '';
                        p.tipoPago = c[16] || '1';
                        p.periodicidad = c[17] || '01';
                        p.nroEntidadBancaria = c[18] || '';
                        p.cuentaBancaria = c[19] || '';
                        p.tipoPagoMasivo = c[20] || '';
                        p.aportaSCTR = c[21] || '0';
                        p.regimenSalud = c[22] || '';
                    }
                }
            });
        }
        
        // Procesar .per (PERIODOS)
        // Estructura: TipoDoc|NumDoc|Pais|TipoPeriodo|NroPeriodo|FechaInicio|FechaFin|RegimenPensionario|CodAFP|
        if (contenidoPer) {
            contenidoPer.trim().split('\n').forEach(linea => {
                const c = linea.trim().split('|');
                if (c.length >= 6 && c[1]) {
                    const p = prestadores.find(x => x.numDoc === c[1]);
                    if (p) {
                        // Solo tomamos el periodo laboral (tipo 1, nro 1)
                        const tipoPeriodo = c[3] || '';
                        const nroPeriodo = c[4] || '';
                        if (tipoPeriodo === '1' && nroPeriodo === '1') {
                            p.fechaInicio = c[5] || '';
                            p.fechaFin = c[6] || '';
                        }
                        // Periodo pensionario (tipo 1, nro 2)
                        if (tipoPeriodo === '1' && nroPeriodo === '2') {
                            p.regimenPensionario = c[7] || '';
                            p.codAFP = c[8] || '';
                        }
                    }
                }
            });
        }
        
        // Procesar .est (ESTABLECIMIENTOS)
        // Estructura: TipoDoc|NumDoc|Pais|RucEstablecimiento|CodigoEstablecimiento|
        if (contenidoEst) {
            contenidoEst.trim().split('\n').forEach(linea => {
                const c = linea.trim().split('|');
                if (c.length >= 5 && c[1]) {
                    const p = prestadores.find(x => x.numDoc === c[1]);
                    if (p) {
                        p.rucEstablecimiento = c[3] || '';
                        p.codigoEstablecimiento = c[4] || '0000';
                    }
                }
            });
        }
        
        // Procesar .edu (EDUCACION)
        // Estructura: TipoDoc|NumDoc|Pais|SituacionEducativa|TipoInstitucion|CodInstitucion|CodCarrera|AnioEgreso|
        if (contenidoEdu) {
            contenidoEdu.trim().split('\n').forEach(linea => {
                const c = linea.trim().split('|');
                if (c.length >= 8 && c[1]) {
                    const p = prestadores.find(x => x.numDoc === c[1]);
                    if (p) {
                        p.situacionEducativa = c[3] || '';
                        p.tipoInstitucion = c[4] || '';
                        p.codigoInstitucion = c[5] || '';
                        p.codigoCarrera = c[6] || '';
                        p.anioEgreso = c[7] || '';
                    }
                }
            });
        }
    } catch (error) { console.error('Error extrayendo datos del ZIP:', error); }
    return prestadores;
}

/**
 * Mapear codigo T9 a texto de situacion educativa
 */
function mapearSituacionEducativa(codigo) {
    const situaciones = {
        '01': 'SIN EDUCACION FORMAL',
        '02': 'EDUCACION ESPECIAL INCOMPLETA',
        '03': 'EDUCACION ESPECIAL COMPLETA',
        '04': 'EDUCACION PRIMARIA INCOMPLETA',
        '05': 'EDUCACION PRIMARIA COMPLETA',
        '06': 'EDUCACION SECUNDARIA INCOMPLETA',
        '07': 'EDUCACION SECUNDARIA COMPLETA',
        '08': 'EDUCACION TECNICA INCOMPLETA (2)',
        '09': 'EDUCACION TECNICA COMPLETA (2)',
        '10': 'EDUCACION SUPERIOR (INSTITUTO SUPERIOR, ETC) INCOMPLETA (3)',
        '11': 'EDUCACION SUPERIOR (INSTITUTO SUPERIOR, ETC) COMPLETA  (3)',
        '12': 'EDUCACION UNIVERSITARIA INCOMPLETA  (4)',
        '13': 'EDUCACION UNIVERSITARIA COMPLETA (4)',
        '14': 'GRADO DE BACHILLER',
        '15': 'TITULADO',
        '16': 'ESTUDIOS DE MAESTRIA INCOMPLETA',
        '17': 'ESTUDIOS DE MAESTRIA COMPLETA',
        '18': 'GRADO DE MAESTRIA',
        '19': 'ESTUDIOS DE DOCTORADO INCOMPLETO',
        '20': 'ESTUDIOS DE DOCTORADO COMPLETO',
        '21': 'GRADO DE DOCTOR'
    };
    return situaciones[codigo] || '';
}

/**
 * Determinar tipo de institucion segun nivel educativo
 */
function determinarTipoInstitucion(nivelEducativo) {
    const nivel = nivelEducativo || '';
    // Universitario
    if (['12', '13', '14', '15', '16', '17', '18', '19', '20', '21'].includes(nivel)) {
        return { codigo: '01', texto: 'UNIVERSIDAD' };
    }
    // Instituto Superior
    if (['10', '11'].includes(nivel)) {
        return { codigo: '02', texto: 'INSTITUTO SUPERIOR TECNOLOGICO' };
    }
    // Tecnico
    if (['08', '09'].includes(nivel)) {
        return { codigo: '03', texto: 'CENTRO DE EDUCACION TECNICO PRODUCTIVA - CETPRO' };
    }
    // Secundaria/Primaria
    return { codigo: '04', texto: 'INSTITUCION EDUCATIVA' };
}

/**
 * Mapear código de tipo de institución a texto
 * Códigos del archivo .edu campo tipoInstitucion
 */
function mapearTipoInstitucionCodigo(codigo) {
    const tipos = {
        '1': 'UNIVERSIDAD',
        '01': 'UNIVERSIDAD',
        '2': 'INSTITUTO SUPERIOR TECNOLOGICO',
        '02': 'INSTITUTO SUPERIOR TECNOLOGICO',
        '3': 'CENTRO DE EDUCACION TECNICO PRODUCTIVA - CETPRO',
        '03': 'CENTRO DE EDUCACION TECNICO PRODUCTIVA - CETPRO',
        '4': 'INSTITUCION EDUCATIVA',
        '04': 'INSTITUCION EDUCATIVA',
        '5': 'ESCUELA DE POSGRADO',
        '05': 'ESCUELA DE POSGRADO'
    };
    return tipos[codigo] || 'UNIVERSIDAD';
}

/**
 * Mapear categoria ocupacional segun tipo de trabajador
 * Codigos: 1=EJECUTIVO, 2=EMPLEADO, 3=OBRERO
 */
function mapearCategoriaOcupacional(tipoTrabajador) {
    const tipo = tipoTrabajador || '21';
    if (tipo === '19') return { codigo: '1', texto: 'EJECUTIVO' };
    if (tipo === '20' || tipo === '27') return { codigo: '3', texto: 'OBRERO' };
    return { codigo: '2', texto: 'EMPLEADO' };
}

/**
 * FUNCION CORREGIDA: Guardar prestadores en localStorage para T-Registro
 * Usa las propiedades EXACTAS que espera t-registro.js
 * MAPEO CORRECTO de todos los campos de los archivos .ide, .tra, .per, .est, .edu
 * AHORA GUARDA POR RUC para sincronizar con PLAME
 */
function guardarPrestadoresEnTRegistro(prestadores, ruc) {
    // Usar clave con RUC para sincronización
    var claveStorage = 'trabajadores_tregistro_' + ruc;
    let trabajadores = JSON.parse(localStorage.getItem(claveStorage) || '[]');
    let nuevosAgregados = 0;
    
    prestadores.forEach(p => {
        if (!trabajadores.find(t => t.numDoc === p.numDoc)) {
            // Determinar tipo de documento texto
            let tipoDocTexto = 'L.E / DNI';
            if (p.tipoDoc === '04') tipoDocTexto = 'C.E';
            else if (p.tipoDoc === '07') tipoDocTexto = 'PASAPORTE';
            
            // Fecha de inicio en formato input (yyyy-mm-dd)
            const fechaInicioInput = convertirFechaParaInput(p.fechaInicio);
            
            // ===== CONSTRUIR DIRECCION COMPLETA =====
            let direccionCompleta = '';
            const tipoViaTexto = mapearTipoVia(p.tipoVia);
            if (tipoViaTexto && p.nombreVia) {
                direccionCompleta = tipoViaTexto + ' ' + p.nombreVia;
            }
            if (p.numVia) direccionCompleta += ' ' + p.numVia;
            if (p.manzana) direccionCompleta += ' MZ ' + p.manzana;
            if (p.lote) direccionCompleta += ' LT ' + p.lote;
            if (p.interior) direccionCompleta += ' INT ' + p.interior;
            if (p.nombreZona) direccionCompleta += ' - ' + p.nombreZona;
            
            // ===== MAPEAR TIPO DE PAGO =====
            // Según SUNAT: 1=DEPOSITO EN CUENTA, 2=EFECTIVO, 3=CHEQUE
            let tipoPagoTexto = 'EFECTIVO';
            if (p.tipoPago === '1') tipoPagoTexto = 'DEPOSITO';
            else if (p.tipoPago === '2') tipoPagoTexto = 'EFECTIVO';
            else if (p.tipoPago === '3') tipoPagoTexto = 'CHEQUE';
            
            // ===== MAPEAR PERIODICIDAD =====
            // Según SUNAT: 1=MENSUAL, 2=QUINCENAL, 3=SEMANAL, 4=DIARIO
            let periodicidadTexto = 'MENSUAL';
            if (p.periodicidad === '1') periodicidadTexto = 'MENSUAL';
            else if (p.periodicidad === '2') periodicidadTexto = 'QUINCENAL';
            else if (p.periodicidad === '3') periodicidadTexto = 'SEMANAL';
            else if (p.periodicidad === '4') periodicidadTexto = 'DIARIO';
            
            // ===== MAPEAR TIPO DE TRABAJADOR (T8) =====
            // El archivo .tra posición 4 contiene el tipo de trabajador según T8
            // 21=EMPLEADO, 20=OBRERO, 19=EJECUTIVO, 15=TITULADO (no válido para T8)
            let tipoTrabajadorValue = p.categoriaOcupacional || '21';
            // Si el valor no es válido para T8, usar EMPLEADO por defecto
            const tiposT8Validos = ['19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '36', '37', '38', '39', '48', '56', '64', '65', '66', '67', '71', '73', '76', '77', '82', '83', '84', '85', '86', '87', '88', '89', '90', '91'];
            if (!tiposT8Validos.includes(tipoTrabajadorValue)) {
                tipoTrabajadorValue = '21'; // EMPLEADO por defecto
            }
            
            // ===== MAPEAR CATEGORIA OCUPACIONAL =====
            // Categoría: 1=EJECUTIVO, 2=EMPLEADO, 3=OBRERO
            let categoriaOcupTexto = 'EMPLEADO';
            let categoriaOcupValue = '2';
            if (tipoTrabajadorValue === '19') {
                categoriaOcupTexto = 'EJECUTIVO';
                categoriaOcupValue = '1';
            } else if (tipoTrabajadorValue === '20' || tipoTrabajadorValue === '27') {
                categoriaOcupTexto = 'OBRERO';
                categoriaOcupValue = '3';
            } else {
                categoriaOcupTexto = 'EMPLEADO';
                categoriaOcupValue = '2';
            }
            
            // ===== BANCO Y CUENTA =====
            // Solo si nroEntidadBancaria > 0 y hay cuenta
            let bancoValue = '';
            let numeroCuenta = '';
            if (p.nroEntidadBancaria && p.nroEntidadBancaria !== '0' && p.nroEntidadBancaria !== '') {
                bancoValue = p.nroEntidadBancaria;
                numeroCuenta = p.cuentaBancaria || '';
            }
            
            // ===== DETERMINAR TIPO DE INSTITUCION =====
            const tipoInst = determinarTipoInstitucion(p.situacionEducativa);
            
            // ===== MAPEAR RÉGIMEN DE SALUD =====
            let regimenSaludValue = 'ESSALUD_REGULAR';
            if (p.regimenLaboral === '16') {
                regimenSaludValue = 'SIS_MICROEMPRESA';
            }
            
            // ===== BUSCAR NOMBRE DE OCUPACION EN CATALOGO =====
            let nombreOcupacion = '';
            if (p.codigoOcupacion && typeof buscarOcupacionPorCodigo === 'function') {
                nombreOcupacion = buscarOcupacionPorCodigo(p.codigoOcupacion);
            }
            
            // ===== BUSCAR NOMBRE DE CARRERA E INSTITUCION =====
            let nombreCarrera = '';
            let nombreInstitucion = '';
            if (p.codigoInstitucion) {
                nombreInstitucion = buscarInstitucionPorCodigo(p.codigoInstitucion);
            }
            if (p.codigoCarrera) {
                nombreCarrera = buscarCarreraPorCodigo(p.codigoCarrera, p.codigoInstitucion);
            }
            
            trabajadores.push({
                // ===== CAMPOS PARA LA TABLA DE LISTA =====
                categoria: 'TRA',
                tipoDoc: tipoDocTexto,
                numDoc: p.numDoc,
                apellidos: (p.apellidoPaterno + ' ' + p.apellidoMaterno).trim(),
                nombres: p.nombres,
                fechaNac: p.fechaNacimiento,
                sexo: p.sexo,
                estado: 'Activo',
                
                // ===== CAMPOS PARA DATOS DE IDENTIFICACION =====
                apellidoPaterno: p.apellidoPaterno,
                apellidoMaterno: p.apellidoMaterno,
                paisEmisor: 'PERU',
                estadoCivil: 'SOLTERO',
                nacionalidad: 'PERU',
                direccion: direccionCompleta,
                correo: p.email || '',
                codigoTelefono: '051',
                numeroTelefono: p.telefono || '',
                
                // ===== DATOS DE DIRECCION DETALLADOS =====
                tipoVia: p.tipoVia || '',
                tipoViaTexto: tipoViaTexto,
                nombreVia: p.nombreVia || '',
                numVia: p.numVia || '',
                manzana: p.manzana || '',
                lote: p.lote || '',
                interior: p.interior || '',
                tipoZona: p.tipoZona || '',
                nombreZona: p.nombreZona || '',
                ubigeo: p.ubigeo || '',
                
                // ===== DATOS LABORALES =====
                datosLaborales: {
                    tipoTrabajador: tipoTrabajadorValue,
                    tipoTrabajadorValue: tipoTrabajadorValue,
                    fechaInicioTipo: fechaInicioInput,
                    fechaFinTipo: '',
                    regimenLaboralValue: p.regimenLaboral || '',
                    categoriaOcupacional: categoriaOcupTexto,
                    categoriaOcupacionalValue: categoriaOcupValue,
                    codigoOcupacion: p.codigoOcupacion || '',
                    ocupacion: nombreOcupacion,
                    tipoContratoValue: p.tipoContrato || '',
                    tipoPago: tipoPagoTexto,
                    tipoPagoValue: tipoPagoTexto,
                    periodicidad: periodicidadTexto,
                    periodicidadValue: periodicidadTexto,
                    bancoValue: bancoValue,
                    numeroCuenta: numeroCuenta,
                    fechaInicio: fechaInicioInput,
                    fechaFin: p.fechaFin ? convertirFechaParaInput(p.fechaFin) : '',
                    remuneracion: p.remuneracion || '',
                    // Establecimiento
                    establecimiento: p.rucEstablecimiento || '',
                    establecimientoValue: p.rucEstablecimiento || '',
                    codigoEstablecimiento: p.codigoEstablecimiento || '0000',
                    // Jornada
                    jornadaMaxima: p.jornadaMaxima === '1' ? 'SI' : 'NO',
                    jornadaAtipica: p.jornadaAtipica === '1' ? 'SI' : 'NO',
                    horarioNocturno: p.horarioNocturno === '1' ? 'SI' : 'NO',
                    discapacidad: p.discapacidad === '1' ? 'SI' : 'NO',
                    sindicalizado: p.sindicalizado === '1' ? 'SI' : 'NO',
                    situacionEspecialValue: p.situacionEspecial || '',
                    situacion: 'ACTIVO'
                },
                
                // ===== SEGURIDAD SOCIAL =====
                seguridadSocial: {
                    regimenSaludValue: regimenSaludValue,
                    fechaInicioSalud: fechaInicioInput,
                    fechaFinSalud: '',
                    regimenPensionarioValue: p.regimenPensionario || '',
                    cuspp: p.cuspp || '',
                    codAFP: p.codAFP || '',
                    fechaInicioPension: fechaInicioInput,
                    fechaFinPension: '',
                    aportaSCTR: p.aportaSCTR === '1' ? 'SI' : 'NO',
                    coberturaPension: '',
                    coberturaSalud: '',
                    fechaInicioCobertura: '',
                    fechaFinCobertura: ''
                },
                
                // ===== SITUACION EDUCATIVA =====
                situacionEducativaValue: p.situacionEducativa || '',
                situacionEducativa: mapearSituacionEducativa(p.situacionEducativa),
                
                // ===== ESTUDIOS (array para la tabla) =====
                // MEJORADO: Usar mapearTipoInstitucionCodigo para obtener el texto correcto
                estudios: p.situacionEducativa ? [{
                    id: Date.now() + Math.random(),
                    estudioPeru: 'SI',
                    tipoInstitucion: p.tipoInstitucion ? mapearTipoInstitucionCodigo(p.tipoInstitucion) : tipoInst.texto,
                    tipoInstitucionValue: p.tipoInstitucion || tipoInst.codigo,
                    regimen: 'PRIVADO',
                    codigoInstitucion: p.codigoInstitucion || '',
                    nombreInstitucion: nombreInstitucion,
                    codigoCarrera: p.codigoCarrera || '',
                    carrera: nombreCarrera,
                    anioEgreso: p.anioEgreso || ''
                }] : [],
                
                // ===== METADATOS =====
                id: Date.now() + Math.random(),
                fechaRegistro: new Date().toISOString(),
                origen: 'CARGA_MASIVA',
                rucEmpleador: ruc
            });
            nuevosAgregados++;
        }
    });
    
    localStorage.setItem(claveStorage, JSON.stringify(trabajadores));
    console.log('Prestadores guardados en T-Registro para RUC ' + ruc + ':', nuevosAgregados, 'nuevos de', prestadores.length);
}

/**
 * Mapear código de tipo de vía a texto
 * Según Tabla 22 de SUNAT
 */
function mapearTipoVia(codigo) {
    const tipos = {
        '01': 'ALAMEDA',
        '02': 'AVENIDA',
        '03': 'AVENIDA',  // AV
        '04': 'BLOCK',
        '05': 'CALLE',
        '06': 'CARRETERA',
        '07': 'GALERIA',
        '08': 'JIRON',
        '09': 'JIRÓN',
        '10': 'MALECÓN',
        '11': 'ÓVALO',
        '12': 'PARQUE',
        '13': 'PASAJE',
        '14': 'PASEO',
        '15': 'PLAZA',
        '16': 'PROLONGACIÓN',
        '17': 'URB.'
    };
    return tipos[codigo] || '';
}

/**
 * Buscar ocupación por código en catálogo
 * CORREGIDO: Usar .nombre en lugar de .descripcion (compatible con t-registro.js)
 */
function buscarOcupacionPorCodigo(codigo) {
    if (typeof CATALOGO_T30_OCUPACION_PRIVADA !== 'undefined') {
        const ocupacion = CATALOGO_T30_OCUPACION_PRIVADA.find(o => o.codigo === codigo);
        // El catálogo usa 'nombre', no 'descripcion'
        return ocupacion ? (ocupacion.nombre || ocupacion.descripcion || '') : '';
    }
    return '';
}

/**
 * Buscar carrera por código en catálogo
 * Las carreras están en un objeto donde cada key es el código de institución
 */
function buscarCarreraPorCodigo(codigo, codigoInstitucion) {
    if (typeof CATALOGO_T34_CARRERAS !== 'undefined') {
        // Primero buscar en la institución específica
        if (codigoInstitucion && CATALOGO_T34_CARRERAS[codigoInstitucion]) {
            const carrera = CATALOGO_T34_CARRERAS[codigoInstitucion].find(c => c.codigo === codigo);
            if (carrera) return carrera.nombre;
        }
        // Si no, buscar en todas las instituciones
        for (const instCodigo in CATALOGO_T34_CARRERAS) {
            if (Array.isArray(CATALOGO_T34_CARRERAS[instCodigo])) {
                const carrera = CATALOGO_T34_CARRERAS[instCodigo].find(c => c.codigo === codigo);
                if (carrera) return carrera.nombre;
            }
        }
    }
    return '';
}

/**
 * Buscar institución por código en catálogo
 */
function buscarInstitucionPorCodigo(codigo) {
    if (typeof CATALOGO_T34_INSTITUCIONES !== 'undefined') {
        const inst = CATALOGO_T34_INSTITUCIONES.find(i => i.codigo === codigo);
        if (inst) return inst.nombre;
    }
    return '';
}
// ========== FUNCIONES DE UI ==========
function actualizarInfoCarga(carga) {
    document.getElementById('infoNumTicket').textContent = carga.ticket;
    document.getElementById('infoFechaInicio').textContent = carga.fechaInicioCarga;
    document.getElementById('infoFechaFin').textContent = carga.fechaFinCarga;
    document.getElementById('infoFechaInicioProceso').textContent = carga.fechaInicioProceso;
    document.getElementById('infoFechaFinProceso').textContent = carga.fechaFinProceso;
    document.getElementById('infoEstadoProceso').textContent = carga.estado;
    document.getElementById('infoNumArchivos').textContent = carga.numArchivos;
    const detalleCell = document.getElementById('infoDetalle');
    if (carga.estado === 'Terminado correctamente') {
        detalleCell.innerHTML = '<a href="#" class="link-ver-detalle" onclick="abrirVentanaDetalleCarga(\'' + carga.ticket + '\'); return false;">Ver detalle</a>';
    } else {
        detalleCell.textContent = carga.detalle || '';
    }
}

function actualizarListaCargas() {
    const tbody = document.getElementById('tbodyListaCargas');
    tbody.innerHTML = '';
    const inicio = (paginaActual - 1) * filasPorPagina;
    const fin = Math.min(inicio + filasPorPagina, cargasRealizadas.length);
    for (let i = inicio; i < fin; i++) {
        const carga = cargasRealizadas[i];
        const tr = document.createElement('tr');
        tr.innerHTML = '<td>' + carga.fechaInicioCarga + '</td><td>' + carga.ticket + '</td><td>' + carga.numArchivos + 
            '</td><td>' + carga.estado + '</td><td><a href="#" class="link-accion" onclick="seleccionarCargaEnLista(\'' + 
            carga.ticket + '\'); return false;">Ver detalle</a></td>';
        tbody.appendChild(tr);
    }
    const total = cargasRealizadas.length;
    document.getElementById('infoPaginacionLista').textContent = total > 0 ? (inicio + 1) + ' - ' + fin + ' de ' + total + ' elementos' : '0 - 0 de 0 elementos';
}

function seleccionarCargaEnLista(ticket) {
    const carga = cargasRealizadas.find(c => c.ticket === ticket);
    if (carga) {
        actualizarInfoCarga(carga);
        const checkbox = document.getElementById('chkMostrarUltima');
        if (checkbox) checkbox.checked = true;
    }
}

function abrirVentanaDetalleCarga(ticket) {
    const carga = cargasRealizadas.find(c => c.ticket === ticket);
    if (!carga) { alert('No se encontró la carga con el ticket: ' + ticket); return; }
    cargaActualDetalle = carga;
    document.getElementById('vistaDetalleCarga').style.display = 'block';
    document.querySelector('.carga-masiva-container').style.display = 'none';
    document.getElementById('detalleTicket').textContent = carga.ticket;
    document.getElementById('detalleFechaInicio').textContent = carga.fechaInicioCarga;
    document.getElementById('detalleFechaFin').textContent = carga.fechaFinCarga;
    document.getElementById('detalleFechaInicioProceso').textContent = carga.fechaInicioProceso;
    document.getElementById('detalleFechaFinProceso').textContent = carga.fechaFinProceso;
    document.getElementById('detalleEstado').textContent = carga.estado;
    document.getElementById('detalleNumArchivos').textContent = carga.numArchivos;
    document.getElementById('detalleNombreArchivo').textContent = carga.nombreArchivoSunat || carga.nombreArchivo;
    document.getElementById('detalleEstadoArchivo').textContent = 'CORRECTO';
    const tbodyCir = document.getElementById('tbodyCirPrestadores');
    tbodyCir.innerHTML = '';
    if (carga.prestadores && carga.prestadores.length > 0) {
        carga.prestadores.forEach((p, i) => {
            const tr = document.createElement('tr');
            tr.innerHTML = '<td>' + (p.orden || i + 1) + '</td><td>' + p.tipoDocTexto + ' / DNI-' + p.numDoc + '-' + p.nombreCompleto + 
                '</td><td>' + p.categoria + '</td><td>' + p.estado + '</td><td><a href="#" class="link-cir" onclick="generarCIR(\'' + 
                p.numDoc + '\', \'' + carga.ticket + '\'); return false;">[TRA]</a></td>';
            tbodyCir.appendChild(tr);
        });
    } else {
        const tr = document.createElement('tr');
        tr.innerHTML = '<td colspan="5" style="text-align: center; color: #666;">No se encontraron prestadores</td>';
        tbodyCir.appendChild(tr);
    }
}

function retornarDeDetalle() {
    document.getElementById('vistaDetalleCarga').style.display = 'none';
    document.querySelector('.carga-masiva-container').style.display = 'block';
}

function generarCIR(numDoc, ticket) {
    const carga = cargasRealizadas.find(c => c.ticket === ticket);
    if (!carga) return;
    const p = carga.prestadores.find(x => x.numDoc === numDoc);
    if (!p) return;
    const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const contenido = '================================================================================\n' +
        '                     CONSTANCIA DE INFORMACIÓN REGISTRADA\n' +
        '                              T-REGISTRO - SUNAT\n' +
        '================================================================================\n\n' +
        'NÚMERO DE CONSTANCIA: CIR-' + ticket + '-' + numDoc + '\nFECHA DE EMISIÓN: ' + formatearFechaHora(new Date()) + '\n\n' +
        '--------------------------------------------------------------------------------\n' +
        '                          DATOS DEL EMPLEADOR\n' +
        '--------------------------------------------------------------------------------\n' +
        'RUC: ' + (usuario.ruc || carga.ruc) + '\nRAZÓN SOCIAL: ' + (usuario.razonSocial || 'EMPRESA DEMO S.A.C.') + '\n\n' +
        '--------------------------------------------------------------------------------\n' +
        '                          DATOS DEL PRESTADOR\n' +
        '--------------------------------------------------------------------------------\n' +
        'TIPO DOCUMENTO: ' + p.tipoDocTexto + '\nNÚMERO DOCUMENTO: ' + p.numDoc + '\n' +
        'APELLIDO PATERNO: ' + p.apellidoPaterno + '\nAPELLIDO MATERNO: ' + p.apellidoMaterno + '\n' +
        'NOMBRES: ' + p.nombres + '\nSEXO: ' + p.sexo + '\nFECHA DE NACIMIENTO: ' + (p.fechaNacimiento || 'No especificada') + '\n\n' +
        '--------------------------------------------------------------------------------\n' +
        '                          DATOS LABORALES\n' +
        '--------------------------------------------------------------------------------\n' +
        'CATEGORÍA: Trabajador\nRÉGIMEN LABORAL: ' + (p.regimenLaboral || '') + '\n' +
        'TIPO DE TRABAJADOR: ' + (p.tipoTrabajador || '') + '\nOCUPACIÓN: ' + (p.codigoOcupacion || '') + ' - ' + (p.nombreOcupacion || '') + '\n' +
        'TIPO DE CONTRATO: ' + (p.tipoContrato || '') + '\n' +
        'REMUNERACIÓN: S/ ' + (p.remuneracion || '0.00') + '\nFECHA DE INICIO: ' + (p.fechaInicio || 'No especificada') + '\n' +
        'SITUACIÓN: Activo\n\n' +
        '================================================================================\n' +
        '     Simulador SUNAT - Uso Académico\n' +
        '================================================================================\n';
    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'CIR_' + numDoc + '_' + ticket + '.txt';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function solicitarProcesoCIR() {
    if (!cargaActualDetalle || !cargaActualDetalle.prestadores || cargaActualDetalle.prestadores.length === 0) {
        alert('No hay prestadores para generar constancias'); return;
    }
    alert('Se descargarán las constancias de todos los prestadores.');
    cargaActualDetalle.prestadores.forEach((p, i) => {
        setTimeout(() => generarCIR(p.numDoc, cargaActualDetalle.ticket), i * 500);
    });
}

function limpiarInfoCarga() {
    ['infoNumTicket','infoFechaInicio','infoFechaFin','infoFechaInicioProceso','infoFechaFinProceso','infoEstadoProceso','infoNumArchivos','infoDetalle'].forEach(id => {
        document.getElementById(id).textContent = '';
    });
}

function cancelarCarga() {
    if (confirm('¿Está seguro de cancelar la carga actual?')) {
        document.getElementById('estadoCargaPaquetes').textContent = 'Incompleto';
        document.getElementById('btnCancelarCarga').disabled = true;
        limpiarInfoCarga();
    }
}

function mostrarUltimaCarga() {
    const checked = document.getElementById('chkMostrarUltima').checked;
    if (checked && cargasRealizadas.length > 0) actualizarInfoCarga(cargasRealizadas[0]);
    else limpiarInfoCarga();
}

function cambiarFilasPagina() {
    filasPorPagina = parseInt(document.getElementById('selectFilasPagina').value);
    paginaActual = 1;
    actualizarListaCargas();
}

function paginaAnteriorLista() { if (paginaActual > 1) { paginaActual--; actualizarListaCargas(); } }
function paginaSiguienteLista() {
    const totalPaginas = Math.ceil(cargasRealizadas.length / filasPorPagina);
    if (paginaActual < totalPaginas) { paginaActual++; actualizarListaCargas(); }
}

function descargarArchivo(nombre) { alert('Descargando archivo: ' + nombre); }
function guardarHistorialCargas() { localStorage.setItem('historial_cargas_tregistro', JSON.stringify(cargasRealizadas)); }
function cargarHistorialCargas() {
    const datos = localStorage.getItem('historial_cargas_tregistro');
    if (datos) { cargasRealizadas = JSON.parse(datos); actualizarListaCargas(); }
}

// ============================================================
// PVS T-REGISTRO VALIDADOR
// ============================================================
function abrirValidadorPVS() {
    const modal = document.getElementById('pvsModalOverlay');
    if (modal) {
        modal.style.display = 'flex';
        document.getElementById('pvsLoginView').style.display = 'block';
        document.getElementById('pvsWelcomeView').style.display = 'none';
        document.getElementById('pvsValidationView').style.display = 'none';
        const usuario = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
        const pvsRucInput = document.getElementById('pvsRuc');
        if (pvsRucInput && usuario.ruc) pvsRucInput.value = usuario.ruc;
    }
}

function cerrarValidadorPVS() { const modal = document.getElementById('pvsModalOverlay'); if (modal) modal.style.display = 'none'; }
function minimizarPVS() { cerrarValidadorPVS(); }

function toggleRemypeOptions() {
    const remypeSi = document.querySelector('input[name="pvsRemype"][value="SI"]');
    const opciones = document.getElementById('pvsRemypeOptions');
    if (remypeSi && remypeSi.checked) opciones.style.display = 'block';
    else opciones.style.display = 'none';
}

function ingresarPVS() {
    const ruc = document.getElementById('pvsRuc').value.trim();
    const empleador = document.getElementById('pvsEmpleador');
    if (!ruc) { alert('Por favor ingrese el RUC'); return; }
    if (ruc.length !== 11 || !/^\d+$/.test(ruc)) { alert('El RUC debe tener 11 dígitos numéricos'); return; }
    pvsLoggedIn = true;
    pvsRucActual = ruc;
    document.getElementById('pvsRucMostrar').textContent = ruc;
    document.getElementById('pvsEmpleadorTipo').textContent = empleador.options[empleador.selectedIndex].text;
    document.getElementById('pvsLoginView').style.display = 'none';
    document.getElementById('pvsWelcomeView').style.display = 'block';
    const card = document.getElementById('pvsCardValidador');
    if (card) card.classList.add('selected');
}

function cerrarSesionPVS() {
    pvsLoggedIn = false; pvsRucActual = '';
    document.getElementById('pvsWelcomeView').style.display = 'none';
    document.getElementById('pvsValidationView').style.display = 'none';
    document.getElementById('pvsLoginView').style.display = 'block';
    const card = document.getElementById('pvsCardValidador');
    if (card) card.classList.remove('selected');
    document.getElementById('pvsRuc').value = '';
    document.querySelector('input[name="pvsRemype"][value="NO"]').checked = true;
    toggleRemypeOptions();
}

function seleccionarValidador() {
    if (!pvsLoggedIn) { alert('Primero debe ingresar con su RUC'); return; }
    document.querySelector('.pvs-content').style.display = 'none';
    document.getElementById('pvsValidadorFullscreen').style.display = 'block';
    document.getElementById('pvsResultadosFullscreen').style.display = 'none';
    document.getElementById('pvsMenuText').innerHTML = '<span class="pvs-menu-regresar" onclick="regresarMenuPVS()"><i class="fas fa-arrow-left"></i> Regresar al Menú</span>&nbsp;&nbsp;&nbsp;Validar Archivos de Importación';
    document.getElementById('pvsRucValidador').textContent = pvsRucActual;
    pvsArchivosValidar = [];
    actualizarTablaArchivosPVS();
}

function volverMenuPVS() {
    document.getElementById('pvsValidationView').style.display = 'none';
    document.getElementById('pvsWelcomeView').style.display = 'block';
}

function regresarMenuPVS() {
    document.getElementById('pvsValidadorFullscreen').style.display = 'none';
    document.getElementById('pvsResultadosFullscreen').style.display = 'none';
    document.querySelector('.pvs-content').style.display = 'flex';
    document.getElementById('pvsLoginView').style.display = 'none';
    document.getElementById('pvsWelcomeView').style.display = 'block';
    document.getElementById('pvsMenuText').textContent = 'Menú del Registro de Información Laboral';
}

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
function cerrarSesion() { sessionStorage.clear(); window.location.href = 'index.php'; }
function abrirSelectorArchivos() { document.getElementById('pvsFileInput').click(); }

function agregarArchivosPVS(input) {
    if (input.files && input.files.length > 0) {
        for (let i = 0; i < input.files.length; i++) {
            const archivo = input.files[i];
            const ext = archivo.name.split('.').pop().toLowerCase();
            pvsArchivosValidar.push({ archivo, nombre: archivo.name, estructura: determinarEstructura(ext) });
        }
        actualizarTablaArchivosPVS();
        input.value = '';
    }
}

function determinarEstructura(ext) {
    const estructuras = {
        'ide': { codigo: '1.4', nombre: 'Datos personales del trabajador, pensionista, personal en formacion y personal de terceros' },
        'tra': { codigo: '1.5', nombre: 'Datos del trabajador' },
        'per': { codigo: '1.11', nombre: 'Períodos' },
        'est': { codigo: '1.17', nombre: 'Establecimientos donde labora el trabajador' },
        'edu': { codigo: '1.29', nombre: 'Datos de estudios concluidos' }
    };
    return estructuras[ext] || { codigo: '1.x', nombre: 'Archivo de importación' };
}

function actualizarTablaArchivosPVS() {
    const tbody = document.getElementById('pvsTablaArchivosBody');
    tbody.innerHTML = '';
    if (pvsArchivosValidar.length > 0) {
        const trParent = document.createElement('tr');
        trParent.innerHTML = '<td class="pvs-estructura-parent"><i class="fas fa-folder-open"></i> 1) Archivos para validación del T-Registro (' + pvsArchivosValidar.length + '/11)</td><td></td>';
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
    document.getElementById('pvsMenuText').innerHTML = '<span class="pvs-menu-regresar" onclick="regresarMenuPVS()"><i class="fas fa-arrow-left"></i> Regresar al Menú</span>&nbsp;&nbsp;&nbsp;Generar Archivos T-Registro';
    document.getElementById('pvsRucResultados').textContent = pvsRucActual;
    const tbody = document.getElementById('pvsTablaResultadosBody');
    tbody.innerHTML = '';
    const trParent = document.createElement('tr');
    trParent.innerHTML = '<td class="pvs-estructura-parent"><i class="fas fa-folder-open"></i> 1) Archivos para validación del T-Registro (' + pvsArchivosValidar.length + '/11)</td><td class="pvs-estado-completo"><i class="fas fa-check"></i> Completo</td>';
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
    const carpetaNombre = 'RP_' + pvsRucActual + '_' + fechaStr + '_' + horaStr;
    const carpeta = zip.folder(carpetaNombre);
    for (let i = 0; i < pvsArchivosValidar.length; i++) {
        const item = pvsArchivosValidar[i];
        const contenido = await leerArchivoComoTexto(item.archivo);
        const ext = item.archivo.name.split('.').pop().toLowerCase();
        carpeta.file('RP_' + pvsRucActual + '.' + ext, contenido);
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
    let c = '===========================================\nARCHIVO DE CONTROL - PVS T-REGISTRO\n===========================================\n\n';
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
    const nombreZip = 'RP_' + pvsRucActual + '_' + fechaStr + '_' + horaStr + '.zip';
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nombreZip;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function cerrarDialogGenerado() { document.getElementById('pvsDialogGenerado').style.display = 'none'; }
function descargarReporteErrores() { alert('No se encontraron errores en los archivos validados.'); }

console.log('✅ Módulo Carga Masiva cargado correctamente');
console.log('✅ Mapeo de datos CORREGIDO para T-Registro');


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