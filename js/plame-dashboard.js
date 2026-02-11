/**
 * PDT PLAME - Dashboard JavaScript
 * Simulador SUNAT - Uso Academico
 * Con importacion de archivos JOR/REM y panel de detalle del trabajador
 * 
 * CORREGIDO: Problema de desaparición de lista de trabajadores al cambiar
 *            de pestaña mientras el detalle está abierto. Ahora se cierra
 *            el detalle automáticamente y se restaura la visibilidad de
 *            la tabla-container y paginación.
 * 
 * ============================================================================
 * PORCENTAJES OFICIALES SUNAT / SBS - PERÚ 2025
 * ============================================================================
 * 
 * UIT 2025: S/ 5,350
 * RMV 2025: S/ 1,130
 * 
 * APORTES DEL TRABAJADOR (Retenciones):
 * -------------------------------------
 * - ONP (Sistema Nacional de Pensiones): 13% de la remuneración
 * - AFP (Sistema Privado de Pensiones):
 *   • Aporte Obligatorio: 10%
 *   • Prima de Seguro: 1.37% (vigente desde enero 2025)
 *   • Comisión AFP: Variable según AFP (0% a 1.69% aprox.)
 *     - AFP Habitat: 1.47% flujo / 1.25% mixta
 *     - AFP Integra: 1.55% flujo / 0% mixta
 *     - AFP Prima: 1.60% flujo / 0% mixta
 *     - AFP Profuturo: 1.69% flujo / 0.67% mixta
 * 
 * - Renta de 5ta Categoría:
 *   • Deducción anual: 7 UIT (S/ 37,450)
 *   • Escala progresiva:
 *     - Hasta 5 UIT: 8%
 *     - De 5 a 20 UIT: 14%
 *     - De 20 a 35 UIT: 17%
 *     - De 35 a 45 UIT: 20%
 *     - Más de 45 UIT: 30%
 * 
 * APORTES DEL EMPLEADOR:
 * ----------------------
 * - EsSalud (Seguro Regular): 9% de la remuneración
 * - EsSalud Pensionista: 4%
 * - EsSalud Agrario: 4% (para trabajadores agrarios)
 * - SCTR Salud: Variable según actividad (0.53% a 1.5%)
 * - SCTR Pensión: Variable según actividad (0.53% a 1.5%)
 * - SENATI: 0.75% (industrias manufactureras > 20 trabajadores)
 * - Seguro Vida Ley (D.Leg. 688): ~0.53% (según aseguradora)
 * 
 * Fuentes: SUNAT, SBS, Asociación de AFP
 * Última actualización: Enero 2025
 * ============================================================================
 */

// ========== DATOS DE TRABAJADORES (del T-REGISTRO) ==========
var trabajadoresTRegistro = [
    { id: 1, tipoDoc: '01-DNI', numDoc: '45678912', apellidos: 'GARCIA LOPEZ', nombres: 'MARIA ELENA', apellidoPaterno: 'GARCIA', apellidoMaterno: 'LOPEZ' },
    { id: 2, tipoDoc: '01-DNI', numDoc: '32165498', apellidos: 'RODRIGUEZ PEREZ', nombres: 'CARLOS ALBERTO', apellidoPaterno: 'RODRIGUEZ', apellidoMaterno: 'PEREZ' },
    { id: 3, tipoDoc: '01-DNI', numDoc: '78945612', apellidos: 'MARTINEZ SILVA', nombres: 'ANA LUCIA', apellidoPaterno: 'MARTINEZ', apellidoMaterno: 'SILVA' }
];

// ========== CATALOGOS SUNAT ==========
// ========== CATALOGOS SUNAT ==========
var catalogoTipoTrabajador = [
    { codigo: '10', descripcion: 'EMPLEADO' },
    { codigo: '11', descripcion: 'OBRERO' },
    { codigo: '12', descripcion: 'EJECUTIVO' },
    { codigo: '21', descripcion: 'SOCIO TRABAJADOR' }
];

var catalogoRegimenSalud = [
    { codigo: '00', descripcion: 'ESSALUD REGULAR' },
    { codigo: '01', descripcion: 'ESSALUD AGRARIO' },
    { codigo: '02', descripcion: 'EPS' }
];

var catalogoRegimenPensionario = [
    { codigo: '01', descripcion: 'ONP - DL 19990' },
    { codigo: '02', descripcion: 'AFP INTEGRA' },
    { codigo: '03', descripcion: 'AFP PRIMA' },
    { codigo: '04', descripcion: 'AFP PROFUTURO' },
    { codigo: '05', descripcion: 'AFP HABITAT' }
];

// Catálogo de Tipos de Suspensión - DÍAS SUBSIDIADOS
var catalogoSuspensionSubsidiados = [
    { codigo: '09', descripcion: 'S.P. MATERNIDAD - PRE Y POST NATAL' },
    { codigo: '21', descripcion: 'S.I. INCAP TEMPORAL (SUBSIDIADO)' },
    { codigo: '22', descripcion: 'S.I. MATERNIDAD - PRE Y POST NATAL' }
];

// Catálogo de Tipos de Suspensión - DÍAS NO LABORADOS Y NO SUBSIDIADOS
var catalogoSuspensionNoLaborados = [
    { codigo: '01', descripcion: 'S.P. SANCIÓN DISCIPLINARIA' },
    { codigo: '02', descripcion: 'S.P. EJERCICIO DERECHO HUELGA' },
    { codigo: '03', descripcion: 'S.P. DETENCIÓN DEL TRABAJADOR' },
    { codigo: '04', descripcion: 'S.P. INHAB. ADMINIST., JUDICIAL O PENA PRIVATIVA' },
    { codigo: '05', descripcion: 'S.P. PERMISO, LICENCIA U OTROS SIN GOCE DE HAB' },
    { codigo: '06', descripcion: 'S.P. CASO FORTUITO O FUERZA MAYOR' },
    { codigo: '07', descripcion: 'S.P. FALTA NO JUSTIFICADA' },
    { codigo: '08', descripcion: 'S.P. POR TEMPORADA O INTERMITENTE' },
    { codigo: '10', descripcion: 'S.P. SENTENCIA TERR, NARC,CORRUP Y VIOLAC.' },
    { codigo: '11', descripcion: 'S.P. IMPOSICIÓN MEDIDA CAUTELAR' },
    { codigo: '12', descripcion: 'S.P. ENFERM. PADRE, CÓNYUGE O CONVIVIENTE' },
    { codigo: '20', descripcion: 'S.I. ENFERM/ACCIDENTE (20 PRIMEROS DÍAS)' },
    { codigo: '21', descripcion: 'S.I. INCAPACIDAD TEMPORAL' },
    { codigo: '22', descripcion: 'S.I. MATERNIDAD DURANTE EL DESCANSO PRE Y POST NATAL' },
    { codigo: '23', descripcion: 'S.I. DESCANSO VACACIONAL' },
    { codigo: '24', descripcion: 'S.I. LIC DESEMP CARGO CÍVICO Y PARA SMO' },
    { codigo: '25', descripcion: 'S.I. LIC DESEMPEÑO CARGOS SINDICALES' },
    { codigo: '26', descripcion: 'S.I. LICENCIA U OTROS MOTIVOS CON GOCE DE HAB' },
    { codigo: '27', descripcion: 'S.I. DÍAS COMPENS POR HORAS DE SOBRETIEMPO' },
    { codigo: '28', descripcion: 'S.I. DÍAS LICENCIA POR PATERNIDAD' },
    { codigo: '29', descripcion: 'S.I. DIAS LICENCIA POR ADOPCIÓN' },
    { codigo: '30', descripcion: 'S.I. IMPOSICIÓN MEDIDA CAUTELAR' },
    { codigo: '31', descripcion: 'S.I. CITAC. JUDICIAL, MILITAR, POLICIAL O ADMINIST' },
    { codigo: '32', descripcion: 'S.I. FALLEC. CÓNYUGE, PADRES, HIJOS Y HERMANOS' },
    { codigo: '33', descripcion: 'S.I. REPRESENT. DEL ESTADO EN EVENTOS' },
    { codigo: '34', descripcion: 'S.I. DESC VACAC LIC POR ASISTE MÉDICA O TERAP I' },
    { codigo: '35', descripcion: 'S.I. ENFERM. GRAVE O TERMINAL O ACCIDENTE GRA' }
];

// Grupo 0100: INGRESOS - Según Tabla 22 PDT PLAME SUNAT Oficial
var catalogoIngresos = [
    { codigo: '0101', descripcion: 'ALIMENTACIÓN PRINCIPAL EN DINERO' },
    { codigo: '0102', descripcion: 'ALIMENTACIÓN PRINCIPAL EN ESPECIE' },
    { codigo: '0103', descripcion: 'COMISIONES O DESTAJO', seleccionado: true },
    { codigo: '0104', descripcion: 'COMISIONES EVENTUALES A TRABAJADORES' },
    { codigo: '0105', descripcion: 'TRABAJO EN SOBRETIEMPO (HORAS EXTRAS) 25%' },
    { codigo: '0106', descripcion: 'TRABAJO EN SOBRETIEMPO (HORAS EXTRAS) 35%' },
    { codigo: '0107', descripcion: 'TRABAJO EN DÍA FERIADO O DÍA DE DESCANSO', seleccionado: true },
    { codigo: '0108', descripcion: 'INCREMENTO EN SNP 3.3 %' },
    { codigo: '0109', descripcion: 'INCREMENTO POR AFILIACIÓN A AFP 10.23%' },
    { codigo: '0110', descripcion: 'INCREMENTO POR AFILIACIÓN A AFP 3.00%' },
    { codigo: '0111', descripcion: 'PREMIOS POR VENTAS' },
    { codigo: '0112', descripcion: 'PRESTACIONES ALIMENTARIAS - SUMINISTROS DIRECTOS' },
    { codigo: '0113', descripcion: 'PRESTACIONES ALIMENTARIAS - SUMINISTROS INDIRECTOS' },
    { codigo: '0114', descripcion: 'VACACIONES TRUNCAS', seleccionado: true },
    { codigo: '0115', descripcion: 'REMUNERACIÓN DÍA DE DESCANSO Y FERIADOS (INCLUIDA LA DEL 1° DE MAYO)' },
    { codigo: '0116', descripcion: 'REMUNERACIÓN EN ESPECIE' },
    { codigo: '0117', descripcion: 'COMPENSACIÓN VACACIONAL' },
    { codigo: '0118', descripcion: 'REMUNERACIÓN VACACIONAL', seleccionado: true },
    { codigo: '0119', descripcion: 'REMUNERACIONES DEVENGADAS' },
    { codigo: '0120', descripcion: 'SUBVENCIÓN ECONÓMICA MENSUAL (PRACTICANTE SENATI)' },
    { codigo: '0121', descripcion: 'REMUNERACIÓN O JORNAL BÁSICO', seleccionado: true },
    { codigo: '0122', descripcion: 'REMUNERACIÓN PERMANENTE' },
    { codigo: '0123', descripcion: 'REMUNERACIÓN DE LOS SOCIOS DE COOPERATIVAS' },
    { codigo: '0124', descripcion: 'REMUNERACIÓN POR LA HORA DE PERMISO POR LACTANCIA' },
    { codigo: '0125', descripcion: 'REMUNERACIÓN INTEGRAL ANUAL - CUOTA' },
    { codigo: '0126', descripcion: 'INGRESOS DEL CONDUCTOR DE LA MICROEMPRESA AFILIADO AL SIS' },
    { codigo: '0127', descripcion: 'INGRESOS DEL CONDUCTOR DE LA MICROEMPRESA - SEGURO REGULAR' },
    { codigo: '0128', descripcion: 'REMUNERACIÓN QUE EXCEDE EL VALOR DE MERCADO (DIVIDENDOS)' },
    { codigo: '0129', descripcion: 'ESTIPENDIO MENSUAL INTERNO CIENCIAS DE LA SALUD' }
];

// Grupo 0200: INGRESOS - ASIGNACIONES (Según Tabla 22 SUNAT)
var catalogoAsignaciones = [
    { codigo: '0201', descripcion: 'ASIGNACIÓN FAMILIAR', seleccionado: true },
    { codigo: '0202', descripcion: 'ASIGNACIÓN O BONIFICACIÓN POR EDUCACIÓN' },
    { codigo: '0203', descripcion: 'ASIGNACIÓN POR CUMPLEAÑOS', seleccionado: true },
    { codigo: '0204', descripcion: 'ASIGNACIÓN POR MATRIMONIO' },
    { codigo: '0205', descripcion: 'ASIGNACIÓN POR NACIMIENTO DE HIJOS' },
    { codigo: '0206', descripcion: 'ASIGNACIÓN POR FALLECIMIENTO DE FAMILIARES', seleccionado: true },
    { codigo: '0207', descripcion: 'ASIGNACIÓN POR OTROS MOTIVOS PERSONALES' },
    { codigo: '0208', descripcion: 'ASIGNACIÓN POR FESTIVIDAD' },
    { codigo: '0209', descripcion: 'ASIGNACIÓN PROVISIONAL POR DEMANDA DE TRABAJADOR DESPEDIDO' },
    { codigo: '0210', descripcion: 'ASIGNACIÓN VACACIONAL' },
    { codigo: '0211', descripcion: 'ASIGNACIÓN POR ESCOLARIDAD 30 JORNALES BASICOS/AÑO' },
    { codigo: '0212', descripcion: 'ASIGNACIONES OTORGADAS POR ÚNICA VEZ CON MOTIVO DE CIERTAS CONTINGENCIAS' },
    { codigo: '0213', descripcion: 'ASIGNACIONES OTORGADAS REGULARMENTE' },
    { codigo: '0214', descripcion: 'ASIGNACIÓN POR FALLECIMIENTO 1 UIT' }
];

// Grupo 0300: INGRESOS - BONIFICACIONES (Según Tabla 22 SUNAT)
var catalogoBonificaciones = [
    { codigo: '0301', descripcion: 'BONIFICACIÓN POR 25 Y 30 AÑOS DE SERVICIOS' },
    { codigo: '0302', descripcion: 'BONIFICACIÓN POR CIERRE DE PLIEGO' },
    { codigo: '0303', descripcion: 'BONIFICACIÓN POR PRODUCCIÓN, ALTURA, TURNO, ETC.' },
    { codigo: '0304', descripcion: 'BONIFICACIÓN POR RIESGO DE CAJA', seleccionado: true },
    { codigo: '0305', descripcion: 'BONIFICACIONES POR TIEMPO DE SERVICIOS' },
    { codigo: '0306', descripcion: 'BONIFICACIONES REGULARES' },
    { codigo: '0307', descripcion: 'BONIFICACIONES CAFAE' },
    { codigo: '0308', descripcion: 'COMPENSACIÓN POR TRABAJOS EN DÍAS DE DESCANSO Y EN FERIADOS' },
    { codigo: '0309', descripcion: 'BONIFICACIÓN POR TURNO NOCTURNO 20% JORNAL BASICO' },
    { codigo: '0310', descripcion: 'BONIFICACIÓN CONTACTO DIRECTO CON AGUA 20% JORNAL BÁSICO' },
    { codigo: '0311', descripcion: 'BONIFICACION UNIFICADA DE CONSTRUCCIÓN' },
    { codigo: '0312', descripcion: 'BONIFICACIÓN EXTRAORDINARIA TEMPORAL – LEY 29351 Y 30334' },
    { codigo: '0313', descripcion: 'BONIFICACIÓN EXTRAORDINARIA PROPORCIONAL – LEY 29351 Y 30334' },
    { codigo: '0314', descripcion: 'BONIFICACIÓN ESPECIAL POR TRABAJO AGRARIO LEY 31110 – BETA' }
];

// Grupo 0400: INGRESOS - GRATIFICACIONES / AGUINALDOS (Según Tabla 22 SUNAT)
var catalogoGratificaciones = [
    { codigo: '0401', descripcion: 'GRATIFICACIONES DE FIESTAS PATRIAS Y NAVIDAD', seleccionado: true },
    { codigo: '0402', descripcion: 'OTRAS GRATIFICACIONES ORDINARIAS' },
    { codigo: '0403', descripcion: 'GRATIFICACIONES EXTRAORDINARIAS', seleccionado: true },
    { codigo: '0404', descripcion: 'AGUINALDOS DE JULIO Y DICIEMBRE' },
    { codigo: '0405', descripcion: 'GRATIFICACIONES PROPORCIONAL' },
    { codigo: '0406', descripcion: 'GRATIFICACIONES DE FIESTAS PATRIAS Y NAVIDAD – LEY 29351 Y 30334' },
    { codigo: '0407', descripcion: 'GRATIFICACIONES PROPORCIONAL – LEY 29351 Y 30334' },
    { codigo: '0408', descripcion: 'GRATIFIC FIESTAS PATRIAS Y NAVIDAD TRABAJ PESQ LEY 30334' },
    { codigo: '0409', descripcion: 'GRATIFICACIONES PROPORCIONAL/TRUNCA TRABAJ PESQUEROS LEY 30334' },
    { codigo: '0410', descripcion: 'GRATIF FORMA PARTE REMUNER EXCEDE VALOR DE MERCADO (DIVIDENDO)' },
    { codigo: '0411', descripcion: 'GRATIF PAGADAS INTERNOS SALUD DU 090-2020 Y OTROS NO GRAVADOS ESSALUD' }
];

// Grupo 0500: INGRESOS - INDEMNIZACIONES (Según Tabla 22 SUNAT)
var catalogoIndemnizaciones = [
    { codigo: '0501', descripcion: 'INDEMNIZACIÓN POR DESPIDO INJUSTIFICADO U HOSTILIDAD', seleccionado: true },
    { codigo: '0502', descripcion: 'INDEMNIZACIÓN POR MUERTE O INCAPACIDAD' },
    { codigo: '0503', descripcion: 'INDEMNIZACIÓN POR RESOLUCIÓN DE CONTRATO SUJETO A MODALIDAD', seleccionado: true },
    { codigo: '0504', descripcion: 'INDEMNIZACIÓN POR VACACIONES NO GOZADAS', seleccionado: true },
    { codigo: '0505', descripcion: 'INDEMNIZACIÓN POR RETENCIÓN INDEBIDA DE CTS ART. 52 D.S Nº 001-97-TR' },
    { codigo: '0506', descripcion: 'INDEMNIZACIÓN POR NO REINCORPORAR A UN TRABAJADOR CESADO EN UN PROCEDIMIENTO DE CESE COLECTIVO - DS 001-96-TR' },
    { codigo: '0507', descripcion: 'INDEMNIZACIÓN POR REALIZAR HORAS EXTRAS IMPUESTAS POR EL EMPLEADOR' }
];

// Grupo 0600: TRIBUTOS Y APORTES DEL TRABAJADOR (Según PDT PLAME v4.5)
var catalogoAportesTrabajador = [
    { codigo: '0601', descripcion: 'COMISIÓN AFP PORCENTUAL', seleccionado: true },
    { codigo: '0602', descripcion: 'CONAFOVICER' },
    { codigo: '0605', descripcion: 'RENTA QUINTA CATEGORÍA RETENCIONES', seleccionado: true },
    { codigo: '0606', descripcion: 'PRIMA DE SEGURO AFP', seleccionado: true },
    { codigo: '0608', descripcion: 'SPP - APORTACIÓN OBLIGATORIA', seleccionado: true },
    { codigo: '0609', descripcion: 'SPP - APORTACIÓN VOLUNTARIA' },
    { codigo: '0611', descripcion: 'OTROS APORTACIONES TRAB./PENSIONIS.' }
];

// Grupo 0700: DESCUENTOS AL TRABAJADOR (Según PDT PLAME v4.5)
var catalogoDescuentos = [
    { codigo: '0701', descripcion: 'ADELANTO', seleccionado: true },
    { codigo: '0702', descripcion: 'CUOTA SINDICAL', seleccionado: true },
    { codigo: '0703', descripcion: 'DESC. AUTORIZADO MANDATO JUDICIAL', seleccionado: true }
];

// Grupo 0800: TRIBUTOS Y APORTES DEL EMPLEADOR (Según PDT PLAME v4.5)
var catalogoAportesEmpleador = [
    { codigo: '0801', descripcion: 'SPP - APORTACIÓN VOLUNTARIA' },
    { codigo: '0803', descripcion: 'PÓLIZA DE SEGURO - D. LEG. 688', seleccionado: true },
    { codigo: '0804', descripcion: 'ESSALUD(REGULAR CBSSP AGRAR/AC)TRAB', seleccionado: true },
    { codigo: '0809', descripcion: 'OTRAS APORTACIONES CARGO EMPLEADOR' }
];

// Grupo 0900: CONCEPTOS VARIOS (Según Tabla 22 SUNAT)
var catalogoVarios = [
    { codigo: '0901', descripcion: 'BIENES DE LA PROPIA EMPRESA OTORGADOS PARA EL CONSUMO DEL TRABAJADOR' },
    { codigo: '0902', descripcion: 'BONO DE PRODUCTIVIDAD' },
    { codigo: '0903', descripcion: 'CANASTA DE NAVIDAD O SIMILARES' },
    { codigo: '0904', descripcion: 'COMPENSACIÓN POR TIEMPO DE SERVICIOS', seleccionado: true },
    { codigo: '0905', descripcion: 'GASTOS DE REPRESENTACIÓN (MOVILIDAD, VESTUARIO, VIÁTICOS Y SIMILARES) - LIBRE DISPONIBILIDAD' },
    { codigo: '0906', descripcion: 'INCENTIVO POR CESE DEL TRABAJADOR' },
    { codigo: '0907', descripcion: 'LICENCIA CON GOCE DE HABER' },
    { codigo: '0908', descripcion: 'MOVILIDAD DE LIBRE DISPOSICIÓN' },
    { codigo: '0909', descripcion: 'MOVILIDAD SUPEDITADA A ASISTENCIA Y QUE CUBRE SÓLO EL TRASLADO' },
    { codigo: '0910', descripcion: 'PARTICIPACIÓN EN LAS UTILIDADES - PAGADAS ANTES DE LA DECLARACIÓN ANUAL DEL IMPUESTO A LA RENTA', seleccionado: true },
    { codigo: '0911', descripcion: 'PARTICIPACIÓN EN LAS UTILIDADES - PAGADAS DESPUES DE LA DECLARACIÓN ANUAL DEL IMPUESTO A LA RENTA' },
    { codigo: '0912', descripcion: 'PENSIONES DE JUBILACIÓN O CESANTÍA, MONTEPÍO O INVALIDEZ' },
    { codigo: '0913', descripcion: 'RECARGO AL CONSUMO' },
    { codigo: '0914', descripcion: 'REFRIGERIO QUE NO ES ALIMENTACIÓN PRINCIPAL' },
    { codigo: '0915', descripcion: 'SUBSIDIOS POR MATERNIDAD', seleccionado: true },
    { codigo: '0916', descripcion: 'SUBSIDIOS DE INCAPACIDAD POR ENFERMEDAD', seleccionado: true },
    { codigo: '0917', descripcion: 'CONDICIONES DE TRABAJO' },
    { codigo: '0918', descripcion: 'IMPUESTO A LA RENTA DE QUINTA CATEGORÍA ASUMIDO' },
    { codigo: '0919', descripcion: 'SISTEMA NACIONAL DE PENSIONES ASUMIDO' },
    { codigo: '0920', descripcion: 'SISTEMA PRIVADO DE PENSIONES ASUMIDO' },
    { codigo: '0921', descripcion: 'PENSIONES DE JUBILACIÓN O CESANTÍA, MONTEPÍO O INVALIDEZ PENDIENTES POR LIQUIDAR' },
    { codigo: '0922', descripcion: 'SUMAS O BIENES QUE NO SON DE LIBRE DISPOSICIÓN' },
    { codigo: '0923', descripcion: 'INGRESOS DE CUARTA CATEGORIA QUE SON CONSIDERADOS DE QUINTA CATEGORIA' },
    { codigo: '0924', descripcion: 'INGRESOS CUARTA-QUINTA SIN RELACIÓN DE DEPENDENCIA' },
    { codigo: '0925', descripcion: 'INGRESO DEL PESCADOR Y PROCESADOR ARTESANAL INDEPENDIENTE - BASE DE CALCULO APORTE ESSALUD - LEY 27177' },
    { codigo: '0926', descripcion: 'TRANSFERENCIA DIRECTA AL EXPESCADOR - LEY 30003' },
    { codigo: '0927', descripcion: 'BONIFICACIÓN PRIMA TEXTIL' },
    { codigo: '0928', descripcion: 'DEVOLUCIÓN RETENCIÓN EXCESO DE IMP. RENTA 5TA CAT.', seleccionado: true },
    { codigo: '0929', descripcion: 'OTRAS ASIGN, BONIF QUE FORMAN PARTE REMUNER Y EXCED VALOR DE MERCADO (DIVIDENDOS)' },
    { codigo: '0930', descripcion: 'REMUNERACIÓN QUE EXCEDE EL VALOR DE MERCADO (DIVID) DE PERÍODOS ANTERIORES' },
    { codigo: '0931', descripcion: 'PARTICIPACIÓN PESCA CAPTURADA' },
    { codigo: '0932', descripcion: 'REMUN TRAB PESQUEROS GRAVADA CON REP ARM Y REP TRAB' }
];

// Grupo 1000: OTROS CONCEPTOS - El usuario puede crear sus propios conceptos
// Inicialmente vacío, el usuario agrega conceptos con el botón "Nuevo"
var catalogoOtros = [];

// Variable para almacenar los conceptos personalizados del usuario (máximo 30)
var conceptosPersonalizados = [];

// ========== AFECTACIONES POR CÓDIGO - TABLA 22 SUNAT ==========
// Lista de tributos/aportes que aplican a cada concepto
var listaAfectaciones = [
    { id: 'essalud_regular', descripcion: 'ESSALUD SEGURO REGULAR TRABAJADOR' },
    { id: 'essalud_cbssp', descripcion: 'ESSALUD - CBSSP - SEG TRAB PESQUERO' },
    { id: 'essalud_agrario', descripcion: 'ESSALUD SEGURO AGRARIO / ACUICULTOR' },
    { id: 'essalud_sctr', descripcion: 'ESSALUD SCTR' },
    { id: 'ies', descripcion: 'IMPUESTO EXTRAORD. DE SOLIDARIDAD' },
    { id: 'fondo_artista', descripcion: 'FONDO DERECHOS SOCIALES DEL ARTISTA' },
    { id: 'senati', descripcion: 'SENATI' },
    { id: 'snp', descripcion: 'SISTEMA NACIONAL DE PENSIONES 19990' },
    { id: 'spp', descripcion: 'SISTEMA PRIVADO DE PENSIONES' },
    { id: 'renta5ta', descripcion: 'RENTA 5TA CATEGORÍA RETENCIONES' },
    { id: 'essalud_pensionista', descripcion: 'ESSALUD SEGURO REGULAR PENSIONISTA' },
    { id: 'contrib_solidaria', descripcion: 'CONTRIB. SOLIDARIA ASISTENCIA PREVIS.' },
    { id: 'fcjmms', descripcion: 'APORTE AL FCJMMS – LEY 29741' },
    { id: 'snp_independientes', descripcion: 'SISTEMA NACIONAL DE PENSIONES - INDEPENDIENTES - LEY 29903' }
];

// Afectaciones por código - valores SI/NO según Tabla 22 del Excel SUNAT
var afectacionesPorCodigo = {
    // 0100 - INGRESOS
    '0101': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0102': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0103': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0104': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0105': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0106': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0107': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0108': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0109': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0110': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0111': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0112': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0113': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0114': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0115': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0116': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0117': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0118': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0119': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0120': { essalud_regular: true, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0121': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0122': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0123': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0124': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0125': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0126': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0127': { essalud_regular: true, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0128': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0129': { essalud_regular: true, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    // 0200 - ASIGNACIONES
    '0201': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0202': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0203': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0204': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0205': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0206': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0207': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0208': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0209': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0210': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0211': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0212': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0213': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0214': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    // 0300 - BONIFICACIONES
    '0301': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0302': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0303': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0304': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0305': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0306': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0307': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0308': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0309': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0310': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0311': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0312': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0313': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0314': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    // 0400 - GRATIFICACIONES
    '0401': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: true, contrib_solidaria: true },
    '0402': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: true, contrib_solidaria: true },
    '0403': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0404': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: true, contrib_solidaria: true },
    '0405': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: true, contrib_solidaria: true },
    '0406': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0407': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0408': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0409': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0410': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0411': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    // 0500 - INDEMNIZACIONES
    '0501': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0502': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0503': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0504': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0505': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0506': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0507': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    // 0600 - TRIBUTOS Y APORTES DEL TRABAJADOR - No aplican afectaciones
    '0601': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0602': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0605': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0606': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0608': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0609': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0611': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    // 0700 - DESCUENTOS AL TRABAJADOR - No aplican afectaciones
    '0701': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0702': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0703': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    // 0800 - TRIBUTOS Y APORTES DEL EMPLEADOR - No aplican afectaciones
    '0801': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0803': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0804': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0809': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    // 0900 - CONCEPTOS VARIOS
    '0901': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0902': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0903': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0904': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0905': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0906': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0907': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0908': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0909': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0910': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0911': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0912': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: true, contrib_solidaria: true },
    '0913': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0914': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0915': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: true, spp: true, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0916': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: true, spp: true, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0917': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0918': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0919': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0920': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0921': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: true, contrib_solidaria: true },
    '0922': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0923': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0924': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0925': { essalud_regular: true, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0926': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0927': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: true, spp: true, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0928': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0929': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0930': { essalud_regular: true, essalud_cbssp: true, essalud_agrario: true, essalud_sctr: true, ies: true, fondo_artista: true, senati: true, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false },
    '0931': { essalud_regular: false, essalud_cbssp: true, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    '0932': { essalud_regular: false, essalud_cbssp: true, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: true, essalud_pensionista: false, contrib_solidaria: false },
    // 1000 - OTROS CONCEPTOS - Afectaciones configurables por el usuario
    '1001': { essalud_regular: false, essalud_cbssp: false, essalud_agrario: false, essalud_sctr: false, ies: false, fondo_artista: false, senati: false, snp: false, spp: false, renta5ta: false, essalud_pensionista: false, contrib_solidaria: false }
};

// ========== FUNCIÓN PARA ABRIR MODAL DE AFECTACIONES ==========
function abrirModalAfectaciones(codigo, descripcion) {
    var afectaciones = afectacionesPorCodigo[codigo] || {};

    var filasHTML = '';
    listaAfectaciones.forEach(function (af) {
        var valor = afectaciones[af.id];
        var siChecked = valor === true ? 'checked' : '';
        var noChecked = valor === false ? 'checked' : '';

        filasHTML += '<tr>' +
            '<td class="afect-descripcion">' + af.descripcion + '</td>' +
            '<td class="afect-radio-cell">' +
            '<input type="radio" name="afect_' + af.id + '" value="SI" ' + siChecked + ' disabled> SI' +
            '</td>' +
            '<td class="afect-radio-cell">' +
            '<input type="radio" name="afect_' + af.id + '" value="NO" ' + noChecked + ' disabled> NO' +
            '</td>' +
            '</tr>';
    });

    var modalHTML = '<div class="modal-afectaciones-overlay" id="modalAfectaciones">' +
        '<div class="modal-afectaciones-container">' +
        '<div class="modal-afectaciones-header">' +
        '<span class="modal-afectaciones-titulo">AFECTACIONES</span>' +
        '<button class="modal-afectaciones-close" onclick="cerrarModalAfectaciones()">×</button>' +
        '</div>' +
        '<div class="modal-afectaciones-codigo">' +
        '<strong>Código:</strong> ' + codigo + '  -  ' + descripcion +
        '</div>' +
        '<div class="modal-afectaciones-body">' +
        '<table class="tabla-afectaciones">' +
        '<thead>' +
        '<tr>' +
        '<th class="afect-th-descripcion">Descripción</th>' +
        '<th class="afect-th-afecto" colspan="2">¿Afecto?</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' + filasHTML + '</tbody>' +
        '</table>' +
        '</div>' +
        '<div class="modal-afectaciones-footer">' +
        '<button class="btn btn-secondary" onclick="cerrarModalAfectaciones()">Cerrar</button>' +
        '</div>' +
        '</div>' +
        '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function cerrarModalAfectaciones() {
    var modal = document.getElementById('modalAfectaciones');
    if (modal) modal.remove();
}
var datosEmpleador = null;
var menuActivo = "empleador";
var seccionActiva = "modificar";
var trabajadoresCargados = [];
var trabajadoresFiltrados = [];
var sincronizacionCompletada = false;
var fechaSincronizacion = null;
var paginaActual = 1;
var registrosPorPagina = 10;
var subtabActivo = "trabajadores";
var archivosImportados = { jor: false, rem: false };
var trabajadorSeleccionado = null;
var panelDetalleAbierto = false;

// ========== LOGICA MANTENIMIENTO DE CONCEPTOS ==========
var conceptosMaestros = [
    { codigo: '0100', descripcion: 'INGRESOS: REMUNERACIONES', hijos: catalogoIngresos },
    { codigo: '0200', descripcion: 'INGRESOS: ASIGNACIONES', hijos: catalogoAsignaciones },
    { codigo: '0300', descripcion: 'INGRESOS: BONIFICACIONES', hijos: catalogoBonificaciones },
    { codigo: '0400', descripcion: 'INGRESOS: GRATIFICACIONES / AGUINALDOS', hijos: catalogoGratificaciones },
    { codigo: '0500', descripcion: 'INGRESOS: INDEMNIZACIONES', hijos: catalogoIndemnizaciones },
    { codigo: '0600', descripcion: 'TRIBUTOS Y APORTES DEL TRABAJADOR', hijos: catalogoAportesTrabajador },
    { codigo: '0700', descripcion: 'DESCUENTOS AL TRABAJADOR', hijos: catalogoDescuentos },
    { codigo: '0800', descripcion: 'TRIBUTOS Y APORTES DEL EMPLEADOR', hijos: catalogoAportesEmpleador },
    { codigo: '0900', descripcion: 'CONCEPTOS VARIOS', hijos: catalogoVarios },
    { codigo: '1000', descripcion: 'OTROS CONCEPTOS', hijos: catalogoOtros }
];

// ========== INICIALIZACION ==========
document.addEventListener("DOMContentLoaded", function () {
    verificarSesion();
    cargarDatosEmpleador();
    actualizarStatusBar();
    inicializarFechaTRegistro();
    inicializarCampoPeriodo();
    crearInputArchivo();
    cargarConceptosDesdeStorage(); // Cargar conceptos personalizados del grupo 1000

    setInterval(actualizarStatusBar, 60000);
});

// ========== CREAR INPUT DE ARCHIVO OCULTO ==========
function crearInputArchivo() {
    var input = document.createElement("input");
    input.type = "file";
    input.id = "inputArchivoPlame";
    input.accept = ".jor,.rem,.JOR,.REM";
    input.style.display = "none";
    input.addEventListener("change", procesarArchivoSeleccionado);
    document.body.appendChild(input);
}

// ========== VERIFICAR SESION ==========
function verificarSesion() {
    var empleador = sessionStorage.getItem("plame_empleador");
    if (!empleador) {
        window.location.href = "plame-login.php";
        return false;
    }
    datosEmpleador = JSON.parse(empleador);
    return true;
}

// ========== CARGAR DATOS DEL EMPLEADOR ==========
function cargarDatosEmpleador() {
    if (!datosEmpleador) return;

    document.getElementById("empRuc").value = datosEmpleador.ruc || "";
    document.getElementById("empRazonSocial").value = datosEmpleador.razonSocial || "";

    var declRuc = document.getElementById("declRuc");
    var declRazon = document.getElementById("declRazonSocial");
    if (declRuc) declRuc.value = datosEmpleador.ruc || "";
    if (declRazon) declRazon.value = datosEmpleador.razonSocial || "";

    var selectTipo = document.getElementById("empTipoEmpleador");
    if (selectTipo && datosEmpleador.tipoEmpleador) {
        selectTipo.value = datosEmpleador.tipoEmpleador;
    }

    if (datosEmpleador.esRemype) {
        document.getElementById("remypeSi").checked = true;
    } else {
        document.getElementById("remypeNo").checked = true;
    }

    if (datosEmpleador.aportaSenati) {
        document.getElementById("senatiSi").checked = true;
    } else {
        document.getElementById("senatiNo").checked = true;
    }

    if (datosEmpleador.tieneConvenio) {
        document.getElementById("convenioSi").checked = true;
        document.getElementById("tab-convenio").classList.remove("tab-disabled");
    } else {
        document.getElementById("convenioNo").checked = true;
    }

    document.getElementById("statusUsuario").textContent = "Usuario: " + datosEmpleador.usuario;

    // Llenar cabecera de Mantenimiento de Conceptos
    var conceptosRuc = document.getElementById("conceptosRuc");
    var conceptosRazon = document.getElementById("conceptosRazonSocial");
    if (conceptosRuc) conceptosRuc.textContent = datosEmpleador.ruc || "";
    if (conceptosRazon) conceptosRazon.textContent = datosEmpleador.razonSocial || "";
}

var conceptoMaestroSeleccionado = null;

function cargarMantenimientoConceptos() {
    var tbody = document.getElementById("tbodyConceptosMaestro");
    if (!tbody) return;

    // Si ya hay seleccionado, renderizar solo ese, sino todos
    if (conceptoMaestroSeleccionado) {
        renderizarTablaMaestraUnica(conceptoMaestroSeleccionado);
    } else {
        renderizarTablaMaestraCompleta();
    }
}

function renderizarTablaMaestraCompleta() {
    var tbody = document.getElementById("tbodyConceptosMaestro");
    tbody.innerHTML = "";

    // Ocultar detalle y link
    document.getElementById("containerTablaDetalle").style.display = "none";
    document.getElementById("tituloDetalleConcepto").style.display = "none";
    document.getElementById("containerCerrarDetalle").style.display = "none";

    conceptosMaestros.forEach(function (c) {
        var tr = document.createElement("tr");
        tr.onclick = function () { seleccionarConceptoMaestro(c.codigo); };

        tr.innerHTML =
            '<td class="text-center">' + c.codigo + '</td>' +
            '<td>' + c.descripcion + '</td>';

        tbody.appendChild(tr);
    });
}

function renderizarTablaMaestraUnica(concepto) {
    var tbody = document.getElementById("tbodyConceptosMaestro");
    tbody.innerHTML = "";

    var tr = document.createElement("tr");
    tr.className = "active"; // style selected
    // No onclick here, or maybe onclick does nothing

    tr.innerHTML =
        '<td class="text-center">' + concepto.codigo + '</td>' +
        '<td>' + concepto.descripcion + '</td>';

    tbody.appendChild(tr);

    // Mostrar detalle y link
    document.getElementById("containerTablaDetalle").style.display = "block";
    document.getElementById("tituloDetalleConcepto").style.display = "flex";
    document.getElementById("containerCerrarDetalle").style.display = "block";

    cargarDetalleConceptos(concepto);
}

function seleccionarConceptoMaestro(codigo) {
    var concepto = conceptosMaestros.find(function (c) { return c.codigo === codigo; });
    if (concepto) {
        conceptoMaestroSeleccionado = concepto;
        renderizarTablaMaestraUnica(concepto);
    }
}

function cerrarDetalleConcepto(e) {
    if (e) e.preventDefault();
    conceptoMaestroSeleccionado = null;
    renderizarTablaMaestraCompleta();
}

function cargarDetalleConceptos(maestro) {
    var tbody = document.getElementById("tbodyConceptosDetalle");
    if (!tbody) return;

    tbody.innerHTML = "";

    // Desmarcar todos
    var checkTodos = document.getElementById("checkTodosConceptos");
    if (checkTodos) checkTodos.checked = false;

    // Verificar si es el grupo 1000 - OTROS CONCEPTOS (personalizable por el usuario)
    var esGrupo1000 = maestro.codigo === '1000';

    // Actualizar el footer de conceptos según el grupo
    actualizarFooterConceptos(esGrupo1000);

    if (esGrupo1000) {
        // Para el grupo 1000, cargar los conceptos personalizados del usuario
        cargarConceptosPersonalizados(tbody);
        return;
    }

    // Para los demás grupos, mostrar los conceptos predefinidos
    if (!maestro.hijos || maestro.hijos.length === 0) {
        for (var i = 0; i < 3; i++) {
            tbody.innerHTML += '<tr><td>&nbsp;</td><td></td><td></td><td></td></tr>';
        }
        return;
    }

    maestro.hijos.forEach(function (h) {
        var tr = document.createElement("tr");

        // Usar la propiedad seleccionado del catálogo o mantener algunos por defecto
        var isChecked = h.seleccionado || ['0121', '0201', '0605', '0608', '0804'].includes(h.codigo);
        var afectacionIcon = '<div class="lupa-icon" onclick="abrirModalAfectaciones(\'' + h.codigo + '\', \'' + h.descripcion.replace(/'/g, "\\'") + '\')" title="Ver afectaciones">🔍</div>';

        tr.innerHTML =
            '<td class="text-center">' + h.codigo + '</td>' +
            '<td>' + h.descripcion + '</td>' +
            '<td class="text-center">' + afectacionIcon + '</td>' +
            '<td class="text-center"><input type="checkbox" class="check-concepto" ' + (isChecked ? 'checked' : '') + '></td>';

        tbody.appendChild(tr);
    });
}

// Función para cargar los conceptos personalizados del grupo 1000
function cargarConceptosPersonalizados(tbody) {
    // Si no hay conceptos personalizados, mostrar la primera fila vacía editable
    if (conceptosPersonalizados.length === 0) {
        var tr = document.createElement("tr");
        tr.innerHTML =
            '<td class="text-center">1001</td>' +
            '<td><input type="text" class="input-descripcion-concepto" data-codigo="1001" placeholder="" maxlength="100"></td>' +
            '<td class="text-center"><div class="lupa-icon" onclick="abrirModalAfectacionesPersonalizado(\'1001\')" title="Configurar afectaciones">🔍</div></td>' +
            '<td class="text-center"><input type="checkbox" class="check-concepto" checked></td>';
        tbody.appendChild(tr);
    } else {
        // Mostrar los conceptos personalizados existentes
        conceptosPersonalizados.forEach(function (concepto) {
            var tr = document.createElement("tr");
            tr.innerHTML =
                '<td class="text-center">' + concepto.codigo + '</td>' +
                '<td><input type="text" class="input-descripcion-concepto" data-codigo="' + concepto.codigo + '" value="' + (concepto.descripcion || '') + '" maxlength="100"></td>' +
                '<td class="text-center"><div class="lupa-icon" onclick="abrirModalAfectacionesPersonalizado(\'' + concepto.codigo + '\')" title="Configurar afectaciones">🔍</div></td>' +
                '<td class="text-center"><input type="checkbox" class="check-concepto" ' + (concepto.seleccionado ? 'checked' : '') + '></td>';
            tbody.appendChild(tr);
        });
    }

    // Agregar filas vacías para completar visualmente
    var filasActuales = conceptosPersonalizados.length || 1;
    for (var i = filasActuales; i < 5; i++) {
        tbody.innerHTML += '<tr><td>&nbsp;</td><td></td><td></td><td></td></tr>';
    }
}

// Función para actualizar el footer de conceptos según el grupo
function actualizarFooterConceptos(esGrupo1000) {
    var footerConceptos = document.querySelector('.conceptos-footer');
    if (!footerConceptos) return;

    if (esGrupo1000) {
        // Mostrar botones Grabar y Nuevo para el grupo 1000
        footerConceptos.innerHTML =
            '<button class="btn btn-primary" onclick="grabarConceptosPersonalizados()">Grabar</button>' +
            '<button class="btn btn-secondary btn-nuevo-concepto" onclick="agregarNuevoConcepto()">Nuevo</button>';
    } else {
        // Solo mostrar botón Grabar para los demás grupos
        footerConceptos.innerHTML =
            '<button class="btn btn-primary" onclick="grabarConceptos()">Grabar</button>';
    }
}

// Función para agregar un nuevo concepto personalizado
function agregarNuevoConcepto() {
    // Verificar que no se exceda el máximo de 30 conceptos
    if (conceptosPersonalizados.length >= 30) {
        mostrarAlertaPlame("Se ha alcanzado el máximo de 30 conceptos personalizados.");
        return;
    }

    // Primero guardar los valores actuales de los inputs
    guardarValoresInputsConceptos();

    // Calcular el siguiente código disponible
    var siguienteCodigo = 1001 + conceptosPersonalizados.length;

    // Agregar nuevo concepto vacío
    conceptosPersonalizados.push({
        codigo: siguienteCodigo.toString(),
        descripcion: '',
        seleccionado: true,
        afectaciones: {}
    });

    // Recargar la tabla
    var tbody = document.getElementById("tbodyConceptosDetalle");
    if (tbody) {
        tbody.innerHTML = "";
        cargarConceptosPersonalizados(tbody);
    }

    // Enfocar el nuevo input
    setTimeout(function () {
        var nuevoInput = document.querySelector('input[data-codigo="' + siguienteCodigo + '"]');
        if (nuevoInput) nuevoInput.focus();
    }, 100);
}

// Función para guardar los valores de los inputs de conceptos
function guardarValoresInputsConceptos() {
    var inputs = document.querySelectorAll('.input-descripcion-concepto');
    inputs.forEach(function (input) {
        var codigo = input.getAttribute('data-codigo');
        var descripcion = input.value.trim();

        var conceptoExistente = conceptosPersonalizados.find(function (c) { return c.codigo === codigo; });

        if (conceptoExistente) {
            conceptoExistente.descripcion = descripcion;
        } else if (descripcion) {
            conceptosPersonalizados.push({
                codigo: codigo,
                descripcion: descripcion,
                seleccionado: true,
                afectaciones: {}
            });
        }
    });

    // Actualizar checkboxes
    var checkboxes = document.querySelectorAll('.check-concepto');
    checkboxes.forEach(function (checkbox, index) {
        if (conceptosPersonalizados[index]) {
            conceptosPersonalizados[index].seleccionado = checkbox.checked;
        }
    });
}

// Función para grabar los conceptos personalizados
function grabarConceptosPersonalizados() {
    guardarValoresInputsConceptos();

    // Filtrar conceptos vacíos
    conceptosPersonalizados = conceptosPersonalizados.filter(function (c) {
        return c.descripcion && c.descripcion.trim() !== '';
    });

    // Reordenar códigos
    conceptosPersonalizados.forEach(function (c, index) {
        c.codigo = (1001 + index).toString();
    });

    // Actualizar el catálogo
    catalogoOtros = conceptosPersonalizados.map(function (c) {
        return { codigo: c.codigo, descripcion: c.descripcion, seleccionado: c.seleccionado };
    });

    // Guardar en localStorage
    try {
        localStorage.setItem('plame_conceptos_personalizados', JSON.stringify(conceptosPersonalizados));
    } catch (e) { }

    mostrarAlertaExitoPlame("Los conceptos se grabaron satisfactoriamente.");

    // Recargar la tabla
    var tbody = document.getElementById("tbodyConceptosDetalle");
    if (tbody) {
        tbody.innerHTML = "";
        cargarConceptosPersonalizados(tbody);
    }
}

// Función para abrir modal de afectaciones para conceptos personalizados (editables)
function abrirModalAfectacionesPersonalizado(codigo) {
    var concepto = conceptosPersonalizados.find(function (c) { return c.codigo === codigo; });
    var afectaciones = concepto ? (concepto.afectaciones || {}) : {};
    var descripcion = concepto ? concepto.descripcion : '';

    if (!descripcion) {
        var inputDesc = document.querySelector('input[data-codigo="' + codigo + '"]');
        if (inputDesc) descripcion = inputDesc.value || '';
    }

    var filasHTML = '';
    listaAfectaciones.forEach(function (af) {
        var valor = afectaciones[af.id];
        var siChecked = valor === true ? 'checked' : '';
        var noChecked = valor !== true ? 'checked' : '';

        filasHTML += '<tr>' +
            '<td class="afect-descripcion">' + af.descripcion + '</td>' +
            '<td class="afect-radio-cell"><input type="radio" name="afect_' + af.id + '" value="SI" ' + siChecked + '> SI</td>' +
            '<td class="afect-radio-cell"><input type="radio" name="afect_' + af.id + '" value="NO" ' + noChecked + '> NO</td>' +
            '</tr>';
    });

    var modalHTML = '<div class="modal-afectaciones-overlay" id="modalAfectaciones">' +
        '<div class="modal-afectaciones-container">' +
        '<div class="modal-afectaciones-header">' +
        '<span class="modal-afectaciones-titulo">AFECTACIONES</span>' +
        '<button class="modal-afectaciones-close" onclick="cerrarModalAfectaciones()">×</button>' +
        '</div>' +
        '<div class="modal-afectaciones-codigo">' +
        '<strong>Código:</strong> ' + codigo + '  -  ' + (descripcion || '(Sin descripción)') +
        '</div>' +
        '<div class="modal-afectaciones-body">' +
        '<table class="tabla-afectaciones">' +
        '<thead><tr><th class="afect-th-descripcion">Descripción</th><th class="afect-th-afecto" colspan="2">¿Afecto?</th></tr></thead>' +
        '<tbody>' + filasHTML + '</tbody>' +
        '</table>' +
        '</div>' +
        '<div class="modal-afectaciones-footer">' +
        '<button class="btn btn-primary" onclick="guardarAfectacionesPersonalizado(\'' + codigo + '\')">Grabar</button>' +
        '<button class="btn btn-secondary" onclick="cerrarModalAfectaciones()" style="margin-left: 10px;">Cancelar</button>' +
        '</div>' +
        '</div>' +
        '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Función para guardar las afectaciones de un concepto personalizado
function guardarAfectacionesPersonalizado(codigo) {
    var concepto = conceptosPersonalizados.find(function (c) { return c.codigo === codigo; });

    if (!concepto) {
        concepto = { codigo: codigo, descripcion: '', seleccionado: true, afectaciones: {} };
        conceptosPersonalizados.push(concepto);
    }

    listaAfectaciones.forEach(function (af) {
        var radioSi = document.querySelector('input[name="afect_' + af.id + '"][value="SI"]');
        if (radioSi) concepto.afectaciones[af.id] = radioSi.checked;
    });

    cerrarModalAfectaciones();
    mostrarAlertaExitoPlame("Las afectaciones se guardaron correctamente.");
}

// Cargar conceptos personalizados desde localStorage al iniciar
function cargarConceptosDesdeStorage() {
    try {
        var guardados = localStorage.getItem('plame_conceptos_personalizados');
        if (guardados) {
            conceptosPersonalizados = JSON.parse(guardados);
            catalogoOtros = conceptosPersonalizados.map(function (c) {
                return { codigo: c.codigo, descripcion: c.descripcion, seleccionado: c.seleccionado };
            });
        }
    } catch (e) { }
}

function toggleTodosConceptos(checkbox) {
    var checks = document.querySelectorAll('.check-concepto');
    checks.forEach(function (c) {
        c.checked = checkbox.checked;
    });
}

function grabarConceptos() {
    mostrarAlertaExito("Los conceptos se grabaron satisfactoriamente.");
}

// Hook para cargar conceptos cuando se abre el tab
var _cambiarTabOriginal = window.cambiarTab;
window.cambiarTab = function (tabId) {
    _cambiarTabOriginal(tabId);
    if (tabId === 'conceptos') {
        cargarMantenimientoConceptos();
    }
};

// ========== INICIALIZAR CAMPO PERIODO TRIBUTARIO ==========
function inicializarCampoPeriodo() {
    var campoPeriodo = document.getElementById("declPeriodo");
    if (!campoPeriodo) return;

    campoPeriodo.addEventListener("input", function (e) {
        var valor = e.target.value.replace(/[^0-9]/g, "");
        if (valor.length > 2) valor = valor.substring(0, 2) + "/" + valor.substring(2);
        if (valor.length > 7) valor = valor.substring(0, 7);
        e.target.value = valor;
    });

    campoPeriodo.addEventListener("blur", function (e) {
        var valor = e.target.value;
        if (valor.length > 0 && valor.length < 7) return;
        if (valor.length === 7) {
            var partes = valor.split("/");
            var mes = parseInt(partes[0], 10);
            var anio = parseInt(partes[1], 10);
            if (mes < 1 || mes > 12) { mostrarAlerta("El mes debe estar entre 01 y 12."); e.target.value = ""; return; }
            if (anio < 2020 || anio > 2030) { mostrarAlerta("El año debe estar entre 2020 y 2030."); e.target.value = ""; return; }
        }
    });
}

// ========== INICIALIZAR FECHA T-REGISTRO ==========
function inicializarFechaTRegistro() {
    var fechaInput = document.getElementById("fechaTRegistro");
    if (fechaInput) {
        var ahora = new Date();
        var fecha = ahora.getFullYear() + "-" + String(ahora.getMonth() + 1).padStart(2, "0") + "-" + String(ahora.getDate()).padStart(2, "0") + " " + String(ahora.getHours()).padStart(2, "0") + ":" + String(ahora.getMinutes()).padStart(2, "0") + ":" + String(ahora.getSeconds()).padStart(2, "0");
        fechaInput.value = fecha;
    }
}

// ========== ACTUALIZAR BARRA DE ESTADO ==========
function actualizarStatusBar() {
    var ahora = new Date();
    var opciones = { weekday: "long", year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" };
    var statusFecha = document.getElementById("statusFecha");
    if (statusFecha) statusFecha.textContent = ahora.toLocaleDateString("es-PE", opciones);
}

// ========== GENERAR DATOS ALEATORIOS PARA TRABAJADOR ==========
function generarDatosAleatoriosTrabajador(trabajador) {
    // Datos del trabajador
    var tipoTrab = catalogoTipoTrabajador[Math.floor(Math.random() * catalogoTipoTrabajador.length)];
    var regimenSalud = catalogoRegimenSalud[Math.floor(Math.random() * catalogoRegimenSalud.length)];
    var regimenPension = catalogoRegimenPensionario[Math.floor(Math.random() * catalogoRegimenPensionario.length)];

    trabajador.datosLaborales = {
        tipoTrabajador: tipoTrab,
        regimenSalud: regimenSalud,
        regimenPensionario: regimenPension,
        fechaInicio: '01/05/2016',
        fechaFin: '',
        situacion: 'ACTIVO O SUBSIDIADO',
        aportaSCTR: Math.random() > 0.5,
        aportaEssaludVida: Math.random() > 0.7 ? Math.floor(Math.random() * 3) + 1 : 0
    };

    // Jornada laboral
    var diasLab = trabajador.diasLab || 31;
    var horasOrdinarias = diasLab * 8;
    var horasSobretiempo = Math.floor(Math.random() * 20);

    trabajador.jornadaLaboral = {
        diasLaborados: diasLab,
        diasSubsidiados: 0,
        diasNoLaborados: 0,
        totalDias: diasLab,
        horasOrdinarias: horasOrdinarias,
        horasSobretiempo: horasSobretiempo,
        totalHoras: horasOrdinarias + horasSobretiempo
    };

    // Ingresos
    var sueldoBase = trabajador.ingresos || (1025 + Math.floor(Math.random() * 2000));
    var asignacionFamiliar = Math.random() > 0.5 ? 102.50 : 0;

    trabajador.detalleIngresos = [
        { codigo: '0121', descripcion: 'REMUNERACIÓN O JORNAL BÁSICO', devengado: sueldoBase, pagado: sueldoBase },
        { codigo: '0201', descripcion: 'ASIGNACIÓN FAMILIAR', devengado: asignacionFamiliar, pagado: asignacionFamiliar }
    ];

    if (horasSobretiempo > 0) {
        var montoHorasExtras = Math.round((sueldoBase / 240) * horasSobretiempo * 1.25 * 100) / 100;
        trabajador.detalleIngresos.push({ codigo: '0105', descripcion: 'TRABAJO EN SOBRETIEMPO (HORAS EXTRAS) 25%', devengado: montoHorasExtras, pagado: montoHorasExtras });
    }

    trabajador.totalIngresos = trabajador.detalleIngresos.reduce(function (sum, i) { return sum + i.devengado; }, 0);
    trabajador.ingresos = trabajador.totalIngresos;

    // Descuentos
    trabajador.detalleDescuentos = [];
    if (Math.random() > 0.7) {
        var adelanto = Math.round(Math.random() * 200 * 100) / 100;
        trabajador.detalleDescuentos.push({ codigo: '0701', descripcion: 'ADELANTO', monto: adelanto });
    }
    trabajador.totalDescuentos = trabajador.detalleDescuentos.reduce(function (sum, d) { return sum + d.monto; }, 0);
    trabajador.descuentos = trabajador.totalDescuentos;

    // ========== APORTES DEL TRABAJADOR (según SUNAT/SBS 2025) ==========
    var baseCalculo = trabajador.totalIngresos;

    // Determinar si es ONP o AFP (aleatorio para simulación, en real viene del T-REGISTRO)
    var esAFP = trabajador.datosLaborales && trabajador.datosLaborales.regimenPensionario
        ? trabajador.datosLaborales.regimenPensionario !== '01'
        : Math.random() > 0.3; // 70% AFP, 30% ONP

    var aportePension = 0;
    var primaSeguro = 0;
    var comisionAFP = 0;

    if (esAFP) {
        // AFP: Aporte obligatorio 10% + Prima de seguro 1.37% + Comisión (variable, usamos 1.55% promedio)
        aportePension = Math.round(baseCalculo * 0.10 * 100) / 100;  // 10% aporte obligatorio
        primaSeguro = Math.round(baseCalculo * 0.0137 * 100) / 100;   // 1.37% prima de seguro
        comisionAFP = Math.round(baseCalculo * 0.0155 * 100) / 100;   // ~1.55% comisión promedio
    } else {
        // ONP: 13% de la remuneración
        aportePension = Math.round(baseCalculo * 0.13 * 100) / 100;
    }

    // Renta de 5ta Categoría (cálculo simplificado mensual según SUNAT)
    // UIT 2025 = S/ 5,350 | 7 UIT = S/ 37,450 anuales
    // Deducción mensual aproximada = 37,450 / 12 = S/ 3,120.83
    var UIT_2025 = 5350;
    var deduccionMensual = (7 * UIT_2025) / 12; // S/ 3,120.83
    var rentaQuinta = 0;

    // Solo aplica si el ingreso mensual supera la deducción mensual (aprox S/ 3,121)
    if (baseCalculo > deduccionMensual) {
        // Cálculo simplificado: proyectamos anualmente
        var rentaBrutaAnual = baseCalculo * 14; // 12 sueldos + 2 gratificaciones
        var rentaNetaAnual = rentaBrutaAnual - (7 * UIT_2025); // Deducción de 7 UIT

        if (rentaNetaAnual > 0) {
            // Aplicar escala progresiva
            var impuestoAnual = 0;
            var tramo1 = 5 * UIT_2025;  // Hasta 5 UIT: 8%
            var tramo2 = 20 * UIT_2025; // De 5 a 20 UIT: 14%
            var tramo3 = 35 * UIT_2025; // De 20 a 35 UIT: 17%
            var tramo4 = 45 * UIT_2025; // De 35 a 45 UIT: 20%
            // Más de 45 UIT: 30%

            if (rentaNetaAnual <= tramo1) {
                impuestoAnual = rentaNetaAnual * 0.08;
            } else if (rentaNetaAnual <= tramo2) {
                impuestoAnual = (tramo1 * 0.08) + ((rentaNetaAnual - tramo1) * 0.14);
            } else if (rentaNetaAnual <= tramo3) {
                impuestoAnual = (tramo1 * 0.08) + ((tramo2 - tramo1) * 0.14) + ((rentaNetaAnual - tramo2) * 0.17);
            } else if (rentaNetaAnual <= tramo4) {
                impuestoAnual = (tramo1 * 0.08) + ((tramo2 - tramo1) * 0.14) + ((tramo3 - tramo2) * 0.17) + ((rentaNetaAnual - tramo3) * 0.20);
            } else {
                impuestoAnual = (tramo1 * 0.08) + ((tramo2 - tramo1) * 0.14) + ((tramo3 - tramo2) * 0.17) + ((tramo4 - tramo3) * 0.20) + ((rentaNetaAnual - tramo4) * 0.30);
            }

            // Retención mensual (dividir entre 12 para simplificar)
            rentaQuinta = Math.round((impuestoAnual / 12) * 100) / 100;
        }
    }

    // Construir array de aportes del trabajador
    trabajador.aportesDelTrabajador = [];

    if (esAFP) {
        // AFP
        trabajador.aportesDelTrabajador.push({ codigo: '0608', descripcion: 'SPP - APORTACIÓN OBLIGATORIA', baseCalculo: baseCalculo, monto: aportePension });
        trabajador.aportesDelTrabajador.push({ codigo: '0606', descripcion: 'PRIMA DE SEGURO AFP', baseCalculo: baseCalculo, monto: primaSeguro });
        trabajador.aportesDelTrabajador.push({ codigo: '0601', descripcion: 'COMISIÓN AFP PORCENTUAL', baseCalculo: baseCalculo, monto: comisionAFP });
    } else {
        // ONP
        trabajador.aportesDelTrabajador.push({ codigo: '0608', descripcion: 'SNP - SISTEMA NACIONAL DE PENSIONES', baseCalculo: baseCalculo, monto: aportePension });
    }

    if (rentaQuinta > 0) {
        trabajador.aportesDelTrabajador.push({ codigo: '0605', descripcion: 'RENTA QUINTA CATEGORÍA RETENCIONES', baseCalculo: baseCalculo, monto: rentaQuinta });
    }
    trabajador.totalAportesTrabajador = trabajador.aportesDelTrabajador.reduce(function (sum, a) { return sum + a.monto; }, 0);
    trabajador.aporteTrab = trabajador.totalAportesTrabajador;

    // ========== APORTES DEL EMPLEADOR (según SUNAT 2025) ==========
    // EsSalud: 9% de la remuneración
    var essalud = Math.round(baseCalculo * 0.09 * 100) / 100;

    // Seguro Vida Ley (D. Leg. 688): Aproximadamente 0.53% según mercado
    var seguroVida = Math.round(baseCalculo * 0.0053 * 100) / 100;

    trabajador.aportesDelEmpleador = [
        { codigo: '0804', descripcion: 'ESSALUD(REGULAR CBSSP AGRAR/AC)TRAB', baseCalculo: baseCalculo, monto: essalud },
        { codigo: '0803', descripcion: 'PÓLIZA DE SEGURO - D. LEG. 688', baseCalculo: '', monto: seguroVida }
    ];
    trabajador.totalAportesEmpleador = trabajador.aportesDelEmpleador.reduce(function (sum, a) { return sum + a.monto; }, 0);
    trabajador.aporteEmpl = trabajador.totalAportesEmpleador;

    // Neto a pagar
    trabajador.netoPagar = trabajador.totalIngresos - trabajador.totalDescuentos - trabajador.totalAportesTrabajador;

    return trabajador;
}

// ========== EJECUTAR SINCRONIZACION T-REGISTRO ==========
function ejecutarSincronizacion(tipo) {
    var ruc = datosEmpleador ? datosEmpleador.ruc : "";
    var ahora = new Date();
    var fechaHora = String(ahora.getDate()).padStart(2, "0") + "/" + String(ahora.getMonth() + 1).padStart(2, "0") + "/" + ahora.getFullYear() + " " + String(ahora.getHours()).padStart(2, "0") + ":" + String(ahora.getMinutes()).padStart(2, "0") + ":" + String(ahora.getSeconds()).padStart(2, "0");

    var overlay = document.createElement("div");
    overlay.className = "sync-modal-overlay";
    overlay.id = "modalSincronizacion";
    overlay.innerHTML = '<div class="sync-modal"><div class="sync-modal-header">PDT 0601 - Planilla Electrónica PLAME</div><div class="sync-modal-body"><div class="sync-info"><span class="sync-label">RUC:</span><span class="sync-value">' + ruc + '</span></div><div class="sync-info"><span>Proceso de sincronización a la fecha ' + fechaHora + '</span></div><div class="sync-progress-container"><div class="sync-progress-bar" id="syncProgressBar"></div></div><div class="sync-task" id="syncTask">Tarea 1 de 2: Descargando Datos: 0 %</div></div></div>';
    document.body.appendChild(overlay);
    simularProgreso(fechaHora, ruc);
}

// Obtener trabajadores del T-Registro desde localStorage
function obtenerTrabajadoresTRegistro(ruc) {
    var claveStorage = 'trabajadores_tregistro_' + ruc;
    var datosGuardados = localStorage.getItem(claveStorage);
    
    if (datosGuardados) {
        try {
            var trabajadores = JSON.parse(datosGuardados);
            console.log("✅ PLAME: Encontrados " + trabajadores.length + " trabajadores del T-Registro para RUC " + ruc);
            return trabajadores;
        } catch(e) {
            console.error("Error al leer trabajadores del T-Registro:", e);
        }
    }
    
    // Si no hay datos en el nuevo formato, intentar el formato antiguo
    var datosAntiguos = localStorage.getItem('trabajadores_tregistro_v2');
    if (datosAntiguos) {
        try {
            var trabajadores = JSON.parse(datosAntiguos);
            console.log("✅ PLAME: Encontrados " + trabajadores.length + " trabajadores del T-Registro (formato antiguo)");
            return trabajadores;
        } catch(e) {}
    }
    
    // Si no hay datos en localStorage, usar datos de ejemplo
    console.log("ℹ️ PLAME: No hay trabajadores en T-Registro para RUC " + ruc + ", usando datos de ejemplo");
    return trabajadoresTRegistro;
}

function simularProgreso(fechaHora, ruc) {
    var progressBar = document.getElementById("syncProgressBar");
    var taskText = document.getElementById("syncTask");
    var progreso = 0;
    var tarea = 1;

    var intervalo = setInterval(function () {
        progreso += Math.random() * 8 + 2;
        if (progreso >= 100 && tarea === 1) { progreso = 0; tarea = 2; }
        if (progreso > 100) progreso = 100;
        if (progressBar) progressBar.style.width = progreso + "%";
        if (taskText) taskText.textContent = tarea === 1 ? "Tarea 1 de 2: Descargando Datos: " + Math.round(progreso) + " %" : "Tarea 2 de 2: Procesando Información: " + Math.round(progreso) + " %";

        if (tarea === 2 && progreso >= 100) {
            clearInterval(intervalo);

            // Obtener trabajadores del T-Registro por RUC
            var trabajadoresDelTRegistro = obtenerTrabajadoresTRegistro(ruc);
            
            // Crear trabajadores con estructura inicial para PLAME
            trabajadoresCargados = trabajadoresDelTRegistro.map(function (t, index) {
                return {
                    id: t.id || (index + 1),
                    tipoDoc: t.tipoDoc || '01-DNI',
                    numDoc: t.numDoc || t.numeroDocumento || '',
                    apellidos: t.apellidos || (t.apellidoPaterno + ' ' + t.apellidoMaterno) || '',
                    nombres: t.nombres || '',
                    apellidoPaterno: t.apellidoPaterno || '',
                    apellidoMaterno: t.apellidoMaterno || '',
                    diasLab: 0,
                    ingresos: 0,
                    descuentos: 0,
                    aporteTrab: 0,
                    netoPagar: 0,
                    aporteEmpl: 0,
                    estado: 'P',
                    jorImportado: false,
                    remImportado: false
                };
            });

            trabajadoresFiltrados = trabajadoresCargados.slice();
            sincronizacionCompletada = true;
            fechaSincronizacion = fechaHora;
            archivosImportados = { jor: false, rem: false };

            setTimeout(function () {
                var modalSinc = document.getElementById("modalSincronizacion");
                if (modalSinc) modalSinc.remove();
                mostrarSincronizacionExitosa(trabajadoresCargados.length);
            }, 300);
        }
    }, 100);
}

function mostrarSincronizacionExitosa(cantidadTrabajadores) {
    var mensaje = cantidadTrabajadores > 0 
        ? 'Concluyó el proceso de carga de prestadores del T-REGISTRO a la declaración.<br><br>Se sincronizaron <b>' + cantidadTrabajadores + '</b> trabajadores.'
        : 'Concluyó el proceso de carga de prestadores del T-REGISTRO a la declaración.<br><br>No se encontraron trabajadores registrados.';
    
    var overlay = document.createElement("div");
    overlay.className = "sync-modal-overlay";
    overlay.innerHTML = '<div class="sync-modal sync-modal-completado"><div class="sync-modal-header">PDT 0601 - Planilla Electrónica PLAME</div><div class="sync-modal-body-completado"><div class="sync-icono-exito">ℹ</div><div class="sync-mensaje-exito">' + mensaje + '</div></div><div class="sync-modal-footer"><button class="btn btn-secondary" onclick="cerrarModalSync(this)">Aceptar</button></div></div>';
    document.body.appendChild(overlay);

    var fechaInput = document.getElementById("fechaTRegistro");
    if (fechaInput && fechaSincronizacion) {
        var partes = fechaSincronizacion.split(" ");
        var fechaParts = partes[0].split("/");
        fechaInput.value = fechaParts[2] + "-" + fechaParts[1] + "-" + fechaParts[0] + " " + partes[1];
    }
}

function cerrarModalSync(btn) {
    var overlay = btn.closest(".sync-modal-overlay");
    if (overlay) overlay.remove();
}

// ========== IMPORTAR ARCHIVO ==========
function importarArchivo() {
    if (!sincronizacionCompletada) {
        mostrarAlerta("Debe sincronizar con T-REGISTRO antes de importar archivos.");
        return;
    }
    document.getElementById("inputArchivoPlame").click();
}

function procesarArchivoSeleccionado(e) {
    var archivo = e.target.files[0];
    if (!archivo) return;

    var nombreArchivo = archivo.name;
    var extension = nombreArchivo.split('.').pop().toLowerCase();

    if (extension !== 'jor' && extension !== 'rem') {
        mostrarAlerta("Tipo de archivo no válido.\n\nSolo se permiten archivos .JOR y .REM");
        e.target.value = "";
        return;
    }

    var tipoArchivo = extension === 'jor' ? 'Trabajador - Datos de la Jornada Laboral' : 'Trabajador - Detalle de ingresos, tributos y descuentos';

    mostrarModalImportacion(nombreArchivo, tipoArchivo, extension);

    var reader = new FileReader();
    reader.onload = function (event) {
        var contenido = event.target.result;
        setTimeout(function () {
            procesarContenidoArchivo(contenido, extension, nombreArchivo);
        }, 500);
    };
    reader.readAsText(archivo);

    e.target.value = "";
}

function mostrarModalImportacion(nombreArchivo, tipoArchivo, extension) {
    var overlay = document.createElement("div");
    overlay.className = "sync-modal-overlay";
    overlay.id = "modalImportacion";
    overlay.innerHTML =
        '<div class="import-modal">' +
        '<div class="import-modal-header">Importación - Plame<button onclick="cancelarImportacion()" class="import-close">×</button></div>' +
        '<div class="import-modal-body">' +
        '<div class="import-info"><span class="import-label">Archivo actual:</span><span class="import-value">' + nombreArchivo + '</span></div>' +
        '<div class="import-tipo">' + tipoArchivo + '</div>' +
        '<div class="import-progress-container"><div class="import-progress-bar" id="importProgressBar"></div><span class="import-progress-text" id="importProgressText">0%</span></div>' +
        '<div class="import-stats">' +
        '<div class="import-stat"><span class="import-stat-label">Cantidad de registros:</span><span class="import-stat-value" id="importCantidad" style="color: green;">0</span></div>' +
        '<div class="import-stat"><span class="import-stat-label">Cantidad de errores:</span><span class="import-stat-value" id="importErrores" style="color: red;">0</span></div>' +
        '</div>' +
        '<div class="import-tiempo" id="importTiempo">00:00:00</div>' +
        '</div>' +
        '<div class="import-modal-footer"><button class="btn btn-secondary" onclick="cancelarImportacion()">Cancelar</button></div>' +
        '</div>';
    document.body.appendChild(overlay);
}

function procesarContenidoArchivo(contenido, extension, nombreArchivo) {
    var lineas = contenido.trim().split('\n');
    var registrosProcesados = 0;
    var errores = 0;
    var totalRegistros = lineas.length;
    var registrosActualizados = 0;

    var progressBar = document.getElementById("importProgressBar");
    var progressText = document.getElementById("importProgressText");
    var cantidadEl = document.getElementById("importCantidad");
    var erroresEl = document.getElementById("importErrores");

    var indice = 0;
    var intervalo = setInterval(function () {
        if (indice < lineas.length) {
            var linea = lineas[indice].trim();
            if (linea) {
                var resultado = procesarLineaArchivo(linea, extension);
                if (resultado.exito) {
                    registrosProcesados++;
                    if (resultado.actualizado) registrosActualizados++;
                } else {
                    errores++;
                }
            }
            indice++;

            var progreso = Math.round((indice / totalRegistros) * 100);
            if (progressBar) progressBar.style.width = progreso + "%";
            if (progressText) progressText.textContent = progreso + "%";
            if (cantidadEl) cantidadEl.textContent = registrosProcesados;
            if (erroresEl) erroresEl.textContent = errores;
        } else {
            clearInterval(intervalo);

            if (extension === 'jor') archivosImportados.jor = true;
            if (extension === 'rem') archivosImportados.rem = true;

            actualizarEstadoTrabajadores();
            trabajadoresFiltrados = trabajadoresCargados.slice();

            setTimeout(function () {
                var modalImport = document.getElementById("modalImportacion");
                if (modalImport) modalImport.remove();
                mostrarReporteImportacion(nombreArchivo, extension, totalRegistros, registrosProcesados, registrosActualizados, errores);
            }, 500);
        }
    }, 50);
}

function procesarLineaArchivo(linea, extension) {
    // Limpiar la línea de caracteres problemáticos
    linea = linea.replace(/"/g, '').replace(/\r/g, '').trim();
    
    // Ignorar líneas vacías o con errores de Excel
    if (!linea || linea.startsWith('#') || linea === '') {
        return { exito: true, actualizado: false };
    }
    
    var campos = linea.split('|');
    
    // Limpiar espacios de cada campo
    for (var i = 0; i < campos.length; i++) {
        campos[i] = campos[i].trim();
    }

    if (extension === 'jor') {
        // Formato JOR: TipoDoc|NumDoc|DiasLaborados|...|
        if (campos.length >= 3) {
            var numDoc = campos[1].trim();
            var diasLab = parseInt(campos[2]) || 0;
            
            // Buscar en horas si es valor muy alto (horas anuales)
            if (diasLab > 31) {
                diasLab = Math.round(diasLab / 8); // Convertir horas a días
            }

            var trabajador = trabajadoresCargados.find(function (t) {
                return t.numDoc === numDoc;
            });

            if (trabajador) {
                trabajador.diasLab = diasLab;
                trabajador.jorImportado = true;
                // Generar datos de jornada laboral
                trabajador.jornadaLaboral = {
                    diasLaborados: diasLab,
                    diasSubsidiados: 0,
                    diasNoLaborados: 0,
                    totalDias: diasLab,
                    horasOrdinarias: diasLab * 8,
                    horasSobretiempo: Math.floor(Math.random() * 20),
                    totalHoras: diasLab * 8 + Math.floor(Math.random() * 20)
                };
                return { exito: true, actualizado: true };
            } else {
                console.log('JOR: Trabajador no encontrado:', numDoc);
            }
        }
    } else if (extension === 'rem') {
        // Formato REM: TipoDoc|NumDoc|CodConcepto|Monto|MontoCalculo|
        // El archivo tiene múltiples líneas por trabajador (una por cada concepto)
        if (campos.length >= 4) {
            var numDoc = campos[1].trim();
            var codConcepto = campos[2].trim();
            // Manejar comas decimales europeas
            var monto = parseFloat((campos[3] || '0').replace(',', '.')) || 0;

            var trabajador = trabajadoresCargados.find(function (t) {
                return t.numDoc === numDoc;
            });

            if (trabajador) {
                // Inicializar objeto de conceptos si no existe
                if (!trabajador.conceptosImportados) {
                    trabajador.conceptosImportados = {};
                    trabajador.ingresos = 0;
                    trabajador.descuentos = 0;
                    trabajador.aporteTrab = 0;
                    trabajador.aporteEmpl = 0;
                }
                
                // Guardar el concepto
                trabajador.conceptosImportados[codConcepto] = monto;
                
                // Clasificar según código de concepto SUNAT
                // 01xx, 02xx = Ingresos (remuneraciones)
                // 03xx, 04xx = Descuentos
                // 05xx, 06xx = Aportes del trabajador
                // 07xx, 08xx = Aportes del empleador
                var codigoNum = parseInt(codConcepto);
                if (codigoNum >= 100 && codigoNum < 300) {
                    trabajador.ingresos += monto;
                } else if (codigoNum >= 300 && codigoNum < 500) {
                    trabajador.descuentos += monto;
                } else if (codigoNum >= 500 && codigoNum < 700) {
                    trabajador.aporteTrab += monto;
                } else if (codigoNum >= 700 && codigoNum < 900) {
                    trabajador.aporteEmpl += monto;
                } else {
                    // Códigos especiales como 0121 (sueldo básico) van a ingresos
                    if (codConcepto === '0121' || codConcepto === '0201') {
                        trabajador.ingresos += monto;
                    } else if (codConcepto === '0605' || codConcepto === '0606' || codConcepto === '0601') {
                        trabajador.aporteTrab += monto;
                    } else if (codConcepto === '0608') {
                        trabajador.aporteEmpl += monto;
                    }
                }
                
                trabajador.netoPagar = trabajador.ingresos - trabajador.descuentos - trabajador.aporteTrab;
                trabajador.remImportado = true;

                // Generar datos completos
                generarDatosAleatoriosTrabajador(trabajador);

                return { exito: true, actualizado: true };
            } else {
                console.log('REM: Trabajador no encontrado:', numDoc);
            }
        }
    }

    return { exito: true, actualizado: false };
}

function actualizarEstadoTrabajadores() {
    trabajadoresCargados.forEach(function (t) {
        if (t.jorImportado && t.remImportado) {
            t.estado = 'C';
        } else if (t.jorImportado) {
            t.estado = 'J';
        } else {
            t.estado = 'P';
        }
    });
}

function mostrarReporteImportacion(nombreArchivo, extension, totalRegistros, procesados, actualizados, errores) {
    var ahora = new Date();
    var fechaHora = String(ahora.getDate()).padStart(2, "0") + "/" + String(ahora.getMonth() + 1).padStart(2, "0") + "/" + ahora.getFullYear() + " - " + String(ahora.getHours()).padStart(2, "0") + ":" + String(ahora.getMinutes()).padStart(2, "0") + ":" + String(ahora.getSeconds()).padStart(2, "0");
    var tipoArchivo = extension === 'jor' ? 'Trabajador - Datos de la Jornada Laboral' : 'Trabajador - Detalle de ingresos, tributos y descuentos';

    var overlay = document.createElement("div");
    overlay.className = "sync-modal-overlay";
    overlay.innerHTML =
        '<div class="reporte-modal">' +
        '<div class="reporte-header">PDT 0601 - Planilla Electrónica PLAME</div>' +
        '<div class="reporte-body">' +
        '<h2 class="reporte-titulo">REPORTE DE IMPORTACIÓN DE ARCHIVOS</h2>' +
        '<div class="reporte-fecha">' + fechaHora + '</div>' +
        '<div class="reporte-seccion">' +
        '<h3>Datos del contribuyente</h3>' +
        '<p>RUC: ' + (datosEmpleador ? datosEmpleador.ruc : '') + '</p>' +
        '<p>Nombre: ' + (datosEmpleador ? datosEmpleador.razonSocial : '') + '</p>' +
        '</div>' +
        '<div class="reporte-seccion">' +
        '<h3>Datos del archivo validado</h3>' +
        '<p>Archivo: ' + tipoArchivo + '</p>' +
        '<p>Nombre: ' + nombreArchivo + '</p>' +
        '<p>Total registros del archivo: ' + totalRegistros + '</p>' +
        '<p>Número de registros importados: ' + procesados + '&nbsp;&nbsp;&nbsp;Actualizados: ' + actualizados + '</p>' +
        '<p>Número de registros con error: ' + errores + '</p>' +
        '</div>' +
        '<div class="reporte-seccion">' +
        '<h3>Mensaje</h3>' +
        '<p>Sr. Contribuyente, el archivo validado no presenta inconsistencias.</p>' +
        '</div>' +
        '</div>' +
        '<div class="reporte-footer">' +
        '<button class="btn btn-primary" onclick="cerrarReporte(this)"><span style="margin-right:5px;">✓</span> Descargar Constancia</button>' +
        '<button class="btn btn-secondary" onclick="cerrarReporte(this)"><span style="margin-right:5px;">✗</span> Salir</button>' +
        '</div>' +
        '</div>';
    document.body.appendChild(overlay);

    renderizarTablaTrabajadores();
}

function cerrarReporte(btn) {
    var overlay = btn.closest(".sync-modal-overlay");
    if (overlay) overlay.remove();
}

function cancelarImportacion() {
    var modal = document.getElementById("modalImportacion");
    if (modal) modal.remove();
}

// ========== PANEL DE DETALLE DEL TRABAJADOR (INLINE - ESTILO PLAME REAL) ==========
function editarTrabajador(id) {
    var trabajador = trabajadoresCargados.find(function (t) { return t.id === id; });
    if (!trabajador) return;

    // Solo generar datos si tiene JOR y REM importados
    if (!trabajador.datosLaborales && trabajador.jorImportado && trabajador.remImportado) {
        generarDatosAleatoriosTrabajador(trabajador);
    }
    
    // Si no tiene datos importados, inicializar con ceros
    if (!trabajador.datosLaborales) {
        trabajador.datosLaborales = {
            tipoTrabajador: '',
            regimenSalud: '',
            regimenPensionario: '',
            situacion: 'ACTIVO O SUBSIDIADO',
            diasEfectivos: trabajador.diasLab || 0,
            horasNormales: 0,
            horasSobretiempo: 0
        };
        trabajador.ingresos = trabajador.ingresos || 0;
        trabajador.descuentos = trabajador.descuentos || 0;
        trabajador.aporteTrab = trabajador.aporteTrab || 0;
        trabajador.aporteEmpl = trabajador.aporteEmpl || 0;
        trabajador.netoPagar = trabajador.netoPagar || 0;
        trabajador.conceptos = trabajador.conceptos || [];
        trabajador.tributos = trabajador.tributos || { essalud: 0, onp: 0, rentaQuinta: 0 };
    }

    trabajadorSeleccionado = trabajador;
    mostrarDetalleInline(trabajador);
}

// Mostrar el detalle del trabajador INLINE (dentro de la misma ventana)
function mostrarDetalleInline(t) {
    // Ocultar tabla principal y paginación
    var tablaContainer = document.querySelector('.tabla-container');
    var filtroContainer = document.querySelector('.detalle-filtro');
    var paginacion = document.getElementById('paginacionTrabajadores');

    if (tablaContainer) tablaContainer.style.display = 'none';
    if (filtroContainer) filtroContainer.style.display = 'none';
    if (paginacion) paginacion.style.display = 'none';

    // Mostrar vista de detalle
    var vistaDetalle = document.getElementById('vistaDetalleTrabajador');
    if (vistaDetalle) {
        vistaDetalle.style.display = 'block';
    }

    // Llenar tabla resumen
    var tbodyResumen = document.getElementById('tbodyResumenTrab');
    if (tbodyResumen) {
        var estadoIcono = t.estado === 'C' ? '<span class="estado-check">✓</span>' :
            t.estado === 'J' ? '<span class="estado-x">✗</span>' :
                '<span class="estado-pendiente">?</span>';
        tbodyResumen.innerHTML = '<tr id="fila-resumen-trabajador">' +
            '<td>' + t.numDoc + '</td>' +
            '<td>' + t.apellidos + ', ' + t.nombres + '</td>' +
            '<td>' + t.diasLab + '</td>' +
            '<td>' + (t.ingresos || 0).toFixed(2) + '</td>' +
            '<td>' + (t.descuentos || 0).toFixed(2) + '</td>' +
            '<td>' + (t.aporteTrab || 0).toFixed(2) + '</td>' +
            '<td>' + (t.netoPagar || 0).toFixed(2) + '</td>' +
            '<td>' + (t.aporteEmpl || 0).toFixed(2) + '</td>' +
            '<td>' + estadoIcono + '</td>' +
            '</tr>';
    }

    // Llenar contenido de cada pestaña
    document.getElementById('dcontent-datos').innerHTML = generarContenidoDatosInline(t);
    document.getElementById('dcontent-jornada').innerHTML = generarContenidoJornadaInline(t);
    document.getElementById('dcontent-ingresos').innerHTML = generarContenidoIngresosInline(t);
    document.getElementById('dcontent-descuentos').innerHTML = generarContenidoDescuentosInline(t);
    document.getElementById('dcontent-tributos').innerHTML = generarContenidoTributosInline(t);

    // Resetear a primera pestaña
    cambiarTabDetalleTrab('datos');

    panelDetalleAbierto = true;
}

// Cerrar detalle inline
function cerrarDetalleTrabajadorInline() {
    // Ocultar vista de detalle
    var vistaDetalle = document.getElementById('vistaDetalleTrabajador');
    if (vistaDetalle) {
        vistaDetalle.style.display = 'none';
    }

    // Mostrar tabla principal y paginación
    var tablaContainer = document.querySelector('.tabla-container');
    var filtroContainer = document.querySelector('.detalle-filtro');
    var paginacion = document.getElementById('paginacionTrabajadores');

    if (tablaContainer) tablaContainer.style.display = 'block';
    if (filtroContainer) filtroContainer.style.display = 'flex';
    if (paginacion) paginacion.style.display = 'flex';

    panelDetalleAbierto = false;
    trabajadorSeleccionado = null;
}

// Cambiar pestaña de detalle
function cambiarTabDetalleTrab(tab) {
    // Quitar clase active de todas las pestañas y contenidos
    document.querySelectorAll('.dtab').forEach(function (t) { t.classList.remove('active'); });
    document.querySelectorAll('.dcontent').forEach(function (c) { c.classList.remove('active'); });

    // Activar pestaña y contenido seleccionados
    var tabEl = document.getElementById('dtab-' + tab);
    var contentEl = document.getElementById('dcontent-' + tab);

    if (tabEl) tabEl.classList.add('active');
    if (contentEl) contentEl.classList.add('active');
}

// Grabar datos del trabajador (inline)
function grabarDatosTrabajadorInline() {
    if (!trabajadorSeleccionado) return;

    // Recalcular totales
    recalcularTotalesTrabajador();

    // Validar datos completos del trabajador
    var validacion = validarDatosCompletosTrabajador();

    if (!validacion.valido) {
        mostrarModalInconsistencias(trabajadorSeleccionado, validacion.errores);
        // Actualizar estado del trabajador como incompleto
        trabajadorSeleccionado.estado = "J";
        renderizarTablaTrabajadores();
        return;
    }

    // Actualizar estado del trabajador como completo
    trabajadorSeleccionado.estado = "C";

    mostrarAlertaExitoPlame('Datos del trabajador grabados correctamente.');
    cerrarDetalleTrabajadorInline();
    renderizarTablaTrabajadores();
}

// Validar datos completos del trabajador
function validarDatosCompletosTrabajador() {
    var errores = [];
    var t = trabajadorSeleccionado;
    if (!t) return { valido: true, errores: [] };
    
    var tipoDoc = t.tipoDoc ? t.tipoDoc.split('-')[0] : '01';
    var numDoc = t.numDoc || '';
    
    // Validar días laborados vs horas ordinarias
    var diasLaborados = parseInt(document.getElementById('inp-dias-laborados')?.value || 0);
    var horasOrdinarias = parseInt(document.getElementById('inp-horas-ordinarias')?.value || 0);
    
    if (diasLaborados > 0 && horasOrdinarias === 0) {
        errores.push('La cantidad de días laborados es mayor que cero, debe registrar horas ordinarias.');
    }
    
    // Obtener ingresos registrados
    var tablaIngresos = document.getElementById('tbodyIngresosInline');
    var tieneIngresos = false;
    var tieneIngreso0121 = false; // Remuneración básica
    
    if (tablaIngresos) {
        var filas = tablaIngresos.getElementsByTagName('tr');
        for (var i = 0; i < filas.length; i++) {
            var inputs = filas[i].getElementsByTagName('input');
            if (inputs.length > 0 && inputs[0].value && parseFloat(inputs[0].value) > 0) {
                tieneIngresos = true;
                // Verificar si es el código 0121
                var codigo = filas[i].cells[0]?.textContent?.trim();
                if (codigo === '0121') {
                    tieneIngreso0121 = true;
                }
            }
        }
    }
    
    // Validar que tenga al menos un ingreso si tiene días laborados
    if (diasLaborados > 0 && !tieneIngresos) {
        errores.push('Debe registrar al menos un concepto de ingreso.');
    }
    
    // Validar tributos según el régimen
    var tablaTributos = document.getElementById('tbodyTributosInline');
    var tiene0605 = false; // Renta 5ta Categoría
    var tiene0608 = false; // SNP/SPP
    
    if (tablaTributos) {
        var filasTrib = tablaTributos.getElementsByTagName('tr');
        for (var i = 0; i < filasTrib.length; i++) {
            var codigo = filasTrib[i].cells[0]?.textContent?.trim();
            var inputs = filasTrib[i].getElementsByTagName('input');
            if (inputs.length > 0 && inputs[0].value && parseFloat(inputs[0].value) > 0) {
                if (codigo === '0605') tiene0605 = true;
                if (codigo === '0608') tiene0608 = true;
            }
        }
    }
    
    // Validar que tenga impuesto si tiene ingresos afectos
    if (tieneIngresos && !tiene0605 && diasLaborados > 0) {
        errores.push('Debe registrar impuesto para el concepto 0605.');
    }
    
    // Validar montos
    var validacionMontos = validarMontosTrabajador();
    if (!validacionMontos.valido) {
        errores = errores.concat(validacionMontos.errores);
    }
    
    return {
        valido: errores.length === 0,
        errores: errores
    };
}

// Mostrar modal de inconsistencias del trabajador
function mostrarModalInconsistencias(trabajador, inconsistencias) {
    var tipoDoc = trabajador.tipoDoc ? trabajador.tipoDoc.split('-')[0] : '01';
    var numDoc = trabajador.numDoc || '';
    var identificador = tipoDoc + '-' + numDoc;
    
    var listaInconsistencias = inconsistencias.map(function(inc) {
        return inc;
    }).join('\n');
    
    var modalHTML = '<div class="modal-inconsistencias-overlay" id="modalInconsistencias">' +
        '<div class="modal-inconsistencias-container">' +
        '<div class="modal-inconsistencias-header">' +
        '<span>Inconsistencias del Trabajador</span>' +
        '<button class="modal-inconsistencias-close" onclick="cerrarModalInconsistencias()">×</button>' +
        '</div>' +
        '<div class="modal-inconsistencias-body">' +
        '<p class="inconsistencias-titulo">El Trabajador ' + identificador + ' tiene las siguientes inconsistencias:</p>' +
        '<div class="inconsistencias-lista">' +
        '<textarea readonly class="inconsistencias-texto">' + listaInconsistencias + '</textarea>' +
        '</div>' +
        '</div>' +
        '<div class="modal-inconsistencias-footer">' +
        '<button class="btn-modal-aceptar-inc" onclick="cerrarModalInconsistencias()">Aceptar</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function cerrarModalInconsistencias() {
    var modal = document.getElementById('modalInconsistencias');
    if (modal) modal.remove();
}

// Generar contenido de Datos del Trabajador (inline) - ESTILO PLAME REAL
function generarContenidoDatosInline(t) {
    var dl = t.datosLaborales || {};
    var tipoDoc = t.tipoDoc ? t.tipoDoc.split('-')[0] : '01';

    return '<div class="datos-trab-plame">' +
        // Primera fila: Tipo documento, Nro documento
        '<div class="datos-row-plame">' +
        '<div class="campo-grupo">' +
        '<label>Tipo documento:</label>' +
        '<select class="select-plame"><option value="' + tipoDoc + '">' + tipoDoc + '-DNI</option></select>' +
        '</div>' +
        '<div class="campo-grupo">' +
        '<label>Nro documento:</label>' +
        '<input type="text" value="' + t.numDoc + '" readonly class="input-plame input-nrodoc">' +
        '</div>' +
        '</div>' +
        // Segunda fila: Apellido paterno, Apellido materno, Nombres
        '<div class="datos-row-plame">' +
        '<div class="campo-grupo">' +
        '<label>Apellido paterno:</label>' +
        '<input type="text" value="' + (t.apellidoPaterno || '') + '" readonly class="input-plame">' +
        '</div>' +
        '<div class="campo-grupo">' +
        '<label>Apellido materno:</label>' +
        '<input type="text" value="' + (t.apellidoMaterno || '') + '" readonly class="input-plame">' +
        '</div>' +
        '<div class="campo-grupo">' +
        '<label>Nombres:</label>' +
        '<input type="text" value="' + (t.nombres || '') + '" readonly class="input-plame input-nombres">' +
        '</div>' +
        '</div>' +
        // Sección: DATOS LABORALES Y DE SEGURIDAD SOCIAL
        '<div class="seccion-datos-laborales">' +
        '<h4>DATOS LABORALES Y DE SEGURIDAD SOCIAL:</h4>' +
        // Período laboral
        '<div class="periodo-laboral-plame">' +
        '<span class="periodo-titulo">Período laboral</span>' +
        '<div class="periodo-campos">' +
        '<label>Fecha de inicio:</label>' +
        '<input type="text" value="' + (dl.fechaInicio || '15/05/2024') + '" readonly class="input-plame input-fecha">' +
        '<label>Fecha de fin:</label>' +
        '<input type="text" value="" readonly class="input-plame input-fecha">' +
        '<a href="#" class="link-ver-detalle">Ver detalle</a>' +
        '</div>' +
        '</div>' +
        // Campos en dos columnas
        '<div class="campos-laborales-grid">' +
        '<div class="campo-laboral">' +
        '<label>Tipo de trabajador:</label>' +
        '<select class="select-plame select-largo"><option>' + (dl.tipoTrabajador ? dl.tipoTrabajador.codigo + '-' + dl.tipoTrabajador.descripcion : '21-EMPLEADO') + '</option></select>' +
        '</div>' +
        '<div class="campo-laboral">' +
        '<label>Situación:</label>' +
        '<select class="select-plame select-largo"><option>' + (dl.situacion || 'ACTIVO O SUBSIDIADO') + ' |</option></select>' +
        '</div>' +
        '<div class="campo-laboral">' +
        '<label>Régimen de salud:</label>' +
        '<select class="select-plame select-largo"><option>' + (dl.regimenSalud ? dl.regimenSalud.descripcion : 'SIS - MICROEMPRESA') + '</option></select>' +
        '</div>' +
        '<div class="campo-laboral"></div>' +
        '<div class="campo-laboral">' +
        '<label>Régimen pensionario:</label>' +
        '<select class="select-plame select-largo"><option>' + (dl.regimenPensionario ? dl.regimenPensionario.descripcion : 'SPP PRIMA') + '</option></select>' +
        '</div>' +
        '<div class="campo-laboral"></div>' +
        '</div>' +
        // SCTR
        '<div class="campo-sctr">' +
        '<label>¿Aporta a EsSalud - SCTR?</label>' +
        '<div class="radio-opciones">' +
        '<label><input type="radio" name="sctr" ' + (dl.aportaSCTR ? 'checked' : '') + '> SI</label>' +
        '<label><input type="radio" name="sctr" ' + (!dl.aportaSCTR ? 'checked' : '') + '> NO</label>' +
        '</div>' +
        '</div>' +
        // EsSalud +Vida - Opciones correctas de SUNAT
        '<div class="campo-essalud-vida">' +
        '<label>¿Aporta a EsSalud +Vida?</label>' +
        '<select class="select-plame select-essalud-vida" id="selectEssaludVida">' +
        '<option value="0"' + (!dl.aportaEssaludVida ? ' selected' : '') + '>No aporta</option>' +
        '<option value="1"' + (dl.aportaEssaludVida === 1 ? ' selected' : '') + '>Aporte a cargo del trabajador</option>' +
        '<option value="2"' + (dl.aportaEssaludVida === 2 ? ' selected' : '') + '>Aporte a cargo del empleador</option>' +
        '</select>' +
        '</div>' +
        '</div>' +
        // DATOS TRIBUTARIOS
        '<div class="seccion-datos-tributarios">' +
        '<h4>DATOS TRIBUTARIOS:</h4>' +
        '<div class="campos-tributarios-grid">' +
        '<div class="campo-tributario">' +
        '<label>Condición de domicilio según impuesto a la renta</label>' +
        '<div class="radio-opciones">' +
        '<label><input type="radio" name="domicilio" value="D" ' + (dl.condicionDomicilio !== 'ND' ? 'checked' : '') + '> Domiciliado</label>' +
        '<label><input type="radio" name="domicilio" value="ND" ' + (dl.condicionDomicilio === 'ND' ? 'checked' : '') + '> No Domiciliado</label>' +
        '</div>' +
        '</div>' +
        '<div class="campo-tributario">' +
        '<label>¿Tiene otros ingresos de 5ta categoría?</label>' +
        '<div class="radio-opciones">' +
        '<label><input type="radio" name="otros5ta" value="SI" ' + (dl.tieneOtros5ta ? 'checked' : '') + '> SI</label>' +
        '<label><input type="radio" name="otros5ta" value="NO" ' + (!dl.tieneOtros5ta ? 'checked' : '') + '> NO</label>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>';
}

// Generar contenido de Jornada Laboral (inline) - ESTILO PLAME REAL
function generarContenidoJornadaInline(t) {
    var jl = t.jornadaLaboral || { diasLaborados: 31, diasSubsidiados: 0, diasNoLaborados: 0, totalDias: 31, horasOrdinarias: 192, horasSobretiempo: 0, totalHoras: 192 };
    return '<div class="jornada-plame">' +
        '<div class="jornada-columnas">' +
        // Columna izquierda: Días de la Jornada
        '<div class="jornada-col-izq">' +
        '<h4>Días de la Jornada</h4>' +
        '<div class="jornada-campo">' +
        '<label>Laborados:</label>' +
        '<input type="text" id="inp-dias-laborados" value="' + jl.diasLaborados + '" class="input-jornada" onchange="actualizarDiasJornada()">' +
        '</div>' +
        '<div class="jornada-campo">' +
        '<label>Subsidiados:</label>' +
        '<input type="text" id="inp-dias-subsidiados" value="' + jl.diasSubsidiados + '" class="input-jornada" readonly>' +
        '<button class="btn-editar-jornada" title="Editar Días Subsidiados" onclick="abrirModalDiasSubsidiados()">📝</button>' +
        '</div>' +
        '<div class="jornada-campo">' +
        '<label>No laborados y no subsidiados:</label>' +
        '<input type="text" id="inp-dias-no-laborados" value="' + jl.diasNoLaborados + '" class="input-jornada" readonly>' +
        '<button class="btn-editar-jornada" title="Editar Días No Laborados" onclick="abrirModalDiasNoLaborados()">📝</button>' +
        '</div>' +
        '<div class="jornada-campo jornada-total">' +
        '<label>TOTAL:</label>' +
        '<span class="valor-total" id="total-dias">' + jl.totalDias + '</span>' +
        '</div>' +
        '</div>' +
        // Columna derecha: Horas Laboradas
        '<div class="jornada-col-der">' +
        '<h4>Horas Laboradas</h4>' +
        '<div class="jornada-campo">' +
        '<label>Ordinarias (HHH:MM)</label>' +
        '<div class="horas-grupo">' +
        '<input type="text" id="inp-horas-ordinarias" value="' + jl.horasOrdinarias + '" class="input-horas" onchange="actualizarHorasJornada()">' +
        '<span class="separador">:</span>' +
        '<input type="text" id="inp-min-ordinarias" value="0" class="input-minutos" onchange="actualizarHorasJornada()">' +
        '</div>' +
        '</div>' +
        '<div class="jornada-campo">' +
        '<label>Sobretiempo (HHH:MM)</label>' +
        '<div class="horas-grupo">' +
        '<input type="text" id="inp-horas-sobretiempo" value="' + jl.horasSobretiempo + '" class="input-horas" onchange="actualizarHorasJornada()">' +
        '<span class="separador">:</span>' +
        '<input type="text" id="inp-min-sobretiempo" value="0" class="input-minutos" onchange="actualizarHorasJornada()">' +
        '</div>' +
        '</div>' +
        '<div class="jornada-campo jornada-total">' +
        '<label>TOTAL HORAS:</label>' +
        '<div class="horas-grupo">' +
        '<span class="valor-total" id="total-horas">' + jl.totalHoras + '</span>' +
        '<span class="separador">:</span>' +
        '<span class="valor-total" id="total-minutos">0</span>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>';
}

// Funciones de actualización de jornada laboral
function actualizarDiasJornada() {
    var diasLab = parseInt(document.getElementById('inp-dias-laborados').value) || 0;
    var diasSub = parseInt(document.getElementById('inp-dias-subsidiados').value) || 0;
    var diasNoLab = parseInt(document.getElementById('inp-dias-no-laborados').value) || 0;

    var total = diasLab + diasSub + diasNoLab;
    document.getElementById('total-dias').textContent = total;

    // Actualizar datos del trabajador
    if (trabajadorSeleccionado) {
        if (!trabajadorSeleccionado.jornadaLaboral) {
            trabajadorSeleccionado.jornadaLaboral = {};
        }
        trabajadorSeleccionado.jornadaLaboral.diasLaborados = diasLab;
        trabajadorSeleccionado.jornadaLaboral.diasSubsidiados = diasSub;
        trabajadorSeleccionado.jornadaLaboral.diasNoLaborados = diasNoLab;
        trabajadorSeleccionado.jornadaLaboral.totalDias = total;
        trabajadorSeleccionado.diasLab = diasLab;

        // Actualizar la fila del trabajador en la tabla de resumen
        actualizarFilaTrabajador();
    }
}

function actualizarHorasJornada() {
    var horasOrd = parseInt(document.getElementById('inp-horas-ordinarias').value) || 0;
    var minOrd = parseInt(document.getElementById('inp-min-ordinarias').value) || 0;
    var horasSob = parseInt(document.getElementById('inp-horas-sobretiempo').value) || 0;
    var minSob = parseInt(document.getElementById('inp-min-sobretiempo').value) || 0;

    var totalHoras = horasOrd + horasSob;
    var totalMin = minOrd + minSob;
    if (totalMin >= 60) {
        totalHoras += Math.floor(totalMin / 60);
        totalMin = totalMin % 60;
    }

    document.getElementById('total-horas').textContent = totalHoras;
    document.getElementById('total-minutos').textContent = totalMin;

    if (trabajadorSeleccionado) {
        if (!trabajadorSeleccionado.jornadaLaboral) {
            trabajadorSeleccionado.jornadaLaboral = {};
        }
        trabajadorSeleccionado.jornadaLaboral.horasOrdinarias = horasOrd;
        trabajadorSeleccionado.jornadaLaboral.horasSobretiempo = horasSob;
        trabajadorSeleccionado.jornadaLaboral.totalHoras = totalHoras;
    }
}

// ========== FUNCIONES DE ACTUALIZACIÓN DE TOTALES ==========
function actualizarTotalIngresos() {
    var totalDev = 0;
    var totalPag = 0;

    // Sumar todos los inputs de devengado
    document.querySelectorAll('.input-ingreso-dev').forEach(function (input) {
        var valor = parseFloat(input.value) || 0;
        totalDev += valor;

        // Actualizar datos del trabajador
        var codigo = input.getAttribute('data-codigo');
        actualizarDatoIngreso(codigo, 'devengado', valor);
    });

    // Sumar todos los inputs de pagado
    document.querySelectorAll('.input-ingreso-pag').forEach(function (input) {
        var valor = parseFloat(input.value) || 0;
        totalPag += valor;

        var codigo = input.getAttribute('data-codigo');
        actualizarDatoIngreso(codigo, 'pagado', valor);
    });

    // Actualizar totales en pantalla
    var totalDevEl = document.getElementById('total-ingresos-dev');
    var totalPagEl = document.getElementById('total-ingresos-pag');
    if (totalDevEl) totalDevEl.textContent = totalDev.toFixed(2);
    if (totalPagEl) totalPagEl.textContent = totalPag.toFixed(2);

    // Actualizar trabajador
    if (trabajadorSeleccionado) {
        trabajadorSeleccionado.ingresos = totalDev;
        actualizarFilaTrabajador();
    }
}

function actualizarDatoIngreso(codigo, campo, valor) {
    if (!trabajadorSeleccionado) return;
    if (!trabajadorSeleccionado.detalleIngresos) {
        trabajadorSeleccionado.detalleIngresos = [];
    }

    var ingreso = trabajadorSeleccionado.detalleIngresos.find(function (i) { return i.codigo === codigo; });
    if (!ingreso) {
        ingreso = { codigo: codigo, devengado: 0, pagado: 0 };
        trabajadorSeleccionado.detalleIngresos.push(ingreso);
    }
    ingreso[campo] = valor;
}

function actualizarTotalDescuentos() {
    var total = 0;

    document.querySelectorAll('.input-descuento').forEach(function (input) {
        var valor = parseFloat(input.value) || 0;
        total += valor;

        var codigo = input.getAttribute('data-codigo');
        actualizarDatoDescuento(codigo, valor);
    });

    var totalEl = document.getElementById('total-descuentos');
    if (totalEl) totalEl.textContent = total.toFixed(2);

    if (trabajadorSeleccionado) {
        trabajadorSeleccionado.descuentos = total;
        actualizarFilaTrabajador();
    }
}

function actualizarDatoDescuento(codigo, valor) {
    if (!trabajadorSeleccionado) return;
    if (!trabajadorSeleccionado.detalleDescuentos) {
        trabajadorSeleccionado.detalleDescuentos = [];
    }

    var descuento = trabajadorSeleccionado.detalleDescuentos.find(function (d) { return d.codigo === codigo; });
    if (!descuento) {
        descuento = { codigo: codigo, monto: 0 };
        trabajadorSeleccionado.detalleDescuentos.push(descuento);
    }
    descuento.monto = valor;
}

function actualizarTotalAportes() {
    var totalTrab = 0;
    var totalEmpl = 0;

    // Aportes del trabajador
    document.querySelectorAll('.input-aporte-trab[data-campo="monto"]').forEach(function (input) {
        var valor = parseFloat(input.value) || 0;
        totalTrab += valor;

        var codigo = input.getAttribute('data-codigo');
        actualizarDatoAporte(codigo, 'trabajador', 'monto', valor);
    });

    // Bases del trabajador
    document.querySelectorAll('.input-aporte-trab[data-campo="base"]').forEach(function (input) {
        var valor = parseFloat(input.value) || 0;
        var codigo = input.getAttribute('data-codigo');
        actualizarDatoAporte(codigo, 'trabajador', 'base', valor);
    });

    // Aportes del empleador
    document.querySelectorAll('.input-aporte-empl[data-campo="monto"]').forEach(function (input) {
        var valor = parseFloat(input.value) || 0;
        totalEmpl += valor;

        var codigo = input.getAttribute('data-codigo');
        actualizarDatoAporte(codigo, 'empleador', 'monto', valor);
    });

    // Bases del empleador
    document.querySelectorAll('.input-aporte-empl[data-campo="base"]').forEach(function (input) {
        var valor = parseFloat(input.value) || 0;
        var codigo = input.getAttribute('data-codigo');
        actualizarDatoAporte(codigo, 'empleador', 'base', valor);
    });

    // Actualizar totales en pantalla
    var totalTrabEl = document.getElementById('total-aporte-trab');
    var totalEmplEl = document.getElementById('total-aporte-empl');
    if (totalTrabEl) totalTrabEl.textContent = totalTrab.toFixed(2);
    if (totalEmplEl) totalEmplEl.textContent = totalEmpl.toFixed(2);

    if (trabajadorSeleccionado) {
        trabajadorSeleccionado.aporteTrab = totalTrab;
        trabajadorSeleccionado.aporteEmpl = totalEmpl;
        actualizarFilaTrabajador();
    }
}

function actualizarDatoAporte(codigo, tipo, campo, valor) {
    if (!trabajadorSeleccionado) return;

    var lista = tipo === 'trabajador' ? 'aportesDelTrabajador' : 'aportesDelEmpleador';
    if (!trabajadorSeleccionado[lista]) {
        trabajadorSeleccionado[lista] = [];
    }

    var aporte = trabajadorSeleccionado[lista].find(function (a) { return a.codigo === codigo; });
    if (!aporte) {
        aporte = { codigo: codigo, baseCalculo: 0, monto: 0 };
        trabajadorSeleccionado[lista].push(aporte);
    }

    if (campo === 'base') {
        aporte.baseCalculo = valor;
    } else {
        aporte.monto = valor;
    }
}

function actualizarFilaTrabajador() {
    if (!trabajadorSeleccionado) return;

    // Calcular neto a pagar
    var ingresos = trabajadorSeleccionado.ingresos || 0;
    var descuentos = trabajadorSeleccionado.descuentos || 0;
    var aporteTrab = trabajadorSeleccionado.aporteTrab || 0;

    trabajadorSeleccionado.netoPagar = ingresos - descuentos - aporteTrab;

    // Actualizar fila en la tabla de resumen del trabajador
    var filaResumen = document.getElementById('fila-resumen-trabajador');
    if (filaResumen) {
        var celdas = filaResumen.querySelectorAll('td');
        if (celdas.length >= 8) {
            celdas[2].textContent = trabajadorSeleccionado.diasLab || 31; // Días
            celdas[3].textContent = ingresos.toFixed(2); // Ingresos
            celdas[4].textContent = descuentos.toFixed(2); // Descuentos
            celdas[5].textContent = aporteTrab.toFixed(2); // Aporte Trab
            celdas[6].textContent = trabajadorSeleccionado.netoPagar.toFixed(2); // Neto a Pagar
            celdas[7].textContent = (trabajadorSeleccionado.aporteEmpl || 0).toFixed(2); // Aporte Empl
        }
    }
}

// Generar contenido de Ingresos (inline) - ESTILO PLAME REAL
// Incluye tanto ingresos (01XX) como asignaciones (02XX) según PDT PLAME v4.5
function generarContenidoIngresosInline(t) {
    var ingresos = t.detalleIngresos || [];
    var totalDev = 0, totalPag = 0;

    // Combinar todos los catálogos de ingresos para mostrar
    var todosConceptos = catalogoIngresos
        .concat(catalogoAsignaciones)
        .concat(catalogoBonificaciones)
        .concat(catalogoGratificaciones)
        .concat(catalogoIndemnizaciones)
        .concat(catalogoVarios);

    var filas = '';
    todosConceptos.forEach(function (cat) {
        var ingreso = ingresos.find(function (i) { return i.codigo === cat.codigo; });
        var devVal = ingreso ? ingreso.devengado.toFixed(2) : '';
        var pagVal = ingreso ? ingreso.pagado.toFixed(2) : '';
        if (ingreso) {
            totalDev += ingreso.devengado;
            totalPag += ingreso.pagado;
        }
        // Solo mostrar filas que tienen datos o están marcadas como seleccionado
        var mostrarFila = ingreso || cat.seleccionado;
        if (mostrarFila) {
            var filaClass = ingreso ? 'fila-con-datos' : 'fila-vacia';
            filas += '<tr class="' + filaClass + '">' +
                '<td class="col-codigo">' + cat.codigo + '</td>' +
                '<td class="col-concepto">' + cat.descripcion + '</td>' +
                '<td class="col-monto"><input type="text" class="input-monto input-ingreso-dev" value="' + devVal + '" data-codigo="' + cat.codigo + '" data-campo="devengado" onchange="actualizarTotalIngresos()"></td>' +
                '<td class="col-monto"><input type="text" class="input-monto input-ingreso-pag" value="' + pagVal + '" data-codigo="' + cat.codigo + '" data-campo="pagado" onchange="actualizarTotalIngresos()"></td>' +
                '</tr>';
        }
    });

    return '<div class="seccion-conceptos-plame">' +
        '<h4>Ingresos:</h4>' +
        '<div class="tabla-scroll-plame">' +
        '<table class="tabla-plame">' +
        '<thead>' +
        '<tr>' +
        '<th class="col-codigo">Código</th>' +
        '<th class="col-concepto">Concepto</th>' +
        '<th class="col-monto">Devengado (S/.)</th>' +
        '<th class="col-monto">Pagado (S/.)</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' + filas + '</tbody>' +
        '</table>' +
        '</div>' +
        '<div class="fila-total-plame">' +
        '<span class="total-label">TOTAL INGRESOS:</span>' +
        '<span class="total-valor" id="total-ingresos-dev">' + totalDev.toFixed(2) + '</span>' +
        '<span class="total-valor" id="total-ingresos-pag">' + totalPag.toFixed(2) + '</span>' +
        '</div>' +
        '</div>';
}

// Generar contenido de Descuentos (inline) - ESTILO PLAME REAL
function generarContenidoDescuentosInline(t) {
    var descuentos = t.detalleDescuentos || [];
    var total = 0;

    var filas = '';
    catalogoDescuentos.forEach(function (cat) {
        var descuento = descuentos.find(function (d) { return d.codigo === cat.codigo; });
        var montoVal = descuento ? descuento.monto.toFixed(2) : '';
        if (descuento) {
            total += descuento.monto;
        }
        var filaClass = descuento ? 'fila-con-datos' : 'fila-vacia';
        filas += '<tr class="' + filaClass + '">' +
            '<td class="col-codigo">' + cat.codigo + '</td>' +
            '<td class="col-concepto">' + cat.descripcion + '</td>' +
            '<td class="col-monto"><input type="text" class="input-monto input-descuento" value="' + montoVal + '" data-codigo="' + cat.codigo + '" data-campo="monto" onchange="actualizarTotalDescuentos()"></td>' +
            '</tr>';
    });

    return '<div class="seccion-conceptos-plame">' +
        '<h4>Descuentos:</h4>' +
        '<div class="tabla-scroll-plame">' +
        '<table class="tabla-plame">' +
        '<thead>' +
        '<tr>' +
        '<th class="col-codigo">Código</th>' +
        '<th class="col-concepto">Concepto</th>' +
        '<th class="col-monto">Monto (S/.)</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' + filas + '</tbody>' +
        '</table>' +
        '</div>' +
        '<div class="fila-total-plame">' +
        '<span class="total-label">TOTAL DESCUENTOS:</span>' +
        '<span class="total-valor" id="total-descuentos">' + total.toFixed(2) + '</span>' +
        '</div>' +
        '</div>';
}

// Generar contenido de Tributos y Aportes (inline) - ESTILO PLAME REAL
function generarContenidoTributosInline(t) {
    var aportesTrab = t.aportesDelTrabajador || [];
    var aportesEmpl = t.aportesDelEmpleador || [];
    var totalTrab = 0, totalEmpl = 0;

    var filasTrab = '';
    catalogoAportesTrabajador.forEach(function (cat) {
        var aporte = aportesTrab.find(function (a) { return a.codigo === cat.codigo; });
        var baseVal = aporte && aporte.baseCalculo ? aporte.baseCalculo.toFixed(2) : '';
        var montoVal = aporte ? aporte.monto.toFixed(2) : '';
        if (aporte) {
            totalTrab += aporte.monto;
        }
        var filaClass = aporte ? 'fila-con-datos' : 'fila-vacia';
        filasTrab += '<tr class="' + filaClass + '">' +
            '<td class="col-codigo">' + cat.codigo + '</td>' +
            '<td class="col-concepto">' + cat.descripcion + '</td>' +
            '<td class="col-monto"><input type="text" class="input-monto input-aporte-trab" value="' + baseVal + '" data-codigo="' + cat.codigo + '" data-campo="base" data-seccion="trabajador" onchange="actualizarTotalAportes()"></td>' +
            '<td class="col-monto"><input type="text" class="input-monto input-aporte-trab" value="' + montoVal + '" data-codigo="' + cat.codigo + '" data-campo="monto" data-seccion="trabajador" onchange="actualizarTotalAportes()"></td>' +
            '</tr>';
    });

    var filasEmpl = '';
    catalogoAportesEmpleador.forEach(function (cat) {
        var aporte = aportesEmpl.find(function (a) { return a.codigo === cat.codigo; });
        var baseVal = aporte && aporte.baseCalculo ? aporte.baseCalculo.toFixed(2) : '';
        var montoVal = aporte ? aporte.monto.toFixed(2) : '';
        if (aporte) {
            totalEmpl += aporte.monto;
        }
        var filaClass = aporte ? 'fila-con-datos' : 'fila-vacia';
        filasEmpl += '<tr class="' + filaClass + '">' +
            '<td class="col-codigo">' + cat.codigo + '</td>' +
            '<td class="col-concepto">' + cat.descripcion + '</td>' +
            '<td class="col-monto"><input type="text" class="input-monto input-aporte-empl" value="' + baseVal + '" data-codigo="' + cat.codigo + '" data-campo="base" data-seccion="empleador" onchange="actualizarTotalAportes()"></td>' +
            '<td class="col-monto"><input type="text" class="input-monto input-aporte-empl" value="' + montoVal + '" data-codigo="' + cat.codigo + '" data-campo="monto" data-seccion="empleador" onchange="actualizarTotalAportes()"></td>' +
            '</tr>';
    });

    return '<div class="tributos-plame">' +
        // Aportaciones del Trabajador
        '<div class="seccion-conceptos-plame">' +
        '<h4>Aportaciones del Trabajador:</h4>' +
        '<div class="tabla-scroll-plame">' +
        '<table class="tabla-plame">' +
        '<thead>' +
        '<tr>' +
        '<th class="col-codigo">Código</th>' +
        '<th class="col-concepto">Concepto</th>' +
        '<th class="col-monto">Base de Cálculo (S/.)</th>' +
        '<th class="col-monto">Monto (S/.)</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' + filasTrab + '</tbody>' +
        '</table>' +
        '</div>' +
        '<div class="fila-total-plame">' +
        '<span class="total-label">TOTAL APORTES DEL TRABAJADOR:</span>' +
        '<span class="total-valor" id="total-aporte-trab">' + totalTrab.toFixed(2) + '</span>' +
        '</div>' +
        '</div>' +
        // Aportaciones del Empleador
        '<div class="seccion-conceptos-plame">' +
        '<h4>Aportaciones del Empleador:</h4>' +
        '<div class="tabla-scroll-plame">' +
        '<table class="tabla-plame">' +
        '<thead>' +
        '<tr>' +
        '<th class="col-codigo">Código</th>' +
        '<th class="col-concepto">Concepto</th>' +
        '<th class="col-monto">Base de Cálculo (S/.)</th>' +
        '<th class="col-monto">Monto (S/.)</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' + filasEmpl + '</tbody>' +
        '</table>' +
        '</div>' +
        '<div class="fila-total-plame">' +
        '<span class="total-label">TOTAL APORTES DEL EMPLEADOR:</span>' +
        '<span class="total-valor" id="total-aporte-empl">' + totalEmpl.toFixed(2) + '</span>' +
        '</div>' +
        '</div>' +
        '</div>';
}

// ========== TOGGLE MENU SECTION ==========
function toggleMenuSection(seccion) {
    var submenus = ["empleador", "declaraciones", "reportes", "parametros", "utilitarios", "ayuda"];
    var submenuActual = document.getElementById("submenu-" + seccion);
    var estaAbierto = submenuActual && submenuActual.classList.contains("active");

    submenus.forEach(function (s) {
        var submenu = document.getElementById("submenu-" + s);
        var header = document.querySelector("#section-" + s + " .menu-header");
        if (submenu) submenu.classList.remove("active");
        if (header) header.classList.remove("active");
    });

    if (!estaAbierto && submenuActual) {
        submenuActual.classList.add("active");
        var headerActual = document.querySelector("#section-" + seccion + " .menu-header");
        if (headerActual) headerActual.classList.add("active");
        menuActivo = seccion;
    }
}

// ========== CARGAR SECCION ==========
function cargarSeccion(seccion, elemento) {
    document.querySelectorAll(".submenu-item").forEach(function (item) { item.classList.remove("active"); });
    if (elemento) elemento.classList.add("active");
    seccionActiva = seccion;

    var breadcrumbTextos = {
        "modificar": ">> Empleador >> Modificar >> Identificación del Empleador",
        "consultar-emp": ">> Empleador >> Consultar",
        "eliminar-emp": ">> Empleador >> Eliminar",
        "nueva-declaracion": ">> Declaraciones Juradas >> Nueva declaración >> Información General",
        "declaraciones-registradas": ">> Declaraciones Juradas >> Declaraciones registradas",
        "declaraciones-generadas": ">> Declaraciones Juradas >> Declaraciones generadas",
        "generar-reportes": ">> Reportes >> Generar Reportes",
        "administrar-reportes": ">> Reportes >> Administrar Reportes",
        "param-ver": ">> Parámetros >> Ver Parámetros",
        "util-generar-backup": ">> Utilitarios >> Generar Copia de Seguridad",
        "util-restaurar-backup": ">> Utilitarios >> Restaurar Copia de Seguridad",
        "util-importar": ">> Utilitarios >> Importar Archivo Personalizado del T-REGISTRO",
        "util-mantenimiento": ">> Utilitarios >> Mantenimiento de Periodo",
        "util-usuarios": ">> Utilitarios >> Administración de Usuarios",
        "util-cambiar-clave": ">> Utilitarios >> Cambiar Contraseña"
    };

    var breadcrumb = document.getElementById("navBreadcrumb");
    if (breadcrumb && breadcrumbTextos[seccion]) breadcrumb.textContent = breadcrumbTextos[seccion];
    mostrarVista(seccion);
}

// ========== MOSTRAR VISTA ==========
function mostrarVista(seccion) {
    document.querySelectorAll(".vista-contenido").forEach(function (v) { v.classList.remove("active"); v.style.display = "none"; });
    var vistaId = "";

    if (seccion === "modificar" || seccion === "eliminar-emp") {
        vistaId = "vista-empleador";
    } else if (seccion === "consultar-emp") {
        vistaId = "vista-consultar-emp";
        cargarDatosConsultarEmpleador();
    } else if (seccion === "nueva-declaracion") {
        vistaId = "vista-declaraciones";
        cargarDatosEnDeclaracion();
    } else if (seccion === "declaraciones-registradas") {
        cargarVistaDeclaracionesRegistradas();
        return; // La función ya maneja la visualización
    } else if (seccion === "declaraciones-generadas") {
        vistaId = "vista-desarrollo";
        var titulo = document.getElementById("titulo-desarrollo");
        if (titulo) titulo.textContent = "Declaraciones Generadas";
    } else if (seccion === "generar-reportes") {
        vistaId = "vista-generar-reportes";
        cargarVistaGenerarReportes();
    } else if (seccion === "administrar-reportes") {
        vistaId = "vista-administrar-reportes";
        cargarVistaAdministrarReportes();
    } else if (seccion === "param-ver") {
        vistaId = "vista-param-ver";
    } else if (seccion === "util-generar-backup") {
        vistaId = "vista-generar-backup";
        cargarVistaGenerarBackup();
    } else if (seccion === "util-restaurar-backup") {
        vistaId = "vista-restaurar-backup";
        cargarVistaRestaurarBackup();
    } else if (seccion === "util-importar") {
        vistaId = "vista-util-importar";
        cargarVistaImportar();
    } else if (seccion === "util-mantenimiento") {
        vistaId = "vista-util-mantenimiento";
        cargarVistaMantenimientoPeriodo();
    } else if (seccion === "util-cambiar-clave") {
        vistaId = "vista-util-cambiar-clave";
    } else {
        vistaId = "vista-desarrollo";
        var titulo = document.getElementById("titulo-desarrollo");
        if (titulo) titulo.textContent = "Sección: " + seccion;
    }

    var vista = document.getElementById(vistaId);
    if (vista) {
        vista.classList.add("active");
        vista.style.display = "block";
    }
}

// ========== CARGAR DATOS EN DECLARACION ==========
function cargarDatosEnDeclaracion() {
    if (!datosEmpleador) return;
    var declRuc = document.getElementById("declRuc");
    var declRazon = document.getElementById("declRazonSocial");
    var detalleRuc = document.getElementById("detalleRuc");
    var detalleRazon = document.getElementById("detalleRazonSocial");

    if (declRuc) declRuc.value = datosEmpleador.ruc || "";
    if (declRazon) declRazon.value = datosEmpleador.razonSocial || "";
    if (detalleRuc) detalleRuc.textContent = datosEmpleador.ruc || "";
    if (detalleRazon) detalleRazon.textContent = datosEmpleador.razonSocial || "";
}

// ========== CARGAR DATOS EN CONSULTAR EMPLEADOR ==========
function cargarDatosConsultarEmpleador() {
    if (!datosEmpleador) return;

    // Datos Generales
    var consultarRuc = document.getElementById("consultarRuc");
    var consultarRazon = document.getElementById("consultarRazonSocial");
    var consultarTipo = document.getElementById("consultarTipoEmpleador");
    var consultarRemype = document.getElementById("consultarRemype");
    var consultarSenati = document.getElementById("consultarSenati");
    var consultarConvenio = document.getElementById("consultarConvenio");

    if (consultarRuc) consultarRuc.textContent = datosEmpleador.ruc || "";
    if (consultarRazon) consultarRazon.textContent = datosEmpleador.razonSocial || "";
    if (consultarTipo) consultarTipo.textContent = datosEmpleador.tipoEmpleador || "PRIVADO";

    // Obtener valores de los radio buttons
    var esRemype = document.querySelector('input[name="esRemype"]:checked');
    var aportaSenati = document.querySelector('input[name="aportaSenati"]:checked');
    var tieneConvenio = document.querySelector('input[name="tieneConvenio"]:checked');

    if (consultarRemype) consultarRemype.textContent = esRemype ? esRemype.value : "NO";
    if (consultarSenati) consultarSenati.textContent = aportaSenati ? aportaSenati.value : "NO";
    if (consultarConvenio) consultarConvenio.textContent = tieneConvenio ? tieneConvenio.value : "NO";

    // Cargar tabla de conceptos
    cargarTablaConsultarConceptos();
}

// ========== CARGAR TABLA DE CONCEPTOS EN CONSULTAR ==========
function cargarTablaConsultarConceptos() {
    var tbody = document.getElementById("tbodyConsultarConceptos");
    if (!tbody) return;

    tbody.innerHTML = "";

    var gruposConceptos = [
        { codigo: '0100', descripcion: 'INGRESOS', hijos: catalogoIngresos },
        { codigo: '0200', descripcion: 'INGRESOS: ASIGNACIONES', hijos: catalogoAsignaciones },
        { codigo: '0300', descripcion: 'INGRESOS: BONIFICACIONES', hijos: catalogoBonificaciones },
        { codigo: '0400', descripcion: 'INGRESOS:GRATIFICACIONES/AGUINALDOS', hijos: catalogoGratificaciones },
        { codigo: '0500', descripcion: 'INGRESOS: INDEMNIZACIONES', hijos: catalogoIndemnizaciones },
        { codigo: '0600', descripcion: 'TRIBUTOS Y APORTES DEL TRABAJADOR', hijos: catalogoAportesTrabajador },
        { codigo: '0700', descripcion: 'DESCUENTOS AL TRABAJADOR', hijos: catalogoDescuentos },
        { codigo: '0800', descripcion: 'TRIBUTOS Y APORTES DEL EMPLEADOR', hijos: catalogoAportesEmpleador },
        { codigo: '0900', descripcion: 'CONCEPTOS VARIOS', hijos: catalogoVarios },
        { codigo: '1000', descripcion: 'OTROS CONCEPTOS', hijos: catalogoOtros }
    ];

    gruposConceptos.forEach(function (grupo) {
        var cantidadSeleccionados = 0;
        if (grupo.hijos && grupo.hijos.length > 0) {
            cantidadSeleccionados = grupo.hijos.filter(function (h) {
                return h.seleccionado || ['0121', '0201', '0605', '0608', '0804'].includes(h.codigo);
            }).length;
        }

        var tr = document.createElement("tr");
        tr.innerHTML =
            '<td class="text-center">' + grupo.codigo + '</td>' +
            '<td>' + grupo.descripcion + '</td>' +
            '<td class="text-center">' + cantidadSeleccionados + '</td>';
        tbody.appendChild(tr);
    });
}

// ========== DESCARGAR DETALLE EMPLEADOR (PDF) ==========
function descargarDetalleEmpleador() {
    if (!datosEmpleador) {
        mostrarAlertaPlame("No hay datos del empleador para descargar.");
        return;
    }

    var esRemype = document.querySelector('input[name="esRemype"]:checked');
    var aportaSenati = document.querySelector('input[name="aportaSenati"]:checked');
    var tieneConvenio = document.querySelector('input[name="tieneConvenio"]:checked');
    var tipoEmpleador = document.getElementById("empTipoEmpleador");

    var contenidoPDF = generarContenidoPDFEmpleador({
        ruc: datosEmpleador.ruc,
        razonSocial: datosEmpleador.razonSocial,
        tipoEmpleador: tipoEmpleador ? tipoEmpleador.value : "PRIVADO",
        esRemype: esRemype ? esRemype.value : "NO",
        aportaSenati: aportaSenati ? aportaSenati.value : "NO",
        tieneConvenio: tieneConvenio ? tieneConvenio.value : "NO"
    });

    descargarPDFReporte(contenidoPDF, "REP_PDT01v2");
    mostrarModalExitoPDF("Reporte descargado");
}

// ========== GENERAR CONTENIDO PDF EMPLEADOR ==========
function generarContenidoPDFEmpleador(datos) {
    var fechaActual = new Date();
    var dias = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var meses = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var diaSemana = dias[fechaActual.getDay()];
    var mes = meses[fechaActual.getMonth()];
    var dia = fechaActual.getDate().toString().padStart(2, '0');
    var anio = fechaActual.getFullYear();
    var fechaFormateada = diaSemana + ' ' + mes + ' ' + dia + ' ' + anio;
    var hora = fechaActual.getHours();
    var minutos = fechaActual.getMinutes().toString().padStart(2, '0');
    var segundos = fechaActual.getSeconds().toString().padStart(2, '0');
    var ampm = hora >= 12 ? 'PM' : 'AM';
    var hora12 = hora % 12 || 12;
    var horaFormateada = hora12.toString().padStart(2, '0') + ':' + minutos + ':' + segundos + ' ' + ampm;

    var html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Información Registrada - PLAME</title>';
    html += '<style>';
    html += '@page { size: A4; margin: 15mm; }';
    html += 'body { font-family: Arial, sans-serif; font-size: 9pt; margin: 0; padding: 15px; color: #000; }';

    // Header - Logo y texto en COLUMNA
    html += '.header { display: flex; justify-content: space-between; margin-bottom: 10px; }';
    html += '.header-left { }';
    html += '.header-right { text-align: right; font-size: 8pt; }';
    html += '.logo-img { height: 38px; display: block; margin-bottom: 2px; }';
    html += '.header-text { font-size: 8pt; line-height: 1.3; }';

    // Título SIN background - solo texto con línea azul debajo
    html += '.titulo-container { text-align: center; margin: 15px 0 20px 0; }';
    html += '.titulo { font-size: 11pt; font-weight: bold; color: #000; display: inline-block; padding-bottom: 3px; border-bottom: 2px solid #1a4a7a; }';

    // Secciones
    html += '.seccion-titulo { font-weight: bold; font-size: 9pt; text-decoration: underline; margin: 15px 0 8px 0; }';
    html += '.datos-container { margin-left: 15px; }';
    html += '.dato-fila { font-size: 8pt; margin: 2px 0; display: flex; }';
    html += '.dato-label { min-width: 300px; }';
    html += '.dato-valor { }';

    // Conceptos
    html += '.concepto-grupo { font-weight: bold; font-size: 8pt; margin: 10px 0 3px 5px; }';
    html += '.concepto-item { font-size: 8pt; margin: 1px 0 1px 25px; }';

    html += '</style></head><body>';

    // ===== HEADER - Logo arriba, texto debajo (COLUMNA) =====
    html += '<div class="header">';
    html += '<div class="header-left">';
    html += '<img src="img/sunat.png" class="logo-img" onerror="this.outerHTML=\'<div style=color:#c00;font-size:20pt;font-weight:bold;margin-bottom:5px>SUNAT</div>\'">';
    html += '<div class="header-text">SUNAT<br>' + fechaFormateada + '<br>' + horaFormateada + '</div>';
    html += '</div>';
    html += '<div class="header-right">REP_PDT01v2<br>Pag. 01 de 01</div>';
    html += '</div>';

    // ===== TÍTULO - Sin background, solo línea azul debajo =====
    html += '<div class="titulo-container">';
    html += '<span class="titulo">INFORMACIÓN REGISTRADA</span>';
    html += '</div>';

    // ===== DATOS GENERALES =====
    html += '<div class="seccion-titulo">DATOS GENERALES:</div>';
    html += '<div class="datos-container">';
    html += '<div class="dato-fila"><span class="dato-label">RUC</span><span class="dato-valor">: ' + datos.ruc + '</span></div>';
    html += '<div class="dato-fila"><span class="dato-label">Nombre / Razón Social</span><span class="dato-valor">: ' + datos.razonSocial + '</span></div>';
    html += '<div class="dato-fila"><span class="dato-label">Tipo de empleador</span><span class="dato-valor">: ' + datos.tipoEmpleador + '</span></div>';
    html += '<div class="dato-fila"><span class="dato-label">¿Es una microempresa inscrita en el REMYPE?</span><span class="dato-valor">: ' + datos.esRemype + '</span></div>';
    html += '<div class="dato-fila"><span class="dato-label">¿Realiza actividades por las que aporta al SENATI?</span><span class="dato-valor">: ' + datos.aportaSenati + '</span></div>';
    html += '<div class="dato-fila"><span class="dato-label">¿Tiene convenio de estabilidad y/o exoneración?</span><span class="dato-valor">: ' + datos.tieneConvenio + '</span></div>';
    html += '</div>';

    // ===== CONCEPTOS PERSONALIZADOS =====
    html += '<div class="seccion-titulo">CONCEPTOS PERSONALIZADOS:</div>';

    var grupos = [
        { codigo: '0100', nombre: 'INGRESOS', hijos: catalogoIngresos },
        { codigo: '0200', nombre: 'INGRESOS: ASIGNACIONES', hijos: catalogoAsignaciones },
        { codigo: '0300', nombre: 'INGRESOS: BONIFICACIONES', hijos: catalogoBonificaciones },
        { codigo: '0400', nombre: 'INGRESOS:GRATIFICACIONES/AGUINALDOS', hijos: catalogoGratificaciones },
        { codigo: '0500', nombre: 'INGRESOS: INDEMNIZACIONES', hijos: catalogoIndemnizaciones },
        { codigo: '0600', nombre: 'TRIBUTOS Y APORTES DEL TRABAJADOR', hijos: catalogoAportesTrabajador },
        { codigo: '0700', nombre: 'DESCUENTOS AL TRABAJADOR', hijos: catalogoDescuentos },
        { codigo: '0800', nombre: 'TRIBUTOS Y APORTES DEL EMPLEADOR', hijos: catalogoAportesEmpleador },
        { codigo: '0900', nombre: 'CONCEPTOS VARIOS', hijos: catalogoVarios },
        { codigo: '1000', nombre: 'OTROS CONCEPTOS', hijos: catalogoOtros }
    ];

    grupos.forEach(function (grupo) {
        var conceptosSeleccionados = [];
        if (grupo.hijos && grupo.hijos.length > 0) {
            conceptosSeleccionados = grupo.hijos.filter(function (h) {
                return h.seleccionado || ['0121', '0201', '0605', '0608', '0804'].includes(h.codigo);
            });
        }

        if (conceptosSeleccionados.length > 0) {
            html += '<div class="concepto-grupo">' + grupo.codigo + ' - ' + grupo.nombre + '</div>';
            conceptosSeleccionados.forEach(function (c) {
                html += '<div class="concepto-item">' + c.codigo + '  ' + c.descripcion.toUpperCase() + '</div>';
            });
        }
    });

    html += '</body></html>';
    return html;
}

// ========== DESCARGAR PDF REPORTE ==========
function descargarPDFReporte(contenidoHTML, nombreArchivo) {
    var iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    document.body.appendChild(iframe);

    var doc = iframe.contentWindow.document;
    doc.open();
    doc.write(contenidoHTML);
    doc.close();

    iframe.onload = function () {
        setTimeout(function () {
            iframe.contentWindow.print();
            setTimeout(function () {
                document.body.removeChild(iframe);
            }, 1000);
        }, 500);
    };
}

// ========== MOSTRAR MODAL ÉXITO PDF ==========
function mostrarModalExitoPDF(mensaje) {
    var modalHTML = '<div class="modal-reporte-overlay" id="modalExitoPDF">' +
        '<div class="modal-reporte-container">' +
        '<div class="modal-reporte-header">' +
        '<span>PDT 0601 - Planilla Electrónica PLAME</span>' +
        '<button class="modal-reporte-close" onclick="cerrarModalExitoPDF()">×</button>' +
        '</div>' +
        '<div class="modal-reporte-body">' +
        '<div class="modal-reporte-icono">' +
        '<span>i</span>' +
        '</div>' +
        '<span class="modal-reporte-mensaje">' + mensaje + '</span>' +
        '</div>' +
        '<div class="modal-reporte-footer">' +
        '<button class="btn-modal-aceptar" onclick="cerrarModalExitoPDF()">Aceptar</button>' +
        '</div>' +
        '</div>' +
        '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function cerrarModalExitoPDF() {
    var modal = document.getElementById('modalExitoPDF');
    if (modal) modal.remove();
}

// ========== CAMBIAR TAB (EMPLEADOR) ==========
function cambiarTab(tab) {
    var tabElement = document.getElementById("tab-" + tab);
    if (tabElement && tabElement.classList.contains("tab-disabled")) { mostrarAlerta("Esta sección no está disponible."); return; }

    document.querySelectorAll("#vista-empleador .tab").forEach(function (t) { t.classList.remove("active"); });
    document.querySelectorAll("#vista-empleador .tab-content").forEach(function (c) { c.classList.remove("active"); });

    if (tabElement) tabElement.classList.add("active");
    var contentElement = document.getElementById("content-" + tab);
    if (contentElement) contentElement.classList.add("active");
}

// ========== CAMBIAR TAB (DECLARACIONES) ==========
function cambiarTabDeclaracion(tab) {
    document.querySelectorAll("#vista-declaraciones .tab").forEach(function (t) { t.classList.remove("active"); });
    document.querySelectorAll("#vista-declaraciones .tab-content").forEach(function (c) { c.classList.remove("active"); });

    var tabElement = document.getElementById("tab-" + tab);
    if (tabElement) tabElement.classList.add("active");
    var contentElement = document.getElementById("content-" + tab);
    if (contentElement) contentElement.classList.add("active");

    var breadcrumb = document.getElementById("navBreadcrumb");
    var textos = {
        "info-general": ">> Declaraciones Juradas >> Nueva declaración >> Información General",
        "detalle-declaracion": ">> Declaraciones Juradas >> Nueva declaración >> Detalle de Declaración >> Trabajadores",
        "determinacion-deuda": ">> Declaraciones Juradas >> Nueva declaración >> Determinación de la Deuda"
    };
    if (breadcrumb && textos[tab]) breadcrumb.textContent = textos[tab];

    // OCULTAR TODOS los subtabs y paneles cuando NO es detalle-declaracion
    var vistaDetallePS4ta = document.getElementById('vistaDetallePS4ta');
    var vistaDetalleTrab = document.getElementById('vistaDetalleTrabajador');
    var content4ta = document.getElementById('content-4ta');
    var contentTrabajadores = document.getElementById('content-trabajadores');
    var contentPensionistas = document.getElementById('content-pensionistas');
    var contentFormacion = document.getElementById('content-formacion');
    var contentTerceros = document.getElementById('content-terceros');
    var accionesPS4ta = document.getElementById('acciones-ps4ta');
    var accionesTrab = document.getElementById('acciones-trabajadores');
    var filtroTrab = document.querySelector('.detalle-filtro');
    var subtabsContainer = document.querySelector('.detalle-subtabs');
    
    // Siempre ocultar los paneles de detalle
    if (vistaDetallePS4ta) vistaDetallePS4ta.style.display = 'none';
    if (vistaDetalleTrab) vistaDetalleTrab.style.display = 'none';
    
    if (tab === "determinacion-deuda" || tab === "info-general") {
        // Ocultar TODOS los contenidos de subtabs
        if (content4ta) content4ta.style.display = 'none';
        if (contentTrabajadores) contentTrabajadores.style.display = 'none';
        if (contentPensionistas) contentPensionistas.style.display = 'none';
        if (contentFormacion) contentFormacion.style.display = 'none';
        if (contentTerceros) contentTerceros.style.display = 'none';
        if (accionesPS4ta) accionesPS4ta.style.display = 'none';
        if (accionesTrab) accionesTrab.style.display = 'none';
        if (filtroTrab) filtroTrab.style.display = 'none';
        if (subtabsContainer) subtabsContainer.style.display = 'none';
    }

    if (tab === "detalle-declaracion") {
        // CORREGIDO: Cerrar detalle si está abierto
        if (panelDetalleAbierto) {
            cerrarDetalleTrabajadorInline();
        }
        
        // Mostrar subtabs y contenido de trabajadores por defecto
        if (subtabsContainer) subtabsContainer.style.display = 'flex';
        if (contentTrabajadores) contentTrabajadores.style.display = 'block';
        if (accionesTrab) accionesTrab.style.display = 'flex';
        if (filtroTrab) filtroTrab.style.display = 'flex';
        // Ocultar PS4ta
        if (content4ta) content4ta.style.display = 'none';
        if (accionesPS4ta) accionesPS4ta.style.display = 'none';
        
        // CORREGIDO: Asegurar que la tabla y paginación sean visibles
        var tablaContainer = document.querySelector('.tabla-container');
        var paginacion = document.getElementById('paginacionTrabajadores');
        if (tablaContainer) tablaContainer.style.display = 'block';
        if (paginacion) paginacion.style.display = 'flex';
        
        cargarDatosEnDeclaracion();
        renderizarTablaTrabajadores();
        
        // Activar subtab de trabajadores
        document.querySelectorAll(".subtab").forEach(function(s) { s.classList.remove("active"); });
        var subtabTrab = document.getElementById("subtab-trabajadores");
        if (subtabTrab) subtabTrab.classList.add("active");
    }
    
    // Recalcular determinación de deuda cuando se selecciona esa pestaña
    if (tab === "determinacion-deuda") {
        recalcularDeterminacionDeuda();
    }
}

// ========== CAMBIAR SUBTAB ==========
function cambiarSubtab(subtab) {
    document.querySelectorAll(".subtab").forEach(function (s) { s.classList.remove("active"); });
    var subtabElement = document.getElementById("subtab-" + subtab);
    if (subtabElement) subtabElement.classList.add("active");
    subtabActivo = subtab;

    // Ocultar todos los contenidos de subtabs
    var contentTrabajadores = document.getElementById('content-trabajadores');
    var vistaDetalle = document.getElementById('vistaDetalleTrabajador');
    var vistaDetallePS4ta = document.getElementById('vistaDetallePS4ta');
    var accionesTrab = document.getElementById('acciones-trabajadores');
    var accionesPS4ta = document.getElementById('acciones-ps4ta');
    var contentPensionistas = document.getElementById('content-pensionistas');
    var contentFormacion = document.getElementById('content-formacion');
    var contentTerceros = document.getElementById('content-terceros');
    var contentPS4ta = document.getElementById('content-4ta');
    var filtroTrab = document.querySelector('.detalle-filtro');

    if (contentTrabajadores) contentTrabajadores.style.display = 'none';
    if (vistaDetalle) vistaDetalle.style.display = 'none';
    if (vistaDetallePS4ta) vistaDetallePS4ta.style.display = 'none';
    if (accionesTrab) accionesTrab.style.display = 'none';
    if (accionesPS4ta) accionesPS4ta.style.display = 'none';
    if (contentPensionistas) contentPensionistas.style.display = 'none';
    if (contentFormacion) contentFormacion.style.display = 'none';
    if (contentTerceros) contentTerceros.style.display = 'none';
    if (contentPS4ta) contentPS4ta.style.display = 'none';
    if (filtroTrab) filtroTrab.style.display = 'none';

    if (subtab === "trabajadores") {
        // CORREGIDO: Cerrar detalle si está abierto y restaurar visibilidad de la tabla
        if (panelDetalleAbierto) {
            cerrarDetalleTrabajadorInline();
        }
        // Asegurar que la tabla y sus contenedores sean visibles
        var tablaContainer = document.querySelector('.tabla-container');
        var paginacion = document.getElementById('paginacionTrabajadores');
        if (tablaContainer) tablaContainer.style.display = 'block';
        if (paginacion) paginacion.style.display = 'flex';
        
        if (contentTrabajadores) contentTrabajadores.style.display = 'block';
        if (accionesTrab) accionesTrab.style.display = 'flex';
        if (filtroTrab) filtroTrab.style.display = 'flex';
        trabajadoresFiltrados = trabajadoresCargados.slice();
        paginaActual = 1;
        renderizarTablaTrabajadores();
    } else if (subtab === "pensionistas") {
        if (contentPensionistas) contentPensionistas.style.display = 'block';
    } else if (subtab === "formacion") {
        if (contentFormacion) contentFormacion.style.display = 'block';
    } else if (subtab === "terceros") {
        if (contentTerceros) contentTerceros.style.display = 'block';
    } else if (subtab === "4ta") {
        if (contentPS4ta) contentPS4ta.style.display = 'block';
        if (accionesPS4ta) accionesPS4ta.style.display = 'flex';
        renderizarTablaPS4ta();
    }
}

// ========== RENDERIZAR TABLA TRABAJADORES ==========
function renderizarTablaTrabajadores() {
    var tbody = document.getElementById("tbodyTrabajadores");
    if (!tbody) return;

    tbody.innerHTML = "";

    var inicio = (paginaActual - 1) * registrosPorPagina;
    var fin = inicio + registrosPorPagina;
    var registrosPagina = trabajadoresFiltrados.slice(inicio, fin);

    if (registrosPagina.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" style="text-align: center; padding: 20px; color: #666;">No hay registros</td></tr>';
    } else {
        registrosPagina.forEach(function (t) {
            var estadoIcono = '';
            if (t.estado === 'C') {
                estadoIcono = '<span class="estado-check">✓</span>';
            } else if (t.estado === 'J') {
                estadoIcono = '<span class="estado-x">✗</span>';
            } else {
                estadoIcono = '<span class="estado-pendiente">?</span>';
            }

            var tr = document.createElement("tr");
            tr.innerHTML =
                '<td class="col-documento">' + t.tipoDoc + '<br>' + t.numDoc + '</td>' +
                '<td class="col-nombre">' + t.apellidos + '<br>' + t.nombres + '</td>' +
                '<td class="col-numero">' + t.diasLab + '</td>' +
                '<td class="col-numero">' + (t.ingresos || 0).toFixed(2) + '</td>' +
                '<td class="col-numero">' + (t.descuentos || 0).toFixed(2) + '</td>' +
                '<td class="col-numero">' + (t.aporteTrab || 0).toFixed(2) + '</td>' +
                '<td class="col-numero">' + (t.netoPagar || 0).toFixed(2) + '</td>' +
                '<td class="col-numero">' + (t.aporteEmpl || 0).toFixed(2) + '</td>' +
                '<td class="col-acciones"><button class="btn-editar" onclick="editarTrabajador(' + t.id + ')">📝</button></td>' +
                '<td class="col-acciones">' + estadoIcono + '</td>';
            tbody.appendChild(tr);
        });
    }

    actualizarPaginacion();
}

// ========== ACTUALIZAR PAGINACION ==========
function actualizarPaginacion() {
    var total = trabajadoresFiltrados.length;
    var totalPaginas = Math.ceil(total / registrosPorPagina) || 1;

    var paginacionInfo = document.getElementById("paginacionInfo");
    var paginaActualEl = document.getElementById("paginaActual");
    var totalRegistros = document.getElementById("totalRegistros");

    if (total === 0) {
        if (paginacionInfo) paginacionInfo.textContent = "No hay registros";
        if (paginaActualEl) paginaActualEl.textContent = "0";
    } else {
        var inicio = (paginaActual - 1) * registrosPorPagina + 1;
        var fin = Math.min(paginaActual * registrosPorPagina, total);
        if (paginacionInfo) paginacionInfo.textContent = "Registros del " + inicio + " al " + fin + " de " + total;
        if (paginaActualEl) paginaActualEl.textContent = paginaActual + " de " + totalPaginas;
    }
    if (totalRegistros) totalRegistros.textContent = total;
}

// ========== FUNCIONES DE PAGINACION ==========
function paginaPrimera() { paginaActual = 1; renderizarTablaTrabajadores(); }
function paginaAnterior() { if (paginaActual > 1) { paginaActual--; renderizarTablaTrabajadores(); } }
function paginaSiguiente() { var totalPaginas = Math.ceil(trabajadoresFiltrados.length / registrosPorPagina) || 1; if (paginaActual < totalPaginas) { paginaActual++; renderizarTablaTrabajadores(); } }
function paginaUltima() { paginaActual = Math.ceil(trabajadoresFiltrados.length / registrosPorPagina) || 1; renderizarTablaTrabajadores(); }

// ========== BUSCAR TRABAJADORES ==========
function buscarTrabajadores() {
    var filtroTipo = document.getElementById("filtroTipo").value;
    var filtroTexto = document.getElementById("filtroTexto").value.toUpperCase();

    if (!filtroTexto) { mostrarTodos(); return; }

    trabajadoresFiltrados = trabajadoresCargados.filter(function (t) {
        if (filtroTipo === "nombre") return t.nombres.toUpperCase().indexOf(filtroTexto) !== -1;
        if (filtroTipo === "documento") return t.numDoc.indexOf(filtroTexto) !== -1;
        if (filtroTipo === "apellidos") return t.apellidos.toUpperCase().indexOf(filtroTexto) !== -1;
        return false;
    });

    paginaActual = 1;
    renderizarTablaTrabajadores();
}

function mostrarTodos() {
    document.getElementById("filtroTexto").value = "";
    trabajadoresFiltrados = trabajadoresCargados.slice();
    paginaActual = 1;
    renderizarTablaTrabajadores();
}

// ========== VALIDAR DECLARACION ==========
function validarDeclaracion() {
    var periodo = document.getElementById("declPeriodo").value;
    if (!periodo || periodo.length !== 7) { mostrarAlerta("Debe ingresar el período tributario completo (mm/aaaa)."); return; }
    if (!sincronizacionCompletada) { mostrarAlerta("Debe ejecutar la sincronización con T-REGISTRO antes de validar."); return; }
    mostrarAlertaExito("Declaración validada correctamente para el período " + periodo + ".\n\nTrabajadores cargados: " + trabajadoresCargados.length);
}

function guardarDeclaracion() {
    var periodo = document.getElementById("declPeriodo").value;
    if (!periodo || periodo.length !== 7) { mostrarAlerta("Debe ingresar el período tributario completo (mm/aaaa)."); return; }
    mostrarAlertaExito("Declaración guardada correctamente.");
}

// ========== CERRAR SESION ==========
function cerrarSesionPlame() {
    mostrarConfirmacion("¿Está seguro que desea cerrar sesión?", function () {
        sessionStorage.removeItem("plame_empleador");
        window.location.href = "plame-login.php";
    });
}

function salirPlame() {
    mostrarConfirmacion("¿Está seguro que desea salir de PDT PLAME?", function () {
        sessionStorage.removeItem("plame_empleador");
        window.location.href = "index.php";
    });
}

// ========== UTILIDADES DE ALERTAS ==========
function mostrarAlerta(mensaje) {
    var modal = crearModal("PDT PLAME");
    modal.querySelector(".plame-modal-body").innerHTML = "<div style='display: flex; gap: 15px; align-items: flex-start;'><div style='font-size: 32px;'>ℹ</div><div style='font-size: 13px; color: #333; line-height: 1.5; white-space: pre-line;'>" + mensaje + "</div></div>";
    modal.querySelector(".plame-modal-footer").innerHTML = "<button class='btn btn-primary' onclick='cerrarModal(this)'>Aceptar</button>";
    document.body.appendChild(modal);
}

function mostrarAlertaExito(mensaje) {
    var modal = crearModal("PDT PLAME");
    modal.querySelector(".plame-modal-body").innerHTML = "<div style='display: flex; gap: 15px; align-items: flex-start;'><div style='font-size: 32px; color: green;'>✔</div><div style='font-size: 13px; color: #333; line-height: 1.5; white-space: pre-line;'>" + mensaje + "</div></div>";
    modal.querySelector(".plame-modal-footer").innerHTML = "<button class='btn btn-primary' onclick='cerrarModal(this)'>Aceptar</button>";
    document.body.appendChild(modal);
}

function mostrarConfirmacion(mensaje, callback) {
    var modal = crearModal("Confirmación");
    modal.querySelector(".plame-modal-body").innerHTML = "<div style='display: flex; gap: 15px; align-items: flex-start;'><div style='font-size: 32px;'>❓</div><div style='font-size: 13px; color: #333; line-height: 1.5;'>" + mensaje + "</div></div>";
    modal.querySelector(".plame-modal-footer").innerHTML = "<button class='btn btn-primary' onclick='confirmarAccion(this)'>Sí</button><button class='btn btn-secondary' onclick='cerrarModal(this)'>No</button>";
    modal._callback = callback;
    document.body.appendChild(modal);
}

function crearModal(titulo) {
    var overlay = document.createElement("div");
    overlay.className = "plame-modal-overlay";
    overlay.innerHTML = "<div class='plame-modal'><div class='plame-modal-header'><span>" + titulo + "</span><button onclick='cerrarModal(this)'>&times;</button></div><div class='plame-modal-body'></div><div class='plame-modal-footer'></div></div>";
    return overlay;
}

function cerrarModal(btn) { var overlay = btn.closest(".plame-modal-overlay"); if (overlay) overlay.remove(); }
function confirmarAccion(btn) { var overlay = btn.closest(".plame-modal-overlay"); if (overlay && overlay._callback) overlay._callback(); cerrarModal(btn); }

// ========== DETERMINACIÓN DE LA DEUDA ==========

// Función para calcular el Total a Pagar sumando 802 + 805 + 811
function calcularTotalAPagar() {
    var importe802 = parseFloat((document.getElementById("importe_802")?.value || "0").replace(",", "")) || 0;
    var importe805 = parseFloat((document.getElementById("importe_805")?.value || "0").replace(",", "")) || 0;
    var importe811 = parseFloat((document.getElementById("importe_811")?.value || "0").replace(",", "")) || 0;
    
    var total = importe802 + importe805 + importe811;
    
    var elTotal = document.getElementById("importeTotalPagar");
    if (elTotal) {
        elTotal.value = total > 0 ? total.toFixed(2) : "";
    }
    
    return total;
}

function validarDeterminacionDeuda() {
    // Calcular el total
    var importeTotal = calcularTotalAPagar();
    var mensaje = "";
    
    if (importeTotal === 0) {
        mensaje = "La declaración jurada no presenta inconsistencias.\n\nImporte a pagar: S/ 0.00\n\nPuede proceder a guardar la declaración.";
    } else {
        mensaje = "La declaración jurada no presenta inconsistencias.\n\nImporte total a pagar: S/ " + importeTotal.toFixed(2);
    }
    
    var modal = crearModal("PDT 0601 - Planilla Electrónica PLAME");
    modal.querySelector(".plame-modal-body").innerHTML = "<div style='display: flex; gap: 15px; align-items: flex-start;'><div style='font-size: 32px; color: #2196F3;'>ℹ</div><div style='font-size: 13px; color: #333; line-height: 1.5; white-space: pre-line;'>" + mensaje + "</div></div>";
    modal.querySelector(".plame-modal-footer").innerHTML = "<button class='btn btn-primary' onclick='cerrarModal(this)'>Aceptar</button>";
    document.body.appendChild(modal);
}

function guardarDeterminacionDeuda() {
    // Calcular el total
    var importeTotal = calcularTotalAPagar();
    
    var numTrabajadores = trabajadoresCargados.length || 0;
    
    var mensaje = "La información de la Declaración fue guardada satisfactoriamente.\n\n" +
        "Trabajadores = " + numTrabajadores + "\n" +
        "Pensionista = 0\n" +
        "PS-Rta.4ta. cat. = 0\n" +
        "Pers. Formación = 0\n" +
        "Pers. Terceros = 0\n\n" +
        "Importe Total a Pagar: S/ " + importeTotal.toFixed(2);

    var modal = crearModal("PDT 0601 - Planilla Electrónica PLAME");
    modal.querySelector(".plame-modal-body").innerHTML = "<div style='display: flex; gap: 15px; align-items: flex-start;'><div style='font-size: 32px; color: #2196F3;'>ℹ</div><div style='font-size: 13px; color: #333; line-height: 1.5; white-space: pre-line;'>" + mensaje + "</div></div>";
    modal.querySelector(".plame-modal-footer").innerHTML = "<button class='btn btn-primary' onclick='cerrarModal(this)'>Aceptar</button>";
    document.body.appendChild(modal);

    // Guardar la declaración en el registro
    guardarDeclaracionEnRegistro();
}

function descargaPagos() {
    mostrarAlertaPlame("Función de descarga de pagos en desarrollo.");
}

// Función para calcular los importes a pagar correctamente
function calcularImportesAPagar() {
    // Función auxiliar para obtener valor numérico de un input
    function getValor(id) {
        var el = document.getElementById(id);
        if (!el) return 0;
        var val = el.value || "0";
        // Remover paréntesis, comas y convertir a número
        val = val.replace(/[(),]/g, "").trim();
        return parseFloat(val) || 0;
    }
    
    // Obtener valores de impuesto resultante
    var impEsSalud = getValor("deuda_412_imp");
    var impRenta5ta = getValor("deuda_415_imp");
    var impRenta4ta = getValor("deuda_421_imp");
    
    // Obtener créditos EPS (restan del EsSalud)
    var credito602 = getValor("deuda_602");
    var credito612 = getValor("deuda_612");
    
    // Obtener pagos previos (restan)
    var pago502 = getValor("deuda_502");
    var pago505 = getValor("deuda_505");
    var pago511 = getValor("deuda_511_pag");
    
    // Obtener interés moratorio (suma)
    var interes702 = getValor("deuda_702");
    var interes705 = getValor("deuda_705");
    var interes742 = getValor("deuda_742");
    
    // Calcular saldos a pagar
    // EsSalud: Impuesto - Créditos EPS - Pagos previos + Interés
    var saldoEsSalud = impEsSalud - credito602 - credito612 - pago502 + interes702;
    saldoEsSalud = Math.max(0, Math.round(saldoEsSalud)); // No negativo, redondear
    
    // Renta 5ta: Impuesto - Pagos previos + Interés
    var saldoRenta5ta = impRenta5ta - pago505 + interes705;
    saldoRenta5ta = Math.max(0, Math.round(saldoRenta5ta));
    
    // Renta 4ta: Impuesto - Pagos previos + Interés
    var saldoRenta4ta = impRenta4ta - pago511 + interes742;
    saldoRenta4ta = Math.max(0, Math.round(saldoRenta4ta));
    
    // Actualizar saldos a pagar
    var el712 = document.getElementById("saldo_712");
    var el715 = document.getElementById("saldo_715");
    var el745 = document.getElementById("saldo_745");
    
    if (el712) el712.value = saldoEsSalud;
    if (el715) el715.value = saldoRenta5ta;
    if (el745) el745.value = saldoRenta4ta;
    
    // NO modificar los campos de Importe a Pagar (802, 805, 811)
    // El usuario los ingresa manualmente y se calcula el total con calcularTotalAPagar()
    
    // Calcular y retornar total usando la función dedicada
    return calcularTotalAPagar();
}

// Control de forma de pago (habilitar/deshabilitar banco y cheque)
document.addEventListener("DOMContentLoaded", function () {
    var radios = document.querySelectorAll('input[name="formaPago"]');
    radios.forEach(function (radio) {
        radio.addEventListener("change", function () {
            var esCheque = this.value === "cheque";
            var selectBanco = document.getElementById("selectBanco");
            var inputCheque = document.getElementById("numeroCheque");
            if (selectBanco) selectBanco.disabled = !esCheque;
            if (inputCheque) inputCheque.disabled = !esCheque;
        });
    });
    
    // Agregar listeners a los inputs de deuda para recalcular automáticamente
    setTimeout(inicializarListenersDeuda, 500);
});

// Inicializar listeners para inputs de deuda
function inicializarListenersDeuda() {
    var inputsDeuda = [
        'deuda_412_imp', 'deuda_415_imp', 'deuda_421_imp',
        'deuda_602', 'deuda_612',
        'deuda_502', 'deuda_505', 'deuda_511_pag',
        'deuda_702', 'deuda_705', 'deuda_742'
    ];
    
    inputsDeuda.forEach(function(id) {
        var input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', calcularImportesAPagar);
            input.addEventListener('change', calcularImportesAPagar);
        }
    });
    
    // No calcular inicialmente, dejar que el usuario ingrese los valores
}

// ========== DECLARACIONES REGISTRADAS ==========
// Cargar declaraciones desde localStorage (persistencia entre sesiones)
var declaracionesRegistradas = cargarDeclaracionesDesdeStorage();

function cargarDeclaracionesDesdeStorage() {
    try {
        var datos = localStorage.getItem('plame_declaraciones');
        if (datos) {
            return JSON.parse(datos);
        }
    } catch (e) {
        console.error('Error al cargar declaraciones:', e);
    }
    return []; // Iniciar vacío si no hay datos
}

function guardarDeclaracionesEnStorage() {
    try {
        localStorage.setItem('plame_declaraciones', JSON.stringify(declaracionesRegistradas));
    } catch (e) {
        console.error('Error al guardar declaraciones:', e);
    }
}

function guardarDeclaracionEnRegistro() {
    var periodo = document.getElementById("declPeriodo").value || "01/2026";
    var fechaActual = new Date();
    var fechaFormateada = fechaActual.getFullYear() + "-" +
        String(fechaActual.getMonth() + 1).padStart(2, "0") + "-" +
        String(fechaActual.getDate()).padStart(2, "0") + " " +
        String(fechaActual.getHours()).padStart(2, "0") + ":" +
        String(fechaActual.getMinutes()).padStart(2, "0") + ":" +
        String(fechaActual.getSeconds()).padStart(2, "0");

    // Verificar si ya existe
    var existe = declaracionesRegistradas.findIndex(function (d) { return d.periodo === periodo; });
    if (existe >= 0) {
        declaracionesRegistradas[existe].fechaActualizacion = fechaFormateada;
        declaracionesRegistradas[existe].estado = "completo";
    } else {
        // Generar nuevo ID único
        var nuevoId = declaracionesRegistradas.length > 0 ?
            Math.max.apply(null, declaracionesRegistradas.map(function (d) { return d.id; })) + 1 : 1;

        declaracionesRegistradas.push({
            id: nuevoId,
            periodo: periodo,
            fechaActualizacion: fechaFormateada,
            estado: "completo",
            archivoGenerado: false,
            trabajadores: trabajadoresCargados.slice(), // Guardar copia de trabajadores
            prestadoresPS4ta: (typeof prestadoresPS4ta !== 'undefined') ? prestadoresPS4ta.slice() : []
        });
    }

    // Guardar en localStorage
    guardarDeclaracionesEnStorage();
}

function cargarVistaDeclaracionesRegistradas() {
    // Ocultar otras vistas
    document.querySelectorAll(".vista-contenido").forEach(function (v) { v.style.display = "none"; });
    document.getElementById("vista-declaraciones-registradas").style.display = "block";

    // Actualizar RUC
    if (datosEmpleador) {
        document.getElementById("declRegRuc").textContent = datosEmpleador.ruc;
    }

    // Asegurar que la tabla principal esté visible y el detalle oculto
    var seccionTabla = document.getElementById("seccionTablaDeclaraciones");
    var detalleDecl = document.getElementById("detalleDeclaracionSeleccionada");
    if (seccionTabla) seccionTabla.style.display = "block";
    if (detalleDecl) detalleDecl.style.display = "none";

    // Limpiar declaración seleccionada
    declaracionSeleccionada = null;

    // Renderizar tabla
    renderizarTablaDeclaraciones();
}

function renderizarTablaDeclaraciones() {
    var tbody = document.getElementById("tbodyDeclaraciones");
    if (!tbody) return;

    // NO agregar datos de ejemplo - mostrar tabla vacía si no hay declaraciones
    if (declaracionesRegistradas.length === 0) {
        tbody.innerHTML = '<tr class="fila-decl-reg fila-vacia"><td colspan="7" style="text-align: center; padding: 30px; color: #666; font-style: italic;">No hay declaraciones registradas. Cree una nueva declaración desde "Nueva declaración".</td></tr>';
        // Agregar filas vacías
        for (var i = 1; i < 6; i++) {
            tbody.innerHTML += '<tr class="fila-decl-reg ' + (i % 2 === 0 ? 'fila-par' : 'fila-impar') + ' fila-vacia"><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>';
        }
        return;
    }

    var html = "";
    declaracionesRegistradas.forEach(function (decl, index) {
        // Iconos estilo PLAME real
        var estadoIcono = decl.estado === "completo" ?
            '<span class="icono-estado-ok">✓</span>' :
            '<span class="icono-estado-pendiente">⚠</span>';

        var iconoCopiar = '<img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23666\' stroke-width=\'2\'%3E%3Crect x=\'9\' y=\'9\' width=\'13\' height=\'13\' rx=\'2\'/%3E%3Cpath d=\'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\'/%3E%3C/svg%3E" alt="Copiar" class="icono-accion">';
        var iconoModificar = '<img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23cc8800\' stroke-width=\'2\'%3E%3Cpath d=\'M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z\'/%3E%3C/svg%3E" alt="Modificar" class="icono-accion">';
        var iconoEliminar = '<img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23999\' stroke-width=\'2\'%3E%3Cpolyline points=\'3 6 5 6 21 6\'/%3E%3Cpath d=\'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\'/%3E%3C/svg%3E" alt="Eliminar" class="icono-accion">';

        // Icono de Archivo Envío: documento vacío si no generado, documento con contenido si generado
        var iconoArchivo = '';
        if (decl.archivoGenerado) {
            iconoArchivo = '<button class="btn-icono" onclick="event.stopPropagation(); descargarArchivoPDT(' + decl.id + ')"><img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'%23e8f4ff\' stroke=\'%23666\' stroke-width=\'2\'%3E%3Cpath d=\'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\'/%3E%3Cpolyline points=\'14 2 14 8 20 8\'/%3E%3Cline x1=\'16\' y1=\'13\' x2=\'8\' y2=\'13\'/%3E%3Cline x1=\'16\' y1=\'17\' x2=\'8\' y2=\'17\'/%3E%3C/svg%3E" alt="Descargar" class="icono-accion"></button>';
        } else {
            iconoArchivo = '<span class="icono-archivo-vacio"><img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23ccc\' stroke-width=\'2\'%3E%3Cpath d=\'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\'/%3E%3Cpolyline points=\'14 2 14 8 20 8\'/%3E%3C/svg%3E" alt="Sin archivo" class="icono-accion"></span>';
        }

        html += '<tr class="fila-decl-reg ' + (index % 2 === 0 ? 'fila-par' : 'fila-impar') + '" onclick="seleccionarDeclaracion(' + decl.id + ')">' +
            '<td class="col-periodo">' + decl.periodo + '</td>' +
            '<td class="col-fecha">' + decl.fechaActualizacion + '</td>' +
            '<td class="col-icono">' + estadoIcono + '</td>' +
            '<td class="col-icono"><button class="btn-icono" onclick="event.stopPropagation(); copiarDeclaracion(' + decl.id + ')">' + iconoCopiar + '</button></td>' +
            '<td class="col-icono"><button class="btn-icono" onclick="event.stopPropagation(); modificarDeclaracion(' + decl.id + ')">' + iconoModificar + '</button></td>' +
            '<td class="col-icono"><button class="btn-icono" onclick="event.stopPropagation(); eliminarDeclaracion(' + decl.id + ')">' + iconoEliminar + '</button></td>' +
            '<td class="col-icono">' + iconoArchivo + '</td>' +
            '</tr>';
    });

    // Agregar filas vacías
    for (var i = declaracionesRegistradas.length; i < 8; i++) {
        html += '<tr class="fila-decl-reg ' + (i % 2 === 0 ? 'fila-par' : 'fila-impar') + ' fila-vacia"><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>';
    }

    tbody.innerHTML = html;
}

var declaracionSeleccionada = null;

function seleccionarDeclaracion(id) {
    declaracionSeleccionada = declaracionesRegistradas.find(function (d) { return d.id === id; });
    if (!declaracionSeleccionada) return;

    // Ocultar la tabla principal
    var seccionTabla = document.getElementById("seccionTablaDeclaraciones");
    if (seccionTabla) seccionTabla.style.display = "none";

    var detalle = document.getElementById("detalleDeclaracionSeleccionada");
    var tbody = document.getElementById("tbodyDetalleDecl");

    var estadoIcono = declaracionSeleccionada.estado === "completo" ?
        '<span class="icono-estado-ok">✓</span>' :
        '<span class="icono-estado-pendiente">⚠</span>';

    tbody.innerHTML = '<tr>' +
        '<td>' + (datosEmpleador ? datosEmpleador.ruc : '') + '</td>' +
        '<td>' + (datosEmpleador ? datosEmpleador.razonSocial : '') + '</td>' +
        '<td>' + declaracionSeleccionada.periodo + '</td>' +
        '<td>' + declaracionSeleccionada.fechaActualizacion + '</td>' +
        '<td class="col-icono">' + estadoIcono + '</td>' +
        '</tr>';

    document.getElementById("envioRuc").textContent = datosEmpleador ? datosEmpleador.ruc : '';

    detalle.style.display = "block";
}

function cerrarDetalleDeclaracion() {
    document.getElementById("detalleDeclaracionSeleccionada").style.display = "none";

    // Mostrar la tabla principal de nuevo
    var seccionTabla = document.getElementById("seccionTablaDeclaraciones");
    if (seccionTabla) seccionTabla.style.display = "block";
    declaracionSeleccionada = null;
}

function copiarDeclaracion(id) {
    mostrarAlerta("Función de copiar declaración en desarrollo.");
}

function modificarDeclaracion(id) {
    var decl = declaracionesRegistradas.find(function (d) { return d.id === id; });
    if (decl) {
        document.getElementById("declPeriodo").value = decl.periodo;
        cargarSeccion("nueva-declaracion");
    }
}

function eliminarDeclaracion(id) {
    mostrarConfirmacion("¿Está seguro que desea eliminar esta declaración?", function () {
        declaracionesRegistradas = declaracionesRegistradas.filter(function (d) { return d.id !== id; });
        guardarDeclaracionesEnStorage(); // Guardar en localStorage
        renderizarTablaDeclaraciones();
        mostrarAlertaExito("Declaración eliminada correctamente.");
    });
}

// ========== FUNCIONES DE EXAMINAR Y GENERAR ARCHIVO ==========
function seleccionarCarpetaPDT() {
    // Usar selector de carpeta nativo del navegador
    var input = document.getElementById("inputCarpetaPDT");
    if (input) {
        input.click();
        input.onchange = function () {
            if (this.files && this.files.length > 0) {
                var path = this.files[0].webkitRelativePath || this.files[0].name;
                var carpeta = path.split('/')[0] || 'Carpeta seleccionada';
                document.getElementById("rutaArchivoPDT").value = "C:\\" + carpeta;
            }
        };
    }
}

function generarYDescargarArchivo() {
    if (!declaracionSeleccionada) {
        mostrarAlerta("Debe seleccionar una declaración primero.");
        return;
    }

    // Mostrar modal de progreso
    var modal = crearModal("Generación de Archivo de Envío");
    modal.querySelector(".plame-modal-body").innerHTML = "<div style='text-align: center; padding: 20px;'><div id='progresoTexto'>Verificando la consistencia de determinación de la deuda  0/21</div><div style='margin-top: 15px; background: #e0e0e0; border-radius: 3px; overflow: hidden;'><div id='barraProgreso' style='width: 0%; height: 20px; background: linear-gradient(to right, #3d6da8, #5a8ac7); transition: width 0.3s;'></div></div></div>";
    modal.querySelector(".plame-modal-footer").style.display = "none";
    document.body.appendChild(modal);

    var etapas = [
        { texto: "Verificando la consistencia de determinación de la deuda", total: 21 },
        { texto: "Contando líneas del archivo", total: 17 }
    ];
    var etapaActual = 0;
    var contador = 0;

    var intervalo = setInterval(function () {
        contador++;
        var etapa = etapas[etapaActual];
        var progreso = Math.min(100, (etapaActual * 50) + (contador / etapa.total) * 50);

        document.getElementById("progresoTexto").textContent = etapa.texto + "  " + Math.min(contador, etapa.total) + "/" + etapa.total;
        document.getElementById("barraProgreso").style.width = progreso + "%";

        if (contador >= etapa.total) {
            etapaActual++;
            contador = 0;
            if (etapaActual >= etapas.length) {
                clearInterval(intervalo);
                modal.remove();

                // Marcar archivo como generado
                declaracionSeleccionada.archivoGenerado = true;
                renderizarTablaDeclaraciones();

                // Descargar archivo directamente
                descargarArchivoPDT(declaracionSeleccionada.id);

                // Mostrar mensaje de éxito
                var rutaPDT = document.getElementById("rutaArchivoPDT").value || "C:\\PDTPLAME\\2025";
                var modalExito = crearModal("Generar Declaraciones para SUNAT");
                modalExito.querySelector(".plame-modal-body").innerHTML = "<div style='display: flex; gap: 15px; align-items: flex-start;'><div style='font-size: 32px; color: #2196F3;'>ℹ</div><div style='font-size: 13px; color: #333; line-height: 1.5;'>Generación del archivo concluyó satisfactoriamente.<br><br>El archivo ha sido descargado.<br>Para consultar resumen ingrese a " + rutaPDT + "\\REPORTES</div></div>";
                modalExito.querySelector(".plame-modal-footer").innerHTML = "<button class='btn btn-primary' onclick='cerrarModal(this)'>Aceptar</button>";
                document.body.appendChild(modalExito);
            }
        }
    }, 80);
}

// ========== DESCARGAR ARCHIVO PDT (ZIP) ==========
function descargarArchivoPDT(id) {
    var decl = declaracionesRegistradas.find(function (d) { return d.id === id; });
    if (!decl) return;

    var ruc = datosEmpleador ? datosEmpleador.ruc : "20601234567";
    var periodo = decl.periodo.replace("/", "");
    var nombreArchivo = "0601" + ruc + periodo + ".zip";

    // Crear contenido del archivo PDT simulado
    var contenidoPDT = generarContenidoPDT(decl);

    // Crear blob y descargar
    var blob = new Blob([contenidoPDT], { type: 'application/zip' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    mostrarAlertaExito("Archivo PDT descargado: " + nombreArchivo);
}

function generarContenidoPDT(decl) {
    var ruc = datosEmpleador ? datosEmpleador.ruc : "20601234567";
    var razonSocial = datosEmpleador ? datosEmpleador.razonSocial : "EMPRESA DEMO S.A.C.";
    var periodo = decl.periodo;
    var fecha = decl.fechaActualizacion;

    // Generar contenido tipo texto plano (simulando estructura PDT)
    var contenido = "PDT 0601 - PLANILLA ELECTRONICA PLAME\n";
    contenido += "=========================================\n\n";
    contenido += "DATOS DEL EMPLEADOR:\n";
    contenido += "RUC: " + ruc + "\n";
    contenido += "Razon Social: " + razonSocial + "\n";
    contenido += "Periodo: " + periodo + "\n";
    contenido += "Fecha Generacion: " + fecha + "\n\n";

    contenido += "RESUMEN DE TRABAJADORES:\n";
    contenido += "------------------------\n";
    contenido += "Total Trabajadores: " + (trabajadoresCargados.length || 0) + "\n";
    contenido += "Pensionistas: 0\n";
    contenido += "PS 4ta Categoria: 0\n";
    contenido += "Personal en Formacion: 0\n";
    contenido += "Personal de Terceros: 0\n\n";

    contenido += "DETALLE DE TRABAJADORES:\n";
    contenido += "------------------------\n";

    trabajadoresCargados.forEach(function (t, index) {
        contenido += (index + 1) + ". " + t.numDoc + " - " + t.apellidos + ", " + t.nombres + "\n";
        contenido += "   Dias Lab: " + (t.diasLab || 0) + " | Ingresos: " + (t.ingresos || 0).toFixed(2) + " | Descuentos: " + (t.descuentos || 0).toFixed(2) + "\n";
        contenido += "   Aporte Trab: " + (t.aporteTrab || 0).toFixed(2) + " | Neto: " + (t.netoPagar || 0).toFixed(2) + " | Aporte Empl: " + (t.aporteEmpl || 0).toFixed(2) + "\n\n";
    });

    contenido += "\nDETERMINACION DE LA DEUDA:\n";
    contenido += "--------------------------\n";
    contenido += "ONP DL19990 - Saldo a Pagar: 400.00\n";
    contenido += "EsSalud Regular - Saldo a Pagar: 369.00\n";
    contenido += "Renta 5ta Cat. - Saldo a Pagar: 0.00\n";
    contenido += "TOTAL A PAGAR: 769.00\n\n";

    contenido += "=========================================\n";
    contenido += "Generado por: PDT PLAME V.4.3 Release (4)\n";
    contenido += "Fecha de generacion: " + new Date().toLocaleString() + "\n";

    return contenido;
}

// ========== VALIDACIONES DE MONTOS DEL TRABAJADOR ==========
function validarMontosTrabajador() {
    if (!trabajadorSeleccionado) return { valido: false, errores: ["No hay trabajador seleccionado"] };

    var errores = [];
    var t = trabajadorSeleccionado;

    // Validar que los días laborados no excedan 31
    var diasLab = t.jornadaLaboral ? t.jornadaLaboral.diasLaborados : 0;
    if (diasLab > 31) {
        errores.push("Los días laborados no pueden ser mayor a 31");
    }

    // Validar que los ingresos sean positivos
    if (t.ingresos < 0) {
        errores.push("Los ingresos no pueden ser negativos");
    }

    // Validar que el sueldo mínimo
    var sueldoBasico = t.detalleIngresos ? t.detalleIngresos.find(function (i) { return i.codigo === "0121"; }) : null;
    if (sueldoBasico && sueldoBasico.devengado < 1025 && diasLab >= 30) {
        errores.push("Alerta: El sueldo básico es menor al mínimo vital (S/. 1,025.00)");
    }

    // Validar que los descuentos no excedan los ingresos
    if (t.descuentos > t.ingresos) {
        errores.push("Los descuentos no pueden ser mayores a los ingresos");
    }

    // Validar aportes
    if (t.aporteTrab < 0) {
        errores.push("Los aportes del trabajador no pueden ser negativos");
    }

    return {
        valido: errores.length === 0,
        errores: errores
    };
}

function recalcularTotalesTrabajador() {
    if (!trabajadorSeleccionado) return;

    var t = trabajadorSeleccionado;

    // Recalcular ingresos
    var totalIngresos = 0;
    if (t.detalleIngresos) {
        t.detalleIngresos.forEach(function (i) {
            totalIngresos += i.devengado || 0;
        });
    }
    t.ingresos = totalIngresos;

    // Recalcular descuentos
    var totalDescuentos = 0;
    if (t.detalleDescuentos) {
        t.detalleDescuentos.forEach(function (d) {
            totalDescuentos += d.monto || 0;
        });
    }
    t.descuentos = totalDescuentos;

    // Recalcular aportes trabajador
    var totalAporteTrab = 0;
    if (t.aportesDelTrabajador) {
        t.aportesDelTrabajador.forEach(function (a) {
            totalAporteTrab += a.monto || 0;
        });
    }
    t.aporteTrab = totalAporteTrab;

    // Recalcular aportes empleador
    var totalAporteEmpl = 0;
    if (t.aportesDelEmpleador) {
        t.aportesDelEmpleador.forEach(function (a) {
            totalAporteEmpl += a.monto || 0;
        });
    }
    t.aporteEmpl = totalAporteEmpl;

    // Calcular neto a pagar
    t.netoPagar = t.ingresos - t.descuentos - t.aporteTrab;

    return t;
}

// ========== VALIDACIONES DE DETERMINACIÓN DE DEUDA ==========
function validarDeterminacionDeudaCompleta() {
    var errores = [];

    // Obtener valores de los campos
    var baseONP = parseFloat(document.getElementById("deuda_451_base").value.replace(",", "") || 0);
    var baseEsSalud = parseFloat(document.getElementById("deuda_452_base").value.replace(",", "") || 0);
    var baseRenta = parseFloat(document.getElementById("deuda_455_base").value.replace(",", "") || 0);

    var impONP = parseFloat(document.getElementById("deuda_411_imp").value.replace(",", "") || 0);
    var impEsSalud = parseFloat(document.getElementById("deuda_412_imp").value.replace(",", "") || 0);
    var impRenta = parseFloat(document.getElementById("deuda_415_imp").value.replace(",", "") || 0);

    // Validar que la base imponible sea coherente con los trabajadores
    var totalRemuneraciones = 0;
    trabajadoresCargados.forEach(function (t) {
        totalRemuneraciones += t.ingresos || 0;
    });

    // Validar ONP (13% de la base)
    var onpEsperado = baseONP * 0.13;
    if (Math.abs(impONP - onpEsperado) > 1 && impONP > 0) {
        errores.push("El impuesto ONP debe ser aprox. 13% de la base imponible");
    }

    // Validar EsSalud (9% de la base)
    var essaludEsperado = baseEsSalud * 0.09;
    if (Math.abs(impEsSalud - essaludEsperado) > 1 && impEsSalud > 0) {
        errores.push("El aporte EsSalud debe ser aprox. 9% de la base imponible");
    }

    // Validar que los importes a pagar sean correctos
    var saldo711 = parseFloat(document.getElementById("saldo_711").value.replace(",", "") || 0);
    var saldo712 = parseFloat(document.getElementById("saldo_712").value.replace(",", "") || 0);
    var saldo715 = parseFloat(document.getElementById("saldo_715").value.replace(",", "") || 0);

    var totalPagar = saldo711 + saldo712 + saldo715;
    document.getElementById("importeTotalPagar").value = totalPagar.toFixed(2);

    return {
        valido: errores.length === 0,
        errores: errores,
        totalPagar: totalPagar
    };
}

function recalcularDeterminacionDeuda() {
    // Calcular totales basados en trabajadores cargados
    // UIT 2025 = S/ 5,350
    var UIT_2025 = 5350;
    var totalBaseEsSalud = 0;
    var totalBaseRenta5ta = 0;
    var totalRentaQuinta = 0;
    var totalBaseRenta4ta = 0;
    var totalRentaCuarta = 0;

    // Calcular totales de trabajadores (5ta categoría)
    trabajadoresCargados.forEach(function (t) {
        var baseAfecta = t.ingresos || t.totalIngresos || 0;

        // EsSalud para todos (9% a cargo del empleador)
        totalBaseEsSalud += baseAfecta;

        // Renta 5ta: si ingreso mensual supera S/ 3,121 (7 UIT / 12 meses)
        var deduccionMensual = (7 * UIT_2025) / 12; // S/ 3,120.83
        if (baseAfecta > deduccionMensual) {
            totalBaseRenta5ta += baseAfecta;

            // Cálculo simplificado de renta (proyección anual)
            var rentaBrutaAnual = baseAfecta * 14;
            var rentaNetaAnual = rentaBrutaAnual - (7 * UIT_2025);
            if (rentaNetaAnual > 0) {
                var impuestoAnual = 0;
                var tramo1 = 5 * UIT_2025;
                var tramo2 = 20 * UIT_2025;
                var tramo3 = 35 * UIT_2025;
                var tramo4 = 45 * UIT_2025;

                if (rentaNetaAnual <= tramo1) {
                    impuestoAnual = rentaNetaAnual * 0.08;
                } else if (rentaNetaAnual <= tramo2) {
                    impuestoAnual = (tramo1 * 0.08) + ((rentaNetaAnual - tramo1) * 0.14);
                } else if (rentaNetaAnual <= tramo3) {
                    impuestoAnual = (tramo1 * 0.08) + ((tramo2 - tramo1) * 0.14) + ((rentaNetaAnual - tramo2) * 0.17);
                } else if (rentaNetaAnual <= tramo4) {
                    impuestoAnual = (tramo1 * 0.08) + ((tramo2 - tramo1) * 0.14) + ((tramo3 - tramo2) * 0.17) + ((rentaNetaAnual - tramo3) * 0.20);
                } else {
                    impuestoAnual = (tramo1 * 0.08) + ((tramo2 - tramo1) * 0.14) + ((tramo3 - tramo2) * 0.17) + ((tramo4 - tramo3) * 0.20) + ((rentaNetaAnual - tramo4) * 0.30);
                }
                totalRentaQuinta += impuestoAnual / 12;
            }
        }
    });

    // Calcular totales de prestadores de servicios (4ta categoría)
    if (typeof prestadoresPS4ta !== 'undefined' && prestadoresPS4ta.length > 0) {
        prestadoresPS4ta.forEach(function (ps) {
            totalBaseRenta4ta += ps.montoTotal || 0;
            totalRentaCuarta += ps.retencionTotal || 0;
        });
    }

    // Calcular impuestos según porcentajes SUNAT 2025
    var impEsSalud = totalBaseEsSalud * 0.09;   // EsSalud: 9%
    var impRenta5ta = Math.round(totalRentaQuinta * 100) / 100;
    var impRenta4ta = Math.round(totalRentaCuarta * 100) / 100;

    // Actualizar campos de base
    var el452base = document.getElementById("deuda_452_base");
    var el455base = document.getElementById("deuda_455_base");
    var el481base = document.getElementById("deuda_481_base");

    if (el452base) el452base.value = totalBaseEsSalud.toFixed(2).replace(".", ",");
    if (el455base) el455base.value = totalBaseRenta5ta.toFixed(2).replace(".", ",");
    if (el481base) el481base.value = totalBaseRenta4ta.toFixed(2).replace(".", ",");

    // Actualizar impuestos resultantes
    var el412imp = document.getElementById("deuda_412_imp");
    var el415imp = document.getElementById("deuda_415_imp");
    var el421imp = document.getElementById("deuda_421_imp");

    if (el412imp) el412imp.value = impEsSalud.toFixed(2);
    if (el415imp) el415imp.value = impRenta5ta.toFixed(2);
    if (el421imp) el421imp.value = impRenta4ta.toFixed(2);

    // Saldo a pagar
    var el712saldo = document.getElementById("saldo_712");
    var el715saldo = document.getElementById("saldo_715");
    var el745saldo = document.getElementById("saldo_745");

    if (el712saldo) el712saldo.value = impEsSalud.toFixed(2);
    if (el715saldo) el715saldo.value = impRenta5ta.toFixed(2);
    if (el745saldo) el745saldo.value = impRenta4ta.toFixed(2);

    // Importe a pagar
    var el802importe = document.getElementById("importe_802");
    var el805importe = document.getElementById("importe_805");
    var el811importe = document.getElementById("importe_811");

    if (el802importe) el802importe.value = impEsSalud.toFixed(2);
    if (el805importe) el805importe.value = impRenta5ta.toFixed(2);
    if (el811importe) el811importe.value = impRenta4ta.toFixed(2);

    // Total a pagar - usar la función de cálculo
    calcularImportesAPagar();
}
// ========== MODALES DE DÍAS SUBSIDIADOS Y NO LABORADOS ==========
var diasSubsidiadosData = [];
var diasNoLaboradosData = [];

// Abrir modal de Días Subsidiados
function abrirModalDiasSubsidiados() {
    if (!trabajadorSeleccionado) return;

    var t = trabajadorSeleccionado;
    var tipoDoc = t.tipoDoc ? t.tipoDoc.split('-')[0] : '01';
    var nombreCompleto = (t.apellidos || '') + ' ' + (t.nombres || '');

    // Inicializar datos si no existen
    if (!t.jornadaLaboral) t.jornadaLaboral = {};
    if (!t.jornadaLaboral.detalleSubsidiados) t.jornadaLaboral.detalleSubsidiados = [];
    diasSubsidiadosData = JSON.parse(JSON.stringify(t.jornadaLaboral.detalleSubsidiados));

    var modalHTML = '<div class="modal-dias-overlay" id="modalDiasSubsidiados">' +
        '<div class="modal-dias-container">' +
        '<div class="modal-dias-header">' +
        '<span class="modal-dias-titulo">Días Subsidiados</span>' +
        '<button class="modal-dias-close" onclick="cerrarModalDiasSubsidiados()">×</button>' +
        '</div>' +
        '<div class="modal-dias-body">' +
        '<div class="modal-dias-info">' +
        '<span>' + tipoDoc + '  -  ' + t.numDoc + '  -  ' + nombreCompleto + '</span>' +
        '</div>' +
        '<div class="modal-dias-tabla-container">' +
        '<table class="modal-dias-tabla" id="tablaDiasSubsidiados">' +
        '<thead>' +
        '<tr>' +
        '<th style="width:50%">Tipo de suspensión</th>' +
        '<th style="width:20%">Cantidad de<br>días</th>' +
        '<th style="width:15%">Modificar</th>' +
        '<th style="width:15%">Eliminar</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody id="tbodyDiasSubsidiados"></tbody>' +
        '</table>' +
        '</div>' +
        '<div class="modal-dias-total">' +
        '<span class="modal-dias-total-label">TOTAL</span>' +
        '<span class="modal-dias-total-valor" id="totalDiasSubsidiados">0</span>' +
        '</div>' +
        '</div>' +
        '<div class="modal-dias-footer">' +
        '<button class="btn-modal-grabar" onclick="grabarDiasSubsidiados()">Grabar</button>' +
        '<button class="btn-modal-nuevo" onclick="agregarFilaDiasSubsidiados()">Nuevo</button>' +
        '</div>' +
        '</div>' +
        '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    renderizarTablaDiasSubsidiados();
}

function renderizarTablaDiasSubsidiados() {
    var tbody = document.getElementById('tbodyDiasSubsidiados');
    if (!tbody) return;

    tbody.innerHTML = '';
    var total = 0;

    diasSubsidiadosData.forEach(function (item, index) {
        var opciones = catalogoSuspensionSubsidiados.map(function (cat) {
            var selected = cat.codigo === item.codigo ? ' selected' : '';
            return '<option value="' + cat.codigo + '"' + selected + '>' + cat.codigo + ' - ' + cat.descripcion + '</option>';
        }).join('');

        var tr = '<tr>' +
            '<td><select class="modal-dias-select" onchange="actualizarTipoSubsidiado(' + index + ', this.value)">' + opciones + '</select></td>' +
            '<td><input type="number" class="modal-dias-input" value="' + (item.dias || '') + '" onchange="actualizarCantidadSubsidiado(' + index + ', this.value)" min="0" max="30"></td>' +
            '<td class="text-center"><button class="btn-icon-edit" onclick="editarFilaSubsidiado(' + index + ')">📝</button></td>' +
            '<td class="text-center"><button class="btn-icon-delete" onclick="eliminarFilaSubsidiado(' + index + ')">🗑️</button></td>' +
            '</tr>';
        tbody.innerHTML += tr;
        total += parseInt(item.dias) || 0;
    });

    document.getElementById('totalDiasSubsidiados').textContent = total;
}

function agregarFilaDiasSubsidiados() {
    diasSubsidiadosData.push({ codigo: '09', descripcion: 'S.P. MATERNIDAD - PRE Y POST NATAL', dias: 0 });
    renderizarTablaDiasSubsidiados();
}

function actualizarTipoSubsidiado(index, codigo) {
    var cat = catalogoSuspensionSubsidiados.find(function (c) { return c.codigo === codigo; });
    if (cat) {
        diasSubsidiadosData[index].codigo = codigo;
        diasSubsidiadosData[index].descripcion = cat.descripcion;
    }
}

function actualizarCantidadSubsidiado(index, valor) {
    var dias = parseInt(valor) || 0;
    if (dias > 30) {
        mostrarAlertaPlame('El máximo número de días es 30');
        dias = 30;
    }
    diasSubsidiadosData[index].dias = dias;
    renderizarTablaDiasSubsidiados();
}

function editarFilaSubsidiado(index) {
    // Ya es editable inline
}

function eliminarFilaSubsidiado(index) {
    diasSubsidiadosData.splice(index, 1);
    renderizarTablaDiasSubsidiados();
}

function grabarDiasSubsidiados() {
    if (!trabajadorSeleccionado) return;

    var total = diasSubsidiadosData.reduce(function (sum, item) { return sum + (parseInt(item.dias) || 0); }, 0);

    if (total > 30) {
        mostrarAlertaPlame('El máximo número de días es 30');
        return;
    }

    trabajadorSeleccionado.jornadaLaboral.detalleSubsidiados = diasSubsidiadosData;
    trabajadorSeleccionado.jornadaLaboral.diasSubsidiados = total;

    // Actualizar input en el formulario
    var inputSubsidiados = document.getElementById('inp-dias-subsidiados');
    if (inputSubsidiados) inputSubsidiados.value = total;

    actualizarDiasJornada();
    mostrarAlertaExitoPlame('La información se grabó satisfactoriamente.');
    cerrarModalDiasSubsidiados();
}

function cerrarModalDiasSubsidiados() {
    var modal = document.getElementById('modalDiasSubsidiados');
    if (modal) modal.remove();
}

// ========== MODAL DE DÍAS NO LABORADOS Y NO SUBSIDIADOS ==========
function abrirModalDiasNoLaborados() {
    if (!trabajadorSeleccionado) return;

    var t = trabajadorSeleccionado;
    var tipoDoc = t.tipoDoc ? t.tipoDoc.split('-')[0] : '01';
    var nombreCompleto = (t.apellidos || '') + ' ' + (t.nombres || '');

    // Inicializar datos si no existen
    if (!t.jornadaLaboral) t.jornadaLaboral = {};
    if (!t.jornadaLaboral.detalleNoLaborados) t.jornadaLaboral.detalleNoLaborados = [];
    diasNoLaboradosData = JSON.parse(JSON.stringify(t.jornadaLaboral.detalleNoLaborados));

    var modalHTML = '<div class="modal-dias-overlay" id="modalDiasNoLaborados">' +
        '<div class="modal-dias-container">' +
        '<div class="modal-dias-header">' +
        '<span class="modal-dias-titulo">Días no laborados y no subsidiados</span>' +
        '<button class="modal-dias-close" onclick="cerrarModalDiasNoLaborados()">×</button>' +
        '</div>' +
        '<div class="modal-dias-body">' +
        '<div class="modal-dias-info">' +
        '<span>' + tipoDoc + '  -  ' + t.numDoc + '  -  ' + nombreCompleto + '</span>' +
        '</div>' +
        '<div class="modal-dias-tabla-container">' +
        '<table class="modal-dias-tabla" id="tablaDiasNoLaborados">' +
        '<thead>' +
        '<tr>' +
        '<th style="width:50%">Tipo de suspensión</th>' +
        '<th style="width:20%">Cantidad de<br>días</th>' +
        '<th style="width:15%">Modificar</th>' +
        '<th style="width:15%">Eliminar</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody id="tbodyDiasNoLaborados"></tbody>' +
        '</table>' +
        '</div>' +
        '<div class="modal-dias-total">' +
        '<span class="modal-dias-total-label">TOTAL</span>' +
        '<span class="modal-dias-total-valor" id="totalDiasNoLaborados">0</span>' +
        '</div>' +
        '</div>' +
        '<div class="modal-dias-footer">' +
        '<button class="btn-modal-grabar" onclick="grabarDiasNoLaborados()">Grabar</button>' +
        '<button class="btn-modal-nuevo" onclick="agregarFilaDiasNoLaborados()">Nuevo</button>' +
        '</div>' +
        '</div>' +
        '</div>';

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    renderizarTablaDiasNoLaborados();
}

function renderizarTablaDiasNoLaborados() {
    var tbody = document.getElementById('tbodyDiasNoLaborados');
    if (!tbody) return;

    tbody.innerHTML = '';
    var total = 0;

    diasNoLaboradosData.forEach(function (item, index) {
        var opciones = catalogoSuspensionNoLaborados.map(function (cat) {
            var selected = cat.codigo === item.codigo ? ' selected' : '';
            return '<option value="' + cat.codigo + '"' + selected + '>' + cat.codigo + ' - ' + cat.descripcion + '</option>';
        }).join('');

        var tr = '<tr>' +
            '<td><select class="modal-dias-select" onchange="actualizarTipoNoLaborado(' + index + ', this.value)">' + opciones + '</select></td>' +
            '<td><input type="number" class="modal-dias-input" value="' + (item.dias || '') + '" onchange="actualizarCantidadNoLaborado(' + index + ', this.value)" min="0" max="30"></td>' +
            '<td class="text-center"><button class="btn-icon-edit" onclick="editarFilaNoLaborado(' + index + ')">📝</button></td>' +
            '<td class="text-center"><button class="btn-icon-delete" onclick="eliminarFilaNoLaborado(' + index + ')">🗑️</button></td>' +
            '</tr>';
        tbody.innerHTML += tr;
        total += parseInt(item.dias) || 0;
    });

    document.getElementById('totalDiasNoLaborados').textContent = total;
}

function agregarFilaDiasNoLaborados() {
    diasNoLaboradosData.push({ codigo: '01', descripcion: 'S.P. SANCIÓN DISCIPLINARIA', dias: 0 });
    renderizarTablaDiasNoLaborados();
}

function actualizarTipoNoLaborado(index, codigo) {
    var cat = catalogoSuspensionNoLaborados.find(function (c) { return c.codigo === codigo; });
    if (cat) {
        diasNoLaboradosData[index].codigo = codigo;
        diasNoLaboradosData[index].descripcion = cat.descripcion;
    }
}

function actualizarCantidadNoLaborado(index, valor) {
    var dias = parseInt(valor) || 0;
    if (dias > 30) {
        mostrarAlertaPlame('El máximo número de días es 30');
        dias = 30;
    }
    diasNoLaboradosData[index].dias = dias;
    renderizarTablaDiasNoLaborados();
}

function editarFilaNoLaborado(index) {
    // Ya es editable inline
}

function eliminarFilaNoLaborado(index) {
    diasNoLaboradosData.splice(index, 1);
    renderizarTablaDiasNoLaborados();
}

function grabarDiasNoLaborados() {
    if (!trabajadorSeleccionado) return;

    var total = diasNoLaboradosData.reduce(function (sum, item) { return sum + (parseInt(item.dias) || 0); }, 0);

    trabajadorSeleccionado.jornadaLaboral.detalleNoLaborados = diasNoLaboradosData;
    trabajadorSeleccionado.jornadaLaboral.diasNoLaborados = total;

    // Actualizar input en el formulario
    var inputNoLaborados = document.getElementById('inp-dias-no-laborados');
    if (inputNoLaborados) inputNoLaborados.value = total;

    actualizarDiasJornada();
    mostrarAlertaExitoPlame('La información se grabó satisfactoriamente.');
    cerrarModalDiasNoLaborados();
}

function cerrarModalDiasNoLaborados() {
    var modal = document.getElementById('modalDiasNoLaborados');
    if (modal) modal.remove();
}

// Alertas estilo PLAME para los modales
function mostrarAlertaPlame(mensaje) {
    var alertHTML = '<div class="modal-dias-overlay alerta-overlay" id="alertaPlame">' +
        '<div class="alerta-plame-container">' +
        '<div class="alerta-plame-header">PDT 0601 - Planilla Electrónica PLAME</div>' +
        '<div class="alerta-plame-body">' +
        '<div class="alerta-plame-mensaje">' + mensaje + '</div>' +
        '</div>' +
        '<div class="alerta-plame-footer">' +
        '<button class="btn-modal-aceptar" onclick="cerrarAlertaPlame()">Aceptar</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    document.body.insertAdjacentHTML('beforeend', alertHTML);
}

function mostrarAlertaExitoPlame(mensaje) {
    var alertHTML = '<div class="modal-dias-overlay alerta-overlay" id="alertaExitoPlame">' +
        '<div class="alerta-plame-container alerta-exito">' +
        '<div class="alerta-plame-header">PDT 0601 - Planilla Electrónica PLAME</div>' +
        '<div class="alerta-plame-body">' +
        '<div class="alerta-plame-icono">ℹ️</div>' +
        '<div class="alerta-plame-mensaje">' + mensaje + '</div>' +
        '</div>' +
        '</div>' +
        '</div>';
    document.body.insertAdjacentHTML('beforeend', alertHTML);

    // Auto cerrar después de 2 segundos
    setTimeout(function () {
        cerrarAlertaExitoPlame();
    }, 2000);
}

function cerrarAlertaPlame() {
    var alerta = document.getElementById('alertaPlame');
    if (alerta) alerta.remove();
}

function cerrarAlertaExitoPlame() {
    var alerta = document.getElementById('alertaExitoPlame');
    if (alerta) alerta.remove();
}
// ========== PS 4TA CATEGORÍA - PRESTADORES DE SERVICIOS ==========
var prestadoresPS4ta = [];
var prestadorPS4taSeleccionado = null;
var comprobantesPS4ta = [];
var comprobanteEditandoIndex = -1;

// Datos de ejemplo para simular validación de RUC
var datosRUCSimulados = {
    '10103793683': { nombre: 'ALZAMORA LARA NEVARDO ALCIDES', estado: 'ACTIVO' },
    '10456789012': { nombre: 'GOMEZ FERNANDEZ CARLOS ALBERTO', estado: 'ACTIVO' },
    '10234567891': { nombre: 'MARTINEZ LOPEZ MARIA ELENA', estado: 'ACTIVO' },
    '10345678912': { nombre: 'RODRIGUEZ CASTRO JUAN PEDRO', estado: 'ACTIVO' },
    '10567891234': { nombre: 'SANCHEZ RIVERA ANA LUCIA', estado: 'ACTIVO' }
};

// Renderizar tabla PS 4ta Categoría
function renderizarTablaPS4ta() {
    var tbody = document.getElementById('tbodyPS4ta');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (prestadoresPS4ta.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 20px; color: #666;">No hay registros</td></tr>';
        document.getElementById('paginacionInfoPS4ta').textContent = 'No hay registros';
        document.getElementById('paginaActualPS4ta').textContent = '0';
        document.getElementById('totalPS4ta').textContent = '0';
    } else {
        prestadoresPS4ta.forEach(function (ps, index) {
            var estadoIcono = ps.estado === 'completo' ? '<span class="estado-check">✓</span>' : '<span class="estado-pendiente">?</span>';
            var tr = document.createElement('tr');
            tr.innerHTML =
                '<td class="col-documento">' + ps.tipoDoc + '<br>' + ps.numDoc + '</td>' +
                '<td class="col-nombre">' + ps.nombres + '</td>' +
                '<td class="col-numero">' + (ps.montoTotal || 0).toFixed(2) + '</td>' +
                '<td class="col-numero">' + (ps.retencionTotal || 0).toFixed(2) + '</td>' +
                '<td class="col-acciones"><button class="btn-editar" onclick="editarPS4ta(' + index + ')">📝</button></td>' +
                '<td class="col-acciones"><button class="btn-eliminar" onclick="eliminarPS4ta(' + index + ')">🗑️</button></td>' +
                '<td class="col-acciones">' + estadoIcono + '</td>';
            tbody.appendChild(tr);
        });

        document.getElementById('paginacionInfoPS4ta').textContent = prestadoresPS4ta.length + ' registro(s)';
        document.getElementById('paginaActualPS4ta').textContent = '1';
        document.getElementById('totalPS4ta').textContent = prestadoresPS4ta.length;
    }
}

// Nuevo PS 4ta Categoría
function nuevoPS4ta() {
    prestadorPS4taSeleccionado = {
        id: Date.now(),
        tipoDoc: '06-RUC',
        numDoc: '',
        nombres: '',
        domicilio: 'domiciliado',
        convenio: 'no',
        comprobantes: [],
        montoTotal: 0,
        retencionTotal: 0,
        estado: 'pendiente'
    };
    comprobantesPS4ta = [];
    comprobanteEditandoIndex = -1;

    // Limpiar formulario
    document.getElementById('ps4ta-tipo-doc').value = '06';
    document.getElementById('ps4ta-num-doc').value = '';
    document.getElementById('ps4ta-nombres').value = '';
    document.querySelector('input[name="ps4ta-domicilio"][value="domiciliado"]').checked = true;
    document.querySelector('input[name="ps4ta-convenio"][value="no"]').checked = true;

    // Mostrar panel de detalle
    document.getElementById('vistaDetallePS4ta').style.display = 'block';
    document.getElementById('btnNuevoComprobante').style.display = 'none';

    // Mostrar pestaña de datos
    cambiarTabDetallePS4ta('datosps4ta');

    // Actualizar resumen
    actualizarResumenPS4ta();
}

// Validar RUC o DNI usando API
function validarRUCPS4ta() {
    var tipoDoc = document.getElementById('ps4ta-tipo-doc').value;
    var numDoc = document.getElementById('ps4ta-num-doc').value.trim();
    
    // Validar según tipo de documento
    if (tipoDoc === '06') {
        // RUC - debe tener 11 dígitos
        if (numDoc.length !== 11) {
            mostrarAlertaPlame('El RUC debe tener 11 dígitos');
            return;
        }
        consultarRUCPS4ta(numDoc);
    } else if (tipoDoc === '01') {
        // DNI - debe tener 8 dígitos
        if (numDoc.length !== 8) {
            mostrarAlertaPlame('El DNI debe tener 8 dígitos');
            return;
        }
        consultarDNIPS4ta(numDoc);
    } else {
        // Otros documentos - solo validar que no esté vacío
        if (numDoc.length < 5) {
            mostrarAlertaPlame('Ingrese un número de documento válido');
            return;
        }
        // Para otros tipos, usar nombre genérico
        document.getElementById('ps4ta-nombres').value = 'PRESTADOR ' + numDoc;
        prestadorPS4taSeleccionado.numDoc = numDoc;
        prestadorPS4taSeleccionado.nombres = 'PRESTADOR ' + numDoc;
        actualizarResumenPS4ta();
    }
}

// Consultar RUC usando API
function consultarRUCPS4ta(ruc) {
    mostrarAlertaPlame('Consultando SUNAT...');
    
    fetch('api-consulta-ruc.php?ruc=' + ruc)
        .then(function(response) { return response.json(); })
        .then(function(resultado) {
            if (resultado.success && resultado.data) {
                var empresa = resultado.data;
                var nombre = empresa.razon_social || empresa.nombre || empresa.razonSocial || '';
                
                document.getElementById('ps4ta-nombres').value = nombre;
                prestadorPS4taSeleccionado.numDoc = ruc;
                prestadorPS4taSeleccionado.nombres = nombre;
                prestadorPS4taSeleccionado.tipoDoc = '06-RUC';
                actualizarResumenPS4ta();
                
                mostrarAlertaExitoPlame('RUC válido: ' + nombre);
            } else {
                // Si no encuentra, intentar generar RUC10 desde DNI
                var posibleDNI = ruc.substring(2, 10); // Extraer DNI del RUC10
                if (ruc.startsWith('10') && posibleDNI.length === 8) {
                    consultarDNIParaRUC10(ruc, posibleDNI);
                } else {
                    mostrarAlertaPlame('RUC no encontrado en SUNAT');
                }
            }
        })
        .catch(function(error) {
            console.error('Error consultando RUC:', error);
            // Intentar con RUC10 si parece persona natural
            if (ruc.startsWith('10')) {
                var posibleDNI = ruc.substring(2, 10);
                consultarDNIParaRUC10(ruc, posibleDNI);
            } else {
                mostrarAlertaPlame('Error al consultar RUC');
            }
        });
}

// Consultar DNI para construir nombre cuando es RUC10
function consultarDNIParaRUC10(ruc, dni) {
    fetch('api-consulta-dni.php?dni=' + dni)
        .then(function(response) { return response.json(); })
        .then(function(resultado) {
            if (resultado.success && resultado.data) {
                var persona = resultado.data;
                var nombreCompleto = (persona.apellido_paterno || '') + ' ' + 
                                    (persona.apellido_materno || '') + ' ' + 
                                    (persona.nombres || '');
                nombreCompleto = nombreCompleto.trim().toUpperCase();
                
                document.getElementById('ps4ta-nombres').value = nombreCompleto;
                prestadorPS4taSeleccionado.numDoc = ruc;
                prestadorPS4taSeleccionado.nombres = nombreCompleto;
                prestadorPS4taSeleccionado.tipoDoc = '06-RUC';
                actualizarResumenPS4ta();
                
                mostrarAlertaExitoPlame('RUC10 válido: ' + nombreCompleto);
            } else {
                mostrarAlertaPlame('No se encontró información para el RUC');
            }
        })
        .catch(function(error) {
            console.error('Error consultando DNI para RUC10:', error);
            mostrarAlertaPlame('Error al consultar datos');
        });
}

// Consultar DNI usando API
function consultarDNIPS4ta(dni) {
    mostrarAlertaPlame('Consultando RENIEC...');
    
    fetch('api-consulta-dni.php?dni=' + dni)
        .then(function(response) { return response.json(); })
        .then(function(resultado) {
            if (resultado.success && resultado.data) {
                var persona = resultado.data;
                var nombreCompleto = (persona.apellido_paterno || '') + ' ' + 
                                    (persona.apellido_materno || '') + ' ' + 
                                    (persona.nombres || '');
                nombreCompleto = nombreCompleto.trim().toUpperCase();
                
                document.getElementById('ps4ta-nombres').value = nombreCompleto;
                prestadorPS4taSeleccionado.numDoc = dni;
                prestadorPS4taSeleccionado.nombres = nombreCompleto;
                prestadorPS4taSeleccionado.tipoDoc = '01-DNI';
                
                // Calcular RUC10 automáticamente
                var ruc10 = calcularRUC10(dni);
                console.log('RUC10 calculado:', ruc10);
                
                actualizarResumenPS4ta();
                mostrarAlertaExitoPlame('DNI válido: ' + nombreCompleto + '\nRUC10: ' + ruc10);
            } else {
                mostrarAlertaPlame('DNI no encontrado');
            }
        })
        .catch(function(error) {
            console.error('Error consultando DNI:', error);
            mostrarAlertaPlame('Error al consultar DNI');
        });
}

// Calcular dígito verificador para RUC10
function calcularRUC10(dni) {
    var rucBase = '10' + dni;
    var factores = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
    var suma = 0;
    
    for (var i = 0; i < 10; i++) {
        suma += parseInt(rucBase[i]) * factores[i];
    }
    
    var resto = suma % 11;
    var digito = 11 - resto;
    
    if (digito === 10) digito = 0;
    if (digito === 11) digito = 1;
    
    return rucBase + digito;
}

// Actualizar resumen PS 4ta
function actualizarResumenPS4ta() {
    var tbody = document.getElementById('tbodyResumenPS4ta');
    if (!tbody || !prestadorPS4taSeleccionado) return;

    var ps = prestadorPS4taSeleccionado;
    var estadoIcono = ps.estado === 'completo' ? '<span class="estado-check">✓</span>' : '<span class="estado-pendiente">?</span>';

    tbody.innerHTML = '<tr>' +
        '<td>' + (ps.tipoDoc || '06-RUC') + '<br>' + (ps.numDoc || '') + '</td>' +
        '<td>' + (ps.nombres || '') + '</td>' +
        '<td>' + (ps.montoTotal || 0).toFixed(2) + '</td>' +
        '<td>' + (ps.retencionTotal || 0).toFixed(2) + '</td>' +
        '<td>' + estadoIcono + '</td>' +
        '</tr>';
}

// Cambiar pestaña de detalle PS 4ta
function cambiarTabDetallePS4ta(tab) {
    document.querySelectorAll('#vistaDetallePS4ta .dtab').forEach(function (t) { t.classList.remove('active'); });
    document.querySelectorAll('#vistaDetallePS4ta .dcontent').forEach(function (c) { c.classList.remove('active'); });

    document.getElementById('dtab-' + tab).classList.add('active');
    document.getElementById('dcontent-' + tab).classList.add('active');

    // Mostrar botón Nuevo solo en pestaña de comprobantes
    if (tab === 'comprobantes') {
        document.getElementById('btnNuevoComprobante').style.display = 'inline-block';
        renderizarTablaComprobantes();
    } else {
        document.getElementById('btnNuevoComprobante').style.display = 'none';
    }
}

// Renderizar tabla de comprobantes
function renderizarTablaComprobantes() {
    var tbody = document.getElementById('tbodyComprobantes');
    if (!tbody) return;

    tbody.innerHTML = '';

    comprobantesPS4ta.forEach(function (comp, index) {
        var tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + generarSelectTipoComp(comp.tipoComp, index) + '</td>' +
            '<td><input type="text" class="form-input input-small" value="' + (comp.serie || '') + '" onchange="actualizarComprobante(' + index + ', \'serie\', this.value)" maxlength="4"></td>' +
            '<td><input type="text" class="form-input input-small" value="' + (comp.nroComp || '') + '" onchange="actualizarComprobante(' + index + ', \'nroComp\', this.value)" maxlength="8"></td>' +
            '<td><input type="date" class="form-input input-fecha" value="' + (comp.fechaEmision || '') + '" onchange="actualizarComprobante(' + index + ', \'fechaEmision\', this.value)"></td>' +
            '<td><input type="date" class="form-input input-fecha" value="' + (comp.fechaPago || '') + '" onchange="actualizarComprobante(' + index + ', \'fechaPago\', this.value)"></td>' +
            '<td><input type="number" class="form-input input-monto" value="' + (comp.monto || '') + '" onchange="actualizarComprobante(' + index + ', \'monto\', this.value)" step="0.01"></td>' +
            '<td>' + generarSelectAplicaRetencion(comp.aplicaRetencion, index) + '</td>' +
            '<td><input type="number" class="form-input input-pequeño" value="' + (comp.porcentajeRet || 8) + '" onchange="actualizarComprobante(' + index + ', \'porcentajeRet\', this.value)" readonly></td>' +
            '<td class="col-numero">' + (comp.retencion || 0).toFixed(2) + '</td>' +
            '<td class="col-acciones"><button class="btn-editar" onclick="editarComprobante(' + index + ')">📝</button></td>' +
            '<td class="col-acciones"><button class="btn-eliminar" onclick="eliminarComprobante(' + index + ')">🗑️</button></td>';
        tbody.appendChild(tr);
    });
}

function generarSelectTipoComp(valor, index) {
    return '<select class="form-select select-small" onchange="actualizarComprobante(' + index + ', \'tipoComp\', this.value)">' +
        '<option value="R.HONORARIOS"' + (valor === 'R.HONORARIOS' ? ' selected' : '') + '>R.HONORARIOS</option>' +
        '<option value="NOTA CREDITO"' + (valor === 'NOTA CREDITO' ? ' selected' : '') + '>NOTA CREDITO</option>' +
        '</select>';
}

function generarSelectAplicaRetencion(valor, index) {
    return '<select class="form-select select-small" onchange="actualizarComprobante(' + index + ', \'aplicaRetencion\', this.value)">' +
        '<option value="SI"' + (valor === 'SI' ? ' selected' : '') + '>SI</option>' +
        '<option value="NO"' + (valor === 'NO' ? ' selected' : '') + '>NO</option>' +
        '</select>';
}

// Nuevo comprobante
function nuevoComprobante() {
    var hoy = new Date().toISOString().split('T')[0];
    comprobantesPS4ta.push({
        tipoComp: 'R.HONORARIOS',
        serie: 'E001',
        nroComp: String(comprobantesPS4ta.length + 1).padStart(8, '0'),
        fechaEmision: hoy,
        fechaPago: hoy,
        monto: 0,
        aplicaRetencion: 'SI',
        porcentajeRet: 8,
        retencion: 0
    });
    renderizarTablaComprobantes();
}

// Actualizar comprobante
function actualizarComprobante(index, campo, valor) {
    if (comprobantesPS4ta[index]) {
        comprobantesPS4ta[index][campo] = valor;

        // Recalcular retención si es necesario
        if (campo === 'monto' || campo === 'aplicaRetencion' || campo === 'porcentajeRet') {
            var comp = comprobantesPS4ta[index];
            if (comp.aplicaRetencion === 'SI') {
                comp.retencion = parseFloat(comp.monto || 0) * (parseFloat(comp.porcentajeRet || 8) / 100);
            } else {
                comp.retencion = 0;
            }
        }

        // Recalcular totales del prestador
        calcularTotalesPS4ta();
        renderizarTablaComprobantes();
    }
}

// Eliminar comprobante
function eliminarComprobante(index) {
    comprobantesPS4ta.splice(index, 1);
    calcularTotalesPS4ta();
    renderizarTablaComprobantes();
}

// Editar comprobante (no hace nada, ya es editable inline)
function editarComprobante(index) {
    // Ya es editable inline
}

// Calcular totales del prestador
function calcularTotalesPS4ta() {
    if (!prestadorPS4taSeleccionado) return;

    var montoTotal = 0;
    var retencionTotal = 0;

    comprobantesPS4ta.forEach(function (comp) {
        montoTotal += parseFloat(comp.monto || 0);
        retencionTotal += parseFloat(comp.retencion || 0);
    });

    prestadorPS4taSeleccionado.montoTotal = montoTotal;
    prestadorPS4taSeleccionado.retencionTotal = retencionTotal;
    prestadorPS4taSeleccionado.comprobantes = comprobantesPS4ta;

    actualizarResumenPS4ta();
}

// Grabar PS 4ta
function grabarPS4ta() {
    if (!prestadorPS4taSeleccionado) return;

    // Actualizar datos del formulario
    prestadorPS4taSeleccionado.tipoDoc = '0' + document.getElementById('ps4ta-tipo-doc').value + '-' +
        (document.getElementById('ps4ta-tipo-doc').value === '06' ? 'RUC' :
            document.getElementById('ps4ta-tipo-doc').value === '01' ? 'DNI' :
                document.getElementById('ps4ta-tipo-doc').value === '04' ? 'C.EXT' : 'PASAPORTE');
    prestadorPS4taSeleccionado.numDoc = document.getElementById('ps4ta-num-doc').value;
    prestadorPS4taSeleccionado.nombres = document.getElementById('ps4ta-nombres').value;
    prestadorPS4taSeleccionado.domicilio = document.querySelector('input[name="ps4ta-domicilio"]:checked').value;
    prestadorPS4taSeleccionado.convenio = document.querySelector('input[name="ps4ta-convenio"]:checked').value;
    prestadorPS4taSeleccionado.comprobantes = comprobantesPS4ta;

    // Validar datos mínimos
    if (!prestadorPS4taSeleccionado.numDoc || !prestadorPS4taSeleccionado.nombres) {
        mostrarAlertaPlame('Debe ingresar el número de documento y validar el RUC');
        return;
    }

    // Calcular totales
    calcularTotalesPS4ta();

    // Determinar estado
    prestadorPS4taSeleccionado.estado = comprobantesPS4ta.length > 0 ? 'completo' : 'pendiente';

    // Buscar si ya existe
    var existeIndex = prestadoresPS4ta.findIndex(function (ps) { return ps.id === prestadorPS4taSeleccionado.id; });

    if (existeIndex >= 0) {
        prestadoresPS4ta[existeIndex] = prestadorPS4taSeleccionado;
    } else {
        prestadoresPS4ta.push(prestadorPS4taSeleccionado);
    }

    mostrarAlertaExitoPlame('Se grabo correctamente datos de Prestador Cuarta Categoría');
    renderizarTablaPS4ta();
    actualizarResumenPS4ta();
}

// Editar PS 4ta existente
function editarPS4ta(index) {
    prestadorPS4taSeleccionado = JSON.parse(JSON.stringify(prestadoresPS4ta[index]));
    comprobantesPS4ta = prestadorPS4taSeleccionado.comprobantes || [];

    // Cargar datos en el formulario
    // Extraer código de tipo de documento (06-RUC -> 06, 01-DNI -> 01)
    var tipoDocCompleto = prestadorPS4taSeleccionado.tipoDoc || '06-RUC';
    var tipoDoc = tipoDocCompleto.split('-')[0];
    if (tipoDoc === '6') tipoDoc = '06';
    if (tipoDoc === '1') tipoDoc = '01';
    if (tipoDoc === '4') tipoDoc = '04';
    if (tipoDoc === '7') tipoDoc = '07';
    
    document.getElementById('ps4ta-tipo-doc').value = tipoDoc;
    document.getElementById('ps4ta-num-doc').value = prestadorPS4taSeleccionado.numDoc || '';
    document.getElementById('ps4ta-nombres').value = prestadorPS4taSeleccionado.nombres || '';

    var domicilioRadio = document.querySelector('input[name="ps4ta-domicilio"][value="' + (prestadorPS4taSeleccionado.domicilio || 'domiciliado') + '"]');
    if (domicilioRadio) domicilioRadio.checked = true;

    var convenioRadio = document.querySelector('input[name="ps4ta-convenio"][value="' + (prestadorPS4taSeleccionado.convenio || 'no') + '"]');
    if (convenioRadio) convenioRadio.checked = true;

    // Mostrar panel de detalle
    document.getElementById('vistaDetallePS4ta').style.display = 'block';
    
    // Mostrar botón Nuevo Comprobante
    var btnNuevo = document.getElementById('btnNuevoComprobante');
    if (btnNuevo) btnNuevo.style.display = 'inline-block';
    
    cambiarTabDetallePS4ta('datosps4ta');
    actualizarResumenPS4ta();
    renderizarTablaComprobantes();
}

// Eliminar PS 4ta
function eliminarPS4ta(index) {
    if (confirm('¿Está seguro de eliminar este prestador de servicios?')) {
        prestadoresPS4ta.splice(index, 1);
        renderizarTablaPS4ta();
    }
}

// Cerrar detalle PS 4ta
function cerrarDetallePS4ta() {
    document.getElementById('vistaDetallePS4ta').style.display = 'none';
    prestadorPS4taSeleccionado = null;
    comprobantesPS4ta = [];
}

// Funciones adicionales (placeholder)
function buscarPS4ta() {
    // Implementar búsqueda si es necesario
}

function mostrarTodosPS4ta() {
    renderizarTablaPS4ta();
}

function importarArchivoPS4ta() {
    // Crear input de archivo oculto
    var inputFile = document.createElement('input');
    inputFile.type = 'file';
    inputFile.accept = '.ps4,.4ta,.txt';
    inputFile.style.display = 'none';
    
    inputFile.onchange = function(e) {
        var archivo = e.target.files[0];
        if (!archivo) return;
        
        var nombreArchivo = archivo.name.toLowerCase();
        var extension = nombreArchivo.split('.').pop();
        
        var reader = new FileReader();
        reader.onload = function(event) {
            var contenido = event.target.result;
            
            if (extension === 'ps4') {
                procesarArchivoPS4(contenido, archivo.name);
            } else if (extension === '4ta') {
                procesarArchivo4TA(contenido, archivo.name);
            } else {
                // Intentar detectar el tipo por el contenido
                var primeraLinea = contenido.trim().split('\n')[0];
                var campos = primeraLinea.split('|');
                if (campos.length >= 7 && campos[2].length <= 2) {
                    // Parece ser .4ta (tercer campo es tipo comprobante: R, N, D, O)
                    procesarArchivo4TA(contenido, archivo.name);
                } else {
                    // Asumir .ps4
                    procesarArchivoPS4(contenido, archivo.name);
                }
            }
        };
        reader.readAsText(archivo);
    };
    
    document.body.appendChild(inputFile);
    inputFile.click();
    document.body.removeChild(inputFile);
}

// Procesar archivo .PS4 (Prestadores de Servicio)
function procesarArchivoPS4(contenido, nombreArchivo) {
    var lineas = contenido.trim().split('\n');
    var registrosImportados = 0;
    var errores = 0;
    var detallesErrores = [];
    
    lineas.forEach(function(linea, index) {
        linea = linea.trim().replace(/\r/g, '');
        
        // Ignorar líneas vacías o encabezados
        if (!linea || linea.startsWith('#') || linea.toLowerCase().includes('tipo') || linea.toLowerCase().includes('descripcion')) {
            return;
        }
        
        var campos = linea.split('|');
        
        // Formato .PS4: TipoDoc|NumDoc|ApPaterno|ApMaterno|Nombres|Domiciliado|Convenio|
        if (campos.length >= 6) {
            var tipoDoc = campos[0].trim();
            var numDoc = campos[1].trim();
            var apPaterno = campos[2] ? campos[2].trim().toUpperCase() : '';
            var apMaterno = campos[3] ? campos[3].trim().toUpperCase() : '';
            var nombres = campos[4] ? campos[4].trim().toUpperCase() : '';
            var domiciliado = campos[5] ? campos[5].trim() : '1';
            var convenio = campos[6] ? campos[6].trim() : '0';
            
            // Validar número de documento
            if (!numDoc || numDoc.length < 8) {
                errores++;
                detallesErrores.push('Línea ' + (index + 1) + ': Número de documento inválido');
                return;
            }
            
            // Construir nombre completo
            var nombreCompleto = (apPaterno + ' ' + apMaterno + ' ' + nombres).trim();
            
            // Determinar tipo de documento texto
            var tipoDocTexto = '06-RUC';
            if (tipoDoc === '01') tipoDocTexto = '01-DNI';
            else if (tipoDoc === '04') tipoDocTexto = '04-C.EXT';
            else if (tipoDoc === '07') tipoDocTexto = '07-PASAPORTE';
            else if (tipoDoc === '06') tipoDocTexto = '06-RUC';
            
            // Verificar si ya existe
            var existe = prestadoresPS4ta.find(function(p) { return p.numDoc === numDoc; });
            if (existe) {
                // Actualizar existente
                existe.nombres = nombreCompleto;
                existe.domicilio = domiciliado === '1' ? 'domiciliado' : 'no-domiciliado';
                existe.convenio = convenio === '1' ? 'si' : 'no';
            } else {
                // Crear nuevo prestador
                var nuevoPrestador = {
                    id: Date.now() + Math.random(),
                    tipoDoc: tipoDocTexto,
                    numDoc: numDoc,
                    nombres: nombreCompleto,
                    domicilio: domiciliado === '1' ? 'domiciliado' : 'no-domiciliado',
                    convenio: convenio === '1' ? 'si' : 'no',
                    comprobantes: [],
                    montoTotal: 0,
                    retencionTotal: 0,
                    estado: 'pendiente'
                };
                prestadoresPS4ta.push(nuevoPrestador);
            }
            
            registrosImportados++;
        } else if (campos.length > 1) {
            errores++;
            detallesErrores.push('Línea ' + (index + 1) + ': Formato incorrecto');
        }
    });
    
    // Mostrar resultado
    renderizarTablaPS4ta();
    mostrarResultadoImportacionPS4ta('PRESTADORES (.PS4)', nombreArchivo, registrosImportados, errores, detallesErrores);
}

// Procesar archivo .4TA (Detalle de Comprobantes)
function procesarArchivo4TA(contenido, nombreArchivo) {
    var lineas = contenido.trim().split('\n');
    var registrosImportados = 0;
    var errores = 0;
    var detallesErrores = [];
    
    lineas.forEach(function(linea, index) {
        linea = linea.trim().replace(/\r/g, '').replace(/\t/g, '');
        
        // Ignorar líneas vacías o encabezados
        if (!linea || linea.startsWith('#') || linea.toLowerCase().includes('tipo') || linea.toLowerCase().includes('descripcion')) {
            return;
        }
        
        var campos = linea.split('|');
        
        // Formato .4TA: TipoDoc|NumDoc|TipoComp|Serie|NumComp|Monto|FechaEmision|FechaPago|Retencion|
        if (campos.length >= 8) {
            var tipoDoc = campos[0].trim();
            var numDoc = campos[1].trim();
            var tipoComp = campos[2].trim().toUpperCase(); // R, N, D, O
            var serie = campos[3].trim();
            var numComp = campos[4].trim();
            var monto = parseFloat(campos[5].replace(',', '.')) || 0;
            var fechaEmisionRaw = campos[6].trim();
            var fechaPagoRaw = campos[7].trim();
            var aplicaRetencion = campos[8] ? campos[8].trim() : '1';
            
            // Convertir fechas de dd/mm/yyyy a yyyy-mm-dd
            var fechaEmision = convertirFechaParaInput(fechaEmisionRaw);
            var fechaPago = convertirFechaParaInput(fechaPagoRaw);
            
            // Validar número de documento
            if (!numDoc || numDoc.length < 8) {
                errores++;
                detallesErrores.push('Línea ' + (index + 1) + ': Número de documento inválido');
                return;
            }
            
            // Buscar prestador existente
            var prestador = prestadoresPS4ta.find(function(p) { return p.numDoc === numDoc; });
            
            if (!prestador) {
                // Crear prestador si no existe
                var tipoDocTexto = tipoDoc === '01' ? '01-DNI' : '06-RUC';
                prestador = {
                    id: Date.now() + Math.random(),
                    tipoDoc: tipoDocTexto,
                    numDoc: numDoc,
                    nombres: 'PRESTADOR ' + numDoc,
                    domicilio: 'domiciliado',
                    convenio: 'no',
                    comprobantes: [],
                    montoTotal: 0,
                    retencionTotal: 0,
                    estado: 'pendiente'
                };
                prestadoresPS4ta.push(prestador);
            }
            
            // Calcular retención (8% si aplica)
            var porcentajeRet = aplicaRetencion === '1' ? 8 : 0;
            var montoRetencion = aplicaRetencion === '1' ? (monto * 0.08) : 0;
            
            // Tipo de comprobante para select
            var tipoCompSelect = 'R.HONORARIOS';
            if (tipoComp === 'R') tipoCompSelect = 'R.HONORARIOS';
            else if (tipoComp === 'N') tipoCompSelect = 'NOTA CREDITO';
            else if (tipoComp === 'D') tipoCompSelect = 'DIETA';
            else if (tipoComp === 'O') tipoCompSelect = 'OTRO';
            
            // Agregar comprobante con nombres de campos correctos
            var comprobante = {
                id: Date.now() + Math.random(),
                tipoComp: tipoCompSelect,
                serie: serie,
                nroComp: numComp,
                fechaEmision: fechaEmision,
                fechaPago: fechaPago,
                monto: monto,
                aplicaRetencion: aplicaRetencion === '1' ? 'SI' : 'NO',
                porcentajeRet: porcentajeRet,
                retencion: montoRetencion
            };
            
            prestador.comprobantes.push(comprobante);
            prestador.montoTotal += monto;
            prestador.retencionTotal += montoRetencion;
            prestador.estado = 'completo';
            
            registrosImportados++;
        } else if (campos.length > 1) {
            errores++;
            detallesErrores.push('Línea ' + (index + 1) + ': Formato incorrecto');
        }
    });
    
    // Mostrar resultado
    renderizarTablaPS4ta();
    mostrarResultadoImportacionPS4ta('COMPROBANTES (.4TA)', nombreArchivo, registrosImportados, errores, detallesErrores);
}

// Convertir fecha de dd/mm/yyyy a yyyy-mm-dd para input type="date"
function convertirFechaParaInput(fecha) {
    if (!fecha) return '';
    var partes = fecha.split('/');
    if (partes.length === 3) {
        return partes[2] + '-' + partes[1].padStart(2, '0') + '-' + partes[0].padStart(2, '0');
    }
    return fecha;
}

// Convertir fecha de yyyy-mm-dd a dd/mm/yyyy para mostrar
function convertirFechaParaMostrar(fecha) {
    if (!fecha) return '';
    var partes = fecha.split('-');
    if (partes.length === 3) {
        return partes[2] + '/' + partes[1] + '/' + partes[0];
    }
    return fecha;
}

// Mostrar resultado de importación
function mostrarResultadoImportacionPS4ta(tipo, nombreArchivo, registrosImportados, errores, detallesErrores) {
    var mensaje = 'IMPORTACIÓN DE ' + tipo + '\n\n';
    mensaje += 'Archivo: ' + nombreArchivo + '\n';
    mensaje += 'Registros importados: ' + registrosImportados + '\n';
    mensaje += 'Errores: ' + errores;
    
    if (errores > 0 && detallesErrores.length > 0) {
        mensaje += '\n\nDetalles de errores:\n' + detallesErrores.slice(0, 5).join('\n');
        if (detallesErrores.length > 5) {
            mensaje += '\n... y ' + (detallesErrores.length - 5) + ' errores más';
        }
    }
    
    if (registrosImportados > 0) {
        mostrarAlertaExitoPlame(mensaje);
    } else {
        mostrarAlertaPlame(mensaje);
    }
}

function seleccionarPS4ta() {
    mostrarAlertaPlame('Función de selección no disponible en esta versión de simulación');
}

function validarPS4ta() {
    if (prestadoresPS4ta.length === 0) {
        mostrarAlertaPlame('No hay prestadores de servicios para validar');
        return;
    }
    mostrarAlertaExitoPlame('Validación completada correctamente');
}

function guardarPS4ta() {
    mostrarAlertaExitoPlame('Datos guardados correctamente');
}
// ========== SECCIÓN DE REPORTES ==========
// Cargar reportes desde localStorage
var reportesGenerados = cargarReportesDesdeStorage();
var periodoSeleccionadoReporte = null;

function cargarReportesDesdeStorage() {
    try {
        var datos = localStorage.getItem('plame_reportes');
        if (datos) {
            return JSON.parse(datos);
        }
    } catch (e) {
        console.error('Error al cargar reportes:', e);
    }
    return [];
}

function guardarReportesEnStorage() {
    try {
        localStorage.setItem('plame_reportes', JSON.stringify(reportesGenerados));
    } catch (e) {
        console.error('Error al guardar reportes:', e);
    }
}

// Obtener declaraciones para reportes (usa las declaraciones registradas reales)
function obtenerDeclaracionesParaReportes() {
    // Usar las declaraciones registradas (cargadas desde localStorage)
    if (declaracionesRegistradas && declaracionesRegistradas.length > 0) {
        return declaracionesRegistradas.map(function (d) {
            // Convertir periodo de "mm/yyyy" a "yyyymm"
            var partes = d.periodo.split('/');
            var periodoFormateado = partes.length === 2 ? partes[1] + partes[0] : d.periodo.replace('/', '');
            return {
                periodo: periodoFormateado,
                fechaActualizacion: d.fechaActualizacion,
                estado: d.estado
            };
        });
    }
    // Si no hay declaraciones, retornar array vacío
    return [];
}

// Cargar vista de Generar Reportes
function cargarVistaGenerarReportes() {
    var ruc = datosEmpleador ? datosEmpleador.ruc : "";
    var razonSocial = datosEmpleador ? datosEmpleador.razonSocial : "";

    var elRuc = document.getElementById("reportesRuc");
    var elRazon = document.getElementById("reportesRazonSocial");

    if (elRuc) elRuc.textContent = ruc;
    if (elRazon) elRazon.textContent = razonSocial;

    renderizarTablaDeclaracionesReportes();
}

// Cargar vista de Administrar Reportes
function cargarVistaAdministrarReportes() {
    var ruc = datosEmpleador ? datosEmpleador.ruc : "";
    var razonSocial = datosEmpleador ? datosEmpleador.razonSocial : "";

    var elRuc = document.getElementById("adminReportesRuc");
    var elRazon = document.getElementById("adminReportesRazonSocial");

    if (elRuc) elRuc.textContent = ruc;
    if (elRazon) elRazon.textContent = razonSocial;

    renderizarTablaAdminReportesDecl();
    renderizarTablaReportesGenerados();
}

// Renderizar tabla de declaraciones para generar reportes
function renderizarTablaDeclaracionesReportes() {
    var tbody = document.getElementById("tbodyReportesDecl");
    if (!tbody) return;

    tbody.innerHTML = "";
    var declaraciones = obtenerDeclaracionesParaReportes();

    // Si no hay declaraciones, mostrar mensaje
    if (declaraciones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align: center; padding: 20px; color: #666; font-style: italic;">No hay declaraciones registradas. Cree una declaración desde "Nueva declaración".</td></tr>';
        return;
    }

    declaraciones.forEach(function (decl) {
        var tr = document.createElement("tr");
        tr.onclick = function () { seleccionarPeriodoReporte(decl.periodo, this, 'generar'); };
        if (periodoSeleccionadoReporte === decl.periodo) {
            tr.classList.add("selected");
        }
        tr.innerHTML =
            '<td>' + decl.periodo + '</td>' +
            '<td>' + decl.fechaActualizacion + '</td>' +
            '<td><span class="estado-ok">✓</span></td>';
        tbody.appendChild(tr);
    });
}

// Renderizar tabla de declaraciones para administrar reportes
function renderizarTablaAdminReportesDecl() {
    var tbody = document.getElementById("tbodyAdminReportesDecl");
    if (!tbody) return;

    tbody.innerHTML = "";
    var declaraciones = obtenerDeclaracionesParaReportes();

    // Si no hay declaraciones, mostrar mensaje
    if (declaraciones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align: center; padding: 20px; color: #666; font-style: italic;">No hay declaraciones registradas.</td></tr>';
        return;
    }

    declaraciones.forEach(function (decl) {
        var tr = document.createElement("tr");
        tr.onclick = function () { seleccionarPeriodoReporte(decl.periodo, this, 'admin'); };
        if (periodoSeleccionadoReporte === decl.periodo) {
            tr.classList.add("selected");
        }
        tr.innerHTML =
            '<td>' + decl.periodo + '</td>' +
            '<td>' + decl.fechaActualizacion + '</td>' +
            '<td><span class="estado-ok">✓</span></td>';
        tbody.appendChild(tr);
    });
}

// Seleccionar período para reportes
function seleccionarPeriodoReporte(periodo, row, tipo) {
    periodoSeleccionadoReporte = periodo;

    // Quitar selección de todas las filas en ambas tablas
    var tablaId = tipo === 'admin' ? 'tablaAdminReportesDecl' : 'tablaReportesDecl';
    var tabla = document.getElementById(tablaId);
    if (tabla) {
        tabla.querySelectorAll("tbody tr").forEach(function (tr) {
            tr.classList.remove("selected");
        });
    }

    // Agregar selección a la fila actual
    if (row) row.classList.add("selected");

    // Si es admin, actualizar lista de reportes
    if (tipo === 'admin') {
        renderizarTablaReportesGenerados();
    }
}

// Generar reportes
function generarReportes() {
    if (!periodoSeleccionadoReporte) {
        mostrarAlertaPlame("Debe seleccionar un período");
        return;
    }

    var chkExcel = document.getElementById("chkExcel");
    var chkPDF = document.getElementById("chkPDF");

    if (!chkExcel.checked && !chkPDF.checked) {
        mostrarAlertaPlame("Debe seleccionar al menos un tipo de archivo (Excel o PDF)");
        return;
    }

    // Obtener reportes seleccionados
    var checkboxes = document.querySelectorAll('input[name="reporte"]:checked');
    if (checkboxes.length === 0) {
        mostrarAlertaPlame("Debe seleccionar al menos un reporte a generar");
        return;
    }

    var reportesDescripciones = {
        "R02": "Trabajadores – Detalle de Ingresos",
        "R03": "Trabajadores – Bases de Cálculo de Tributos y Aportes",
        "R04": "Trabajadores – Tributos, aportes y conceptos a cargo del trabajador",
        "R05": "Trabajadores – Tributos, aportes y conceptos a cargo del empleador",
        "R06": "Trabajadores – Jornada Laboral",
        "R07": "Trabajadores – Motivos de suspensión de labores",
        "R08": "Información por trabajador – Datos de boleta de pago",
        "R09": "Trabajadores – Semana Contributiva",
        "R10": "Pensionistas – Datos de Ingresos, Tributos y Aportes",
        "R11": "Pensionistas – Bases de Cálculo de Tributos y Aportes",
        "R12": "Rentas de Cuarta Categoría – Comprobantes",
        "R13": "Personal de Terceros – Base de Cálculo del Aporte",
        "R15": "Determinación de la Deuda"
    };

    // Si es R08, generar el PDF directamente
    var chkR08 = document.getElementById("chkR08");
    if (chkR08 && chkR08.checked && chkPDF.checked) {
        generarReporteR08PDF();
        return;
    }

    // Agregar reportes generados
    checkboxes.forEach(function (chk) {
        var codigo = chk.value;
        var existe = reportesGenerados.find(function (r) {
            return r.codigo === codigo && r.periodo === periodoSeleccionadoReporte;
        });

        if (!existe) {
            var reporte = {
                id: Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                periodo: periodoSeleccionadoReporte,
                codigo: codigo,
                descripcion: reportesDescripciones[codigo] || "Reporte " + codigo,
                tieneExcel: chkExcel.checked,
                tienePDF: chkPDF.checked,
                fechaGeneracion: new Date().toLocaleString()
            };
            reportesGenerados.push(reporte);
        }
    });

    // Guardar en localStorage
    guardarReportesEnStorage();

    // Mostrar mensaje de éxito estilo PLAME
    mostrarAlertaExitoReportes();
}

// ========== FUNCIONES PARA R08 ==========
function toggleDetalleR08() {
    var chk = document.getElementById("chkR08");
    var link = document.getElementById("linkDetalleR08");
    if (chk && link) {
        link.style.display = chk.checked ? "inline" : "none";
    }
}

function mostrarDetalleR08(event) {
    event.preventDefault();
    var panel = document.getElementById("detalleR08Panel");
    if (panel) {
        panel.style.display = "block";
        cargarTrabajadoresR08();
    }
}

function cerrarDetalleR08(event) {
    event.preventDefault();
    var panel = document.getElementById("detalleR08Panel");
    if (panel) {
        panel.style.display = "none";
    }
}

function cargarTrabajadoresR08() {
    var tbody = document.getElementById("tbodyTrabajadoresR08");
    if (!tbody) return;
    
    var html = "";
    trabajadoresCargados.forEach(function(t) {
        var tipoDoc = t.tipoDoc ? t.tipoDoc.split('-')[0] : '01';
        var nombreCompleto = (t.apellidos || t.apellidoPaterno + ' ' + t.apellidoMaterno) + ' ' + (t.nombres || '');
        html += '<tr onclick="seleccionarTrabajadorR08(this, \'' + t.numDoc + '\')">' +
            '<td>' + tipoDoc + '</td>' +
            '<td>' + (t.numDoc || '') + '</td>' +
            '<td>' + nombreCompleto.toUpperCase() + '</td>' +
            '</tr>';
    });
    
    if (html === "") {
        html = '<tr><td colspan="3" style="text-align:center;color:#999;">No hay trabajadores registrados</td></tr>';
    }
    
    tbody.innerHTML = html;
}

function buscarTrabajadoresR08() {
    var input = document.getElementById("inputBusquedaR08");
    var tipoBusqueda = document.querySelector('input[name="tipoBusquedaR08"]:checked').value;
    var termino = input ? input.value.toLowerCase() : "";
    
    var tbody = document.getElementById("tbodyTrabajadoresR08");
    if (!tbody) return;
    
    var html = "";
    trabajadoresCargados.forEach(function(t) {
        var tipoDoc = t.tipoDoc ? t.tipoDoc.split('-')[0] : '01';
        var nombreCompleto = (t.apellidos || t.apellidoPaterno + ' ' + t.apellidoMaterno) + ' ' + (t.nombres || '');
        
        var coincide = false;
        if (termino === "") {
            coincide = true;
        } else if (tipoBusqueda === "documento") {
            coincide = (t.numDoc || "").toLowerCase().includes(termino);
        } else {
            coincide = nombreCompleto.toLowerCase().includes(termino);
        }
        
        if (coincide) {
            html += '<tr onclick="seleccionarTrabajadorR08(this, \'' + t.numDoc + '\')">' +
                '<td>' + tipoDoc + '</td>' +
                '<td>' + (t.numDoc || '') + '</td>' +
                '<td>' + nombreCompleto.toUpperCase() + '</td>' +
                '</tr>';
        }
    });
    
    if (html === "") {
        html = '<tr><td colspan="3" style="text-align:center;color:#999;">No se encontraron resultados</td></tr>';
    }
    
    tbody.innerHTML = html;
}

var trabajadorSeleccionadoR08 = null;

function seleccionarTrabajadorR08(fila, numDoc) {
    // Quitar selección anterior
    var filas = document.querySelectorAll("#tbodyTrabajadoresR08 tr");
    filas.forEach(function(f) { f.classList.remove("selected"); });
    
    // Seleccionar nueva fila
    fila.classList.add("selected");
    trabajadorSeleccionadoR08 = numDoc;
}

function generarReporteR08PDF() {
    var chkTodos = document.getElementById("chkTodosTrabajadores");
    var trabajadoresAGenerar = [];
    
    if (chkTodos && chkTodos.checked) {
        trabajadoresAGenerar = trabajadoresCargados;
    } else if (trabajadorSeleccionadoR08) {
        var t = trabajadoresCargados.find(function(tr) { return tr.numDoc === trabajadorSeleccionadoR08; });
        if (t) trabajadoresAGenerar = [t];
    } else {
        trabajadoresAGenerar = trabajadoresCargados;
    }
    
    if (trabajadoresAGenerar.length === 0) {
        mostrarAlertaPlame("No hay trabajadores para generar el reporte");
        return;
    }
    
    // Generar HTML del reporte R08
    var htmlReporte = generarHTMLReporteR08(trabajadoresAGenerar);
    
    // Abrir en nueva ventana para imprimir/guardar como PDF
    var ventana = window.open('', '_blank');
    ventana.document.write(htmlReporte);
    ventana.document.close();
    ventana.print();
}

function generarHTMLReporteR08(trabajadores) {
    var ruc = document.getElementById("rucEmpleador")?.value || "20608400941";
    var razonSocial = document.getElementById("razonSocialEmpleador")?.value || "EMPRESA S.A.C.";
    var periodo = document.getElementById("declPeriodo")?.value || "01/2026";
    var fechaActual = new Date();
    var fechaStr = fechaActual.toLocaleDateString('es-PE');
    var horaStr = fechaActual.toLocaleTimeString('es-PE');
    
    var html = '<!DOCTYPE html><html><head><meta charset="UTF-8">' +
        '<title>R08: Trabajador - Datos de boleta de pago</title>' +
        '<style>' +
        'body { font-family: Arial, sans-serif; font-size: 10px; margin: 20px; }' +
        '.header { display: flex; justify-content: space-between; margin-bottom: 20px; }' +
        '.header-left h2 { margin: 0; font-size: 14px; font-weight: bold; }' +
        '.header-left p { margin: 2px 0; font-size: 10px; color: #666; }' +
        '.header-right { text-align: right; font-size: 10px; }' +
        '.info-empleador { background: #d4e8f7; padding: 10px; margin-bottom: 20px; border: 1px solid #99c; }' +
        '.info-empleador p { margin: 3px 0; }' +
        '.trabajador-section { margin-bottom: 30px; page-break-inside: avoid; }' +
        'table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }' +
        'th, td { border: 1px solid #999; padding: 5px 8px; text-align: left; }' +
        'th { background: #d4e8f7; font-weight: normal; }' +
        '.section-header { background: #d4e8f7; font-weight: bold; }' +
        '.section-title td { background: #e8e8e8; font-weight: bold; }' +
        '.text-right { text-align: right; }' +
        '.neto-row td { font-weight: bold; background: #f0f0f0; }' +
        '@media print { .trabajador-section { page-break-after: always; } .trabajador-section:last-child { page-break-after: avoid; } }' +
        '</style></head><body>';
    
    trabajadores.forEach(function(t, index) {
        var tipoDoc = t.tipoDoc ? t.tipoDoc.split('-')[0] : '01';
        var tipoDocDesc = tipoDoc === '01' ? 'DNI' : 'CE';
        var nombreCompleto = ((t.nombres || '') + ' ' + (t.apellidoPaterno || '') + ' ' + (t.apellidoMaterno || '')).toUpperCase();
        if (t.apellidos) nombreCompleto = (t.apellidos + ' ' + (t.nombres || '')).toUpperCase();
        var dl = t.datosLaborales || {};
        var jl = t.jornadaLaboral || { diasLaborados: 31, diasNoLaborados: 0, diasSubsidiados: 0, horasOrdinarias: 192 };
        
        // Obtener tipo trabajador
        var tipoTrab = dl.tipoTrabajador ? dl.tipoTrabajador.descripcion : 'EMPLEADO';
        var regimenPens = dl.regimenPensionario ? dl.regimenPensionario.descripcion : 'SPP INTEGRA';
        var situacion = dl.situacion || 'ACTIVO O SUBSIDIADO';
        var fechaIngreso = dl.fechaInicio || '01/06/2023';
        var condicion = dl.condicionDomicilio === 'ND' ? 'No Domiciliado' : 'Domiciliado';
        
        // Calcular montos
        var totalIngresos = t.ingresos || t.totalIngresos || 0;
        var totalDescuentos = t.descuentos || t.totalDescuentos || 0;
        var comisionAFP = totalIngresos * 0.0155; // 1.55% aprox
        var primaSeguro = totalIngresos * 0.184; // 18.4% aprox (ejemplo)
        var aporteObligatorio = totalIngresos * 0.10; // 10%
        var rentaQuinta = 0;
        var essalud = totalIngresos * 0.09; // 9%
        var netoPagar = totalIngresos - totalDescuentos - comisionAFP - primaSeguro - aporteObligatorio;
        
        html += '<div class="trabajador-section">' +
            '<div class="header">' +
            '<div class="header-left">' +
            '<h2>R08: Trabajador – Datos de boleta de pago</h2>' +
            '<p>(Contiene datos mínimos de una boleta de pago)</p>' +
            '</div>' +
            '<div class="header-right">' +
            '<p>Página ' + (index + 1) + '</p>' +
            '<p>' + fechaStr + '</p>' +
            '<p>' + horaStr + '</p>' +
            '</div>' +
            '</div>' +
            
            '<div class="info-empleador">' +
            '<p>RUC: ' + ruc + '</p>' +
            '<p>Empleador: ' + razonSocial + '</p>' +
            '<p>Periodo: ' + periodo + '</p>' +
            '<p style="display:flex;justify-content:space-between;"><span>PDT Planilla Electrónica - PLAME</span><span>Número de Orden:</span></p>' +
            '</div>' +
            
            // Tabla de documento de identidad
            '<table>' +
            '<tr class="section-header"><td colspan="4">Documento de Identidad</td></tr>' +
            '<tr><th>Tipo</th><th>Número</th><th>Nombres y Apellidos</th><th>Situación</th></tr>' +
            '<tr><td>' + tipoDocDesc + '</td><td>' + (t.numDoc || '') + '</td><td>' + nombreCompleto + '</td><td>' + situacion + '</td></tr>' +
            '</table>' +
            
            // Tabla de datos laborales
            '<table>' +
            '<tr><th>Fecha de Ingreso</th><th>Tipo de Trabajador</th><th>Régimen Pensionario</th><th>CUSPP</th></tr>' +
            '<tr><td>' + fechaIngreso + '</td><td>' + tipoTrab + '</td><td>' + regimenPens + '</td><td></td></tr>' +
            '</table>' +
            
            // Tabla de jornada
            '<table>' +
            '<tr>' +
            '<th>Días Laborados</th><th>Días No Laborados</th><th>Días Subsidiados</th><th>Condición</th>' +
            '<th colspan="2">Jornada Ordinaria</th><th colspan="2">Sobretiempo</th>' +
            '</tr>' +
            '<tr>' +
            '<th></th><th></th><th></th><th></th>' +
            '<th>Total Horas</th><th>Minutos</th><th>Total Horas</th><th>Minutos</th>' +
            '</tr>' +
            '<tr>' +
            '<td>' + (jl.diasLaborados || 30) + '</td>' +
            '<td>' + (jl.diasNoLaborados || 0) + '</td>' +
            '<td>' + (jl.diasSubsidiados || 0) + '</td>' +
            '<td>' + condicion + '</td>' +
            '<td>' + (jl.horasOrdinarias || 210) + '</td><td></td>' +
            '<td></td><td></td>' +
            '</tr>' +
            '</table>' +
            
            // Tabla de motivo suspensión y otros empleadores
            '<table>' +
            '<tr><th colspan="3">Motivo de Suspensión de Labores</th><th rowspan="3">Otros empleadores por<br>Rentas de 5ta categoría</th></tr>' +
            '<tr><th>Tipo</th><th>Motivo</th><th>N.° Días</th></tr>' +
            '<tr><td></td><td></td><td></td></tr>' +
            '<tr><td colspan="3"></td><td>' + (dl.tieneOtros5ta ? 'Sí tiene' : 'No tiene') + '</td></tr>' +
            '</table>' +
            
            // Tabla de conceptos
            '<table>' +
            '<tr><th>Código</th><th>Conceptos</th><th class="text-right">Ingresos S/.</th><th class="text-right">Descuentos S/.</th><th class="text-right">Neto S/.</th></tr>' +
            '<tr class="section-title"><td colspan="5">Ingresos</td></tr>' +
            '<tr><td>0121</td><td>REMUNERACIÓN O JORNAL BÁSICO</td><td class="text-right">' + totalIngresos.toFixed(2) + '</td><td></td><td></td></tr>' +
            '<tr class="section-title"><td colspan="5">Descuentos</td></tr>' +
            '<tr class="section-title"><td colspan="5">Aportes del Trabajador</td></tr>' +
            '<tr><td>0601</td><td>COMISIÓN AFP PORCENTUAL</td><td></td><td class="text-right">' + comisionAFP.toFixed(2) + '</td><td></td></tr>' +
            '<tr><td>0605</td><td>RENTA QUINTA CATEGORÍA RETENCIONES</td><td></td><td class="text-right">' + rentaQuinta.toFixed(2) + '</td><td></td></tr>' +
            '<tr><td>0606</td><td>PRIMA DE SEGURO AFP</td><td></td><td class="text-right">' + primaSeguro.toFixed(2) + '</td><td></td></tr>' +
            '<tr><td>0608</td><td>SPP - APORTACIÓN OBLIGATORIA</td><td></td><td class="text-right">' + aporteObligatorio.toFixed(2) + '</td><td></td></tr>' +
            '<tr class="neto-row"><td colspan="2">Neto a Pagar</td><td></td><td></td><td class="text-right">' + (netoPagar > 0 ? netoPagar.toFixed(2) : '0.00') + '</td></tr>' +
            '</table>' +
            
            // Tabla de aportes del empleador
            '<table>' +
            '<tr class="section-title"><td colspan="3">Aportes de Empleador</td></tr>' +
            '<tr><td>0804</td><td>ESSALUD(REGULAR CBSSP AGRAR/AC)TRAB</td><td class="text-right">' + essalud.toFixed(2) + '</td></tr>' +
            '</table>' +
            
            '</div>';
    });
    
    html += '</body></html>';
    return html;
}

// Mostrar alerta de éxito para reportes
function mostrarAlertaExitoReportes() {
    var alertHTML = '<div class="alerta-reporte-overlay" id="alertaExitoReportes">' +
        '<div class="alerta-reporte-container">' +
        '<div class="alerta-reporte-header">PDT 0601 - Planilla Electrónica PLAME</div>' +
        '<div class="alerta-reporte-body">' +
        '<div class="alerta-reporte-icono">ℹ️</div>' +
        '<div class="alerta-reporte-mensaje">La generación de reportes concluyó satisfactoriamente. Ingrese a la opción<br>Administrar Reportes.</div>' +
        '</div>' +
        '<div class="alerta-reporte-footer">' +
        '<button class="btn-aceptar-reporte" onclick="cerrarAlertaExitoReportes()">Aceptar</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    document.body.insertAdjacentHTML('beforeend', alertHTML);
}

function cerrarAlertaExitoReportes() {
    var alerta = document.getElementById('alertaExitoReportes');
    if (alerta) alerta.remove();
}

// Renderizar tabla de reportes generados
function renderizarTablaReportesGenerados() {
    var tbody = document.getElementById("tbodyReportesGenerados");
    if (!tbody) return;

    tbody.innerHTML = "";

    // Filtrar por período seleccionado
    var reportesFiltrados = reportesGenerados.filter(function (r) {
        return r.periodo === periodoSeleccionadoReporte;
    });

    if (reportesFiltrados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="sin-reportes">No hay reportes generados para este período. Seleccione un período y genere reportes.</td></tr>';
        return;
    }

    reportesFiltrados.forEach(function (reporte) {
        var tr = document.createElement("tr");

        var btnExcel = reporte.tieneExcel ?
            '<button class="btn-excel-rep" onclick="descargarReporteExcel(\'' + reporte.codigo + '\', \'' + reporte.periodo + '\')"><span class="icon-excel-small"></span> Excel</button>' : '';
        var btnPDF = reporte.tienePDF ?
            '<button class="btn-pdf-rep" onclick="descargarReportePDF(\'' + reporte.codigo + '\', \'' + reporte.periodo + '\')"><span class="icon-pdf-small"></span> Pdf</button>' : '';

        tr.innerHTML =
            '<td class="col-codigo">' + reporte.codigo + '</td>' +
            '<td class="col-descripcion">' + reporte.descripcion + '</td>' +
            '<td class="col-visualizar">' + btnExcel + '</td>' +
            '<td class="col-visualizar">' + btnPDF + '</td>' +
            '<td class="col-eliminar"><button class="btn-eliminar-rep" onclick="eliminarReporte(\'' + reporte.id + '\')">🗑️</button></td>';
        tbody.appendChild(tr);
    });
}

// Descargar reporte Excel
function descargarReporteExcel(codigo, periodo) {
    var contenido = generarContenidoReporteExcel(codigo, periodo);
    var blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = codigo + '_' + periodo + '.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Descargar reporte PDF
function descargarReportePDF(codigo, periodo) {
    var contenido = generarContenidoReportePDF(codigo, periodo);
    var ventana = window.open('', '_blank', 'width=900,height=700');
    ventana.document.write(contenido);
    ventana.document.close();
    setTimeout(function () { ventana.print(); }, 500);
}

// Generar contenido del reporte Excel (CSV)
function generarContenidoReporteExcel(codigo, periodo) {
    var ruc = datosEmpleador ? datosEmpleador.ruc : "20601234567";
    var razonSocial = datosEmpleador ? datosEmpleador.razonSocial : "EMPRESA DEMO S.A.C.";
    var periodoFormateado = periodo.substring(0, 4) + "/" + periodo.substring(4);

    var reportesTitulos = {
        "R01": "Trabajadores - Datos de Ingresos, Tributos y Aportes",
        "R02": "Trabajadores - Detalle de Ingresos",
        "R03": "Trabajadores - Bases de Cálculo de Tributos y Aportes",
        "R04": "Trabajadores - Tributos, aportes y conceptos a cargo del trabajador",
        "R05": "Trabajadores - Tributos, aportes y conceptos a cargo del empleador"
    };

    var titulo = codigo + ": " + (reportesTitulos[codigo] || "Reporte");
    var csv = titulo + "\n\n";
    csv += "RUC:," + ruc + "\n";
    csv += "Empleador:," + razonSocial + "\n";
    csv += "Período:," + periodoFormateado + "\n";
    csv += "PDT Planilla Electrónica - PLAME,Número de Orden:\n\n";

    if (codigo === 'R02') {
        // R02: Detalle de Ingresos
        csv += ",,,,Datos del Trabajador,,,,,Detalle de los ingresos\n";
        csv += "Documento de Identidad,,Apellido,Apellido,,,Ingresos,,Asignaciones,,Bonificaciones,,Gratificaciones-Aguinaldos,,Indemnización\n";
        csv += "Tipo,Número,Paterno,Materno,Nombres,Sit.,Devengado,Pagado,Devengado,Pagado,Devengado,Pagado,Devengado,Pagado,Devengado,Pagado\n";

        trabajadoresCargados.forEach(function (t) {
            var apellidos = t.apellidos ? t.apellidos.split(' ') : ['', ''];
            csv += "01," + t.numDoc + "," + (apellidos[0] || '') + "," + (apellidos[1] || '') + "," + t.nombres + ",ACTIVO O SU," +
                (t.ingresos || 0).toFixed(2) + "," + (t.ingresos || 0).toFixed(2) + ",0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00\n";
        });

        // Totales
        var totalIngresos = trabajadoresCargados.reduce(function (sum, t) { return sum + (t.ingresos || 0); }, 0);
        csv += ",,,,,," + totalIngresos.toFixed(2) + "," + totalIngresos.toFixed(2) + ",0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00\n";

    } else if (codigo === 'R04') {
        // R04: Tributos a cargo del trabajador
        csv += ",,,,S.P.P.,S.P.P.,S.P.P.,S.P.P.,S.N.P. D.Ley 19990 (ONP),S.N.P. Asegura tu pensión (ONP),S.N.P. D.Ley 20530,Imp. Renta\n";
        csv += "Nro.,Documento de Identidad,Apellidos y Nombres,Situación,Aporte Obligatorio,CONAFOVI CER,Aporte Voluntario,Comisión,Aporte,Cuota al Fondo,Otras aportaciones,5ta categ.\n";
        csv += ",,,Imp. Retención 4ta Cat CAS,,,+Vida Seguro Accidentes (ESSALUD),Aporte FC.INMMS - LEY 29741,,C.INMSS - Ley 29741,Aporte a ONP Independientes Aporte a REP -,Retención\n";

        trabajadoresCargados.forEach(function (t, index) {
            var aporteAFP = 0;
            if (t.aportesDelTrabajador) {
                t.aportesDelTrabajador.forEach(function (a) {
                    if (a.codigo === '0608') aporteAFP = a.monto;
                });
            }
            csv += (index + 1) + ",01-" + t.numDoc + "," + t.apellidos + " " + t.nombres + ",ACTIVO O SUBSIDIADO," +
                aporteAFP.toFixed(2) + ",,,,,,,,0.00\n";
        });

    } else {
        // Reporte genérico
        csv += "Nro.,Tipo Doc,Número Doc,Apellidos y Nombres,Ingresos\n";
        trabajadoresCargados.forEach(function (t, index) {
            csv += (index + 1) + "," + t.tipoDoc + "," + t.numDoc + "," + t.apellidos + " " + t.nombres + "," + (t.ingresos || 0).toFixed(2) + "\n";
        });
    }

    return csv;
}

// Generar contenido del reporte PDF (HTML)
function generarContenidoReportePDF(codigo, periodo) {
    var ruc = datosEmpleador ? datosEmpleador.ruc : "20601234567";
    var razonSocial = datosEmpleador ? datosEmpleador.razonSocial : "EMPRESA DEMO S.A.C.";
    var periodoFormateado = periodo.substring(0, 4) + "/" + periodo.substring(4);
    var fecha = new Date();
    var fechaStr = fecha.toLocaleDateString('es-PE');
    var horaStr = fecha.toLocaleTimeString('es-PE');

    var reportesTitulos = {
        "R01": "Trabajadores - Datos de Ingresos, Tributos y Aportes",
        "R02": "Trabajadores - Detalle de Ingresos",
        "R03": "Trabajadores - Bases de Cálculo de Tributos y Aportes",
        "R04": "Trabajadores - Tributos, aportes y conceptos a cargo del trabajador",
        "R05": "Trabajadores - Tributos, aportes y conceptos a cargo del empleador"
    };

    var titulo = codigo + ": " + (reportesTitulos[codigo] || "Reporte");

    var html = '<!DOCTYPE html><html><head><meta charset="UTF-8">';
    html += '<title>' + titulo + '</title>';
    html += '<style>';
    html += 'body { font-family: Arial, sans-serif; font-size: 10px; margin: 15px; }';
    html += '.header-info { position: absolute; top: 15px; right: 20px; text-align: right; font-size: 9px; }';
    html += '.titulo { font-size: 12px; font-weight: bold; margin-bottom: 15px; }';
    html += '.info-empresa { background: #e8f4fc; padding: 8px 12px; margin-bottom: 15px; border: 1px solid #b8d4e8; }';
    html += '.info-linea { margin: 3px 0; }';
    html += '.info-label { font-weight: bold; }';
    html += 'table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 9px; }';
    html += 'th { background: #d0e8f8; border: 1px solid #999; padding: 4px 6px; text-align: center; font-weight: normal; }';
    html += 'td { border: 1px solid #999; padding: 4px 6px; }';
    html += '.text-right { text-align: right; }';
    html += '.text-center { text-align: center; }';
    html += '.total-row { background: #f0f0f0; font-weight: bold; }';
    html += '@media print { body { margin: 0; } }';
    html += '</style></head><body>';

    html += '<div class="header-info">Página: 1<br>Fecha: ' + fechaStr + '<br>Hora: ' + horaStr + '</div>';
    html += '<div class="titulo">' + titulo + '</div>';
    html += '<div class="info-empresa">';
    html += '<div class="info-linea"><span class="info-label">RUC:</span> ' + ruc + '</div>';
    html += '<div class="info-linea"><span class="info-label">Empleador:</span> ' + razonSocial + '</div>';
    html += '<div class="info-linea"><span class="info-label">Período:</span> ' + periodoFormateado + '</div>';
    html += '<div class="info-linea">PDT Planilla Electrónica - PLAME &nbsp;&nbsp;&nbsp; Número de Orden:</div>';
    html += '</div>';

    if (codigo === 'R04') {
        // R04: Tributos a cargo del trabajador
        html += '<table>';
        html += '<tr>';
        html += '<th rowspan="3">Nro.</th>';
        html += '<th rowspan="3">Documento de<br>Identidad</th>';
        html += '<th rowspan="3">Apellidos y Nombres</th>';
        html += '<th rowspan="3">Situación</th>';
        html += '<th colspan="4">S.P.P.</th>';
        html += '<th colspan="4">S.N.P.</th>';
        html += '<th rowspan="3">Imp. Renta<br>5ta categ.</th>';
        html += '</tr>';
        html += '<tr>';
        html += '<th>Aporte<br>Obligatorio</th><th>Aporte<br>Voluntario</th><th>S.P.P.<br>Comisión</th><th>S.P.P.<br>Seguro</th>';
        html += '<th>S.N.P. D.Ley<br>19990 (ONP)</th><th>Asegura tu<br>pensión (ONP)</th><th>S.N.P. D.Ley<br>20530</th><th>Otras<br>aportaciones</th>';
        html += '</tr>';
        html += '<tr>';
        html += '<th>Imp.<br>Retención<br>4ta Cat CAS.</th><th>CONAFOVI<br>CER</th><th>+Vida<br>Seguro<br>Accidentes<br>(ESSALUD)</th><th>Aporte<br>FC.INMMS -<br>LEY 29741</th>';
        html += '<th>Cuota al<br>Fondo<br>C.INMSS –<br>Ley 29741</th><th colspan="2">Aporte a<br>ONP<br>Independient<br>es</th><th>Aporte a<br>REP –<br>Retención</th>';
        html += '</tr>';

        trabajadoresCargados.forEach(function (t, index) {
            var aporteAFP = 0;
            if (t.aportesDelTrabajador) {
                t.aportesDelTrabajador.forEach(function (a) {
                    if (a.codigo === '0608') aporteAFP = a.monto;
                });
            }
            html += '<tr>';
            html += '<td class="text-center">' + (index + 1) + '</td>';
            html += '<td>01-' + t.numDoc + '</td>';
            html += '<td>' + t.apellidos + ', ' + t.nombres + '</td>';
            html += '<td class="text-center">ACTIVO O<br>SUBSIDIADO</td>';
            html += '<td class="text-right">' + aporteAFP.toFixed(2) + '</td>';
            html += '<td></td><td></td><td></td><td></td><td></td><td></td><td></td>';
            html += '<td class="text-right">0.00</td>';
            html += '</tr>';
        });
        html += '</table>';

    } else if (codigo === 'R02') {
        // R02: Detalle de Ingresos
        html += '<table>';
        html += '<tr><th colspan="5">Datos del Trabajador</th><th colspan="10">Detalle de los ingresos</th></tr>';
        html += '<tr><th colspan="2">Documento de Identidad</th><th>Apellido</th><th>Apellido</th><th rowspan="2">Nombres</th><th rowspan="2">Sit.</th>';
        html += '<th colspan="2">Ingresos</th><th colspan="2">Asignaciones</th><th colspan="2">Bonificaciones</th><th colspan="2">Gratificaciones-Aguinaldos</th><th colspan="2">Indemnización</th></tr>';
        html += '<tr><th>Tipo</th><th>Número</th><th>Paterno</th><th>Materno</th>';
        html += '<th>Devengado</th><th>Pagado</th><th>Devengado</th><th>Pagado</th><th>Devengado</th><th>Pagado</th><th>Devengado</th><th>Pagado</th><th>Devengado</th><th>Pagado</th></tr>';

        var totalIngresos = 0;
        trabajadoresCargados.forEach(function (t) {
            var apellidos = t.apellidos ? t.apellidos.split(' ') : ['', ''];
            totalIngresos += (t.ingresos || 0);
            html += '<tr>';
            html += '<td class="text-center">01</td>';
            html += '<td>' + t.numDoc + '</td>';
            html += '<td>' + (apellidos[0] || '') + '</td>';
            html += '<td>' + (apellidos[1] || '') + '</td>';
            html += '<td>' + t.nombres + '</td>';
            html += '<td class="text-center">ACTIVO O SU</td>';
            html += '<td class="text-right">' + (t.ingresos || 0).toFixed(2) + '</td>';
            html += '<td class="text-right">' + (t.ingresos || 0).toFixed(2) + '</td>';
            html += '<td class="text-right">0.00</td><td class="text-right">0.00</td>';
            html += '<td class="text-right">0.00</td><td class="text-right">0.00</td>';
            html += '<td class="text-right">0.00</td><td class="text-right">0.00</td>';
            html += '<td class="text-right">0.00</td><td class="text-right">0.00</td>';
            html += '</tr>';
        });

        html += '<tr class="total-row">';
        html += '<td colspan="6"></td>';
        html += '<td class="text-right">' + totalIngresos.toFixed(2) + '</td>';
        html += '<td class="text-right">' + totalIngresos.toFixed(2) + '</td>';
        html += '<td class="text-right">0.00</td><td class="text-right">0.00</td>';
        html += '<td class="text-right">0.00</td><td class="text-right">0.00</td>';
        html += '<td class="text-right">0.00</td><td class="text-right">0.00</td>';
        html += '<td class="text-right">0.00</td><td class="text-right">0.00</td>';
        html += '</tr>';
        html += '</table>';

    } else {
        // Reporte genérico
        html += '<table>';
        html += '<tr><th>Nro.</th><th>Tipo Doc</th><th>Número Doc</th><th>Apellidos y Nombres</th><th>Ingresos</th></tr>';
        trabajadoresCargados.forEach(function (t, index) {
            html += '<tr>';
            html += '<td class="text-center">' + (index + 1) + '</td>';
            html += '<td class="text-center">' + t.tipoDoc + '</td>';
            html += '<td>' + t.numDoc + '</td>';
            html += '<td>' + t.apellidos + ' ' + t.nombres + '</td>';
            html += '<td class="text-right">' + (t.ingresos || 0).toFixed(2) + '</td>';
            html += '</tr>';
        });
        html += '</table>';
    }

    html += '</body></html>';
    return html;
}

// Eliminar reporte
function eliminarReporte(id) {
    reportesGenerados = reportesGenerados.filter(function (r) {
        return r.id !== id;
    });
    guardarReportesEnStorage(); // Guardar en localStorage
    renderizarTablaReportesGenerados();
}

// Depurar archivos (eliminar todos los reportes)
function depurarArchivos() {
    if (reportesGenerados.length === 0) {
        mostrarAlertaPlame('No hay archivos para depurar');
        return;
    }

    if (confirm('¿Está seguro de eliminar todos los archivos de reportes generados?')) {
        reportesGenerados = [];
        guardarReportesEnStorage(); // Guardar en localStorage
        renderizarTablaReportesGenerados();
        mostrarAlertaExitoPlame('Archivos depurados correctamente');
    }
}

// Refrescar lista de reportes
function refrescarListaReportes() {
    renderizarTablaReportesGenerados();
}
// ========== SECCIÓN DE UTILITARIOS - BACKUP Y RESTAURAR ==========

// Cargar vista de Generar Backup
function cargarVistaGenerarBackup() {
    var ruc = datosEmpleador ? datosEmpleador.ruc : "";
    var razonSocial = datosEmpleador ? datosEmpleador.razonSocial : "";

    var elRuc = document.getElementById("backupRuc");
    var elRazon = document.getElementById("backupRazonSocial");
    var nombreBackup = document.getElementById("nombreArchivoBackup");
    var nombreConceptos = document.getElementById("nombreArchivoConceptos");

    if (elRuc) elRuc.textContent = ruc;
    if (elRazon) elRazon.textContent = razonSocial;
    if (nombreBackup) nombreBackup.textContent = "PDTPLAMEBACKUP" + ruc + ".zip";
    if (nombreConceptos) nombreConceptos.textContent = "PDTPLAMECONCEPTOS" + ruc + ".zip";
}

// Cargar vista de Restaurar Backup
function cargarVistaRestaurarBackup() {
    var ruc = datosEmpleador ? datosEmpleador.ruc : "";
    var razonSocial = datosEmpleador ? datosEmpleador.razonSocial : "";

    var elRuc = document.getElementById("restaurarRuc");
    var elRazon = document.getElementById("restaurarRazonSocial");

    if (elRuc) elRuc.textContent = ruc;
    if (elRazon) elRazon.textContent = razonSocial;
}

// Examinar ruta para backup
function examinarRutaBackup(tipo) {
    // Crear input file temporal
    var input = document.createElement('input');
    input.type = 'file';
    input.webkitdirectory = true;
    input.directory = true;

    input.onchange = function (e) {
        var files = e.target.files;
        if (files.length > 0) {
            // Obtener la ruta del directorio
            var path = files[0].webkitRelativePath;
            var carpeta = path.split('/')[0];
            var rutaCompleta = "C:\\Users\\Usuario\\Downloads\\" + carpeta;

            // Simular ruta de descargas
            rutaCompleta = "C:\\Users\\Usuario\\Downloads";

            if (tipo === 'integral') {
                document.getElementById("rutaBackupIntegral").value = rutaCompleta;
            } else {
                document.getElementById("rutaBackupConceptos").value = rutaCompleta;
            }
        }
    };

    // Si el navegador no soporta webkitdirectory, simular
    if (!('webkitdirectory' in input)) {
        var rutaSimulada = "C:\\Users\\Usuario\\Downloads";
        if (tipo === 'integral') {
            document.getElementById("rutaBackupIntegral").value = rutaSimulada;
        } else {
            document.getElementById("rutaBackupConceptos").value = rutaSimulada;
        }
        return;
    }

    input.click();
}

// Generar backup integral
function generarBackupIntegral() {
    var ruta = document.getElementById("rutaBackupIntegral").value;

    if (!ruta) {
        mostrarAlertaPlame("Debe seleccionar una ruta donde guardar el archivo");
        return;
    }

    var ruc = datosEmpleador ? datosEmpleador.ruc : "20601234567";
    var nombreArchivo = "PDTPLAMEBACKUP" + ruc + ".zip";

    // Simular generación de backup
    // Crear contenido del backup (JSON con todos los datos)
    var datosBackup = {
        tipo: "BACKUP_INTEGRAL",
        ruc: ruc,
        razonSocial: datosEmpleador ? datosEmpleador.razonSocial : "",
        fechaGeneracion: new Date().toISOString(),
        version: "4.5",
        datos: {
            declaraciones: declaracionesRegistradas,
            trabajadores: trabajadoresCargados,
            prestadoresPS4ta: (typeof prestadoresPS4ta !== 'undefined') ? prestadoresPS4ta : [],
            reportes: reportesGenerados
        }
    };

    var contenidoJSON = JSON.stringify(datosBackup, null, 2);
    var blob = new Blob([contenidoJSON], { type: 'application/json' });

    // Descargar archivo
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = nombreArchivo.replace('.zip', '.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Mostrar mensaje de éxito
    mostrarAlertaExitoPlame("La copia de seguridad se ha generado correctamente.\n\nArchivo: " + nombreArchivo.replace('.zip', '.json') + "\nRuta: " + ruta);
}

// Generar backup de conceptos
function generarBackupConceptos() {
    var ruta = document.getElementById("rutaBackupConceptos").value;

    if (!ruta) {
        mostrarAlertaPlame("Debe seleccionar una ruta donde guardar el archivo");
        return;
    }

    var ruc = datosEmpleador ? datosEmpleador.ruc : "20601234567";
    var nombreArchivo = "PDTPLAMECONCEPTOS" + ruc + ".zip";

    // Simular generación de backup de conceptos
    var datosBackup = {
        tipo: "BACKUP_CONCEPTOS",
        ruc: ruc,
        razonSocial: datosEmpleador ? datosEmpleador.razonSocial : "",
        fechaGeneracion: new Date().toISOString(),
        version: "4.5",
        conceptos: {
            ingresos: conceptosIngresos || [],
            descuentos: conceptosDescuentos || [],
            aportesTrabajador: conceptosAportesTrabajador || [],
            aportesEmpleador: conceptosAportesEmpleador || []
        }
    };

    var contenidoJSON = JSON.stringify(datosBackup, null, 2);
    var blob = new Blob([contenidoJSON], { type: 'application/json' });

    // Descargar archivo
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = nombreArchivo.replace('.zip', '.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Mostrar mensaje de éxito
    mostrarAlertaExitoPlame("La copia de seguridad de conceptos se ha generado correctamente.\n\nArchivo: " + nombreArchivo.replace('.zip', '.json') + "\nRuta: " + ruta);
}

// Examinar archivo para restaurar
function examinarArchivoRestaurar() {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.zip';

    input.onchange = function (e) {
        var file = e.target.files[0];
        if (file) {
            document.getElementById("rutaArchivoRestaurar").value = file.name;
            // Guardar referencia al archivo para restaurar
            window.archivoRestaurar = file;
        }
    };

    input.click();
}

// Restaurar backup
function restaurarBackup() {
    var rutaArchivo = document.getElementById("rutaArchivoRestaurar").value;

    if (!rutaArchivo) {
        mostrarAlertaPlame("Debe seleccionar un archivo de backup para restaurar");
        return;
    }

    // Mostrar confirmación
    mostrarConfirmacionRestaurar();
}

// Mostrar confirmación de restaurar
function mostrarConfirmacionRestaurar() {
    var alertHTML = '<div class="alerta-reporte-overlay" id="alertaConfirmRestaurar">' +
        '<div class="alerta-reporte-container" style="min-width: 400px;">' +
        '<div class="alerta-reporte-header">Confirmación de Restaurar</div>' +
        '<div class="alerta-reporte-body">' +
        '<div class="alerta-reporte-icono">⚠️</div>' +
        '<div class="alerta-reporte-mensaje">Se va a eliminar cualquier información que se tenga almacenada previamente en el PDT ¿Está seguro de restaurar la información?</div>' +
        '</div>' +
        '<div class="alerta-reporte-footer" style="display: flex; gap: 10px; justify-content: center;">' +
        '<button class="btn btn-primary" onclick="ejecutarRestauracion()">Sí</button>' +
        '<button class="btn btn-secondary" onclick="cerrarConfirmRestaurar()">Cancelar</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    document.body.insertAdjacentHTML('beforeend', alertHTML);
}

function cerrarConfirmRestaurar() {
    var alerta = document.getElementById('alertaConfirmRestaurar');
    if (alerta) alerta.remove();
}

// Ejecutar restauración
function ejecutarRestauracion() {
    cerrarConfirmRestaurar();

    var archivo = window.archivoRestaurar;

    if (archivo) {
        var reader = new FileReader();
        reader.onload = function (e) {
            try {
                var datos = JSON.parse(e.target.result);

                // Restaurar datos según el tipo de backup
                if (datos.tipo === "BACKUP_INTEGRAL") {
                    // Restaurar declaraciones
                    if (datos.datos && datos.datos.declaraciones) {
                        declaracionesRegistradas = datos.datos.declaraciones;
                        guardarDeclaracionesEnStorage();
                    }
                    // Restaurar trabajadores
                    if (datos.datos && datos.datos.trabajadores) {
                        trabajadoresCargados = datos.datos.trabajadores;
                    }
                    // Restaurar reportes
                    if (datos.datos && datos.datos.reportes) {
                        reportesGenerados = datos.datos.reportes;
                        guardarReportesEnStorage();
                    }
                } else if (datos.tipo === "BACKUP_CONCEPTOS") {
                    // Restaurar conceptos (si existen las variables)
                    if (datos.conceptos) {
                        if (typeof conceptosIngresos !== 'undefined' && datos.conceptos.ingresos) {
                            conceptosIngresos = datos.conceptos.ingresos;
                        }
                    }
                }

                // Mostrar mensaje de éxito
                mostrarAlertaRestaurarExito();

            } catch (error) {
                mostrarAlertaPlame("Error al leer el archivo de backup. Asegúrese de que sea un archivo válido.");
            }
        };
        reader.readAsText(archivo);
    } else {
        // Simular restauración exitosa
        mostrarAlertaRestaurarExito();
    }
}

// Mostrar alerta de restauración exitosa
function mostrarAlertaRestaurarExito() {
    var alertHTML = '<div class="alerta-reporte-overlay" id="alertaRestaurarExito">' +
        '<div class="alerta-reporte-container">' +
        '<div class="alerta-reporte-header">Restaurar copia de seguridad</div>' +
        '<div class="alerta-reporte-body">' +
        '<div class="alerta-reporte-mensaje">La restauración de la información ha terminado satisfactoriamente</div>' +
        '</div>' +
        '<div class="alerta-reporte-footer">' +
        '<button class="btn-aceptar-reporte" onclick="cerrarAlertaRestaurarExito()">Aceptar</button>' +
        '</div>' +
        '</div>' +
        '</div>';
    document.body.insertAdjacentHTML('beforeend', alertHTML);
}

function cerrarAlertaRestaurarExito() {
    var alerta = document.getElementById('alertaRestaurarExito');
    if (alerta) alerta.remove();
}
// ========== FUNCIONES PARA VER PARÁMETROS ==========
var datosParametros = {
    16: { // BANCOS
        nombre: "BANCOS",
        valores: [
            { codigo: "51", descripcion: "AGROBANCO" },
            { codigo: "58", descripcion: "BANCO AZTECA DEL PERU" },
            { codigo: "54", descripcion: "BANCO FALABELLA PERU S.A." },
            { codigo: "53", descripcion: "BANCO GNB" },
            { codigo: "55", descripcion: "BANCO RIPLEY" },
            { codigo: "56", descripcion: "BANCO SANTANDER PERU S.A." },
            { codigo: "29", descripcion: "BANCOSUR" },
            { codigo: "39", descripcion: "BANEX" },
            { codigo: "02", descripcion: "BANCO DE CREDITO DEL PERU" },
            { codigo: "11", descripcion: "BBVA BANCO CONTINENTAL" },
            { codigo: "38", descripcion: "INTERBANK" },
            { codigo: "09", descripcion: "SCOTIABANK PERU" },
            { codigo: "18", descripcion: "BANCO DE LA NACION" },
            { codigo: "41", descripcion: "CITIBANK" },
            { codigo: "43", descripcion: "MIBANCO" }
        ]
    },
    8: { // ENTIDADES PRESTADORAS DE SALUD
        nombre: "ENTIDADES PRESTADORAS DE SALUD",
        valores: [
            { codigo: "01", descripcion: "RIMAC EPS" },
            { codigo: "02", descripcion: "PACIFICO EPS" },
            { codigo: "03", descripcion: "MAPFRE EPS" },
            { codigo: "04", descripcion: "SANITAS EPS" },
            { codigo: "05", descripcion: "LA POSITIVA EPS" }
        ]
    },
    5: { // REGIMEN DE ASEGURAMIENTO DE SALUD
        nombre: "REGIMEN DE ASEGURAMIENTO DE SALUD",
        valores: [
            { codigo: "00", descripcion: "ESSALUD REGULAR (Exclusivamente)" },
            { codigo: "01", descripcion: "ESSALUD REGULAR Y EPS/SERV. PROPIOS" },
            { codigo: "02", descripcion: "ESSALUD TRABAJADORES PESQUEROS" },
            { codigo: "03", descripcion: "ESSALUD TRAB. PESQUEROS Y EPS(SERV.PROP)" },
            { codigo: "04", descripcion: "ESSALUD AGRARIO/ACUÍCOLA" },
            { codigo: "05", descripcion: "ESSALUD PENSIONISTAS" },
            { codigo: "20", descripcion: "SANIDAD DE FFAA Y POLICIALES" },
            { codigo: "21", descripcion: "SIS – MICROEMPRESA" }
        ]
    },
    6: { // REGIMEN PENSIONARIO
        nombre: "REGIMEN PENSIONARIO",
        valores: [
            { codigo: "01", descripcion: "ONP - D.L. 19990" },
            { codigo: "02", descripcion: "ONP - D.L. 18846" },
            { codigo: "03", descripcion: "SPP HABITAT" },
            { codigo: "04", descripcion: "SPP INTEGRA" },
            { codigo: "05", descripcion: "SPP PRIMA" },
            { codigo: "06", descripcion: "SPP PROFUTURO" },
            { codigo: "10", descripcion: "PENSIONISTA - LEY 20530" },
            { codigo: "00", descripcion: "SIN REGIMEN PENSIONARIO" }
        ]
    },
    30: { // REMUNERACION MINIMA VITAL
        nombre: "REMUNERACION MINIMA VITAL",
        valores: [
            { codigo: "2024", descripcion: "S/ 1,025.00 (Desde 01/05/2024)" },
            { codigo: "2023", descripcion: "S/ 1,025.00 (Desde 01/05/2023)" },
            { codigo: "2022", descripcion: "S/ 1,025.00 (Desde 01/05/2022)" },
            { codigo: "2019", descripcion: "S/ 930.00 (Desde 01/04/2018)" }
        ]
    },
    11: { // SITUACION DEL TRABAJADOR O PENSIONISTA
        nombre: "SITUACION DEL TRABAJADOR O PENSIONISTA",
        valores: [
            { codigo: "0", descripcion: "ACTIVO O SUBSIDIADO" },
            { codigo: "1", descripcion: "CON LICENCIA SIN GOCE DE HABER" },
            { codigo: "2", descripcion: "BAJA" },
            { codigo: "3", descripcion: "SUSPENDIDO" }
        ]
    },
    7: { // TIPO DE SUSPENSION DE LA RELACION LABORAL
        nombre: "TIPO DE SUSPENSION DE LA RELACION LABORAL",
        valores: [
            { codigo: "01", descripcion: "LICENCIA SIN GOCE DE HABER" },
            { codigo: "02", descripcion: "DESCANSO VACACIONAL" },
            { codigo: "03", descripcion: "HUELGA" },
            { codigo: "04", descripcion: "CIERRE TEMPORAL" },
            { codigo: "05", descripcion: "SUSPENSION DISCIPLINARIA" },
            { codigo: "06", descripcion: "LICENCIA SINDICAL" },
            { codigo: "07", descripcion: "SUSPENSIÓN PERFECTA DE LABORES" }
        ]
    }
};

function seleccionarParametro(fila, codigo, nombre) {
    // Quitar selección anterior
    var filas = document.querySelectorAll("#tbodyParametros tr");
    filas.forEach(function(f) { f.classList.remove("selected"); });
    
    // Seleccionar nueva fila
    fila.classList.add("selected");
}

function verDetalleParametro(event, codigo, nombre) {
    event.stopPropagation();
    
    var container = document.getElementById("parametroSeleccionadoContainer");
    var nombreSpan = document.getElementById("nombreParametroSeleccionado");
    var tbody = document.getElementById("tbodyDetalleParametro");
    
    if (!container || !nombreSpan || !tbody) return;
    
    nombreSpan.textContent = nombre;
    
    var parametro = datosParametros[codigo];
    var html = "";
    
    if (parametro && parametro.valores) {
        parametro.valores.forEach(function(v) {
            html += '<tr><td class="text-center">' + v.codigo + '</td><td>' + v.descripcion + '</td></tr>';
        });
    } else {
        html = '<tr><td colspan="2" style="text-align:center;color:#999;">No hay datos disponibles</td></tr>';
    }
    
    tbody.innerHTML = html;
    container.style.display = "block";
}

// ========== FUNCIONES PARA IMPORTAR ARCHIVO ==========
function cargarVistaImportar() {
    var ruc = document.getElementById("importarRuc");
    var razon = document.getElementById("importarRazonSocial");
    
    if (ruc && datosEmpleador) ruc.textContent = datosEmpleador.ruc || "";
    if (razon && datosEmpleador) razon.textContent = datosEmpleador.razonSocial || "";
}

function examinarArchivoImportar() {
    var fileInput = document.getElementById("fileInputImportar");
    if (fileInput) fileInput.click();
}

function archivoImportarSeleccionado(input) {
    var inputTexto = document.getElementById("inputArchivoImportar");
    if (input.files && input.files[0] && inputTexto) {
        inputTexto.value = input.files[0].name;
    }
}

function importarArchivoPersonalizado() {
    var inputTexto = document.getElementById("inputArchivoImportar");
    if (!inputTexto || !inputTexto.value) {
        mostrarAlertaPlame("Debe seleccionar un archivo para importar");
        return;
    }
    
    // Simular importación
    mostrarAlertaExitoPlame("Archivo importado correctamente: " + inputTexto.value);
    inputTexto.value = "";
}

// ========== FUNCIONES PARA MANTENIMIENTO DE PERÍODO ==========
function cargarVistaMantenimientoPeriodo() {
    var ruc = document.getElementById("mantenimientoRuc");
    var razon = document.getElementById("mantenimientoRazonSocial");
    
    if (ruc && datosEmpleador) ruc.textContent = datosEmpleador.ruc || "";
    if (razon && datosEmpleador) razon.textContent = datosEmpleador.razonSocial || "";
    
    generarTablaPeriodos();
}

function generarTablaPeriodos() {
    var tbody = document.getElementById("tbodyPeriodos");
    if (!tbody) return;
    
    // Generar períodos desde 2020 hasta 2026
    var periodos = [];
    for (var anio = 2026; anio >= 2020; anio--) {
        for (var mes = 12; mes >= 1; mes--) {
            var mesStr = String(mes).padStart(2, '0');
            var periodoStr = mesStr + '/' + anio;
            var fechaInicio = '01/' + mesStr + '/' + anio;
            
            // Calcular fecha fin y días del mes
            var ultimoDia = new Date(anio, mes, 0).getDate();
            var fechaFin = ultimoDia + '/' + mesStr + '/' + anio;
            
            periodos.push({
                periodo: periodoStr,
                fechaInicio: fechaInicio,
                fechaFin: fechaFin,
                dias: ultimoDia
            });
            
            // Limitar a 50 períodos para no sobrecargar
            if (periodos.length >= 50) break;
        }
        if (periodos.length >= 50) break;
    }
    
    var html = "";
    periodos.forEach(function(p) {
        html += '<tr>' +
            '<td>' + p.periodo + '</td>' +
            '<td>' + p.fechaInicio + '</td>' +
            '<td>' + p.fechaFin + '</td>' +
            '<td>' + p.dias + '</td>' +
            '<td><button class="btn-modificar-periodo" onclick="modificarPeriodo(\'' + p.periodo + '\')">📝</button></td>' +
            '</tr>';
    });
    
    tbody.innerHTML = html;
}

function modificarPeriodo(periodo) {
    mostrarAlertaPlame("Modificar período: " + periodo + "\n\nEsta función permite editar los días del período.");
}

function nuevoPeriodo() {
    mostrarAlertaPlame("Crear nuevo período\n\nEsta función permite agregar un nuevo período de trabajo.");
}

// ========== FUNCIONES PARA CAMBIAR CONTRASEÑA ==========
function cambiarContrasena() {
    var claveAntigua = document.getElementById("claveAntigua");
    var claveNueva = document.getElementById("claveNueva");
    var claveConfirmar = document.getElementById("claveConfirmar");
    
    if (!claveAntigua || !claveNueva || !claveConfirmar) return;
    
    if (!claveAntigua.value) {
        mostrarAlertaPlame("Debe ingresar la contraseña antigua");
        return;
    }
    
    if (!claveNueva.value) {
        mostrarAlertaPlame("Debe ingresar la nueva contraseña");
        return;
    }
    
    if (claveNueva.value !== claveConfirmar.value) {
        mostrarAlertaPlame("Las contraseñas no coinciden");
        return;
    }
    
    if (claveNueva.value.length < 6) {
        mostrarAlertaPlame("La contraseña debe tener al menos 6 caracteres");
        return;
    }
    
    // Simular cambio de contraseña
    mostrarAlertaExitoPlame("Contraseña cambiada correctamente");
    
    // Limpiar campos
    claveAntigua.value = "";
    claveNueva.value = "";
    claveConfirmar.value = "";
}