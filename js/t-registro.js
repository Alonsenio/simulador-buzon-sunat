/**
 * T-REGISTRO - JavaScript
 * Módulo de Registro de Trabajadores, Pensionistas y Otros Prestadores de Servicios
 * Simulador SUNAT - Uso Académico
 */

// ========== DATOS DE TRABAJADORES ==========
let trabajadoresRegistrados = [];

// Obtener RUC actual del empleador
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

// Función para cargar datos del Storage al iniciar
function cargarTrabajadoresStorage() {
    var ruc = obtenerRucActual();
    var claveStorage = 'trabajadores_tregistro_' + ruc;
    
    const datosGuardados = localStorage.getItem(claveStorage);
    if (datosGuardados) {
        try {
            const trabajadoresGuardados = JSON.parse(datosGuardados);
            // Agregar trabajadores guardados que no existan ya en la lista
            trabajadoresGuardados.forEach(t => {
                if (!trabajadoresRegistrados.find(tr => tr.numDoc === t.numDoc)) {
                    trabajadoresRegistrados.push(t);
                }
            });
            console.log("✅ Datos cargados del localStorage para RUC " + ruc + ":", trabajadoresGuardados.length, "trabajadores");
        } catch (e) {
            console.error("Error al cargar datos del localStorage:", e);
        }
    } else {
        // Intentar migrar datos antiguos sin RUC
        const datosAntiguos = localStorage.getItem('trabajadores_tregistro_v2');
        if (datosAntiguos) {
            try {
                const trabajadoresAntiguos = JSON.parse(datosAntiguos);
                trabajadoresAntiguos.forEach(t => {
                    if (!trabajadoresRegistrados.find(tr => tr.numDoc === t.numDoc)) {
                        trabajadoresRegistrados.push(t);
                    }
                });
                // Guardar en el nuevo formato
                guardarTrabajadoresStorage();
                console.log("✅ Datos migrados al nuevo formato con RUC");
            } catch(e) {}
        } else {
            console.log("ℹ️ No hay datos guardados en localStorage para RUC " + ruc);
        }
    }
    // Actualizar tabla si existe
    if (typeof cargarTablaTrabajadores === 'function') {
        cargarTablaTrabajadores();
    }
}

// Función para guardar en Storage
function guardarTrabajadoresStorage() {
    var ruc = obtenerRucActual();
    var claveStorage = 'trabajadores_tregistro_' + ruc;
    
    try {
        localStorage.setItem(claveStorage, JSON.stringify(trabajadoresRegistrados));
        console.log("✅ Datos guardados en localStorage para RUC " + ruc + ":", trabajadoresRegistrados.length, "trabajadores");
    } catch (e) {
        console.error("Error al guardar en localStorage:", e);
    }
}

// Datos de persona buscada
let personaEncontrada = null;
let modoEdicion = false;
let trabajadorEditando = null;

// ========== BASE DE DATOS DE PERSONAS FICTICIAS (SIMULACIÓN RENIEC) ==========
const PERSONAS_FICTICIAS = [
    {
        numDoc: '02394932',
        fechaNac: '15/03/1990',
        apellidoPaterno: 'GUTIERREZ',
        apellidoMaterno: 'SANCHEZ',
        nombres: 'ROBERTO CARLOS',
        sexo: 'MASCULINO',
        estadoCivil: 'SOLTERO',
        paisEmisor: 'PERÚ',
        direccion: 'JR. CUSCO 456 - LIMA'
    },
    {
        numDoc: '03847261',
        fechaNac: '22/07/1992',
        apellidoPaterno: 'FERNANDEZ',
        apellidoMaterno: 'TORRES',
        nombres: 'MARIA ISABEL',
        sexo: 'FEMENINO',
        estadoCivil: 'SOLTERO',
        paisEmisor: 'PERÚ',
        direccion: 'AV. BRASIL 789 - LIMA'
    },
    {
        numDoc: '46992400',
        fechaNac: '08/03/1991',
        apellidoPaterno: 'LOPEZ',
        apellidoMaterno: 'ALBURQUEQUE',
        nombres: 'PATRICIA GRACIELA',
        sexo: 'FEMENINO',
        estadoCivil: 'SOLTERO',
        estadoCivil: 'SOLTERO',
        paisEmisor: 'PERÚ',
        direccion: 'AV. ABANCAY 123 - LIMA'
    },
    {
        numDoc: '71234567',
        fechaNac: '15/04/1995',
        apellidoPaterno: 'RAMIREZ',
        apellidoMaterno: 'CASTRO',
        nombres: 'ANDREA MARIA',
        sexo: 'FEMENINO',
        estadoCivil: 'SOLTERO',
        paisEmisor: 'PERÚ',
        direccion: 'AV. ABANCAY 123 - LIMA'
    },
    {
        numDoc: '72345678',
        fechaNac: '22/07/1988',
        apellidoPaterno: 'MENDOZA',
        apellidoMaterno: 'RUIZ',
        nombres: 'JORGE LUIS',
        sexo: 'MASCULINO',
        estadoCivil: 'CASADO',
        paisEmisor: 'PERÚ',
        direccion: 'AV. ABANCAY 123 - LIMA'
    },
    {
        numDoc: '73456789',
        fechaNac: '10/11/1992',
        apellidoPaterno: 'QUISPE',
        apellidoMaterno: 'HUAMAN',
        nombres: 'ROSA ELENA',
        sexo: 'FEMENINO',
        estadoCivil: 'SOLTERO',
        paisEmisor: 'PERÚ'
    },
    {
        numDoc: '74567890',
        fechaNac: '03/06/1985',
        apellidoPaterno: 'VARGAS',
        apellidoMaterno: 'MORA',
        nombres: 'CARLOS MIGUEL',
        sexo: 'MASCULINO',
        estadoCivil: 'CASADO',
        paisEmisor: 'PERÚ'
    },
    {
        numDoc: '75678901',
        fechaNac: '28/09/1990',
        apellidoPaterno: 'SALAZAR',
        apellidoMaterno: 'PINO',
        nombres: 'ANA LUCIA',
        sexo: 'FEMENINO',
        estadoCivil: 'SOLTERO',
        paisEmisor: 'PERÚ'
    }
];


// ========== UBIGEO PERU ==========
const UBIGEO_PERU = {
    "AMAZONAS": {
        "CHACHAPOYAS": ["CHACHAPOYAS", "ASUNCION", "BALSAS", "CHETO", "CHILIQUIN"],
        "BAGUA": ["BAGUA", "ARAMANGO", "COPALLIN", "EL PARCO", "IMAZA"],
        "BONGARA": ["JUMBILLA", "CHISQUILLA", "CHURUJA", "COROSHA"],
        "CONDORCANQUI": ["NIEVA", "EL CENEPA", "RIO SANTIAGO"],
        "LUYA": ["LAMUD", "CAMPORREDONDO", "COCABAMBA"],
        "RODRIGUEZ DE MENDOZA": ["SAN NICOLAS", "CHIRIMOTO", "COCHAMAL"],
        "UTCUBAMBA": ["BAGUA GRANDE", "CAJARURO", "CUMBA", "EL MILAGRO", "JAMALCA"]
    },
    "ANCASH": {
        "HUARAZ": ["HUARAZ", "COCHABAMBA", "COLCABAMBA", "HUANCHAY", "INDEPENDENCIA"],
        "AIJA": ["AIJA", "CORIS", "HUACLLAN", "LA MERCED", "SUCCHA"],
        "BOLOGNESI": ["CHIQUIAN", "ABELARDO PARDO LEZAMETA", "ANTONIO RAYMONDI"],
        "CARHUAZ": ["CARHUAZ", "ACOPAMPA", "AMASHCA", "ANTA", "ATAQUERO"],
        "SANTA": ["CHIMBOTE", "CACERES DEL PERU", "COISHCO", "MACATE", "MORO", "NEPEÑA", "NUEVO CHIMBOTE", "SAMANCO", "SANTA"],
        "YUNGAY": ["YUNGAY", "CASCAPARA", "MANCOS", "MATACOTO", "QUILLO", "RANRAHIRCA", "SHUPLUY", "YANAMA"]
    },
    "APURIMAC": {
        "ABANCAY": ["ABANCAY", "CHACOCHE", "CIRCA", "CURAHUASI", "HUANIPACA"],
        "ANDAHUAYLAS": ["ANDAHUAYLAS", "ANDARAPA", "CHIARA", "HUANCARAMA", "HUANCARAY"],
        "ANTABAMBA": ["ANTABAMBA", "EL ORO", "HUAQUIRCA", "JUAN ESPINOZA MEDRANO"],
        "AYMARAES": ["CHALHUANCA", "CAPAYA", "CARAYBAMBA", "CHAPIMARCA"],
        "COTABAMBAS": ["TAMBOBAMBA", "COTABAMBAS", "COYLLURQUI", "HAQUIRA", "MARA"],
        "CHINCHEROS": ["CHINCHEROS", "ANCO HUALLO", "COCHARCAS", "HUACCANA"],
        "GRAU": ["CHUQUIBAMBILLA", "CURPAHUASI", "GAMARRA", "HUAYLLATI"]
    },
    "AREQUIPA": {
        "AREQUIPA": ["AREQUIPA", "ALTO SELVA ALEGRE", "CAYMA", "CERRO COLORADO", "CHARACATO", "CHIGUATA", "JACOBO HUNTER", "JOSE LUIS BUSTAMANTE Y RIVERO", "LA JOYA", "MARIANO MELGAR", "MIRAFLORES", "MOLLEBAYA", "PAUCARPATA", "POCSI", "POLOBAYA", "QUEQUEÑA", "SABANDIA", "SACHACA", "SAN JUAN DE SIGUAS", "SAN JUAN DE TARUCANI", "SANTA ISABEL DE SIGUAS", "SANTA RITA DE SIGUAS", "SOCABAYA", "TIABAYA", "UCHUMAYO", "VITOR", "YANAHUARA", "YARABAMBA", "YURA"],
        "CAMANA": ["CAMANA", "JOSE MARIA QUIMPER", "MARIANO NICOLAS VALCARCEL", "MARISCAL CACERES", "NICOLAS DE PIEROLA", "OCOÑA", "QUILCA", "SAMUEL PASTOR"],
        "CARAVELI": ["CARAVELI", "ACARI", "ATICO", "ATIQUIPA", "BELLA UNION"],
        "CASTILLA": ["APLAO", "ANDAGUA", "AYO", "CHACHAS", "CHILCAYMARCA"],
        "CAYLLOMA": ["CHIVAY", "ACHOMA", "CABANACONDE", "CALLALLI", "CAYLLOMA"],
        "CONDESUYOS": ["CHUQUIBAMBA", "ANDARAY", "CAYARANI", "CHICHAS"],
        "ISLAY": ["MOLLENDO", "COCACHACRA", "DEAN VALDIVIA", "ISLAY", "MEJIA", "PUNTA DE BOMBON"],
        "LA UNION": ["COTAHUASI", "ALCA", "CHARCANA", "HUAYNACOTAS"]
    },
    "AYACUCHO": {
        "HUAMANGA": ["AYACUCHO", "ACOCRO", "ACOS VINCHOS", "CARMEN ALTO", "CHIARA", "JESUS NAZARENO", "OCROS", "PACAYCASA", "QUINUA", "SAN JOSE DE TICLLAS", "SAN JUAN BAUTISTA", "SANTIAGO DE PISCHA", "SOCOS", "TAMBILLO", "VINCHOS"],
        "CANGALLO": ["CANGALLO", "CHUSCHI", "LOS MOROCHUCOS", "MARIA PARADO DE BELLIDO"],
        "HUANCA SANCOS": ["SANCOS", "CARAPO", "SACSAMARCA", "SANTIAGO DE LUCANAMARCA"],
        "HUANTA": ["HUANTA", "AYAHUANCO", "HUAMANGUILLA", "IGUAIN", "LURICOCHA"],
        "LA MAR": ["SAN MIGUEL", "ANCO", "AYNA", "CHILCAS", "CHUNGUI"],
        "LUCANAS": ["PUQUIO", "AUCARA", "CABANA", "CARMEN SALCEDO"],
        "PARINACOCHAS": ["CORACORA", "CHUMPI", "CORONEL CASTAÑEDA"],
        "PAUCAR DEL SARA SARA": ["PAUSA", "COLTA", "CORCULLA", "LAMPA"],
        "SUCRE": ["QUEROBAMBA", "BELEN", "CHALCOS", "CHILCAYOC"],
        "VICTOR FAJARDO": ["HUANCAPI", "ALCAMENCA", "APONGO", "ASQUIPATA"],
        "VILCAS HUAMAN": ["VILCAS HUAMAN", "ACCOMARCA", "CARHUANCA", "CONCEPCION"]
    },
    "CAJAMARCA": {
        "CAJAMARCA": ["CAJAMARCA", "ASUNCION", "CHETILLA", "COSPAN", "ENCAÑADA", "JESUS", "LLACANORA", "LOS BAÑOS DEL INCA", "MAGDALENA", "MATARA", "NAMORA", "SAN JUAN"],
        "CAJABAMBA": ["CAJABAMBA", "CACHACHI", "CONDEBAMBA", "SITACOCHA"],
        "CELENDIN": ["CELENDIN", "CHUMUCH", "CORTEGANA", "HUASMIN"],
        "CHOTA": ["CHOTA", "ANGUIA", "CHADIN", "CHIGUIRIP", "CHIMBAN"],
        "CONTUMAZA": ["CONTUMAZA", "CHILETE", "CUPISNIQUE", "GUZMANGO"],
        "CUTERVO": ["CUTERVO", "CALLAYUC", "CHOROS", "CUJILLO"],
        "HUALGAYOC": ["BAMBAMARCA", "CHUGUR", "HUALGAYOC"],
        "JAEN": ["JAEN", "BELLAVISTA", "CHONTALI", "COLASAY", "HUABAL"],
        "SAN IGNACIO": ["SAN IGNACIO", "CHIRINOS", "HUARANGO", "LA COIPA"],
        "SAN MARCOS": ["PEDRO GALVEZ", "CHANCAY", "EDUARDO VILLANUEVA"],
        "SAN MIGUEL": ["SAN MIGUEL", "BOLIVAR", "CALQUIS", "CATILLUC"],
        "SAN PABLO": ["SAN PABLO", "SAN BERNARDINO", "SAN LUIS", "TUMBADEN"],
        "SANTA CRUZ": ["SANTA CRUZ", "ANDABAMBA", "CATACHE", "CHANCAYBAÑOS"]
    },
    "CALLAO": {
        "CALLAO": ["CALLAO", "BELLAVISTA", "CARMEN DE LA LEGUA REYNOSO", "LA PERLA", "LA PUNTA", "MI PERU", "VENTANILLA"]
    },
    "CUSCO": {
        "CUSCO": ["CUSCO", "CCORCA", "POROY", "SAN JERONIMO", "SAN SEBASTIAN", "SANTIAGO", "SAYLLA", "WANCHAQ"],
        "ACOMAYO": ["ACOMAYO", "ACOPIA", "ACOS", "MOSOC LLACTA"],
        "ANTA": ["ANTA", "ANCAHUASI", "CACHIMAYO", "CHINCHAYPUJIO"],
        "CALCA": ["CALCA", "COYA", "LAMAY", "LARES", "PISAC"],
        "CANAS": ["YANAOCA", "CHECCA", "KUNTURKANKI", "LANGUI"],
        "CANCHIS": ["SICUANI", "CHECACUPE", "COMBAPATA", "MARANGANI"],
        "CHUMBIVILCAS": ["SANTO TOMAS", "CAPACMARCA", "CHAMACA", "COLQUEMARCA"],
        "ESPINAR": ["ESPINAR", "CONDOROMA", "COPORAQUE", "OCORURO"],
        "LA CONVENCION": ["QUILLABAMBA", "ECHARATE", "HUAYOPATA", "KIMBIRI"],
        "PARURO": ["PARURO", "ACCHA", "CCAPI", "COLCHA"],
        "PAUCARTAMBO": ["PAUCARTAMBO", "CAICAY", "CHALLABAMBA", "COLQUEPATA"],
        "QUISPICANCHI": ["URCOS", "ANDAHUAYLILLAS", "CAMANTI", "CCARHUAYO"],
        "URUBAMBA": ["URUBAMBA", "CHINCHERO", "HUAYLLABAMBA", "MACHUPICCHU", "MARAS", "OLLANTAYTAMBO", "YUCAY"]
    },
    "HUANCAVELICA": {
        "HUANCAVELICA": ["HUANCAVELICA", "ACOBAMBILLA", "ACORIA", "CONAYCA"],
        "ACOBAMBA": ["ACOBAMBA", "ANDABAMBA", "ANTA", "CAJA"],
        "ANGARAES": ["LIRCAY", "ANCHONGA", "CALLANMARCA", "CCOCHACCASA"],
        "CASTROVIRREYNA": ["CASTROVIRREYNA", "ARMA", "AURAHUA", "CAPILLAS"],
        "CHURCAMPA": ["CHURCAMPA", "ANCO", "CHINCHIHUASI", "EL CARMEN"],
        "HUAYTARA": ["HUAYTARA", "AYAVI", "CORDOVA", "HUAYACUNDO ARMA"],
        "TAYACAJA": ["PAMPAS", "ACOSTAMBO", "ACRAQUIA", "AHUAYCHA"]
    },
    "HUANUCO": {
        "HUANUCO": ["HUANUCO", "AMARILIS", "CHINCHAO", "CHURUBAMBA", "MARGOS", "PILLCO MARCA", "QUISQUI", "SAN FRANCISCO DE CAYRAN", "SAN PEDRO DE CHAULAN", "SANTA MARIA DEL VALLE", "YARUMAYO"],
        "AMBO": ["AMBO", "CAYNA", "COLPAS", "CONCHAMARCA"],
        "DOS DE MAYO": ["LA UNION", "CHUQUIS", "MARIAS", "PACHAS"],
        "HUACAYBAMBA": ["HUACAYBAMBA", "CANCHABAMBA", "COCHABAMBA", "PINRA"],
        "HUAMALIES": ["LLATA", "ARANCAY", "CHAVIN DE PARIARCA"],
        "LEONCIO PRADO": ["RUPA-RUPA", "DANIEL ALOMIA ROBLES", "HERMILIO VALDIZAN"],
        "MARAÑON": ["HUACRACHUCO", "CHOLON", "SAN BUENAVENTURA"],
        "PACHITEA": ["PANAO", "CHAGLLA", "MOLINO", "UMARI"],
        "PUERTO INCA": ["PUERTO INCA", "CODO DEL POZUZO", "HONORIA"],
        "LAURICOCHA": ["JESUS", "BAÑOS", "JIVIA", "QUEROPALCA"],
        "YAROWILCA": ["CHAVINILLO", "CAHUAC", "CHACABAMBA", "APARICIO POMARES"]
    },
    "ICA": {
        "ICA": ["ICA", "LA TINGUIÑA", "LOS AQUIJES", "OCUCAJE", "PACHACUTEC", "PARCONA", "PUEBLO NUEVO", "SALAS", "SAN JOSE DE LOS MOLINOS", "SAN JUAN BAUTISTA", "SANTIAGO", "SUBTANJALLA", "TATE", "YAUCA DEL ROSARIO"],
        "CHINCHA": ["CHINCHA ALTA", "ALTO LARAN", "CHAVIN", "CHINCHA BAJA", "EL CARMEN", "GROCIO PRADO", "PUEBLO NUEVO", "SAN JUAN DE YANAC", "SAN PEDRO DE HUACARPANA", "SUNAMPE", "TAMBO DE MORA"],
        "NAZCA": ["NAZCA", "CHANGUILLO", "EL INGENIO", "MARCONA", "VISTA ALEGRE"],
        "PALPA": ["PALPA", "LLIPATA", "RIO GRANDE", "SANTA CRUZ", "TIBILLO"],
        "PISCO": ["PISCO", "HUANCANO", "HUMAY", "INDEPENDENCIA", "PARACAS", "SAN ANDRES", "SAN CLEMENTE", "TUPAC AMARU INCA"]
    },
    "JUNIN": {
        "HUANCAYO": ["HUANCAYO", "CARHUACALLANGA", "CHACAPAMPA", "CHICCHE", "CHILCA", "CHONGOS ALTO", "CHUPURO", "COLCA", "CULLHUAS", "EL TAMBO", "HUACRAPUQUIO", "HUALHUAS", "HUANCAN", "HUASICANCHA", "HUAYUCACHI", "INGENIO", "PARIAHUANCA", "PILCOMAYO", "PUCARA", "QUICHUAY", "QUILCAS", "SAN AGUSTIN", "SAN JERONIMO DE TUNAN", "SAÑO", "SAPALLANGA", "SICAYA", "SANTO DOMINGO DE ACOBAMBA", "VIQUES"],
        "CHANCHAMAYO": ["CHANCHAMAYO", "PERENE", "PICHANAQUI", "SAN LUIS DE SHUARO", "SAN RAMON", "VITOC"],
        "CHUPACA": ["CHUPACA", "AHUAC", "CHONGOS BAJO", "HUACHAC", "HUAMANCACA CHICO", "SAN JUAN DE ISCOS", "SAN JUAN DE JARPA", "TRES DE DICIEMBRE", "YANACANCHA"],
        "CONCEPCION": ["CONCEPCION", "ACO", "ANDAMARCA", "CHAMBARA", "COCHAS", "COMAS", "HEROINAS TOLEDO", "MANZANARES", "MARISCAL CASTILLA", "MATAHUASI", "MITO", "NUEVE DE JULIO", "ORCOTUNA", "SAN JOSE DE QUERO", "SANTA ROSA DE OCOPA"],
        "JAUJA": ["JAUJA", "ACOLLA", "APATA", "ATAURA", "CANCHAYLLO", "CURICACA", "EL MANTARO", "HUAMALI", "HUARIPAMPA", "HUERTAS", "JANJAILLO", "JULCAN", "LEONOR ORDOÑEZ", "LLOCLLAPAMPA", "MARCO", "MASMA", "MASMA CHICCHE", "MOLINOS", "MONOBAMBA", "MUQUI", "MUQUIYAUYO", "PACA", "PACCHA", "PANCAN", "PARCO", "POMACANCHA", "RICRAN", "SAN LORENZO", "SAN PEDRO DE CHUNAN", "SAUSA", "SINCOS", "TUNAN MARCA", "YAULI", "YAUYOS"],
        "JUNIN": ["JUNIN", "CARHUAMAYO", "ONDORES", "ULCUMAYO"],
        "SATIPO": ["SATIPO", "COVIRIALI", "LLAYLLA", "MAZAMARI", "PAMPA HERMOSA", "PANGOA", "RIO NEGRO", "RIO TAMBO"],
        "TARMA": ["TARMA", "ACOBAMBA", "HUARICOLCA", "HUASAHUASI", "LA UNION", "PALCA", "PALCAMAYO", "SAN PEDRO DE CAJAS", "TAPO"],
        "YAULI": ["LA OROYA", "CHACAPALPA", "HUAY-HUAY", "MARCAPOMACOCHA", "MOROCOCHA", "PACCHA", "SANTA BARBARA DE CARHUACAYAN", "SANTA ROSA DE SACCO", "SUITUCANCHA", "YAULI"]
    },
    "LA LIBERTAD": {
        "TRUJILLO": ["TRUJILLO", "EL PORVENIR", "FLORENCIA DE MORA", "HUANCHACO", "LA ESPERANZA", "LAREDO", "MOCHE", "POROTO", "SALAVERRY", "SIMBAL", "VICTOR LARCO HERRERA"],
        "ASCOPE": ["ASCOPE", "CHICAMA", "CHOCOPE", "MAGDALENA DE CAO", "PAIJAN", "RAZURI", "SANTIAGO DE CAO", "CASA GRANDE"],
        "BOLIVAR": ["BOLIVAR", "BAMBAMARCA", "CONDORMARCA", "LONGOTEA"],
        "CHEPEN": ["CHEPEN", "PACANGA", "PUEBLO NUEVO"],
        "JULCAN": ["JULCAN", "CALAMARCA", "CARABAMBA", "HUASO"],
        "OTUZCO": ["OTUZCO", "AGALLPAMPA", "CHARAT", "HUARANCHAL"],
        "PACASMAYO": ["SAN PEDRO DE LLOC", "GUADALUPE", "JEQUETEPEQUE", "PACASMAYO", "SAN JOSE"],
        "PATAZ": ["TAYABAMBA", "BULDIBUYO", "CHILLIA", "HUANCASPATA"],
        "SANCHEZ CARRION": ["HUAMACHUCO", "CHUGAY", "COCHORCO", "CURGOS"],
        "SANTIAGO DE CHUCO": ["SANTIAGO DE CHUCO", "ANGASMARCA", "CACHICADAN"],
        "GRAN CHIMU": ["CASCAS", "LUCMA", "MARMOT", "SAYAPULLO"],
        "VIRU": ["VIRU", "CHAO", "GUADALUPITO"]
    },
    "LAMBAYEQUE": {
        "CHICLAYO": ["CHICLAYO", "CHONGOYAPE", "ETEN", "ETEN PUERTO", "JOSE LEONARDO ORTIZ", "LA VICTORIA", "LAGUNAS", "MONSEFU", "NUEVA ARICA", "OYOTUN", "PICSI", "PIMENTEL", "REQUE", "SANTA ROSA", "SAÑA", "CAYALTI", "PATAPO", "POMALCA", "PUCALA", "TUMAN"],
        "FERREÑAFE": ["FERREÑAFE", "CAÑARIS", "INCAHUASI", "MANUEL ANTONIO MESONES MURO", "PITIPO", "PUEBLO NUEVO"],
        "LAMBAYEQUE": ["LAMBAYEQUE", "CHOCHOPE", "ILLIMO", "JAYANCA", "MOCHUMI", "MORROPE", "MOTUPE", "OLMOS", "PACORA", "SALAS", "SAN JOSE", "TUCUME"]
    },
    "LIMA": {
        "LIMA": ["LIMA", "ANCON", "ATE", "BARRANCO", "BREÑA", "CARABAYLLO", "CHACLACAYO", "CHORRILLOS", "CIENEGUILLA", "COMAS", "EL AGUSTINO", "INDEPENDENCIA", "JESUS MARIA", "LA MOLINA", "LA VICTORIA", "LINCE", "LOS OLIVOS", "LURIGANCHO", "LURIN", "MAGDALENA DEL MAR", "MIRAFLORES", "PACHACAMAC", "PUCUSANA", "PUEBLO LIBRE", "PUENTE PIEDRA", "PUNTA HERMOSA", "PUNTA NEGRA", "RIMAC", "SAN BARTOLO", "SAN BORJA", "SAN ISIDRO", "SAN JUAN DE LURIGANCHO", "SAN JUAN DE MIRAFLORES", "SAN LUIS", "SAN MARTIN DE PORRES", "SAN MIGUEL", "SANTA ANITA", "SANTA MARIA DEL MAR", "SANTA ROSA", "SANTIAGO DE SURCO", "SURQUILLO", "VILLA EL SALVADOR", "VILLA MARIA DEL TRIUNFO"],
        "BARRANCA": ["BARRANCA", "PARAMONGA", "PATIVILCA", "SUPE", "SUPE PUERTO"],
        "CAJATAMBO": ["CAJATAMBO", "COPA", "GORGOR", "HUANCAPON", "MANAS"],
        "CANTA": ["CANTA", "ARAHUAY", "HUAMANTANGA", "HUAROS", "LACHAQUI"],
        "CAÑETE": ["SAN VICENTE DE CAÑETE", "ASIA", "CALANGO", "CERRO AZUL", "CHILCA", "COAYLLO", "IMPERIAL", "LUNAHUANA", "MALA", "NUEVO IMPERIAL", "PACARAN", "QUILMANA", "SAN ANTONIO", "SAN LUIS", "SANTA CRUZ DE FLORES", "ZUÑIGA"],
        "HUARAL": ["HUARAL", "ATAVILLOS ALTO", "ATAVILLOS BAJO", "AUCALLAMA", "CHANCAY", "IHUARI", "LAMPIAN", "PACARAOS", "SAN MIGUEL DE ACOS", "SANTA CRUZ DE ANDAMARCA", "SUMBILCA", "VEINTISIETE DE NOVIEMBRE"],
        "HUAROCHIRI": ["MATUCANA", "ANTIOQUIA", "CALLAHUANCA", "CARAMPOMA", "CHICLA"],
        "HUAURA": ["HUACHO", "AMBAR", "CALETA DE CARQUIN", "CHECRAS", "HUALMAY", "HUAURA", "LEONCIO PRADO", "PACCHO", "SANTA LEONOR", "SANTA MARIA", "SAYAN", "VEGUETA"],
        "OYON": ["OYON", "ANDAJES", "CAUJUL", "COCHAMARCA", "NAVAN", "PACHANGARA"],
        "YAUYOS": ["YAUYOS", "ALIS", "ALLAUCA", "AYAUCA", "AZANGARO", "CACRA", "CARANIA", "CATAHUASI", "CHOCOS", "COCHAS", "COLONIA", "HONGOS", "HUAMPARA", "HUANCAYA", "HUANGASCAR", "HUANTAN", "HUAÑEC", "LARAOS", "LINCHA", "MADEAN", "MIRAFLORES", "OMAS", "PUTINZA", "QUINCHES", "QUINOCAY", "SAN JOAQUIN", "SAN PEDRO DE PILAS", "TANTA", "TAURIPAMPA", "TOMAS", "TUPE", "VIÑAC", "VITIS"]
    },
    "LORETO": {
        "MAYNAS": ["IQUITOS", "ALTO NANAY", "FERNANDO LORES", "INDIANA", "LAS AMAZONAS", "MAZAN", "NAPO", "PUNCHANA", "PUTUMAYO", "TORRES CAUSANA", "BELEN", "SAN JUAN BAUTISTA"],
        "ALTO AMAZONAS": ["YURIMAGUAS", "BALSAPUERTO", "JEBEROS", "LAGUNAS", "SANTA CRUZ", "TENIENTE CESAR LOPEZ ROJAS"],
        "LORETO": ["NAUTA", "PARINARI", "TIGRE", "TROMPETEROS", "URARINAS"],
        "MARISCAL RAMON CASTILLA": ["RAMON CASTILLA", "PEBAS", "YAVARI", "SAN PABLO"],
        "REQUENA": ["REQUENA", "ALTO TAPICHE", "CAPELO", "EMILIO SAN MARTIN"],
        "UCAYALI": ["CONTAMANA", "INAHUAYA", "PADRE MARQUEZ", "PAMPA HERMOSA"],
        "DATEM DEL MARAÑON": ["BARRANCA", "CAHUAPANAS", "MANSERICHE", "MORONA"],
        "PUTUMAYO": ["PUTUMAYO", "ROSA PANDURO", "TENIENTE MANUEL CLAVERO", "YAGUAS"]
    },
    "MADRE DE DIOS": {
        "TAMBOPATA": ["TAMBOPATA", "INAMBARI", "LAS PIEDRAS", "LABERINTO"],
        "MANU": ["MANU", "FITZCARRALD", "MADRE DE DIOS", "HUEPETUHE"],
        "TAHUAMANU": ["IÑAPARI", "IBERIA", "TAHUAMANU"]
    },
    "MOQUEGUA": {
        "MARISCAL NIETO": ["MOQUEGUA", "CARUMAS", "CUCHUMBAYA", "SAMEGUA", "SAN CRISTOBAL", "TORATA"],
        "GENERAL SANCHEZ CERRO": ["OMATE", "CHOJATA", "COALAQUE", "ICHUÑA", "LA CAPILLA", "LLOQUE", "MATALAQUE", "PUQUINA", "QUINISTAQUILLAS", "UBINAS", "YUNGA"],
        "ILO": ["ILO", "EL ALGARROBAL", "PACOCHA"]
    },
    "PASCO": {
        "PASCO": ["CHAUPIMARCA", "HUACHON", "HUARIACA", "HUAYLLAY", "NINACACA", "PALLANCHACRA", "PAUCARTAMBO", "SAN FCO DE ASIS DE YARUSYACAN", "SIMON BOLIVAR", "TICLACAYAN", "TINYAHUARCO", "VICCO", "YANACANCHA"],
        "DANIEL ALCIDES CARRION": ["YANAHUANCA", "CHACAYAN", "GOYLLARISQUIZGA", "PAUCAR", "SAN PEDRO DE PILLAO", "SANTA ANA DE TUSI", "TAPUC", "VILCABAMBA"],
        "OXAPAMPA": ["OXAPAMPA", "CHONTABAMBA", "HUANCABAMBA", "PALCAZU", "POZUZO", "PUERTO BERMUDEZ", "VILLA RICA"]
    },
    "PIURA": {
        "PIURA": ["PIURA", "CASTILLA", "CATACAOS", "CURA MORI", "EL TALLAN", "LA ARENA", "LA UNION", "LAS LOMAS", "TAMBO GRANDE", "VEINTISEIS DE OCTUBRE"],
        "AYABACA": ["AYABACA", "FRIAS", "JILILI", "LAGUNAS", "MONTERO"],
        "HUANCABAMBA": ["HUANCABAMBA", "CANCHAQUE", "EL CARMEN DE LA FRONTERA"],
        "MORROPON": ["CHULUCANAS", "BUENOS AIRES", "CHALACO", "LA MATANZA"],
        "PAITA": ["PAITA", "AMOTAPE", "ARENAL", "COLAN", "LA HUACA"],
        "SULLANA": ["SULLANA", "BELLAVISTA", "IGNACIO ESCUDERO", "LANCONES"],
        "TALARA": ["PARIÑAS", "EL ALTO", "LA BREA", "LOBITOS", "LOS ORGANOS", "MANCORA"],
        "SECHURA": ["SECHURA", "BELLAVISTA DE LA UNION", "BERNAL", "CRISTO NOS VALGA"]
    },
    "PUNO": {
        "PUNO": ["PUNO", "ACORA", "AMANTANI", "ATUNCOLLA", "CAPACHICA", "CHUCUITO", "COATA", "HUATA", "MAÑAZO", "PAUCARCOLLA", "PICHACANI", "PLATERIA", "SAN ANTONIO", "TIQUILLACA", "VILQUE"],
        "AZANGARO": ["AZANGARO", "ACHAYA", "ARAPA", "ASILLO", "CAMINACA"],
        "CARABAYA": ["MACUSANI", "AJOYANI", "AYAPATA", "COASA", "CORANI"],
        "CHUCUITO": ["JULI", "DESAGUADERO", "HUACULLANI", "KELLUYO", "PISACOMA"],
        "EL COLLAO": ["ILAVE", "CAPAZO", "PILCUYO", "SANTA ROSA", "CONDURIRI"],
        "HUANCANE": ["HUANCANE", "COJATA", "HUATASANI", "INCHUPALLA"],
        "LAMPA": ["LAMPA", "CABANILLA", "CALAPUJA", "NICASIO", "OCUVIRI"],
        "MELGAR": ["AYAVIRI", "ANTAUTA", "CUPI", "LLALLI", "MACARI"],
        "MOHO": ["MOHO", "CONIMA", "HUAYRAPATA", "TILALI"],
        "SAN ANTONIO DE PUTINA": ["PUTINA", "ANANEA", "PEDRO VILCA APAZA", "QUILCAPUNCU", "SINA"],
        "SAN ROMAN": ["JULIACA", "CABANA", "CABANILLAS", "CARACOTO", "SAN MIGUEL"],
        "SANDIA": ["SANDIA", "CUYOCUYO", "LIMBANI", "PATAMBUCO"],
        "YUNGUYO": ["YUNGUYO", "ANAPIA", "COPANI", "CUTURAPI", "OLLARAYA"]
    },
    "SAN MARTIN": {
        "MOYOBAMBA": ["MOYOBAMBA", "CALZADA", "HABANA", "JEPELACIO", "SORITOR", "YANTALO"],
        "BELLAVISTA": ["BELLAVISTA", "ALTO BIAVO", "BAJO BIAVO", "HUALLAGA", "SAN PABLO", "SAN RAFAEL"],
        "EL DORADO": ["SAN JOSE DE SISA", "AGUA BLANCA", "SAN MARTIN", "SANTA ROSA", "SHATOJA"],
        "HUALLAGA": ["SAPOSOA", "ALTO SAPOSOA", "EL ESLABON", "PISCOYACU", "SACANCHE", "TINGO DE SAPOSOA"],
        "LAMAS": ["LAMAS", "ALONSO DE ALVARADO", "BARRANQUITA", "CAYNARACHI", "CUÑUMBUQUI", "PINTO RECODO", "RUMISAPA", "SAN ROQUE DE CUMBAZA", "SHANAO", "TABALOSOS", "ZAPATERO"],
        "MARISCAL CACERES": ["JUANJUI", "CAMPANILLA", "HUICUNGO", "PACHIZA", "PAJARILLO"],
        "PICOTA": ["PICOTA", "BUENOS AIRES", "CASPISAPA", "PILLUANA", "PUCACACA", "SAN CRISTOBAL", "SAN HILARION", "SHAMBOYACU", "TINGO DE PONASA", "TRES UNIDOS"],
        "RIOJA": ["RIOJA", "AWAJUN", "ELIAS SOPLIN VARGAS", "NUEVA CAJAMARCA", "PARDO MIGUEL", "POSIC", "SAN FERNANDO", "YORONGOS", "YURACYACU"],
        "SAN MARTIN": ["TARAPOTO", "ALBERTO LEVEAU", "CACATACHI", "CHAZUTA", "CHIPURANA", "EL PORVENIR", "HUIMBAYOC", "JUAN GUERRA", "LA BANDA DE SHILCAYO", "MORALES", "PAPAPLAYA", "SAN ANTONIO", "SAUCE", "SHAPAJA"],
        "TOCACHE": ["TOCACHE", "NUEVO PROGRESO", "POLVORA", "SHUNTE", "UCHIZA"]
    },
    "TACNA": {
        "TACNA": ["TACNA", "ALTO DE LA ALIANZA", "CALANA", "CIUDAD NUEVA", "INCLAN", "PACHIA", "PALCA", "POCOLLAY", "SAMA", "CORONEL GREGORIO ALBARRACIN LANCHIPA"],
        "CANDARAVE": ["CANDARAVE", "CAIRANI", "CAMILACA", "CURIBAYA", "HUANUARA", "QUILAHUANI"],
        "JORGE BASADRE": ["LOCUMBA", "ILABAYA", "ITE"],
        "TARATA": ["TARATA", "CHUCATAMANI", "ESTIQUE", "ESTIQUE-PAMPA", "SITAJARA", "SUSAPAYA", "TARUCACHI", "TICACO"]
    },
    "TUMBES": {
        "TUMBES": ["TUMBES", "CORRALES", "LA CRUZ", "PAMPAS DE HOSPITAL", "SAN JACINTO", "SAN JUAN DE LA VIRGEN"],
        "CONTRALMIRANTE VILLAR": ["ZORRITOS", "CASITAS", "CANOAS DE PUNTA SAL"],
        "ZARUMILLA": ["ZARUMILLA", "AGUAS VERDES", "MATAPALO", "PAPAYAL"]
    },
    "UCAYALI": {
        "CORONEL PORTILLO": ["CALLERIA", "CAMPOVERDE", "IPARIA", "MASISEA", "YARINACOCHA", "NUEVA REQUENA", "MANANTAY"],
        "ATALAYA": ["RAYMONDI", "SEPAHUA", "TAHUANIA", "YURUA"],
        "PADRE ABAD": ["PADRE ABAD", "IRAZOLA", "CURIMANA"],
        "PURUS": ["PURUS"]
    }
};

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    // Verificar sesión
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (!usuario) {
        window.location.href = 'login.php?redirect=t-registro';
        return;
    }

    // Cargar datos del usuario
    cargarDatosUsuario();

    // Actualizar fecha/hora
    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);

    // Cargar trabajadores desde localStorage
    cargarTrabajadoresStorage();

    // Cargar trabajadores en la tabla
    cargarTablaTrabajadores();

    // Cargar departamentos
    cargarDepartamentos();
    
    // ========== INICIALIZAR SELECTS DESDE CATÁLOGOS SUNAT ==========
    inicializarSelectsCatalogo();
    
    console.log("✅ T-Registro inicializado. Trabajadores en memoria:", trabajadoresRegistrados.length);
});

/**
 * Inicializar todos los selects desde los catálogos SUNAT
 */
function inicializarSelectsCatalogo() {
    // T8: Tipo de Trabajador (sector privado por defecto)
    poblarSelectTipoTrabajador('tipoTrabajador', 'privado');
    
    // T33: Régimen Laboral (sector privado por defecto)
    poblarSelectRegimenLaboral('regimenLaboral', 'privado');
    
    // T12: Tipo de Contrato
    poblarSelectTipoContrato('tipoContrato');
    
    // T36: Entidad Bancaria
    poblarSelectEntidadBancaria('entidadBancaria');
    
    // T11: Régimen Pensionario
    poblarSelectRegimenPensionario('regimenPensionario');
    
    // T9: Situación Educativa
    poblarSelectSituacionEducativa('situacionEducativa');
    
    // Categoría Ocupacional: Ya no es un select, es un input readonly
    // Se setea automáticamente cuando se selecciona tipo de trabajador
    
    console.log("✅ Selects inicializados desde catálogos SUNAT");
}

function cargarDatosUsuario() {
    const usuario = sessionStorage.getItem('sunat_usuario');
    if (usuario) {
        const datos = JSON.parse(usuario);
        const nombreEl = document.getElementById('nombreUsuario');
        if (nombreEl && datos.razonSocial) {
            nombreEl.textContent = datos.razonSocial;
        }
    }
}

function actualizarFechaHora() {
    const now = new Date();
    const opciones = {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const fechaHoraEl = document.getElementById('fechaHora');
    if (fechaHoraEl) {
        fechaHoraEl.textContent = now.toLocaleDateString('es-PE', opciones).replace(',', '');
    }
}

function cerrarSesion() {
    if (confirm('¿Está seguro de cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = 'sol.php';
    }
}

function volverMenuSOL() {
    window.location.href = 'menu-sol.php';
}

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

// ========== TOGGLE SUBMENU SIDEBAR ==========
function toggleSubmenuTR(element) {
    const icon = element.querySelector('i');
    const submenu = element.nextElementSibling;

    if (icon.classList.contains('fa-caret-right')) {
        icon.classList.remove('fa-caret-right');
        icon.classList.add('fa-caret-down');
        element.classList.remove('collapsed');
        if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
            submenu.style.display = 'block';
        }
    } else if (icon.classList.contains('fa-caret-down')) {
        icon.classList.remove('fa-caret-down');
        icon.classList.add('fa-caret-right');
        element.classList.add('collapsed');
        if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
            submenu.style.display = 'none';
        }
    }
}

// ========== CARGAR TABLA DE TRABAJADORES ==========
function cargarTablaTrabajadores() {
    const tbody = document.getElementById('tbodyTrabajadores');
    if (!tbody) return;

    tbody.innerHTML = '';

    trabajadoresRegistrados.forEach((t, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><a href="#" class="link-categoria">${t.categoria}</a></td>
            <td>${t.tipoDoc} - ${t.numDoc}</td>
            <td>${t.apellidos} ${t.nombres || ''}</td>
            <td>${t.fechaNac}</td>
            <td>${t.sexo}</td>
            <td class="estado-${t.estado.toLowerCase()}">${t.estado}</td>
            <td><a href="#" class="btn-modificar" onclick="editarTrabajador(${index})"><i class="fas fa-edit"></i></a></td>
            <td><a href="#" class="btn-eliminar" onclick="eliminarTrabajador(${index})"><i class="fas fa-times"></i></a></td>
        `;
        tbody.appendChild(tr);
    });

    // Actualizar paginación
    document.getElementById('infoPaginacion').textContent = `1 - ${trabajadoresRegistrados.length} de ${trabajadoresRegistrados.length} elementos`;
}

// ========== BUSCAR TRABAJADOR ==========
function buscarTrabajador() {
    const valorBusqueda = document.getElementById('buscarDocumento').value.trim().toUpperCase();
    const tipoBusqueda = document.querySelector('input[name="tipoBusqueda"]:checked').value;

    if (!valorBusqueda) {
        cargarTablaTrabajadores();
        return;
    }

    const tbody = document.getElementById('tbodyTrabajadores');
    tbody.innerHTML = '';

    const resultados = trabajadoresRegistrados.filter(t => {
        if (tipoBusqueda === 'documento') {
            return t.numDoc.includes(valorBusqueda);
        } else {
            const nombreCompleto = `${t.apellidos} ${t.nombres || ''}`.toUpperCase();
            return nombreCompleto.includes(valorBusqueda);
        }
    });

    resultados.forEach((t, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><a href="#" class="link-categoria">${t.categoria}</a></td>
            <td>${t.tipoDoc} - ${t.numDoc}</td>
            <td>${t.apellidos} ${t.nombres || ''}</td>
            <td>${t.fechaNac}</td>
            <td>${t.sexo}</td>
            <td class="estado-${t.estado.toLowerCase()}">${t.estado}</td>
            <td><a href="#" class="btn-modificar" onclick="editarTrabajador(${index})"><i class="fas fa-edit"></i></a></td>
            <td><a href="#" class="btn-eliminar" onclick="eliminarTrabajador(${index})"><i class="fas fa-times"></i></a></td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('infoPaginacion').textContent = `1 - ${resultados.length} de ${resultados.length} elementos`;
}

// ========== NUEVO TRABAJADOR ==========
function nuevoTrabajador() {
    modoEdicion = false;
    trabajadorEditando = null;
    personaEncontrada = null;

    // Limpiar formulario principal
    limpiarFormulario();

    // *** LIMPIAR CAMPOS DEL MODAL DE BÚSQUEDA ***
    limpiarModalBusqueda();

    // Mostrar vista de formulario
    document.getElementById('vistaListaTrabajadores').style.display = 'none';
    document.getElementById('vistaFormularioRegistro').style.display = 'block';

    // *** MOSTRAR la sección de Datos de Identificación (CRÍTICO) ***
    const seccionDatosIdentificacion = document.getElementById('seccionDatosIdentificacion');
    if (seccionDatosIdentificacion) seccionDatosIdentificacion.style.display = 'block';

    // *** MOSTRAR la instrucción de búsqueda ***
    const instruccionBusqueda = document.querySelector('.instruccion-busqueda');
    if (instruccionBusqueda) instruccionBusqueda.style.display = 'block';

    // Ocultar secciones adicionales hasta buscar persona
    document.getElementById('datosAdicionales').style.display = 'none';
    document.getElementById('seccionCategoria').style.display = 'none';
    document.getElementById('seccionDatosLaborales').style.display = 'none';
    document.getElementById('seccionSeguridadSocial').style.display = 'none';
    document.getElementById('seccionSituacionEducativa').style.display = 'none';
    document.getElementById('seccionDatosTributarios').style.display = 'none';
    (function () { const el = document.getElementById('accionesFormulario'); if (el) el.style.setProperty('display', 'none', 'important'); })();
    (function () { const el = document.getElementById('notaAyuda'); if (el) el.style.setProperty('display', 'none', 'important'); })();

    // *** OCULTAR pantallas de confirmación (alta y baja) ***
    const pantallaConfirmacion = document.getElementById('pantallaConfirmacionGrabado');
    if (pantallaConfirmacion) pantallaConfirmacion.style.display = 'none';

    const pantallaConfirmacionBaja = document.getElementById('pantallaConfirmacionBaja');
    if (pantallaConfirmacionBaja) pantallaConfirmacionBaja.style.display = 'none';

    // *** OCULTAR tabs de contenido ***
    const tabResumen = document.getElementById('tabResumen');
    const tabTrabajador = document.getElementById('tabTrabajador');
    if (tabResumen) tabResumen.style.display = 'none';
    if (tabTrabajador) tabTrabajador.style.display = 'none';

    // *** RESETEAR checks de categorías ***
    const checkTrabajador = document.getElementById('checkTrabajador');
    if (checkTrabajador) {
        checkTrabajador.innerHTML = '<span style="color: #999;">○</span> <span>Trabajador</span>';
    }

    // Actualizar menú activo
    actualizarMenuActivo('Registro individual');
}

// *** NUEVA FUNCIÓN: Limpiar modal de búsqueda ***
function limpiarModalBusqueda() {
    // Limpiar campos del modal de búsqueda
    const camposModal = [
        'numDocBusqueda',
        'fechaNacBusqueda',
        'apPaternoBusqueda',
        'apMaternoBusqueda',
        'nombresBusqueda'
    ];

    camposModal.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Resetear tipo de documento a DNI (valor correcto es 'DNI')
    const tipoDocBusqueda = document.getElementById('tipoDocBusqueda');
    if (tipoDocBusqueda) tipoDocBusqueda.value = 'DNI';

    // Resetear país emisor a PERÚ
    const paisEmisorBusqueda = document.getElementById('paisEmisorBusqueda');
    if (paisEmisorBusqueda) paisEmisorBusqueda.value = 'PERU';

    // Desmarcar radios de sexo
    const radiosSexo = document.querySelectorAll('input[name="sexoBusqueda"]');
    radiosSexo.forEach(r => r.checked = false);
}

// ========== EDITAR TRABAJADOR ==========
function editarTrabajador(index) {
    modoEdicion = true;
    trabajadorEditando = index;

    const trabajador = trabajadoresRegistrados[index];

    // Helper para convertir fecha de dd/mm/yyyy a yyyy-mm-dd (formato input date)
    const convertirFechaParaInput = (fecha) => {
        if (!fecha) return '';
        if (fecha.includes('-') && fecha.length === 10) return fecha; // Ya está en formato yyyy-mm-dd
        if (fecha.includes('/')) {
            const partes = fecha.split('/');
            if (partes.length === 3) {
                return `${partes[2]}-${partes[1].padStart(2, '0')}-${partes[0].padStart(2, '0')}`;
            }
        }
        return fecha;
    };

    // Mostrar vista de formulario
    document.getElementById('vistaListaTrabajadores').style.display = 'none';
    document.getElementById('vistaFormularioRegistro').style.display = 'block';

    // *** MOSTRAR SECCIÓN DE DATOS DE IDENTIFICACIÓN ***
    const seccionDatosIdent = document.getElementById('seccionDatosIdentificacion');
    if (seccionDatosIdent) seccionDatosIdent.style.display = 'block';

    // Cargar datos de identificación
    document.getElementById('tipoNumeroDoc').textContent = `${trabajador.tipoDoc} - ${trabajador.numDoc}`;
    document.getElementById('fechaNacimiento').textContent = trabajador.fechaNac;
    document.getElementById('paisEmisor').textContent = trabajador.paisEmisor || 'PERÚ';
    document.getElementById('apellidosNombres').textContent = `${trabajador.apellidos} ${trabajador.nombres || ''}`;
    document.getElementById('sexoPersona').textContent = (trabajador.sexo || '').toUpperCase();
    document.getElementById('estadoCivil').textContent = trabajador.estadoCivil || 'SOLTERO';

    // Cargar dirección
    const primeraDireccion = document.getElementById('primeraDireccion');
    if (primeraDireccion) primeraDireccion.textContent = trabajador.direccion || '';

    // Crear objeto personaEncontrada para mantener consistencia
    personaEncontrada = {
        numDoc: trabajador.numDoc,
        apellidoPaterno: trabajador.apellidos ? trabajador.apellidos.split(' ')[0] : '',
        apellidoMaterno: trabajador.apellidos ? trabajador.apellidos.split(' ').slice(1).join(' ') : '',
        nombres: trabajador.nombres || '',
        fechaNacimiento: trabajador.fechaNac,
        sexo: trabajador.sexo === 'Masculino' ? 'MASCULINO' : 'FEMENINO',
        estadoCivil: trabajador.estadoCivil || 'SOLTERO',
        paisEmisor: trabajador.paisEmisor || 'PERÚ',
        direccion: trabajador.direccion || ''
    };

    // Mostrar sección de datos adicionales
    document.getElementById('datosAdicionales').style.display = 'block';

    // Cargar datos adicionales
    const nacionalidad = document.getElementById('nacionalidad');
    if (nacionalidad) nacionalidad.value = trabajador.nacionalidad || 'PERU';

    const correo = document.getElementById('correoElectronico');
    if (correo) correo.value = trabajador.correo || '';

    // Cargar teléfono (código y número)
    const codigoTelefono = document.getElementById('codigoTelefono');
    if (codigoTelefono) codigoTelefono.value = trabajador.codigoTelefono || '';
    
    const numeroTelefono = document.getElementById('numeroTelefono');
    if (numeroTelefono) numeroTelefono.value = trabajador.numeroTelefono || '';

    // Mostrar todas las secciones del formulario
    document.getElementById('seccionCategoria').style.display = 'block';
    document.getElementById('seccionDatosLaborales').style.display = 'block';
    document.getElementById('seccionSeguridadSocial').style.display = 'block';
    document.getElementById('seccionSituacionEducativa').style.display = 'block';
    document.getElementById('seccionDatosTributarios').style.display = 'block';

    const accionesForm = document.getElementById('accionesFormulario');
    if (accionesForm) accionesForm.style.setProperty('display', 'block', 'important');

    const notaAyuda = document.getElementById('notaAyuda');
    if (notaAyuda) notaAyuda.style.setProperty('display', 'block', 'important');

    // Abrir por defecto la sección de Datos Laborales
    toggleSeccion('datosLaborales');

    // Cargar datos laborales si existen
    if (trabajador.datosLaborales) {
        // Usar valores guardados (values) para los selects
        const tipoTrabajador = document.getElementById('tipoTrabajador');
        if (tipoTrabajador) tipoTrabajador.value = trabajador.datosLaborales.tipoTrabajadorValue || '';
        
        // Actualizar campos según tipo de trabajador (incluyendo categoría ocupacional)
        if (typeof actualizarCamposSegunTipo === 'function') {
            actualizarCamposSegunTipo();
        }

        // Cargar fecha inicio del tipo de trabajador
        const fechaInicioTipo = document.getElementById('fechaInicioTipo');
        if (fechaInicioTipo) fechaInicioTipo.value = trabajador.datosLaborales.fechaInicioTipo || trabajador.datosLaborales.fechaInicio || '';

        // Cargar fecha fin del tipo de trabajador (si existe - por baja)
        const fechaFinTipo = document.getElementById('fechaFinTipo');
        if (fechaFinTipo) {
            let fechaFinTipoValor = trabajador.datosLaborales.fechaFinTipoInput || '';
            if (!fechaFinTipoValor) {
                fechaFinTipoValor = convertirFechaParaInput(trabajador.datosLaborales.fechaFinTipo || trabajador.fechaBajaInput || trabajador.fechaBaja || '');
            }
            fechaFinTipo.value = fechaFinTipoValor;
        }

        const regimenLaboral = document.getElementById('regimenLaboral');
        if (regimenLaboral) regimenLaboral.value = trabajador.datosLaborales.regimenLaboralValue || '';

        const categoriaOcupacional = document.getElementById('categoriaOcupacional');
        if (categoriaOcupacional) categoriaOcupacional.value = trabajador.datosLaborales.categoriaOcupacionalValue || '';

        const tipoContrato = document.getElementById('tipoContrato');
        if (tipoContrato) {
            // Normalizar código de contrato (quitar ceros iniciales: '03' -> '3')
            let codContrato = trabajador.datosLaborales.tipoContratoValue || '';
            if (codContrato && /^\d+$/.test(codContrato)) {
                codContrato = String(parseInt(codContrato, 10));
            }
            tipoContrato.value = codContrato;
            console.log('📋 Tipo contrato cargado:', codContrato);
        }

        const tipoPago = document.getElementById('tipoPago');
        if (tipoPago) tipoPago.value = trabajador.datosLaborales.tipoPagoValue || '';

        // Cargar periodicidad de pago (ID correcto: periodicidadPago)
        const periodicidadPago = document.getElementById('periodicidadPago');
        if (periodicidadPago) periodicidadPago.value = trabajador.datosLaborales.periodicidadValue || '';

        const establecimiento = document.getElementById('establecimiento');
        if (establecimiento) {
            let estValue = trabajador.datosLaborales.establecimientoValue || '';
            
            // Si el valor es un RUC (solo números) y no existe como opción, agregarlo dinámicamente
            if (estValue && /^\d+$/.test(estValue)) {
                let opcionExiste = false;
                for (let i = 0; i < establecimiento.options.length; i++) {
                    if (establecimiento.options[i].value === estValue) {
                        opcionExiste = true;
                        break;
                    }
                }
                
                if (!opcionExiste) {
                    // Agregar la opción dinámicamente
                    const nuevaOpcion = document.createElement('option');
                    nuevaOpcion.value = estValue;
                    nuevaOpcion.textContent = 'RUC: ' + estValue + ' (Establecimiento cargado)';
                    establecimiento.appendChild(nuevaOpcion);
                    console.log('✅ Opción de establecimiento agregada dinámicamente:', estValue);
                    
                    // También agregar al catálogo de establecimientos para que funcione la selección de locales
                    if (typeof ESTABLECIMIENTOS_LOCALES !== 'undefined') {
                        ESTABLECIMIENTOS_LOCALES[estValue] = {
                            nombre: 'RUC: ' + estValue,
                            tipo: 'EXTERNO',
                            locales: [
                                { cod: trabajador.datosLaborales.codigoEstablecimiento || '0000', nombre: 'LOCAL PRINCIPAL', tipo: 'PRINCIPAL' }
                            ]
                        };
                    }
                }
            }
            
            establecimiento.value = estValue;
            
            // Actualizar locales del establecimiento
            if (typeof actualizarLocalesEstablecimiento === 'function') {
                actualizarLocalesEstablecimiento();
            }
            // Cargar local seleccionado si existe
            setTimeout(() => {
                const localSelect = document.getElementById('localSelect');
                if (localSelect) {
                    // Si hay código de establecimiento guardado, intentar seleccionarlo
                    const codEst = trabajador.datosLaborales.codigoEstablecimiento || trabajador.datosLaborales.localValue || '';
                    if (codEst) {
                        // Buscar opción con ese código
                        for (let i = 0; i < localSelect.options.length; i++) {
                            if (localSelect.options[i].value === codEst) {
                                localSelect.selectedIndex = i;
                                break;
                            }
                        }
                    }
                    if (typeof actualizarDatosLocal === 'function') {
                        actualizarDatosLocal();
                    }
                }
            }, 100);
        }

        const situacionEspecial = document.getElementById('situacionEspecial');
        if (situacionEspecial) situacionEspecial.value = trabajador.datosLaborales.situacionEspecialValue || '';

        // Cargar ocupación
        const codigoOcupacion = document.getElementById('codigoOcupacion');
        if (codigoOcupacion) codigoOcupacion.value = trabajador.datosLaborales.codigoOcupacion || '';

        const nombreOcupacion = document.getElementById('nombreOcupacion');
        if (nombreOcupacion) {
            // Si hay nombre guardado, usarlo
            let nombreOcup = trabajador.datosLaborales.ocupacion || '';
            
            // Si no hay nombre pero sí hay código, intentar resolverlo del catálogo
            if (!nombreOcup && trabajador.datosLaborales.codigoOcupacion && typeof CATALOGO_T30_OCUPACION_PRIVADA !== 'undefined') {
                const ocupacionEncontrada = CATALOGO_T30_OCUPACION_PRIVADA.find(o => o.codigo === trabajador.datosLaborales.codigoOcupacion);
                if (ocupacionEncontrada) {
                    nombreOcup = ocupacionEncontrada.nombre || '';
                    console.log('✅ Nombre de ocupación resuelto desde catálogo:', nombreOcup);
                }
            }
            
            nombreOcupacion.value = nombreOcup;
        }

        // Cargar fecha inicio
        const fechaInicio = document.getElementById('fechaInicioPeriodo');
        if (fechaInicio) fechaInicio.value = trabajador.datosLaborales.fechaInicio || '';

        // Cargar fecha fin (si existe - por baja) - usar formato input si existe
        const fechaFin = document.getElementById('fechaFinPeriodo');
        if (fechaFin) {
            // Priorizar formato input (yyyy-mm-dd)
            let fechaFinValor = trabajador.datosLaborales.fechaFinInput || '';
            if (!fechaFinValor) {
                // Si no hay formato input, convertir el formato dd/mm/yyyy
                fechaFinValor = convertirFechaParaInput(trabajador.datosLaborales.fechaFin || trabajador.fechaBajaInput || trabajador.fechaBaja || '');
            }
            fechaFin.value = fechaFinValor;
        }

        // Cargar motivo de baja (si existe)
        const motivoBaja = document.getElementById('motivoBaja');
        if (motivoBaja) motivoBaja.value = trabajador.datosLaborales.motivoBajaValue || trabajador.motivoBaja || '';

        // Cargar datos bancarios (CORREGIDO - usar IDs correctos)
        const entidadBancaria = document.getElementById('entidadBancaria');
        if (entidadBancaria) entidadBancaria.value = trabajador.datosLaborales.bancoValue || '';

        const cuenta = document.getElementById('cuentaBancaria');
        if (cuenta) cuenta.value = trabajador.datosLaborales.numeroCuenta || '';

        // Mostrar campo bancario si el tipo de pago es DEPOSITO
        if (trabajador.datosLaborales.tipoPagoValue === 'DEPOSITO') {
            const campoBancario = document.getElementById('campoBancario');
            if (campoBancario) campoBancario.style.display = 'flex';
        }

        // Cargar remuneración
        const remuneracion = document.getElementById('montoRemuneracion');
        if (remuneracion) remuneracion.value = trabajador.datosLaborales.remuneracion || '';

        // Cargar checkboxes de jornada laboral
        if (trabajador.datosLaborales.jornadaMaxima) {
            const checkJornadaMax = document.getElementById('jornadaMaxima');
            if (checkJornadaMax) checkJornadaMax.checked = trabajador.datosLaborales.jornadaMaxima === 'SI';
        }
        if (trabajador.datosLaborales.jornadaAtipica) {
            const checkJornadaAtip = document.getElementById('jornadaAtipica');
            if (checkJornadaAtip) checkJornadaAtip.checked = trabajador.datosLaborales.jornadaAtipica === 'SI';
        }
        if (trabajador.datosLaborales.horarioNocturno) {
            const checkHorarioNoct = document.getElementById('horarioNocturno');
            if (checkHorarioNoct) checkHorarioNoct.checked = trabajador.datosLaborales.horarioNocturno === 'SI';
        }

        // Cargar radio buttons de discapacidad
        if (trabajador.datosLaborales.discapacidad) {
            const radioDisc = document.querySelector(`input[name="discapacidad"][value="${trabajador.datosLaborales.discapacidad}"]`);
            if (radioDisc) radioDisc.checked = true;
        }

        // Cargar radio buttons de sindicalizado
        if (trabajador.datosLaborales.sindicalizado) {
            const radioSind = document.querySelector(`input[name="sindicalizado"][value="${trabajador.datosLaborales.sindicalizado}"]`);
            if (radioSind) radioSind.checked = true;
        }
    }

    // Si el trabajador tiene estado de baja, cargar también desde los campos directos
    if (trabajador.estado === 'Baja') {
        const fechaFin = document.getElementById('fechaFinPeriodo');
        if (fechaFin) {
            // Priorizar formato input
            let fechaBajaValor = trabajador.fechaBajaInput || '';
            if (!fechaBajaValor && trabajador.fechaBaja) {
                fechaBajaValor = convertirFechaParaInput(trabajador.fechaBaja);
            }
            if (fechaBajaValor) fechaFin.value = fechaBajaValor;
        }

        const motivoBaja = document.getElementById('motivoBaja');
        if (motivoBaja && trabajador.motivoBaja) {
            // Buscar el valor en el select
            for (let i = 0; i < motivoBaja.options.length; i++) {
                if (motivoBaja.options[i].text === trabajador.motivoBaja || motivoBaja.options[i].value === trabajador.motivoBaja) {
                    motivoBaja.selectedIndex = i;
                    break;
                }
            }
        }
    }

    // Cargar datos de seguridad social si existen
    if (trabajador.seguridadSocial) {
        const regimenSalud = document.getElementById('regimenSalud');
        if (regimenSalud) {
            regimenSalud.value = trabajador.seguridadSocial.regimenSaludValue || '';
            mostrarSelectEPS(); // Actualizar visibilidad
        }

        const entidadEPS = document.getElementById('entidadEPS');
        if (entidadEPS) entidadEPS.value = trabajador.seguridadSocial.entidadEPS || '';

        const fechaInicioSalud = document.getElementById('fechaInicioSalud');
        if (fechaInicioSalud) fechaInicioSalud.value = trabajador.seguridadSocial.fechaInicioSalud || '';

        const fechaFinSalud = document.getElementById('fechaFinSalud');
        if (fechaFinSalud) fechaFinSalud.value = trabajador.seguridadSocial.fechaFinSalud || ''; // INCORPORADO

        const regimenPensionario = document.getElementById('regimenPensionario');
        if (regimenPensionario) regimenPensionario.value = trabajador.seguridadSocial.regimenPensionarioValue || '';
        
        // Mostrar campo CUSPP si corresponde (AFP/SPP)
        mostrarCamposPension();

        const cuspp = document.getElementById('cuspp');
        if (cuspp) cuspp.value = trabajador.seguridadSocial.cuspp || '';

        const fechaInicioPension = document.getElementById('fechaInicioPension');
        if (fechaInicioPension) fechaInicioPension.value = trabajador.seguridadSocial.fechaInicioPension || '';

        const fechaFinPension = document.getElementById('fechaFinPension');
        if (fechaFinPension) fechaFinPension.value = trabajador.seguridadSocial.fechaFinPension || ''; // INCORPORADO

        // Radio buttons de seguridad social
        if (trabajador.seguridadSocial.aportaSCTR) {
            const radioSCTR = document.querySelector(`input[name="aportaSCTR"][value="${trabajador.seguridadSocial.aportaSCTR}"]`);
            if (radioSCTR) {
                radioSCTR.checked = true;
                mostrarCoberturasSctr(); // Actualizar habilitado/deshabilitado
            }
        }

        if (trabajador.seguridadSocial.coberturaPension) {
            const radioCobPen = document.querySelector(`input[name="coberturaPension"][value="${trabajador.seguridadSocial.coberturaPension}"]`);
            if (radioCobPen) radioCobPen.checked = true;
        }

        if (trabajador.seguridadSocial.coberturaSalud) {
            const radioCobSalud = document.querySelector(`input[name="coberturaSalud"][value="${trabajador.seguridadSocial.coberturaSalud}"]`);
            if (radioCobSalud) radioCobSalud.checked = true;
        }

        // Cargar fechas SCTR
        const fechaInicioCob = document.getElementById('fechaInicioCobertura');
        if (fechaInicioCob) fechaInicioCob.value = trabajador.seguridadSocial.fechaInicioCobertura || '';

        const fechaFinCob = document.getElementById('fechaFinCobertura');
        if (fechaFinCob) fechaFinCob.value = trabajador.seguridadSocial.fechaFinCobertura || '';


    }

    // Cargar situación educativa
    const situacionEducativa = document.getElementById('situacionEducativa');
    if (situacionEducativa) {
        if (trabajador.situacionEducativaValue) {
            situacionEducativa.value = trabajador.situacionEducativaValue;
        } else if (trabajador.situacionEducativa) {
            // Buscar por texto si no hay value guardado
            for (let i = 0; i < situacionEducativa.options.length; i++) {
                if (situacionEducativa.options[i].text === trabajador.situacionEducativa) {
                    situacionEducativa.selectedIndex = i;
                    break;
                }
            }
        }
    }
    
    // Cargar estudios si existen
    console.log('🔍 Verificando estudios del trabajador:', trabajador.estudios);
    
    if (trabajador.estudios && trabajador.estudios.length > 0) {
        // Intentar resolver nombres de institución y carrera si faltan
        estudiosAgregados = trabajador.estudios.map(estudio => {
            const estudioResuelto = {...estudio};
            
            // Resolver nombre de institución si falta pero hay código
            if (!estudioResuelto.nombreInstitucion && estudioResuelto.codigoInstitucion) {
                // Buscar directamente en el catálogo por código
                if (typeof CATALOGO_T34_INSTITUCIONES !== 'undefined') {
                    const inst = CATALOGO_T34_INSTITUCIONES.find(i => i.codigo === estudioResuelto.codigoInstitucion);
                    if (inst) {
                        estudioResuelto.nombreInstitucion = inst.nombre;
                        estudioResuelto.regimen = inst.regimen || estudioResuelto.regimen;
                        estudioResuelto.tipoInstitucion = inst.tipoInstitucion || estudioResuelto.tipoInstitucion;
                        console.log('✅ Institución resuelta desde catálogo:', inst.nombre);
                    }
                }
            }
            
            // Resolver nombre de carrera si falta pero hay código
            if (!estudioResuelto.carrera && estudioResuelto.codigoCarrera && estudioResuelto.codigoInstitucion) {
                // Buscar directamente en el catálogo de carreras
                if (typeof CATALOGO_T34_CARRERAS !== 'undefined' && CATALOGO_T34_CARRERAS[estudioResuelto.codigoInstitucion]) {
                    const carreras = CATALOGO_T34_CARRERAS[estudioResuelto.codigoInstitucion];
                    const carr = carreras.find(c => c.codigo === estudioResuelto.codigoCarrera);
                    if (carr) {
                        estudioResuelto.carrera = carr.nombre;
                        console.log('✅ Carrera resuelta desde catálogo:', carr.nombre);
                    }
                } else if (typeof buscarCarrera === 'function') {
                    // Fallback a la función buscarCarrera
                    try {
                        const carreras = buscarCarrera(estudioResuelto.codigoInstitucion, '', 1000);
                        const carr = carreras.find(c => c.codigo === estudioResuelto.codigoCarrera);
                        if (carr) {
                            estudioResuelto.carrera = carr.nombre;
                            console.log('✅ Carrera resuelta via buscarCarrera:', carr.nombre);
                        }
                    } catch (e) {
                        console.log('⚠️ Error buscando carrera:', e);
                    }
                }
            }
            
            return estudioResuelto;
        });
        
        console.log('📚 Estudios cargados:', estudiosAgregados.length);
        
        // *** EXPANDIR la sección de situación educativa ***
        const contenidoSituacion = document.getElementById('contenidoSituacionEducativa');
        if (contenidoSituacion) {
            contenidoSituacion.style.setProperty('display', 'block', 'important');
            console.log('✅ Contenido de sección situación educativa expandido');
        }
        
        // Actualizar el icono del acordeón
        const headerSituacion = document.querySelector('#seccionSituacionEducativa .seccion-header');
        if (headerSituacion) {
            const icono = headerSituacion.querySelector('i.fas');
            if (icono) {
                icono.classList.remove('fa-chevron-down');
                icono.classList.add('fa-chevron-up');
            }
        }
        
        // *** FORZAR que la tabla sea visible con !important ***
        const tablaEstudios = document.getElementById('tablaEstudiosConcluidos');
        if (tablaEstudios) {
            tablaEstudios.style.setProperty('display', 'block', 'important');
            console.log('✅ Tabla de estudios mostrada');
        } else {
            console.log('❌ No se encontró tablaEstudiosConcluidos');
        }
        
        // Renderizar los estudios en la tabla
        if (typeof renderizarTablaEstudios === 'function') {
            renderizarTablaEstudios();
            console.log('✅ Estudios renderizados');
        }
    } else {
        estudiosAgregados = [];
        console.log('📚 No hay estudios para este trabajador');
        // Mostrar/ocultar tabla según nivel educativo
        if (typeof mostrarTablaEstudios === 'function') {
            mostrarTablaEstudios();
        }
    }

    // Marcar check de Trabajador si tiene datos laborales
    if (trabajador.datosLaborales && trabajador.datosLaborales.tipoTrabajador) {
        marcarCategoriaCompletada('Trabajador');
    }

    // Cargar datos tributarios
    if (trabajador.datosTributarios) {
        if (trabajador.datosTributarios.rentasExoneradas) {
            const radioRentas = document.querySelector(`input[name="rentasExoneradas"][value="${trabajador.datosTributarios.rentasExoneradas}"]`);
            if (radioRentas) radioRentas.checked = true;
        }

        if (trabajador.datosTributarios.convenioDobleImposicion) {
            const radioConvenio = document.querySelector(`input[name="convenioDobleImposicion"][value="${trabajador.datosTributarios.convenioDobleImposicion}"]`);
            if (radioConvenio) {
                radioConvenio.checked = true;
                mostrarSelectPaisConvenio(); // Actualizar habilitado/deshabilitado
            }
        }

        const paisConvenio = document.getElementById('paisConvenio');
        if (paisConvenio) paisConvenio.value = trabajador.datosTributarios.paisConvenio || '';
    }

    // Cargar datos de formación laboral
    if (trabajador.datosFormacionLaboral) {
        const dfl = trabajador.datosFormacionLaboral;

        if (document.getElementById('modalidadFormativa')) document.getElementById('modalidadFormativa').value = dfl.modalidad || '';

        if (dfl.seguroMedico) {
            const radioSeguro = document.querySelector(`input[name="seguroMedico"][value="${dfl.seguroMedico}"]`);
            if (radioSeguro) radioSeguro.checked = true;
        }

        if (document.getElementById('situacionEducativaFormacion')) document.getElementById('situacionEducativaFormacion').value = dfl.situacionEducativa || '';
        if (document.getElementById('nombreOcupacionFormacion')) document.getElementById('nombreOcupacionFormacion').value = dfl.ocupacion || '';
        if (document.getElementById('codigoOcupacionFormacion')) document.getElementById('codigoOcupacionFormacion').value = dfl.codigoOcupacion || '';

        if (dfl.centroFormacion) {
            const radioCentro = document.querySelector(`input[name="centroFormacion"][value="${dfl.centroFormacion}"]`);
            if (radioCentro) radioCentro.checked = true;
        }

        if (document.getElementById('fechaInicioFormacion')) document.getElementById('fechaInicioFormacion').value = dfl.fechaInicio || '';
        if (document.getElementById('fechaFinFormacion')) document.getElementById('fechaFinFormacion').value = dfl.fechaFin || '';
        if (document.getElementById('establecimientoFormacion')) document.getElementById('establecimientoFormacion').value = dfl.establecimiento || '';

        if (dfl.discapacidad) {
            const radioDisc = document.querySelector(`input[name="discapacidadFormacion"][value="${dfl.discapacidad}"]`);
            if (radioDisc) radioDisc.checked = true;
        }

        if (dfl.horarioNocturno) {
            const radioHor = document.querySelector(`input[name="horarioNocturnoFormacion"][value="${dfl.horarioNocturno}"]`);
            if (radioHor) radioHor.checked = true;
        }
    }

    // Cargar datos de pensionista
    if (trabajador.datosPensionista && trabajador.datosPensionista.tipoPensionista) {
        const dp = trabajador.datosPensionista;
        if (document.getElementById('tipoPensionista')) document.getElementById('tipoPensionista').value = dp.tipoPensionista || '';
        if (document.getElementById('fechaInicioPensionista')) document.getElementById('fechaInicioPensionista').value = dp.fechaInicio || '';
        if (document.getElementById('fechaFinPensionista')) document.getElementById('fechaFinPensionista').value = dp.fechaFin || '';
        if (document.getElementById('motivoFinPensionista')) {
            document.getElementById('motivoFinPensionista').value = dp.motivoFin || '';
            // Activar/desactivar según fecha de fin
            if (typeof activarMotivoFinPensionista === 'function') {
                activarMotivoFinPensionista();
            }
        }
        if (document.getElementById('regimenPensionarioPensionista')) document.getElementById('regimenPensionarioPensionista').value = dp.regimenPensionario || '';
        if (document.getElementById('tipoPagoPensionista')) {
            document.getElementById('tipoPagoPensionista').value = dp.tipoPago || '';
            // Mostrar/ocultar campo bancario según tipo de pago
            if (typeof mostrarCampoBancoPensionista === 'function') {
                mostrarCampoBancoPensionista();
            }
        }
        // Cargar campos bancarios
        if (document.getElementById('entidadBancariaPensionista')) {
            document.getElementById('entidadBancariaPensionista').value = dp.bancoValue || '';
        }
        if (document.getElementById('cuentaBancariaPensionista')) {
            document.getElementById('cuentaBancariaPensionista').value = dp.numeroCuenta || '';
        }
        if (document.getElementById('situacionPensionista')) {
            const sit = dp.situacion || 'ACTIVO';
            document.getElementById('situacionPensionista').textContent = sit;
            document.getElementById('situacionPensionista').className = sit === 'ACTIVO' ? 'valor-situacion-activo' : 'valor-situacion-baja';
        }

        // Marcar check usando la función estándar
        marcarCategoriaCompletada('Pensionista');
    }
}

// ========== ELIMINAR TRABAJADOR ==========
function eliminarTrabajador(index) {
    if (confirm('¿Está seguro de eliminar este trabajador?')) {
        trabajadoresRegistrados.splice(index, 1);
        guardarTrabajadoresStorage();
        cargarTablaTrabajadores();
        mostrarNotificacion('Trabajador eliminado correctamente', 'success');
    }
}

// ========== ABRIR BÚSQUEDA DE PERSONA ==========
// ========== ABRIR BÚSQUEDA DE PERSONA ==========
function abrirBusquedaPersona(event) {
    if (event) event.preventDefault();
    document.getElementById('modalBusquedaPersona').classList.add('active');
}

function cerrarBusquedaPersona() {
    document.getElementById('modalBusquedaPersona').classList.remove('active');
}

// ========== REALIZAR BÚSQUEDA DE PERSONA ==========
function realizarBusquedaPersona() {
    const tipoDoc = document.getElementById('tipoDocBusqueda').value;
    const numDoc = document.getElementById('numDocBusqueda').value.trim();
    const fechaNac = document.getElementById('fechaNacBusqueda').value.trim();

    if (!numDoc) {
        mostrarNotificacion('Ingrese el número de documento', 'warning');
        return;
    }

    // Simular búsqueda en RENIEC
    mostrarNotificacion('Consultando RENIEC...', 'info');

    setTimeout(() => {
        // Simular datos encontrados
        personaEncontrada = {
            tipoDoc: tipoDoc,
            numDoc: numDoc,
            apellidoPaterno: document.getElementById('apPaternoBusqueda').value.toUpperCase() || 'PEREZ',
            apellidoMaterno: document.getElementById('apMaternoBusqueda').value.toUpperCase() || 'GARCIA',
            nombres: document.getElementById('nombresBusqueda').value.toUpperCase() || 'JUAN CARLOS',
            fechaNacimiento: fechaNac || '15/05/1990',
            sexo: document.querySelector('input[name="sexoBusqueda"]:checked')?.value === 'M' ? 'MASCULINO' : 'FEMENINO',
            paisEmisor: document.getElementById('paisEmisorBusqueda').value,
            estadoCivil: 'SOLTERO'
        };

        mostrarNotificacion('Persona encontrada', 'success');
    }, 1000);
}

// ========== GRABAR PERSONA ==========
function grabarPersona() {
    if (!personaEncontrada) {
        // Crear persona con datos del formulario
        const tipoDoc = document.getElementById('tipoDocBusqueda').value;
        const numDoc = document.getElementById('numDocBusqueda').value.trim();

        if (!numDoc) {
            mostrarNotificacion('Ingrese el número de documento', 'warning');
            return;
        }

        personaEncontrada = {
            tipoDoc: tipoDoc,
            numDoc: numDoc,
            apellidoPaterno: document.getElementById('apPaternoBusqueda').value.toUpperCase(),
            apellidoMaterno: document.getElementById('apMaternoBusqueda').value.toUpperCase(),
            nombres: document.getElementById('nombresBusqueda').value.toUpperCase(),
            fechaNacimiento: document.getElementById('fechaNacBusqueda').value || new Date().toLocaleDateString('es-PE'),
            sexo: document.querySelector('input[name="sexoBusqueda"]:checked')?.value === 'M' ? 'MASCULINO' : 'FEMENINO',
            paisEmisor: document.getElementById('paisEmisorBusqueda').value,
            estadoCivil: 'SOLTERO'
        };
    }

    // Cargar datos en el formulario principal
    document.getElementById('tipoNumeroDoc').textContent = `L.E / DNI - ${personaEncontrada.numDoc}`;
    document.getElementById('fechaNacimiento').textContent = personaEncontrada.fechaNacimiento;
    document.getElementById('paisEmisor').textContent = personaEncontrada.paisEmisor;
    document.getElementById('apellidosNombres').textContent = `${personaEncontrada.apellidoPaterno} ${personaEncontrada.apellidoMaterno}, ${personaEncontrada.nombres}`;
    document.getElementById('sexoPersona').textContent = personaEncontrada.sexo;
    document.getElementById('estadoCivil').textContent = personaEncontrada.estadoCivil;

    // Mostrar secciones adicionales
    document.getElementById('datosAdicionales').style.display = 'block';
    // Activar sección de categoría
    document.getElementById('seccionCategoria').style.display = 'block';

    // IMPORTANTE: Al grabar, activar por defecto la pestaña RESUMEN y OCULTAR los detalles laborales
    // Usamos cambiarCategoria para aplicar la lógica estricta de visibilidad
    const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
    if (tabResumenBtn) {
        cambiarCategoria(tabResumenBtn, 'resumen');
    }

    // Cerrar modal
    cerrarBusquedaPersona();

    mostrarNotificacion('Datos de persona cargados correctamente', 'success');
}

// ========== LIMPIAR BÚSQUEDA ==========
function limpiarBusqueda() {
    document.getElementById('numDocBusqueda').value = '';
    document.getElementById('fechaNacBusqueda').value = '';
    document.getElementById('apPaternoBusqueda').value = '';
    document.getElementById('apMaternoBusqueda').value = '';
    document.getElementById('nombresBusqueda').value = '';
    personaEncontrada = null;
}

// Alias para el botón "Limpiar" del modal de búsqueda
function limpiarFormularioBusqueda() {
    limpiarModalBusqueda();
    mostrarNotificacion('Formulario de búsqueda limpiado', 'info');
}

// ========== REGISTRO DE DIRECCIÓN ==========
function abrirRegistroDireccion(event) {
    event.preventDefault();
    document.getElementById('modalRegistroDireccion').classList.add('active');
}

function cerrarRegistroDireccion() {
    document.getElementById('modalRegistroDireccion').classList.remove('active');
}

function guardarDireccion() {
    const departamento = document.getElementById('departamentoDireccion').value;
    const provincia = document.getElementById('provinciaDireccion').value;
    const distrito = document.getElementById('distritoDireccion').value;
    const tipoVia = document.getElementById('tipoVia').value;
    const nombreVia = document.getElementById('nombreVia').value;
    const numero = document.getElementById('numeroVia').value;

    if (!departamento || !provincia || !distrito) {
        mostrarNotificacion('Complete los datos de ubicación', 'warning');
        return;
    }

    const direccionCompleta = `${tipoVia} ${nombreVia} ${numero} - ${distrito}, ${provincia}, ${departamento}`;
    document.getElementById('primeraDireccion').textContent = direccionCompleta;

    cerrarRegistroDireccion();
    mostrarNotificacion('Dirección guardada correctamente', 'success');
}

function limpiarDireccion() {
    document.getElementById('departamentoDireccion').value = '';
    document.getElementById('provinciaDireccion').value = '';
    document.getElementById('distritoDireccion').value = '';
    document.getElementById('tipoVia').value = '';
    document.getElementById('nombreVia').value = '';
    document.getElementById('numeroVia').value = '';
}

// ========== CARGAR UBIGEO ==========
function cargarDepartamentos() {
    const select = document.getElementById('departamentoDireccion');
    if (!select) return;

    select.innerHTML = '<option value="">Seleccione el Departamento.</option>';

    Object.keys(UBIGEO_PERU).sort().forEach(dep => {
        const option = document.createElement('option');
        option.value = dep;
        option.textContent = dep;
        select.appendChild(option);
    });
}

function cargarProvincias() {
    const departamento = document.getElementById('departamentoDireccion').value;
    const selectProv = document.getElementById('provinciaDireccion');
    const selectDist = document.getElementById('distritoDireccion');

    selectProv.innerHTML = '<option value="">-</option>';
    selectDist.innerHTML = '<option value="">-</option>';

    if (!departamento || !UBIGEO_PERU[departamento]) return;

    Object.keys(UBIGEO_PERU[departamento]).sort().forEach(prov => {
        const option = document.createElement('option');
        option.value = prov;
        option.textContent = prov;
        selectProv.appendChild(option);
    });
}

function cargarDistritos() {
    const departamento = document.getElementById('departamentoDireccion').value;
    const provincia = document.getElementById('provinciaDireccion').value;
    const selectDist = document.getElementById('distritoDireccion');

    selectDist.innerHTML = '<option value="">-</option>';

    if (!departamento || !provincia || !UBIGEO_PERU[departamento] || !UBIGEO_PERU[departamento][provincia]) return;

    UBIGEO_PERU[departamento][provincia].sort().forEach(dist => {
        const option = document.createElement('option');
        option.value = dist;
        option.textContent = dist;
        selectDist.appendChild(option);
    });
}

// ========== CAMBIAR CATEGORÍA (TABS) ==========
// ========== CAMBIAR CATEGORÍA (TABS) ==========


// ========== TOGGLE SECCIÓN COLAPSABLE ==========
function toggleSeccion(seccion) {
    // Lista de todas las secciones colapsables
    const secciones = ['datosLaborales', 'seguridadSocial', 'situacionEducativa', 'datosTributarios'];

    // Capitalizar primera letra para el ID del contenido
    const capitalizar = (str) => str.charAt(0).toUpperCase() + str.slice(1);

    // Obtener el contenido de la sección actual
    const contenidoActual = document.getElementById(`contenido${capitalizar(seccion)}`);
    if (!contenidoActual) return;

    const headerActual = contenidoActual.previousElementSibling;
    const iconActual = headerActual ? headerActual.querySelector('i') : null;

    // Verificar si la sección actual está abierta
    const estaAbierta = contenidoActual.style.display === 'block';

    // Primero, cerrar TODAS las secciones
    secciones.forEach(sec => {
        const contenido = document.getElementById(`contenido${capitalizar(sec)}`);
        if (contenido) {
            const header = contenido.previousElementSibling;
            const icon = header ? header.querySelector('i') : null;

            contenido.style.display = 'none';
            if (icon) {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        }
    });

    // Si la sección NO estaba abierta, abrirla (toggle)
    if (!estaAbierta) {
        contenidoActual.style.display = 'block';
        if (iconActual) {
            iconActual.classList.remove('fa-chevron-down');
            iconActual.classList.add('fa-chevron-up');
        }
    }
    // Si estaba abierta, ya se cerró arriba, no hacemos nada más
}

// ========== GUARDAR TRABAJADOR ==========
function guardarTrabajador() {
    if (!personaEncontrada && !modoEdicion) {
        mostrarNotificacion('Primero debe buscar y grabar los datos de la persona', 'warning');
        return;
    }

    // Validar campos requeridos
    const tipoTrabajador = document.getElementById('tipoTrabajador').value;
    const regimenLaboral = document.getElementById('regimenLaboral').value;

    if (!tipoTrabajador || !regimenLaboral) {
        mostrarNotificacion('Complete los campos obligatorios de datos laborales', 'warning');
        return;
    }

    // Helper para obtener texto de select
    const getSelectText = (id) => {
        const el = document.getElementById(id);
        return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : '';
    };

    // Helper para obtener valor de select
    const getSelectValue = (id) => {
        const el = document.getElementById(id);
        return el ? el.value : '';
    };

    if (modoEdicion && trabajadorEditando !== null) {
        // Actualizar trabajador existente con todos los datos
        const trab = trabajadoresRegistrados[trabajadorEditando];

        // Actualizar datos adicionales
        trab.nacionalidad = getSelectValue('nacionalidad') || 'PERU';
        trab.correo = document.getElementById('correoElectronico')?.value || '';
        trab.direccion = document.getElementById('primeraDireccion')?.textContent || trab.direccion || '';
        
        // Guardar teléfono (código y número)
        trab.codigoTelefono = getSelectValue('codigoTelefono') || '';
        trab.numeroTelefono = document.getElementById('numeroTelefono')?.value || '';

        // Actualizar datos laborales
        trab.datosLaborales = {
            tipoTrabajador: getSelectText('tipoTrabajador'),
            tipoTrabajadorValue: getSelectValue('tipoTrabajador'),
            regimenLaboral: getSelectText('regimenLaboral'),
            regimenLaboralValue: getSelectValue('regimenLaboral'),
            categoriaOcupacional: getSelectText('categoriaOcupacional'),
            categoriaOcupacionalValue: getSelectValue('categoriaOcupacional'),
            tipoContrato: getSelectText('tipoContrato'),
            tipoContratoValue: getSelectValue('tipoContrato'),
            ocupacion: document.getElementById('nombreOcupacion')?.value || '',
            codigoOcupacion: document.getElementById('codigoOcupacion')?.value || '',
            fechaInicio: document.getElementById('fechaInicioPeriodo')?.value || '',
            fechaInicioTipo: document.getElementById('fechaInicioTipo')?.value || '',
            fechaFin: document.getElementById('fechaFinPeriodo')?.value || '',
            fechaFinInput: document.getElementById('fechaFinPeriodo')?.value || '',
            fechaFinTipo: document.getElementById('fechaFinTipo')?.value || '',
            fechaFinTipoInput: document.getElementById('fechaFinTipo')?.value || '',
            motivoBaja: getSelectText('motivoBaja'),
            motivoBajaValue: getSelectValue('motivoBaja'),
            tipoPago: getSelectText('tipoPago'),
            tipoPagoValue: getSelectValue('tipoPago'),
            banco: getSelectText('entidadBancaria'),
            bancoValue: getSelectValue('entidadBancaria'),
            numeroCuenta: document.getElementById('cuentaBancaria')?.value || '',
            periodicidad: getSelectText('periodicidadPago'),
            periodicidadValue: getSelectValue('periodicidadPago'),
            remuneracion: document.getElementById('montoRemuneracion')?.value || '',
            establecimiento: getSelectText('establecimiento'),
            establecimientoValue: getSelectValue('establecimiento'),
            codLocal: document.getElementById('codLocal')?.value || '',
            localText: document.getElementById('localSelect')?.options[document.getElementById('localSelect')?.selectedIndex]?.text || '',
            localValue: document.getElementById('localSelect')?.value || '',
            tipoLocal: document.getElementById('tipoLocal')?.value || '',
            situacionEspecial: getSelectText('situacionEspecial'),
            situacionEspecialValue: getSelectValue('situacionEspecial'),
            jornadaMaxima: document.getElementById('jornadaMaxima')?.checked ? 'SI' : 'NO',
            jornadaAtipica: document.getElementById('jornadaAtipica')?.checked ? 'SI' : 'NO',
            horarioNocturno: document.getElementById('horarioNocturno')?.checked ? 'SI' : 'NO',
            discapacidad: document.querySelector('input[name="discapacidad"]:checked')?.value || 'NO',
            sindicalizado: document.querySelector('input[name="sindicalizado"]:checked')?.value || 'NO'
        };

        // Actualizar seguridad social
        trab.seguridadSocial = {
            regimenSalud: getSelectText('regimenSalud'),
            regimenSaludValue: getSelectValue('regimenSalud'),
            entidadEPS: getSelectValue('entidadEPS'),
            fechaInicioSalud: document.getElementById('fechaInicioSalud')?.value || '',
            fechaFinSalud: document.getElementById('fechaFinSalud')?.value || '',
            regimenPensionario: getSelectText('regimenPensionario'),
            regimenPensionarioValue: getSelectValue('regimenPensionario'),
            cuspp: document.getElementById('cuspp')?.value || '',
            fechaInicioPension: document.getElementById('fechaInicioPension')?.value || '',
            fechaFinPension: document.getElementById('fechaFinPension')?.value || '',
            aportaSCTR: document.querySelector('input[name="aportaSCTR"]:checked')?.value || 'NO',
            coberturaPension: document.querySelector('input[name="coberturaPension"]:checked')?.value || '',
            coberturaSalud: document.querySelector('input[name="coberturaSalud"]:checked')?.value || '',
            fechaInicioCobertura: document.getElementById('fechaInicioCobertura')?.value || '',
            fechaFinCobertura: document.getElementById('fechaFinCobertura')?.value || ''
        };

        // Actualizar situación educativa
        trab.situacionEducativa = getSelectText('situacionEducativa');
        trab.situacionEducativaValue = getSelectValue('situacionEducativa');
        
        // Guardar estudios agregados
        trab.estudios = [...estudiosAgregados];

        // Actualizar datos tributarios
        trab.datosTributarios = {
            rentasExoneradas: document.querySelector('input[name="rentasExoneradas"]:checked')?.value || 'NO',
            convenioDobleImposicion: document.querySelector('input[name="convenioDobleImposicion"]:checked')?.value || 'NO'
        };

        mostrarNotificacion('Trabajador actualizado correctamente', 'success');
    } else {
        // Helper para obtener texto de select (replicar para este scope)
        const getSelectTextLocal = (id) => {
            const el = document.getElementById(id);
            return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : '';
        };
        const getSelectValueLocal = (id) => {
            const el = document.getElementById(id);
            return el ? el.value : '';
        };

        // ========== LOGS DE DEPURACIÓN AL CREAR ==========
        console.log('========================================');
        console.log('📝 CREANDO NUEVO TRABAJADOR - DEBUG');
        console.log('========================================');
        
        // Verificar existencia de elementos
        const elCodigoTel = document.getElementById('codigoTelefono');
        const elNumeroTel = document.getElementById('numeroTelefono');
        const elSituacionEdu = document.getElementById('situacionEducativa');
        
        console.log('🔍 Elemento codigoTelefono existe:', !!elCodigoTel);
        console.log('🔍 Elemento numeroTelefono existe:', !!elNumeroTel);
        console.log('🔍 Elemento situacionEducativa existe:', !!elSituacionEdu);
        
        if (elCodigoTel) {
            console.log('📞 codigoTelefono.value:', elCodigoTel.value);
            console.log('📞 codigoTelefono visible:', elCodigoTel.offsetParent !== null);
        }
        if (elNumeroTel) {
            console.log('📞 numeroTelefono.value:', elNumeroTel.value);
            console.log('📞 numeroTelefono visible:', elNumeroTel.offsetParent !== null);
        }
        if (elSituacionEdu) {
            console.log('🎓 situacionEducativa.value:', elSituacionEdu.value);
            console.log('🎓 situacionEducativa.selectedIndex:', elSituacionEdu.selectedIndex);
            console.log('🎓 situacionEducativa text:', elSituacionEdu.selectedIndex >= 0 ? elSituacionEdu.options[elSituacionEdu.selectedIndex].text : 'N/A');
            console.log('🎓 situacionEducativa visible:', elSituacionEdu.offsetParent !== null);
        }
        
        // Verificar sección datosAdicionales
        const seccionDatosAd = document.getElementById('datosAdicionales');
        console.log('📦 Sección datosAdicionales visible:', seccionDatosAd ? seccionDatosAd.style.display : 'NO EXISTE');
        
        // Verificar sección situacionEducativa
        const seccionSitEdu = document.getElementById('seccionSituacionEducativa');
        console.log('📦 Sección seccionSituacionEducativa visible:', seccionSitEdu ? seccionSitEdu.style.display : 'NO EXISTE');
        
        console.log('📚 estudiosAgregados:', estudiosAgregados);
        console.log('========================================');

        // Crear nuevo trabajador con todos los datos
        const nuevoTrab = {
            id: trabajadoresRegistrados.length + 1,
            categoria: 'TRA',
            tipoDoc: 'L.E / DNI',
            numDoc: personaEncontrada.numDoc,
            apellidos: `${personaEncontrada.apellidoPaterno} ${personaEncontrada.apellidoMaterno}`,
            nombres: personaEncontrada.nombres,
            fechaNac: personaEncontrada.fechaNacimiento,
            sexo: personaEncontrada.sexo === 'MASCULINO' ? 'Masculino' : 'Femenino',
            estado: 'Activo',
            estadoCivil: personaEncontrada.estadoCivil,
            paisEmisor: personaEncontrada.paisEmisor || 'PERÚ',
            direccion: document.getElementById('primeraDireccion')?.textContent || '',
            nacionalidad: getSelectValueLocal('nacionalidad') || 'PERU',
            correo: document.getElementById('correoElectronico')?.value || '',
            codigoTelefono: getSelectValueLocal('codigoTelefono') || '',
            numeroTelefono: document.getElementById('numeroTelefono')?.value || '',
            datosLaborales: {
                tipoTrabajador: getSelectTextLocal('tipoTrabajador'),
                tipoTrabajadorValue: getSelectValueLocal('tipoTrabajador'),
                regimenLaboral: getSelectTextLocal('regimenLaboral'),
                regimenLaboralValue: getSelectValueLocal('regimenLaboral'),
                categoriaOcupacional: getSelectTextLocal('categoriaOcupacional'),
                categoriaOcupacionalValue: getSelectValueLocal('categoriaOcupacional'),
                tipoContrato: getSelectTextLocal('tipoContrato'),
                tipoContratoValue: getSelectValueLocal('tipoContrato'),
                ocupacion: document.getElementById('nombreOcupacion')?.value || '',
                codigoOcupacion: document.getElementById('codigoOcupacion')?.value || '',
                fechaInicio: document.getElementById('fechaInicioPeriodo')?.value || '',
                fechaInicioTipo: document.getElementById('fechaInicioTipo')?.value || '',
                tipoPago: getSelectTextLocal('tipoPago'),
                tipoPagoValue: getSelectValueLocal('tipoPago'),
                banco: getSelectTextLocal('entidadBancaria'),
                bancoValue: getSelectValueLocal('entidadBancaria'),
                numeroCuenta: document.getElementById('cuentaBancaria')?.value || '',
                periodicidad: getSelectTextLocal('periodicidadPago'),
                periodicidadValue: getSelectValueLocal('periodicidadPago'),
                remuneracion: document.getElementById('montoRemuneracion')?.value || '',
                establecimiento: getSelectTextLocal('establecimiento'),
                establecimientoValue: getSelectValueLocal('establecimiento'),
                codLocal: document.getElementById('codLocal')?.value || '',
                localText: document.getElementById('localSelect')?.options[document.getElementById('localSelect')?.selectedIndex]?.text || '',
                localValue: document.getElementById('localSelect')?.value || '',
                tipoLocal: document.getElementById('tipoLocal')?.value || '',
                situacionEspecial: getSelectTextLocal('situacionEspecial'),
                situacionEspecialValue: getSelectValueLocal('situacionEspecial'),
                jornadaMaxima: document.getElementById('jornadaMaxima')?.checked ? 'SI' : 'NO',
                jornadaAtipica: document.getElementById('jornadaAtipica')?.checked ? 'SI' : 'NO',
                horarioNocturno: document.getElementById('horarioNocturno')?.checked ? 'SI' : 'NO',
                discapacidad: document.querySelector('input[name="discapacidad"]:checked')?.value || 'NO',
                sindicalizado: document.querySelector('input[name="sindicalizado"]:checked')?.value || 'NO'
            },
            seguridadSocial: {
                regimenSalud: getSelectTextLocal('regimenSalud'),
                regimenSaludValue: getSelectValueLocal('regimenSalud'),
                entidadEPS: getSelectValueLocal('entidadEPS'),
                fechaInicioSalud: document.getElementById('fechaInicioSalud')?.value || '',
                fechaFinSalud: document.getElementById('fechaFinSalud')?.value || '',
                regimenPensionario: getSelectTextLocal('regimenPensionario'),
                regimenPensionarioValue: getSelectValueLocal('regimenPensionario'),
                cuspp: document.getElementById('cuspp')?.value || '',
                fechaInicioPension: document.getElementById('fechaInicioPension')?.value || '',
                fechaFinPension: document.getElementById('fechaFinPension')?.value || '',
                aportaSCTR: document.querySelector('input[name="aportaSCTR"]:checked')?.value || 'NO',
                coberturaPension: document.querySelector('input[name="coberturaPension"]:checked')?.value || '',
                coberturaSalud: document.querySelector('input[name="coberturaSalud"]:checked')?.value || '',
                fechaInicioCobertura: document.getElementById('fechaInicioCobertura')?.value || '',
                fechaFinCobertura: document.getElementById('fechaFinCobertura')?.value || ''
            },
            situacionEducativa: getSelectTextLocal('situacionEducativa'),
            situacionEducativaValue: getSelectValueLocal('situacionEducativa'),
            estudios: [...estudiosAgregados],
            datosTributarios: {
                rentasExoneradas: document.querySelector('input[name="rentasExoneradas"]:checked')?.value || 'NO',
                convenioDobleImposicion: document.querySelector('input[name="convenioDobleImposicion"]:checked')?.value || 'NO'
            }
        };

        trabajadoresRegistrados.push(nuevoTrab);
        mostrarNotificacion('Trabajador registrado correctamente', 'success');
    }

    // Guardar en storage
    guardarTrabajadoresStorage();

    // Volver a la lista
    setTimeout(() => {
        mostrarVistaLista();
    }, 1500);
}

// ========== LIMPIAR FORMULARIO ==========
function limpiarFormulario() {
    // Limpiar campos de datos de identificación (spans)
    document.getElementById('tipoNumeroDoc').textContent = '';
    document.getElementById('fechaNacimiento').textContent = '';
    document.getElementById('paisEmisor').textContent = '';
    document.getElementById('apellidosNombres').textContent = '';
    document.getElementById('sexoPersona').textContent = '';
    document.getElementById('estadoCivil').textContent = '';

    // Verificar si existe el elemento antes de limpiarlo (corregido para evitar error)
    const elDireccion = document.getElementById('primeraDireccion');
    if (elDireccion) elDireccion.textContent = '';

    // Limpiar campos de formulario (inputs y selects)
    const campos = ['tipoTrabajador', 'regimenLaboral', 'categoriaOcupacional', 'tipoContrato',
        'codigoOcupacion', 'nombreOcupacion', 'montoRemuneracion', 'correoElectronico',
        'numeroTelefono', 'codigoTelefono', 'fechaInicio', 'fechaFin', 'motivoBaja',
        'tipoPago', 'periodicidadIngreso', 'establecimientoDondeLaboraSelect',
        'codLocal', 'localInput', 'tipoEstablecimiento'];
    campos.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Limpiar campos de seguridad social
    const camposSS = ['regimenSalud', 'tipoEPS', 'codigoEPS', 'regimenPensionario',
        'tipoAFP', 'codigoAFP', 'CUSPP', 'fechaAfiliacion', 'essaludVida',
        'fechaInicioSalud', 'fechaFinSalud', 'fechaInicioPension', 'fechaFinPension',
        'fechaInicioCobertura', 'fechaFinCobertura'];
    camposSS.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Resetear nacionalidad a PERU
    const nacionalidad = document.getElementById('nacionalidad');
    if (nacionalidad) nacionalidad.value = 'PERU';

    // *** RESETEAR SITUACIÓN ESPECIAL A "NINGUNA" ***
    const situacionEspecial = document.getElementById('situacionEspecial');
    if (situacionEspecial) situacionEspecial.value = 'NINGUNA';

    // *** RESETEAR SITUACIÓN EDUCATIVA A VACÍO ***
    const situacionEducativa = document.getElementById('situacionEducativa');
    if (situacionEducativa) situacionEducativa.value = '';

    // *** RESETEAR RADIO BUTTONS A SUS VALORES POR DEFECTO ***
    // Discapacidad -> NO
    const discapacidadNo = document.querySelector('input[name="discapacidad"][value="NO"]');
    if (discapacidadNo) discapacidadNo.checked = true;

    // Sindicalizado -> NO
    const sindicalizadoNo = document.querySelector('input[name="sindicalizado"][value="NO"]');
    if (sindicalizadoNo) sindicalizadoNo.checked = true;

    // Aporta SCTR -> NO
    const aportaSCTRNo = document.querySelector('input[name="aportaSCTR"][value="NO"]');
    if (aportaSCTRNo) aportaSCTRNo.checked = true;

    // Cobertura Pensión -> desmarcar todos
    document.querySelectorAll('input[name="coberturaPension"]').forEach(r => r.checked = false);

    // Cobertura Salud -> desmarcar todos
    document.querySelectorAll('input[name="coberturaSalud"]').forEach(r => r.checked = false);

    // *** RESETEAR DATOS TRIBUTARIOS ***
    // Rentas exoneradas -> NO
    const rentasExoneradasNo = document.querySelector('input[name="rentasExoneradas"][value="NO"]');
    if (rentasExoneradasNo) rentasExoneradasNo.checked = true;

    // Convenio doble imposición -> NO
    const convenioDobleNo = document.querySelector('input[name="convenioDobleImposicion"][value="NO"]');
    if (convenioDobleNo) convenioDobleNo.checked = true;

    // *** RESETEAR CHECKBOXES DE JORNADA LABORAL ***
    const checkboxesJornada = ['jornadaMaxima', 'jornadaAtipica', 'trabajoNocturno'];
    checkboxesJornada.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.checked = false;
    });

    // *** RESETEAR FECHAS DE TIPO DATE ***
    const camposFecha = ['fechaInicioTrabajador', 'fechaFinTrabajador'];
    camposFecha.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Limpiar tabla de estudios y OCULTARLA
    const tbodyEstudios = document.getElementById('tbodyEstudios');
    if (tbodyEstudios) tbodyEstudios.innerHTML = '';
    
    // Limpiar array de estudios agregados
    estudiosAgregados = [];

    // *** OCULTAR LA TABLA DE ESTUDIOS CONCLUIDOS ***
    const tablaEstudiosConcluidos = document.getElementById('tablaEstudiosConcluidos');
    if (tablaEstudiosConcluidos) tablaEstudiosConcluidos.style.display = 'none';

    // Resetear situación a "Activo"
    const situacionTrabajador = document.getElementById('situacionTrabajador');
    if (situacionTrabajador) {
        situacionTrabajador.textContent = 'Activo';
        situacionTrabajador.className = 'valor-situacion-activo';
    }

    // *** LIMPIAR CAMPOS DE PENSIONISTA ***
    const camposPensionista = ['tipoPensionista', 'fechaInicioPensionista', 'fechaFinPensionista',
        'motivoFinPensionista', 'regimenPensionarioPensionista', 'tipoPagoPensionista',
        'entidadBancariaPensionista', 'cuentaBancariaPensionista'];
    camposPensionista.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Resetear motivo fin deshabilitado
    const motivoFinPensionista = document.getElementById('motivoFinPensionista');
    if (motivoFinPensionista) motivoFinPensionista.disabled = true;

    // Ocultar campo bancario de pensionista
    const campoBancarioPensionista = document.getElementById('campoBancarioPensionista');
    if (campoBancarioPensionista) campoBancarioPensionista.style.display = 'none';

    // Resetear situación de pensionista
    const situacionPensionista = document.getElementById('situacionPensionista');
    if (situacionPensionista) {
        situacionPensionista.textContent = 'ACTIVO';
        situacionPensionista.className = 'valor-situacion-activo';
    }

    // *** LIMPIAR CHECKS VISUALES DEL RESUMEN ***
    const checksResumen = [
        { id: 'checkTrabajador', texto: 'Trabajador' },
        { id: 'checkPensionista', texto: 'Pensionista' },
        { id: 'checkFormacionLaboral', texto: 'Personal en formación laboral' }, // Asumiendo texto correcto
        { id: 'checkPersonalTerceros', texto: 'Personal de Terceros' }
    ];

    checksResumen.forEach(item => {
        const el = document.getElementById(item.id);
        if (el) {
            el.classList.remove('completado', 'baja-pendiente');
            // Restaurar texto original limpio (elimina iconos y spans de color)
            el.innerHTML = item.texto;
        }
    });

    // Resetear campos de formación laboral
    const camposFormacion = ['modalidadFormativa', 'ocupacionFormacion', 'centroFormacion',
        'fechaInicioFormacion', 'fechaFinFormacion', 'horarioNocturnoFormacion', 'discapacidadFormacion'];
    camposFormacion.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            if (el.type === 'checkbox' || el.type === 'radio') el.checked = false;
            else el.value = '';
        }
    });

    // Restaurar botón Grabar del resumen (por si quedó en modo Baja)
    const tabResumen = document.getElementById('tabResumen');
    const btnGrabarResumen = tabResumen?.querySelector('.btn-modal-accion.primario');
    if (btnGrabarResumen) {
        btnGrabarResumen.setAttribute('onclick', 'grabarRegistro()');
    }
}

// ========== VISTAS ==========
function mostrarVistaRegistro(event) {
    if (event) event.preventDefault();
    document.getElementById('vistaListaTrabajadores').style.display = 'block';
    document.getElementById('vistaFormularioRegistro').style.display = 'none';
    actualizarMenuActivo('Registro individual');
    cargarTablaTrabajadores();
}

function mostrarVistaLista() {
    document.getElementById('vistaListaTrabajadores').style.display = 'block';
    document.getElementById('vistaFormularioRegistro').style.display = 'none';
    cargarTablaTrabajadores();
}

function mostrarVistaCargaMasiva(event) {
    if (event) event.preventDefault();
    mostrarNotificacion('Módulo de Carga Masiva en desarrollo', 'info');
}

function mostrarVistaConsultas(event) {
    if (event) event.preventDefault();
    mostrarNotificacion('Módulo de Consultas y Reportes en desarrollo', 'info');
}

function actualizarMenuActivo(opcion) {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
        if (item.textContent.trim().includes(opcion)) {
            item.classList.add('active');
        }
    });
}

// ========== PAGINACIÓN ==========
function paginaAnterior() {
    mostrarNotificacion('Ya está en la primera página', 'info');
}

function paginaSiguiente() {
    mostrarNotificacion('Ya está en la última página', 'info');
}

// ========== NOTIFICACIONES ==========
function mostrarNotificacion(mensaje, tipo) {
    // Eliminar notificaciones existentes
    document.querySelectorAll('.notificacion-tregistro').forEach(n => n.remove());

    const noti = document.createElement('div');
    noti.className = `notificacion-tregistro ${tipo}`;

    let icono = 'fa-info-circle';
    if (tipo === 'success') icono = 'fa-check-circle';
    if (tipo === 'warning') icono = 'fa-exclamation-triangle';
    if (tipo === 'error') icono = 'fa-times-circle';

    noti.innerHTML = `
        <i class="fas ${icono}"></i>
        <span>${mensaje}</span>
        <button onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    `;

    document.body.appendChild(noti);

    setTimeout(() => {
        if (noti.parentElement) noti.remove();
    }, 4000);
}

// ========== CERRAR MODALES CON ESCAPE ==========
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        document.getElementById('modalBusquedaPersona').classList.remove('active');
        document.getElementById('modalRegistroDireccion').classList.remove('active');
    }
});

// Cerrar dropdown de ocupaciones al hacer clic fuera
document.addEventListener('click', function (e) {
    if (!e.target.closest('.ocupacion-grupo')) {
        const lista = document.getElementById('listaOcupaciones');
        if (lista) lista.style.display = 'none';
    }
});

console.log('✅ Módulo T-Registro cargado correctamente');


/* ===== FUNCIÓN PARA FORMATEAR FECHA DE NACIMIENTO (dd/mm/aaaa) ===== */
function formatearFechaNacimiento(input) {
    // Obtener solo números
    let valor = input.value.replace(/\D/g, '');

    // Limitar a 8 dígitos (ddmmaaaa)
    if (valor.length > 8) {
        valor = valor.substring(0, 8);
    }

    // Validar y formatear día (máximo 31)
    if (valor.length >= 2) {
        let dia = parseInt(valor.substring(0, 2), 10);
        if (dia > 31) dia = 31;
        if (dia < 1 && valor.length >= 2) dia = 1;
        valor = dia.toString().padStart(2, '0') + valor.substring(2);
    }

    // Validar y formatear mes (máximo 12)
    if (valor.length >= 4) {
        let mes = parseInt(valor.substring(2, 4), 10);
        if (mes > 12) mes = 12;
        if (mes < 1 && valor.length >= 4) mes = 1;
        valor = valor.substring(0, 2) + mes.toString().padStart(2, '0') + valor.substring(4);
    }

    // Validar año (entre 1900 y año actual)
    if (valor.length >= 8) {
        let anio = parseInt(valor.substring(4, 8), 10);
        const anioActual = new Date().getFullYear();
        if (anio > anioActual) anio = anioActual;
        if (anio < 1900) anio = 1900;
        valor = valor.substring(0, 4) + anio.toString();
    }

    // Formatear con slashes
    let fechaFormateada = '';
    if (valor.length > 0) {
        fechaFormateada = valor.substring(0, 2);
    }
    if (valor.length > 2) {
        fechaFormateada += '/' + valor.substring(2, 4);
    }
    if (valor.length > 4) {
        fechaFormateada += '/' + valor.substring(4, 8);
    }

    input.value = fechaFormateada;
}

// Validar fecha completa antes de buscar
function validarFechaCompleta(fecha) {
    if (!fecha || fecha.length !== 10) return false;

    const partes = fecha.split('/');
    if (partes.length !== 3) return false;

    const dia = parseInt(partes[0], 10);
    const mes = parseInt(partes[1], 10);
    const anio = parseInt(partes[2], 10);

    if (isNaN(dia) || isNaN(mes) || isNaN(anio)) return false;
    if (dia < 1 || dia > 31) return false;
    if (mes < 1 || mes > 12) return false;
    if (anio < 1900 || anio > new Date().getFullYear()) return false;

    // Validar días según el mes
    const diasPorMes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    // Año bisiesto
    if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) {
        diasPorMes[1] = 29;
    }

    if (dia > diasPorMes[mes - 1]) return false;

    return true;
}


/* ===== FIX T-REGISTRO (BÚSQUEDA DESDE BASE DE DATOS LOCAL) ===== */
/* Consulta la BD de Estudiantes y Profesores via api-consulta-dni.php */

async function realizarBusquedaPersona() {
    const numDoc = document.getElementById('numDocBusqueda').value.trim();
    const fechaNac = document.getElementById('fechaNacBusqueda').value.trim();

    // Validar DNI
    if (!numDoc) {
        mostrarNotificacion('Ingrese el número de DNI', 'warning');
        return;
    }

    if (!/^\d{1,12}$/.test(numDoc)) {
        mostrarNotificacion('El DNI debe contener solo números', 'warning');
        return;
    }

    // Fecha de nacimiento obligatoria y validación completa
    if (!fechaNac) {
        mostrarNotificacion('Ingrese la fecha de nacimiento', 'warning');
        return;
    }

    if (!validarFechaCompleta(fechaNac)) {
        mostrarNotificacion('Fecha inválida. Use el formato dd/mm/aaaa', 'warning');
        return;
    }

    mostrarNotificacion('Consultando RENIEC...', 'info');

    try {
        // Consultar API PHP que conecta a la base de datos
        const response = await fetch(`api-consulta-dni.php?dni=${numDoc}`);
        const resultado = await response.json();

        if (resultado.success) {
            const persona = resultado.data;

            personaEncontrada = {
                tipoDoc: 'L.E / DNI',
                numDoc: persona.dni,
                apellidoPaterno: persona.apellido_paterno,
                apellidoMaterno: persona.apellido_materno,
                nombres: persona.nombres,
                fechaNacimiento: fechaNac, // Usar la fecha ingresada por el usuario
                sexo: persona.sexo === 'M' ? 'MASCULINO' : 'FEMENINO',
                paisEmisor: 'PERÚ',
                estadoCivil: 'SOLTERO',
                direccion: persona.direccion || '',
                telefono: persona.telefono || '',
                correo: persona.correo || ''
            };

            // Mostrar datos en los campos del modal
            document.getElementById('apPaternoBusqueda').value = persona.apellido_paterno;
            document.getElementById('apMaternoBusqueda').value = persona.apellido_materno;
            document.getElementById('nombresBusqueda').value = persona.nombres;

            // Marcar sexo
            const sexoRadio = document.querySelector(`input[name="sexoBusqueda"][value="${persona.sexo}"]`);
            if (sexoRadio) sexoRadio.checked = true;

            const fuente = resultado.source === 'ficticio' ? 'datos de prueba' : 'base de datos';
            mostrarNotificacion(`✓ Persona encontrada (${fuente})`, 'success');

            // Cerrar modal automáticamente y mostrar datos
            setTimeout(() => {
                cerrarBusquedaPersona();
                mostrarDatosPersonaYCategoria();
            }, 800);

        } else {
            // Si no encuentra en BD, buscar en trabajadores ya registrados localmente
            const existe = trabajadoresRegistrados.find(t => t.numDoc === numDoc);

            if (existe) {
                personaEncontrada = {
                    tipoDoc: 'L.E / DNI',
                    numDoc: existe.numDoc,
                    apellidoPaterno: existe.apellidos.split(' ')[0],
                    apellidoMaterno: existe.apellidos.split(' ')[1] || '',
                    nombres: existe.nombres,
                    fechaNacimiento: fechaNac,
                    sexo: existe.sexo.toUpperCase(),
                    paisEmisor: 'PERÚ',
                    estadoCivil: existe.estadoCivil || 'SOLTERO',
                    direccion: existe.direccion || ''
                };

                // Mostrar en campos del modal
                document.getElementById('apPaternoBusqueda').value = personaEncontrada.apellidoPaterno;
                document.getElementById('apMaternoBusqueda').value = personaEncontrada.apellidoMaterno;
                document.getElementById('nombresBusqueda').value = personaEncontrada.nombres;

                mostrarNotificacion('Persona encontrada en registros internos', 'success');

                setTimeout(() => {
                    cerrarBusquedaPersona();
                    mostrarDatosPersonaYCategoria();
                }, 800);
                return;
            }

            // No encontrado en ningún lado
            mostrarNotificacion('DNI no encontrado. Use los DNIs de prueba: 00000001 o 00000002', 'error');
        }

    } catch (error) {
        console.error('Error al consultar:', error);

        // Fallback: buscar en trabajadores registrados localmente
        const existe = trabajadoresRegistrados.find(t => t.numDoc === numDoc);

        if (existe) {
            personaEncontrada = {
                tipoDoc: 'L.E / DNI',
                numDoc: existe.numDoc,
                apellidoPaterno: existe.apellidos.split(' ')[0],
                apellidoMaterno: existe.apellidos.split(' ')[1] || '',
                nombres: existe.nombres,
                fechaNacimiento: fechaNac,
                sexo: existe.sexo.toUpperCase(),
                paisEmisor: 'PERÚ',
                estadoCivil: 'SOLTERO',
                direccion: ''
            };

            document.getElementById('apPaternoBusqueda').value = personaEncontrada.apellidoPaterno;
            document.getElementById('apMaternoBusqueda').value = personaEncontrada.apellidoMaterno;
            document.getElementById('nombresBusqueda').value = personaEncontrada.nombres;

            mostrarNotificacion('Persona encontrada (modo offline)', 'success');

            setTimeout(() => {
                cerrarBusquedaPersona();
                mostrarDatosPersonaYCategoria();
            }, 800);
            return;
        }

        mostrarNotificacion('Error de conexión. Use DNIs de prueba: 00000001 o 00000002', 'error');
    }
}

// Función para mostrar datos de persona y categoría después de búsqueda exitosa
function mostrarDatosPersonaYCategoria() {
    if (!personaEncontrada) return;

    // Cargar datos en el formulario principal (campos de solo lectura)
    document.getElementById('tipoNumeroDoc').textContent = `L.E / DNI - ${personaEncontrada.numDoc}`;
    document.getElementById('fechaNacimiento').textContent = personaEncontrada.fechaNacimiento;
    document.getElementById('paisEmisor').textContent = personaEncontrada.paisEmisor;
    document.getElementById('apellidosNombres').textContent = `${personaEncontrada.apellidoPaterno} ${personaEncontrada.apellidoMaterno} ${personaEncontrada.nombres}`;
    document.getElementById('sexoPersona').textContent = personaEncontrada.sexo;
    document.getElementById('estadoCivil').textContent = personaEncontrada.estadoCivil;

    // Dirección 1
    const elDir = document.getElementById('primeraDireccion');
    if (elDir) elDir.textContent = personaEncontrada.direccion || '';

    // Mostrar datos adicionales
    document.getElementById('datosAdicionales').style.display = 'block';

    // Mostrar sección de categoría
    document.getElementById('seccionCategoria').style.display = 'block';

    // Activar pestaña "Resumen de Prestadores" por defecto
    const tabs = document.querySelectorAll('.tab-categoria');
    tabs.forEach(t => t.classList.remove('active'));
    const tabResumen = document.querySelector('.tab-categoria[onclick*="resumen"]');
    if (tabResumen) {
        tabResumen.classList.add('active');
    }

    // Mostrar SOLO el tab Resumen, ocultar todo lo demás
    const tabResumenContenido = document.getElementById('tabResumen');
    const tabTrabajadorContenido = document.getElementById('tabTrabajador');

    if (tabResumenContenido) {
        tabResumenContenido.style.display = 'block';
    }
    if (tabTrabajadorContenido) {
        tabTrabajadorContenido.style.display = 'none';
    }

    // Ocultar secciones de datos laborales (solo se ven al ir a tab Trabajador)
    const seccionesFormulario = [
        'seccionDatosLaborales',
        'seccionSeguridadSocial',
        'seccionSituacionEducativa',
        'seccionDatosTributarios',
        'accionesFormulario',
        'notaAyuda'
    ];

    seccionesFormulario.forEach(id => {
        const elem = document.getElementById(id);
        if (elem) elem.style.display = 'none';
    });
}

// (fix removed: función duplicada cambiarCategoria)

/* ===== FIN FIX (removed) ===== */

// ========== CAMBIAR CATEGORÍA (TABS) - ÚNICA FUNCIÓN (FIX) ==========
// Reglas:
// - "Resumen" muestra solo el bloque tabResumen con checks de categorías
// - "Trabajador" muestra el formulario completo con todas las secciones
// - "Pensionista" muestra el formulario de pensionista
// - Al cambiar de Trabajador a Resumen, no se valida (eso lo hace el botón Aceptar)
function cambiarCategoria(btn, categoria) {
    // 1) Estado visual de tabs
    document.querySelectorAll('.tab-categoria').forEach(t => t.classList.remove('active'));
    if (btn) btn.classList.add('active');

    // 2) Helpers seguros
    const hide = (id) => {
        const el = document.getElementById(id);
        if (el) el.style.setProperty('display', 'none', 'important');
    };
    const show = (id, display = 'block') => {
        const el = document.getElementById(id);
        if (el) el.style.setProperty('display', display, 'important');
    };

    // 3) IDs de los tabs
    const tabResumenId = 'tabResumen';
    const tabTrabajadorId = 'tabTrabajador';
    const tabPensionistaId = 'tabPensionista';
    const tabFormacionId = 'tabFormacionLaboral';

    // 4) Secciones de formulario (dentro de tabTrabajador)
    const seccionesDetalle = [
        'seccionDatosLaborales',
        'seccionSeguridadSocial',
        'seccionSituacionEducativa',
        'seccionDatosTributarios',
        'accionesFormulario',
        'notaAyuda'
    ];

    // 5) Reset: ocultar todos los tabs primero
    hide(tabResumenId);
    hide(tabTrabajadorId);
    hide(tabPensionistaId);
    hide(tabFormacionId);

    // 6) Mostrar según categoría
    if (categoria === 'resumen') {
        show(tabResumenId, 'block');
        // Ocultar secciones de formulario (por si acaso)
        seccionesDetalle.forEach(hide);
        return;
    }

    if (categoria === 'trabajador') {
        show(tabTrabajadorId, 'block');
        // Mostrar todas las secciones del formulario
        seccionesDetalle.forEach(id => show(id, 'block'));
        // Abrir por defecto la sección de Datos Laborales
        setTimeout(() => {
            toggleSeccion('datosLaborales');
            // Inicializar campos condicionales
            if (typeof mostrarCamposPension === 'function') mostrarCamposPension();
            if (typeof mostrarCoberturasSctr === 'function') mostrarCoberturasSctr();
            if (typeof mostrarSelectEPS === 'function') mostrarSelectEPS();
            if (typeof mostrarTablaEstudios === 'function') mostrarTablaEstudios();
        }, 100);
        return;
    }

    if (categoria === 'pensionista') {
        show(tabPensionistaId, 'block');
        return;
    }

    if (categoria === 'formacion') {
        show(tabFormacionId, 'block');
        return;
    }
}


// ========== FUNCIONES PARA DATOS LABORALES MEJORADOS ==========

/**
 * Mostrar/Ocultar campo bancario según tipo de pago
 */
function mostrarCampoBanco() {
    const tipoPago = document.getElementById('tipoPago');
    const campoBancario = document.getElementById('campoBancario');

    if (tipoPago && campoBancario) {
        if (tipoPago.value === 'DEPOSITO') {
            campoBancario.style.display = 'flex';
        } else {
            campoBancario.style.display = 'none';
            // Limpiar campos bancarios si no es depósito
            const entidadBancaria = document.getElementById('entidadBancaria');
            const cuentaBancaria = document.getElementById('cuentaBancaria');
            if (entidadBancaria) entidadBancaria.value = '';
            if (cuentaBancaria) cuentaBancaria.value = '';
        }
    }
}

/**
 * Actualizar código de ocupación cuando se selecciona una ocupación
 */
function actualizarCodigoOcupacion() {
    const selectOcupacion = document.getElementById('nombreOcupacion');
    const inputCodigo = document.getElementById('codigoOcupacion');

    if (selectOcupacion && inputCodigo) {
        inputCodigo.value = selectOcupacion.value || '';
    }
}

/**
 * Actualizar categoría ocupacional según régimen laboral
 */
function actualizarCategoriaSegunRegimen() {
    const regimenLaboral = document.getElementById('regimenLaboral');
    const categoriaOcupacional = document.getElementById('categoriaOcupacional');

    if (!regimenLaboral || !categoriaOcupacional) return;

    // Reglas de negocio según régimen
    const regimen = regimenLaboral.value;

    // Habilitar/deshabilitar opciones según régimen
    const opciones = categoriaOcupacional.querySelectorAll('option');
    opciones.forEach(op => {
        op.disabled = false;
    });

    // Si es régimen público, habilitar servidor público
    if (regimen === 'D_LEG_276') {
        categoriaOcupacional.value = 'SERVIDOR_PUBLICO';
    }
}

/**
 * Actualizar datos del establecimiento cuando se selecciona uno
 */
// ========== CATÁLOGO DE ESTABLECIMIENTOS Y LOCALES ==========
const ESTABLECIMIENTOS_LOCALES = {
    'SEDE_PRINCIPAL': {
        nombre: 'SEDE PRINCIPAL',
        tipo: 'PRINCIPAL',
        locales: [
            { cod: '0001', nombre: 'SEDE PRINCIPAL', tipo: 'PRINCIPAL' }
        ]
    },
    'SUCURSAL_LIMA_NORTE': {
        nombre: 'SUCURSAL LIMA NORTE',
        tipo: 'SUCURSAL',
        locales: [
            { cod: '0002', nombre: 'LOCAL COMAS', tipo: 'SUCURSAL' },
            { cod: '0003', nombre: 'LOCAL INDEPENDENCIA', tipo: 'SUCURSAL' },
            { cod: '0004', nombre: 'LOCAL LOS OLIVOS', tipo: 'SUCURSAL' }
        ]
    },
    'SUCURSAL_LIMA_SUR': {
        nombre: 'SUCURSAL LIMA SUR',
        tipo: 'SUCURSAL',
        locales: [
            { cod: '0005', nombre: 'LOCAL VILLA EL SALVADOR', tipo: 'SUCURSAL' },
            { cod: '0006', nombre: 'LOCAL SAN JUAN DE MIRAFLORES', tipo: 'SUCURSAL' }
        ]
    },
    'AGENCIA_MIRAFLORES': {
        nombre: 'AGENCIA MIRAFLORES',
        tipo: 'AGENCIA',
        locales: [
            { cod: '0007', nombre: 'AGENCIA MIRAFLORES', tipo: 'AGENCIA' }
        ]
    }
};

/**
 * Actualizar locales cuando se selecciona un establecimiento
 */
function actualizarLocalesEstablecimiento() {
    const selectEstablecimiento = document.getElementById('establecimiento');
    const selectLocal = document.getElementById('localSelect');
    const codLocal = document.getElementById('codLocal');
    const tipoLocal = document.getElementById('tipoLocal');

    if (!selectEstablecimiento || !selectLocal) return;

    const establecimientoValue = selectEstablecimiento.value;
    
    // Limpiar select de locales
    selectLocal.innerHTML = '<option value="">Seleccione local...</option>';
    
    if (!establecimientoValue || !ESTABLECIMIENTOS_LOCALES[establecimientoValue]) {
        if (codLocal) codLocal.value = '';
        if (tipoLocal) tipoLocal.value = '';
        return;
    }

    const establecimiento = ESTABLECIMIENTOS_LOCALES[establecimientoValue];
    const locales = establecimiento.locales;

    // Poblar select de locales
    locales.forEach(local => {
        const option = document.createElement('option');
        option.value = local.cod;
        option.textContent = local.nombre;
        option.setAttribute('data-tipo', local.tipo);
        selectLocal.appendChild(option);
    });

    // Si solo hay un local, seleccionarlo automáticamente
    if (locales.length === 1) {
        selectLocal.selectedIndex = 1;
        actualizarDatosLocal();
    } else {
        if (codLocal) codLocal.value = '';
        if (tipoLocal) tipoLocal.value = '';
    }
}

/**
 * Actualizar datos cuando se selecciona un local
 */
function actualizarDatosLocal() {
    const selectLocal = document.getElementById('localSelect');
    const codLocal = document.getElementById('codLocal');
    const tipoLocal = document.getElementById('tipoLocal');

    if (!selectLocal) return;

    const opcionSeleccionada = selectLocal.options[selectLocal.selectedIndex];

    if (opcionSeleccionada && opcionSeleccionada.value) {
        const cod = opcionSeleccionada.value;
        const tipo = opcionSeleccionada.getAttribute('data-tipo') || '';

        if (codLocal) codLocal.value = cod;
        if (tipoLocal) tipoLocal.value = tipo;
    } else {
        if (codLocal) codLocal.value = '';
        if (tipoLocal) tipoLocal.value = '';
    }
}

/**
 * Función legacy para compatibilidad
 */
function actualizarDatosEstablecimiento() {
    actualizarLocalesEstablecimiento();
}

/**
 * Abrir detalle del establecimiento
 */
function abrirDetalleEstablecimiento(event) {
    if (event) event.preventDefault();

    const establecimiento = document.getElementById('establecimiento');
    if (!establecimiento || !establecimiento.value) {
        mostrarNotificacion('Seleccione un establecimiento primero', 'warning');
        return;
    }

    // Aquí se podría abrir un modal con más detalles del establecimiento
    mostrarNotificacion('Función de detalle en desarrollo', 'info');
}

/**
 * Actualizar campos según tipo de trabajador seleccionado
 */
function actualizarCamposSegunTipo() {
    const tipoTrabajador = document.getElementById('tipoTrabajador');
    const categoriaOcupacional = document.getElementById('categoriaOcupacional');
    const regimenLaboral = document.getElementById('regimenLaboral');

    if (!tipoTrabajador || !tipoTrabajador.selectedIndex) return;

    const tipo = tipoTrabajador.value;
    const tipoTexto = (tipoTrabajador.options[tipoTrabajador.selectedIndex]?.text || '').toUpperCase().trim();

    console.log('Tipo seleccionado:', tipo, 'Texto:', tipoTexto);

    // Auto-asignar categoría ocupacional según tipo de trabajador
    // El SELECT mostrará SOLO el valor que corresponde
    if (categoriaOcupacional && tipoTexto) {
        let categoriaTexto = '';
        let categoriaCodigo = '';
        
        // Mapeo directo por texto
        if (tipoTexto === 'EJECUTIVO' || tipoTexto.indexOf('EJECUTIVO') !== -1) {
            categoriaTexto = 'EJECUTIVO';
            categoriaCodigo = '1';
        } else if (tipoTexto === 'OBRERO' || tipoTexto.indexOf('OBRERO') !== -1 || 
                   tipoTexto.indexOf('CONSTRUCCION') !== -1 || tipoTexto.indexOf('MINERO') !== -1 ||
                   tipoTexto.indexOf('PORTUARIO') !== -1) {
            categoriaTexto = 'OBRERO';
            categoriaCodigo = '3';
        } else if (tipoTexto === 'EMPLEADO' || tipoTexto.indexOf('EMPLEADO') !== -1 ||
                   tipoTexto.indexOf('PILOTO') !== -1 || tipoTexto.indexOf('PERIODISTA') !== -1 ||
                   tipoTexto.indexOf('MARITIMO') !== -1 || tipoTexto.indexOf('ARTISTA') !== -1) {
            categoriaTexto = 'EMPLEADO';
            categoriaCodigo = '2';
        } else {
            // Por defecto empleado para otros tipos
            categoriaTexto = 'EMPLEADO';
            categoriaCodigo = '2';
        }
        
        // Llenar SELECT con SOLO UNA opción (la correspondiente)
        categoriaOcupacional.innerHTML = '<option value="' + categoriaCodigo + '">' + categoriaTexto + '</option>';
        categoriaOcupacional.value = categoriaCodigo;
        
        console.log('Categoría asignada:', categoriaTexto, '(código:', categoriaCodigo + ')');
    }

    // Sugerir régimen laboral según tipo (códigos T33)
    if (regimenLaboral && tipoTexto) {
        if (tipoTexto.indexOf('AGRICOLA') !== -1 || tipoTexto.indexOf('AGRARIO') !== -1) {
            regimenLaboral.value = '18'; // AGRARIO LEY 27360
        } else if (tipoTexto.indexOf('MINERO') !== -1) {
            regimenLaboral.value = '20'; // MINEROS
        } else if (tipoTexto.indexOf('CONSTRUCCION') !== -1) {
            regimenLaboral.value = '21'; // CONSTRUCCION CIVIL
        }
    }

    // Establecer fecha de inicio del tipo igual a la del período si está vacía
    const fechaInicioPeriodo = document.getElementById('fechaInicioPeriodo');
    const fechaInicioTipo = document.getElementById('fechaInicioTipo');

    if (fechaInicioPeriodo && fechaInicioTipo && !fechaInicioTipo.value && fechaInicioPeriodo.value) {
        fechaInicioTipo.value = fechaInicioPeriodo.value;
    }
}

/**
 * Validar formulario de datos laborales antes de guardar
 */
function validarDatosLaborales() {
    const errores = [];

    // Validar campos requeridos
    const camposRequeridos = [
        { id: 'tipoTrabajador', nombre: 'Tipo de trabajador' },
        { id: 'regimenLaboral', nombre: 'Régimen laboral' },
        { id: 'categoriaOcupacional', nombre: 'Categoría ocupacional' },
        { id: 'nombreOcupacion', nombre: 'Ocupación' },
        { id: 'tipoContrato', nombre: 'Tipo de contrato' },
        { id: 'tipoPago', nombre: 'Tipo de pago' },
        { id: 'periodicidadPago', nombre: 'Periodicidad de pago' },
        { id: 'fechaInicioPeriodo', nombre: 'Fecha inicio período' },
        { id: 'fechaInicioTipo', nombre: 'Fecha inicio tipo trabajador' }
    ];

    camposRequeridos.forEach(campo => {
        const elemento = document.getElementById(campo.id);
        if (elemento && !elemento.value) {
            errores.push(`El campo "${campo.nombre}" es requerido`);
        }
    });

    // Validar campo bancario si tipo de pago es DEPOSITO
    const tipoPago = document.getElementById('tipoPago');
    if (tipoPago && tipoPago.value === 'DEPOSITO') {
        const entidadBancaria = document.getElementById('entidadBancaria');
        const cuentaBancaria = document.getElementById('cuentaBancaria');

        if (!entidadBancaria || !entidadBancaria.value) {
            errores.push('Debe seleccionar una entidad bancaria');
        }
        if (!cuentaBancaria || !cuentaBancaria.value) {
            errores.push('Debe ingresar el número de cuenta bancaria');
        }
    }

    // Validar monto de remuneración
    const montoRemuneracion = document.getElementById('montoRemuneracion');
    if (montoRemuneracion) {
        const monto = parseFloat(montoRemuneracion.value);
        if (isNaN(monto) || monto < 0) {
            errores.push('El monto de remuneración debe ser un número válido');
        }
        // Validar salario mínimo (S/ 1,025 para 2024)
        if (monto > 0 && monto < 1025) {
            errores.push('El monto de remuneración no puede ser menor al salario mínimo vigente (S/ 1,025)');
        }
    }

    // Mostrar errores si los hay
    if (errores.length > 0) {
        mostrarNotificacion(errores.join('<br>'), 'error');
        return false;
    }

    return true;
}

// ========== INICIALIZACIÓN ADICIONAL ==========
document.addEventListener('DOMContentLoaded', function () {
    // Configurar evento para tipo de pago
    const tipoPago = document.getElementById('tipoPago');
    if (tipoPago) {
        tipoPago.addEventListener('change', mostrarCampoBanco);
    }

    // Configurar evento para ocupación
    const nombreOcupacion = document.getElementById('nombreOcupacion');
    if (nombreOcupacion) {
        nombreOcupacion.addEventListener('change', actualizarCodigoOcupacion);
    }

    // Configurar evento para establecimiento
    const establecimiento = document.getElementById('establecimiento');
    if (establecimiento) {
        establecimiento.addEventListener('change', actualizarDatosEstablecimiento);
    }

    // Configurar evento para régimen laboral
    const regimenLaboral = document.getElementById('regimenLaboral');
    if (regimenLaboral) {
        regimenLaboral.addEventListener('change', actualizarCategoriaSegunRegimen);
    }

    // Configurar evento para tipo de trabajador
    const tipoTrabajador = document.getElementById('tipoTrabajador');
    if (tipoTrabajador) {
        tipoTrabajador.addEventListener('change', actualizarCamposSegunTipo);
    }

    // Sincronizar fecha de inicio del período con fecha de inicio del tipo
    const fechaInicioPeriodo = document.getElementById('fechaInicioPeriodo');
    if (fechaInicioPeriodo) {
        fechaInicioPeriodo.addEventListener('change', function () {
            const fechaInicioTipo = document.getElementById('fechaInicioTipo');
            if (fechaInicioTipo && !fechaInicioTipo.value) {
                fechaInicioTipo.value = this.value;
            }
        });
    }

    // Cerrar lista de autocompletado al hacer clic fuera
    document.addEventListener('click', function (e) {
        const lista = document.getElementById('listaOcupaciones');
        const input = document.getElementById('nombreOcupacion');
        if (lista && !lista.contains(e.target) && e.target !== input) {
            lista.classList.remove('visible');
        }
    });
});

// ========== AUTOCOMPLETADO DE OCUPACIÓN ==========

/**
 * Buscar ocupación mientras se escribe
 */
function buscarOcupacion(texto) {
    const lista = document.getElementById('listaOcupaciones');
    if (!lista) return;

    // Si no hay texto, ocultar lista
    if (!texto || texto.length < 1) {
        lista.style.display = 'none';
        lista.innerHTML = '';
        return;
    }

    const textoLower = texto.toLowerCase();
    const resultados = CATALOGO_T30_OCUPACION_PRIVADA.filter(o =>
        o.nombre.toLowerCase().includes(textoLower) ||
        o.codigo.includes(texto)
    ).slice(0, 15);

    if (resultados.length === 0) {
        lista.innerHTML = '<div class="item-ocupacion sin-resultado">No se encontraron coincidencias</div>';
        lista.style.display = 'block';
        return;
    }

    // Crear lista de resultados
    lista.innerHTML = resultados.map(o => `
        <div class="item-ocupacion" onclick="seleccionarOcupacion('${o.codigo}', '${o.nombre.replace(/'/g, "\\'")}')">
            ${o.nombre}
        </div>
    `).join('');

    lista.style.display = 'block';
}

/**
 * Seleccionar una ocupación de la lista
 */
function seleccionarOcupacion(codigo, nombre) {
    const inputCodigo = document.getElementById('codigoOcupacion');
    const inputNombre = document.getElementById('nombreOcupacion');
    const lista = document.getElementById('listaOcupaciones');

    if (inputCodigo) inputCodigo.value = codigo;
    if (inputNombre) inputNombre.value = nombre;
    if (lista) lista.style.display = 'none';
}

/**
 * Mostrar lista de ocupaciones al hacer focus
 */
function mostrarListaOcupaciones() {
    const input = document.getElementById('nombreOcupacion');
    if (input && input.value.length >= 1) {
        buscarOcupacion(input.value);
    }
}

/**
 * Cerrar lista al hacer clic fuera
 */
document.addEventListener('click', function (e) {
    const lista = document.getElementById('listaOcupaciones');
    const inputNombre = document.getElementById('nombreOcupacion');

    if (lista && inputNombre) {
        if (!inputNombre.contains(e.target) && !lista.contains(e.target)) {
            lista.style.display = 'none';
        }
    }
});

// ========== SEGURIDAD SOCIAL ==========

/**
 * Mostrar/ocultar campos según régimen pensionario
 */
function mostrarCamposPension() {
    const regimen = document.getElementById('regimenPensionario');
    const filaCUSPP = document.getElementById('filaCUSPP');

    if (!regimen) return;

    // Obtener el texto del option seleccionado
    const textoSeleccionado = regimen.selectedIndex >= 0 ? 
        (regimen.options[regimen.selectedIndex].text || '').toUpperCase() : '';
    const valorSeleccionado = (regimen.value || '').toUpperCase();

    // Detectar si es AFP/SPP por valor O por texto
    const esAFP = valorSeleccionado.startsWith('SPP') || 
                  valorSeleccionado.includes('AFP') ||
                  valorSeleccionado.includes('INTEGRA') ||
                  valorSeleccionado.includes('PRIMA') ||
                  valorSeleccionado.includes('PROFUTURO') ||
                  valorSeleccionado.includes('HABITAT') ||
                  textoSeleccionado.includes('INTEGRA') ||
                  textoSeleccionado.includes('PRIMA') ||
                  textoSeleccionado.includes('PROFUTURO') ||
                  textoSeleccionado.includes('HABITAT') ||
                  textoSeleccionado.includes('AFP') ||
                  textoSeleccionado.includes('SPP') ||
                  textoSeleccionado.includes('SISTEMA PRIVADO');

    // Mostrar CUSPP para AFP (SPP)
    if (filaCUSPP) {
        if (regimen.value && esAFP) {
            filaCUSPP.style.setProperty('display', 'flex', 'important');
        } else {
            filaCUSPP.style.setProperty('display', 'none', 'important');
            const cuspp = document.getElementById('cuspp');
            if (cuspp) cuspp.value = '';
        }
    }
}

/**
 * Mostrar/ocultar campos según régimen de salud
 */
function mostrarCamposSalud() {
    // Implementación básica - se puede expandir según necesidades
    const regimen = document.getElementById('regimenSalud');
    if (!regimen) return;

    // Lógica adicional si se requiere mostrar campos específicos
}

/**
 * Habilitar/deshabilitar coberturas SCTR
 * Cuando es "Sí" los campos están habilitados, cuando es "No" están bloqueados
 */
function mostrarCoberturasSctr() {
    const aportaSI = document.querySelector('input[name="aportaSCTR"][value="SI"]');
    const coberturas = document.getElementById('coberturasSctr');

    if (!coberturas) return;

    // Obtener todos los inputs dentro del contenedor de coberturas
    const inputs = coberturas.querySelectorAll('input');

    if (aportaSI && aportaSI.checked) {
        // Habilitar todos los campos
        inputs.forEach(input => {
            input.disabled = false;
        });
        coberturas.classList.remove('campos-bloqueados');
    } else {
        // Deshabilitar todos los campos
        inputs.forEach(input => {
            input.disabled = true;
        });
        coberturas.classList.add('campos-bloqueados');
    }
}

/**
 * Consultar SBS (simulación)
 */
function consultarSBS(event) {
    if (event) event.preventDefault();

    const cuspp = document.getElementById('cuspp');
    if (cuspp && cuspp.value) {
        mostrarNotificacion('Consultando en SBS... CUSPP válido', 'success');
    } else {
        mostrarNotificacion('Ingrese el CUSPP para consultar', 'warning');
    }
}

/**
 * Mostrar/ocultar select de Entidad Prestadora de Salud (EPS)
 * Se muestra cuando el régimen de salud es ESSALUD_EPS
 */
function mostrarSelectEPS() {
    const regimenSalud = document.getElementById('regimenSalud');
    const filaEPS = document.getElementById('filaEntidadEPS');
    const selectEPS = document.getElementById('entidadEPS');

    if (!filaEPS) return;

    if (regimenSalud && regimenSalud.value === 'ESSALUD_EPS') {
        filaEPS.style.display = 'flex';
    } else {
        filaEPS.style.display = 'none';
        // Limpiar selección cuando se oculta
        if (selectEPS) selectEPS.value = '';
    }
}

/**
 * Habilitar/deshabilitar select de País del Convenio
 * Cuando es "Sí" el select está habilitado, cuando es "No" está bloqueado
 */
function mostrarSelectPaisConvenio() {
    const convenioSI = document.querySelector('input[name="convenioDobleImposicion"][value="SI"]');
    const selectPais = document.getElementById('paisConvenio');

    if (!selectPais) return;

    if (convenioSI && convenioSI.checked) {
        // Habilitar el select
        selectPais.disabled = false;
    } else {
        // Deshabilitar el select y limpiar selección
        selectPais.disabled = true;
        selectPais.value = '';
    }
}

// ========== SITUACIÓN EDUCATIVA ==========

// Almacén de estudios agregados
let estudiosAgregados = [];

// Variable para guardar el índice del estudio que se está editando (-1 = nuevo estudio)
var estudioEditandoIdx = -1;

/**
 * Mostrar tabla de estudios cuando se selecciona nivel superior
 */
function mostrarTablaEstudios() {
    const situacion = document.getElementById('situacionEducativa');
    const tabla = document.getElementById('tablaEstudiosConcluidos');

    if (!situacion || !tabla) return;

    // *** SI YA HAY ESTUDIOS AGREGADOS, SIEMPRE MOSTRAR LA TABLA ***
    if (estudiosAgregados && estudiosAgregados.length > 0) {
        tabla.style.setProperty('display', 'block', 'important');
        return;
    }

    // Obtener el texto del option seleccionado (no el value)
    const textoSeleccionado = situacion.selectedIndex >= 0 ? 
        (situacion.options[situacion.selectedIndex].text || '').toUpperCase() : '';

    // Niveles que requieren tabla de estudios (por texto)
    const nivelesConTabla = [
        'SUPERIOR', 'UNIVERSITARIA', 'UNIVERSITARIO', 'BACHILLER', 'TITULADO',
        'MAESTRIA', 'MAESTRÍA', 'DOCTORADO', 'POSTGRADO', 'TECNICO', 'TÉCNICO',
        'INSTITUTO', 'COMPLETA', 'INCOMPLETA'
    ];

    // Verificar si el texto contiene alguno de los niveles
    const mostrar = nivelesConTabla.some(nivel => textoSeleccionado.includes(nivel));

    if (mostrar) {
        tabla.style.setProperty('display', 'block', 'important');
    } else {
        tabla.style.setProperty('display', 'none', 'important');
    }
}

/**
 * Ver estudios anteriores
 */
function verEstudiosAnteriores() {
    if (estudiosAgregados.length === 0) {
        mostrarNotificacion('No hay estudios registrados anteriormente', 'info');
        return;
    }

    mostrarNotificacion('Mostrando estudios registrados', 'success');
    renderizarTablaEstudios();
}

/**
 * Abrir modal de estudios concluidos
 * @param {boolean} limpiar - Si es true o undefined, limpia el modal
 */
function abrirModalEstudios(limpiar) {
    console.log('🔓 abrirModalEstudios llamado, limpiar:', limpiar);
    var modal = document.getElementById('modalEstudiosConcluidos');
    if (modal) {
        modal.style.display = 'flex';
        console.log('✅ Modal mostrado');
        // Si limpiar es true O si no se pasó el parámetro (undefined), limpiar y resetear índice
        if (limpiar !== false) {
            limpiarModalEstudios();
            estudioEditandoIdx = -1; // Resetear índice para nuevo estudio
        }
    } else {
        console.error('❌ No se encontró el modal modalEstudiosConcluidos');
    }
}

/**
 * Cerrar modal de estudios
 */
function cerrarModalEstudios() {
    var modal = document.getElementById('modalEstudiosConcluidos');
    if (modal) {
        modal.style.display = 'none';
    }
    // Resetear el índice de edición
    estudioEditandoIdx = -1;
}

/**
 * Limpiar campos del modal de estudios
 */
function limpiarModalEstudios() {
    const campos = ['formacionSuperior', 'tipoInstitucion', 'nombreInstitucion',
        'carreraEstudio', 'anioEgreso', 'codigoInstitucion', 'codigoCarrera'];
    campos.forEach(id => {
        const campo = document.getElementById(id);
        if (campo) campo.value = '';
    });

    // Reset radios
    const estudioPeru = document.querySelector('input[name="estudioPeru"][value="SI"]');
    if (estudioPeru) estudioPeru.checked = true;

    const regimenPublica = document.querySelector('input[name="regimenInstitucion"][value="PUBLICA"]');
    if (regimenPublica) regimenPublica.checked = true;
    
    // Limpiar listas de resultados
    const listaInst = document.getElementById('listaResultadosInstitucion');
    if (listaInst) {
        listaInst.style.display = 'none';
        const items = document.getElementById('itemsInstitucion');
        if (items) items.innerHTML = '';
    }
    
    const listaCarr = document.getElementById('listaResultadosCarrera');
    if (listaCarr) {
        listaCarr.style.display = 'none';
        const items = document.getElementById('itemsCarrera');
        if (items) items.innerHTML = '';
    }
    
    // Limpiar variable de institución seleccionada
    institucionSeleccionada = null;
}

/**
 * Agregar estudio a la lista (o actualizar si está en modo edición)
 */
function agregarEstudio() {
    var formacion = document.getElementById('formacionSuperior');
    var tipoInst = document.getElementById('tipoInstitucion');
    var nombreInst = document.getElementById('nombreInstitucion');
    var carrera = document.getElementById('carreraEstudio');
    var anio = document.getElementById('anioEgreso');
    var estudioPeru = document.querySelector('input[name="estudioPeru"]:checked');
    var regimen = document.querySelector('input[name="regimenInstitucion"]:checked');

    // Validar campos requeridos
    if (!formacion || !formacion.value) {
        mostrarNotificacion('Seleccione el tipo de formación superior', 'error');
        return;
    }
    if (!tipoInst || !tipoInst.value) {
        mostrarNotificacion('Seleccione el tipo de institución', 'error');
        return;
    }
    if (!nombreInst || !nombreInst.value) {
        mostrarNotificacion('Ingrese el nombre de la institución', 'error');
        return;
    }
    if (!carrera || !carrera.value) {
        mostrarNotificacion('Ingrese la carrera', 'error');
        return;
    }
    if (!anio || !anio.value) {
        mostrarNotificacion('Seleccione el año de egreso', 'error');
        return;
    }
    
    // Obtener códigos de institución y carrera
    var codigoInstEl = document.getElementById('codigoInstitucion');
    var codigoCarrEl = document.getElementById('codigoCarrera');
    var codigoInst = codigoInstEl ? codigoInstEl.value : '';
    var codigoCarr = codigoCarrEl ? codigoCarrEl.value : '';

    // Crear objeto de estudio
    var estudio = {
        id: Date.now(),
        estudioPeru: estudioPeru ? estudioPeru.value : 'SI',
        tipoInstitucion: tipoInst.options[tipoInst.selectedIndex].text,
        tipoInstitucionValue: tipoInst.value,
        regimen: regimen ? (regimen.value === 'PUBLICA' ? 'PUBLICA' : 'PRIVADA') : 'PUBLICA',
        nombreInstitucion: nombreInst.value.toUpperCase(),
        codigoInstitucion: codigoInst,
        carrera: carrera.value.toUpperCase(),
        codigoCarrera: codigoCarr,
        anioEgreso: anio.value
    };

    // Si estamos editando, actualizar en lugar de agregar
    if (estudioEditandoIdx >= 0 && estudioEditandoIdx < estudiosAgregados.length) {
        // Mantener el ID original
        estudio.id = estudiosAgregados[estudioEditandoIdx].id;
        estudiosAgregados[estudioEditandoIdx] = estudio;
        mostrarNotificacion('Estudio actualizado correctamente', 'success');
    } else {
        // Verificar límite de 5 registros por tipo (solo para nuevos)
        var mismoTipo = estudiosAgregados.filter(function(e) { return e.tipoInstitucionValue === estudio.tipoInstitucionValue; });
        if (mismoTipo.length >= 5) {
            mostrarNotificacion('Solo puede incluir hasta 5 registros por cada tipo de formación superior', 'error');
            return;
        }
        estudiosAgregados.push(estudio);
        mostrarNotificacion('Estudio agregado correctamente', 'success');
    }

    cerrarModalEstudios();
    renderizarTablaEstudios();

    // Mostrar tabla si estaba oculta
    var tabla = document.getElementById('tablaEstudiosConcluidos');
    if (tabla) tabla.style.display = 'block';
}

/**
 * Renderizar tabla de estudios
 * MEJORADO: Intenta resolver nombres de institución y carrera si solo hay códigos
 */
function renderizarTablaEstudios() {
    var tbody = document.getElementById('tbodyEstudios');
    if (!tbody) return;

    if (estudiosAgregados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#999;">No hay estudios registrados</td></tr>';
        return;
    }

    var html = '';
    for (var idx = 0; idx < estudiosAgregados.length; idx++) {
        var e = estudiosAgregados[idx];
        
        // Resolver nombre de institución si está vacío pero hay código
        var nombreInst = e.nombreInstitucion || '';
        var regimenInst = e.regimen || 'PRIVADO';
        var tipoInst = e.tipoInstitucion || 'UNIVERSIDAD';
        
        if (!nombreInst && e.codigoInstitucion) {
            // Buscar directamente en el catálogo por código
            if (typeof CATALOGO_T34_INSTITUCIONES !== 'undefined') {
                for (var i = 0; i < CATALOGO_T34_INSTITUCIONES.length; i++) {
                    if (CATALOGO_T34_INSTITUCIONES[i].codigo === e.codigoInstitucion) {
                        var inst = CATALOGO_T34_INSTITUCIONES[i];
                        nombreInst = inst.nombre;
                        regimenInst = inst.regimen || regimenInst;
                        tipoInst = inst.tipoInstitucion || tipoInst;
                        e.nombreInstitucion = nombreInst;
                        e.regimen = regimenInst;
                        e.tipoInstitucion = tipoInst;
                        break;
                    }
                }
            }
            if (!nombreInst) {
                nombreInst = '(Código: ' + e.codigoInstitucion + ')';
            }
        }
        
        // Resolver nombre de carrera si está vacío pero hay código
        var nombreCarr = e.carrera || '';
        if (!nombreCarr && e.codigoCarrera) {
            if (typeof CATALOGO_T34_CARRERAS !== 'undefined' && e.codigoInstitucion && CATALOGO_T34_CARRERAS[e.codigoInstitucion]) {
                var carreras = CATALOGO_T34_CARRERAS[e.codigoInstitucion];
                for (var j = 0; j < carreras.length; j++) {
                    if (carreras[j].codigo === e.codigoCarrera) {
                        nombreCarr = carreras[j].nombre;
                        e.carrera = nombreCarr;
                        break;
                    }
                }
            }
            if (!nombreCarr) {
                nombreCarr = '(Código: ' + e.codigoCarrera + ')';
            }
        }
        
        html += '<tr>' +
            '<td>' + (e.estudioPeru === 'SI' ? 'SI' : 'NO') + '</td>' +
            '<td>' + tipoInst + '</td>' +
            '<td>' + regimenInst + '</td>' +
            '<td>' + nombreInst + '</td>' +
            '<td>' + nombreCarr + '</td>' +
            '<td>' + (e.anioEgreso || '') + '</td>' +
            '<td><i class="fas fa-edit btn-accion" onclick="editarEstudioPorIndice(' + idx + ')"></i></td>' +
            '<td><i class="fas fa-trash btn-accion btn-eliminar" onclick="eliminarEstudioPorIndice(' + idx + ')"></i></td>' +
            '</tr>';
    }
    
    tbody.innerHTML = html;
}

/**
 * Editar estudio por índice
 */
function editarEstudioPorIndice(idx) {
    console.log('📝 editarEstudioPorIndice llamado con índice:', idx);
    
    if (idx < 0 || idx >= estudiosAgregados.length) {
        console.error('❌ Índice fuera de rango:', idx);
        return;
    }
    
    var estudio = estudiosAgregados[idx];
    console.log('✅ Estudio encontrado:', estudio);

    // Abrir modal SIN limpiar
    abrirModalEstudios(false);

    // Resolver nombre de institución si falta
    var nombreInstitucion = estudio.nombreInstitucion || '';
    var tipoInstitucionTexto = estudio.tipoInstitucion || '';
    var regimenInstitucion = estudio.regimen || 'PRIVADA';
    var codTipoInst = estudio.tipoInstitucionValue || '';
    
    if (estudio.codigoInstitucion && typeof CATALOGO_T34_INSTITUCIONES !== 'undefined') {
        for (var i = 0; i < CATALOGO_T34_INSTITUCIONES.length; i++) {
            if (CATALOGO_T34_INSTITUCIONES[i].codigo === estudio.codigoInstitucion) {
                var inst = CATALOGO_T34_INSTITUCIONES[i];
                if (!nombreInstitucion) nombreInstitucion = inst.nombre;
                if (!tipoInstitucionTexto) tipoInstitucionTexto = inst.tipoInstitucion;
                if (!codTipoInst) codTipoInst = inst.codTipoInst;
                regimenInstitucion = inst.regimen || regimenInstitucion;
                estudio.nombreInstitucion = nombreInstitucion;
                estudio.tipoInstitucion = tipoInstitucionTexto;
                estudio.tipoInstitucionValue = codTipoInst;
                estudio.regimen = regimenInstitucion;
                break;
            }
        }
    }

    // Resolver nombre de carrera si falta
    var nombreCarrera = estudio.carrera || '';
    if (!nombreCarrera && estudio.codigoCarrera && estudio.codigoInstitucion) {
        if (typeof CATALOGO_T34_CARRERAS !== 'undefined' && CATALOGO_T34_CARRERAS[estudio.codigoInstitucion]) {
            var carreras = CATALOGO_T34_CARRERAS[estudio.codigoInstitucion];
            for (var j = 0; j < carreras.length; j++) {
                if (carreras[j].codigo === estudio.codigoCarrera) {
                    nombreCarrera = carreras[j].nombre;
                    estudio.carrera = nombreCarrera;
                    break;
                }
            }
        }
    }

    // ===== CARGAR FORMACIÓN SUPERIOR COMPLETA =====
    var formacionSuperior = document.getElementById('formacionSuperior');
    if (formacionSuperior) {
        var formacionValue = '';
        if (codTipoInst === '6' || (tipoInstitucionTexto && tipoInstitucionTexto.toUpperCase().indexOf('UNIVERSIDAD') >= 0)) {
            formacionValue = 'ED_UNIV_COMPLETA';
        } else {
            formacionValue = 'ED_SUP_COMPLETA';
        }
        formacionSuperior.value = formacionValue;
    }

    // ===== CARGAR TIPO INSTITUCIÓN EDUCATIVA =====
    var tipoInst = document.getElementById('tipoInstitucion');
    if (tipoInst) {
        if (codTipoInst) {
            tipoInst.value = codTipoInst;
        }
        if (!tipoInst.value && tipoInstitucionTexto) {
            var tipoUpper = tipoInstitucionTexto.toUpperCase();
            if (tipoUpper.indexOf('UNIVERSIDAD') >= 0) {
                tipoInst.value = '6';
            } else if (tipoUpper.indexOf('TECNOLOG') >= 0) {
                tipoInst.value = '4';
            } else if (tipoUpper.indexOf('PEDAGOG') >= 0) {
                tipoInst.value = '5';
            }
        }
    }

    // Cargar nombre de institución
    var nombreInst = document.getElementById('nombreInstitucion');
    if (nombreInst) nombreInst.value = nombreInstitucion;

    // Cargar código de institución
    var codigoInst = document.getElementById('codigoInstitucion');
    if (codigoInst) codigoInst.value = estudio.codigoInstitucion || '';

    // Cargar carrera
    var carrera = document.getElementById('carreraEstudio');
    if (carrera) carrera.value = nombreCarrera;

    // Cargar código de carrera
    var codigoCarr = document.getElementById('codigoCarrera');
    if (codigoCarr) codigoCarr.value = estudio.codigoCarrera || '';

    // Cargar año de egreso
    var anio = document.getElementById('anioEgreso');
    if (anio) anio.value = estudio.anioEgreso || '';

    // Cargar radio de estudio en Perú
    var estudioPeruValue = estudio.estudioPeru || 'SI';
    var estudioPeru = document.querySelector('input[name="estudioPeru"][value="' + estudioPeruValue + '"]');
    if (estudioPeru) estudioPeru.checked = true;

    // Normalizar y cargar régimen
    var regimenValue = regimenInstitucion;
    if (regimenValue === 'PRIVADO') regimenValue = 'PRIVADA';
    else if (regimenValue === 'PUBLICO' || regimenValue === 'PÚBLICA') regimenValue = 'PUBLICA';
    
    var regimen = document.querySelector('input[name="regimenInstitucion"][value="' + regimenValue + '"]');
    if (regimen) regimen.checked = true;

    // GUARDAR el índice del estudio que se está editando (NO eliminar)
    estudioEditandoIdx = idx;
    
    console.log('📝 Modal cargado con datos del estudio, índice:', idx);
}

/**
 * Eliminar estudio por índice
 */
function eliminarEstudioPorIndice(idx) {
    if (!confirm('¿Está seguro de eliminar este registro de estudio?')) return;
    
    if (idx >= 0 && idx < estudiosAgregados.length) {
        estudiosAgregados.splice(idx, 1);
        renderizarTablaEstudios();
        mostrarNotificacion('Estudio eliminado', 'success');
    }
}

/**
 * Editar estudio por ID (función legacy para compatibilidad)
 */
function editarEstudio(id) {
    console.log('📝 editarEstudio llamado con id:', id);
    // Buscar el índice del estudio con ese ID
    for (var i = 0; i < estudiosAgregados.length; i++) {
        if (estudiosAgregados[i].id == id) {
            editarEstudioPorIndice(i);
            return;
        }
    }
    console.error('❌ No se encontró el estudio con id:', id);
}

/**
 * Eliminar estudio por ID (función legacy para compatibilidad)
 */
function eliminarEstudio(id) {
    console.log('🗑️ eliminarEstudio llamado con id:', id);
    // Buscar el índice del estudio con ese ID
    for (var i = 0; i < estudiosAgregados.length; i++) {
        if (estudiosAgregados[i].id == id) {
            eliminarEstudioPorIndice(i);
            return;
        }
    }
    console.error('❌ No se encontró el estudio con id:', id);
}

// ========== BÚSQUEDA DE INSTITUCIONES Y CARRERAS (CATÁLOGOS SUNAT) ==========

// Variables para guardar la institución seleccionada
let institucionSeleccionada = null;

/**
 * Filtrar instituciones por tipo (se llama al cambiar el select de tipo)
 */
function filtrarInstitucionesPorTipo() {
    institucionSeleccionada = null;
    const campos = ['nombreInstitucion', 'codigoInstitucion', 'carreraEstudio', 'codigoCarrera'];
    campos.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    ocultarListasResultados();
}

/**
 * Ocultar listas de resultados
 */
function ocultarListasResultados() {
    ['listaResultadosInstitucion', 'listaResultadosCarrera'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

/**
 * Buscar institución educativa - USA FUNCIÓN DEL CATÁLOGO
 */
function buscarInstitucionEducativa() {
    const inputNombre = document.getElementById('nombreInstitucion');
    const selectTipo = document.getElementById('tipoInstitucion');
    
    if (!inputNombre) {
        console.error('No se encontró el input nombreInstitucion');
        return;
    }
    
    const texto = inputNombre.value.trim();
    const tipoInst = selectTipo && selectTipo.value ? selectTipo.value : null;
    
    console.log('Buscando institución:', texto, 'Tipo:', tipoInst);
    
    if (texto.length < 2) {
        mostrarNotificacion('Ingrese al menos 2 caracteres para buscar', 'warning');
        return;
    }
    
    // Verificar si la función existe en el catálogo
    if (typeof buscarInstitucion !== 'function') {
        console.error('ERROR: buscarInstitucion no está definida');
        mostrarNotificacion('Error: Catálogo no cargado', 'error');
        return;
    }
    
    // Buscar en catálogo
    const resultados = buscarInstitucion(texto, null, tipoInst, 50);
    console.log('Resultados encontrados:', resultados.length);
    
    // Mostrar resultados
    mostrarResultadosInstitucion(resultados);
}

/**
 * Mostrar resultados de instituciones en el DOM
 */
function mostrarResultadosInstitucion(resultados) {
    console.log('mostrarResultadosInstitucion:', resultados.length, 'resultados');
    
    var listaItems = document.getElementById('itemsInstitucion');
    var listaContainer = document.getElementById('listaResultadosInstitucion');
    
    if (!listaItems || !listaContainer) {
        console.error('ERROR: No se encontraron elementos DOM');
        return;
    }
    
    // Limpiar resultados anteriores
    listaItems.innerHTML = '';
    
    if (resultados.length === 0) {
        listaItems.innerHTML = '<div class="lista-resultado-item sin-resultados">No se encontraron instituciones</div>';
    } else {
        for (var i = 0; i < resultados.length; i++) {
            var inst = resultados[i];
            var div = document.createElement('div');
            div.className = 'lista-resultado-item';
            div.textContent = inst.nombre;
            (function(institucion) {
                div.onclick = function() { seleccionarInstitucion(institucion); };
            })(inst);
            listaItems.appendChild(div);
        }
    }
    
    // MOSTRAR LA LISTA - usando setAttribute para forzar
    listaContainer.setAttribute('style', 'display: block !important;');
    
    console.log('Lista visible, style:', listaContainer.getAttribute('style'));
}

/**
 * Seleccionar una institución de la lista
 */
function seleccionarInstitucion(inst) {
    institucionSeleccionada = inst;
    document.getElementById('nombreInstitucion').value = inst.nombre;
    document.getElementById('codigoInstitucion').value = inst.codigo;
    document.getElementById('listaResultadosInstitucion').style.display = 'none';
    document.getElementById('carreraEstudio').value = '';
    document.getElementById('codigoCarrera').value = '';
    mostrarNotificacion('Institución seleccionada', 'success');
}

/**
 * Buscar carrera educativa - USA FUNCIÓN DEL CATÁLOGO
 */
function buscarCarreraEducativa() {
    const codInstitucion = document.getElementById('codigoInstitucion').value;
    const texto = document.getElementById('carreraEstudio').value.trim();
    
    console.log('Buscando carrera - Institución:', codInstitucion, 'Texto:', texto);
    
    if (!codInstitucion) {
        mostrarNotificacion('Primero seleccione una institución educativa', 'warning');
        return;
    }
    
    // Verificar si la función existe
    if (typeof buscarCarrera !== 'function') {
        console.error('ERROR: buscarCarrera no está definida');
        mostrarNotificacion('Error: Catálogo no cargado', 'error');
        return;
    }
    
    // Buscar carreras
    const carreras = buscarCarrera(codInstitucion, texto, 50);
    console.log('Carreras encontradas:', carreras.length);
    
    // Mostrar resultados
    mostrarResultadosCarrera(carreras);
}

/**
 * Mostrar resultados de carreras en el DOM
 */
function mostrarResultadosCarrera(carreras) {
    console.log('mostrarResultadosCarrera:', carreras.length, 'carreras');
    
    var listaItems = document.getElementById('itemsCarrera');
    var listaContainer = document.getElementById('listaResultadosCarrera');
    
    if (!listaItems || !listaContainer) {
        console.error('ERROR: No se encontraron elementos DOM de carrera');
        return;
    }
    
    // Limpiar
    listaItems.innerHTML = '';
    
    if (carreras.length === 0) {
        listaItems.innerHTML = '<div class="lista-resultado-item sin-resultados">No se encontraron carreras</div>';
    } else {
        for (var i = 0; i < carreras.length; i++) {
            var carr = carreras[i];
            var div = document.createElement('div');
            div.className = 'lista-resultado-item';
            div.textContent = carr.nombre;
            (function(carrera) {
                div.onclick = function() { seleccionarCarrera(carrera); };
            })(carr);
            listaItems.appendChild(div);
        }
    }
    
    // MOSTRAR LA LISTA
    listaContainer.setAttribute('style', 'display: block !important;');
    
    console.log('Lista carrera visible, style:', listaContainer.getAttribute('style'));
}

/**
 * Seleccionar una carrera de la lista
 */
function seleccionarCarrera(carr) {
    document.getElementById('carreraEstudio').value = carr.nombre;
    document.getElementById('codigoCarrera').value = carr.codigo;
    document.getElementById('listaResultadosCarrera').style.display = 'none';
    mostrarNotificacion('Carrera seleccionada', 'success');
}

/**
 * Cerrar listas de resultados al hacer clic fuera
 */
document.addEventListener('click', function(e) {
    const listaInst = document.getElementById('listaResultadosInstitucion');
    const listaCarr = document.getElementById('listaResultadosCarrera');
    const inputInst = document.getElementById('nombreInstitucion');
    const inputCarr = document.getElementById('carreraEstudio');
    
    // Incluir los botones de búsqueda y el contenedor input-buscar-grupo
    const esBotonBuscarInst = e.target.closest('.input-buscar-grupo') !== null || 
                              e.target.textContent === 'Buscar' ||
                              e.target.classList.contains('btn-buscar-modal');
    
    if (listaInst && !listaInst.contains(e.target) && e.target !== inputInst && !esBotonBuscarInst) {
        listaInst.style.display = 'none';
    }
    if (listaCarr && !listaCarr.contains(e.target) && e.target !== inputCarr && !esBotonBuscarInst) {
        listaCarr.style.display = 'none';
    }
});

// ========== FLUJO DE GRABACIÓN Y CONFIRMACIÓN ==========

/**
 * Al hacer clic en Aceptar (desde tab Trabajador), validar y regresar a Resumen
 */
function aceptarFormulario() {
    // Verificar si es una baja (tiene motivo de baja seleccionado)
    const motivoBaja = document.getElementById('motivoBaja');

    if (motivoBaja && motivoBaja.value) {
        // Es una BAJA - procesar diferente
        if (!procesarBajaTrabajador()) return;

        // Marcar categoría como baja (punto rojo) en el tabResumen
        const checkTrabajador = document.getElementById('checkTrabajador');
        if (checkTrabajador) {
            checkTrabajador.innerHTML = '<span style="color: #dc3545; font-weight: bold;">●</span> <span>Trabajador</span>';
        }

        // Cambiar al tab "Resumen de Prestadores" 
        const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
        if (tabResumenBtn) {
            cambiarCategoria(tabResumenBtn, 'resumen');
        }

        // Modificar el botón Grabar del tabResumen para procesar baja
        const tabResumen = document.getElementById('tabResumen');
        const btnGrabarResumen = tabResumen?.querySelector('.btn-modal-accion.primario');
        if (btnGrabarResumen) {
            btnGrabarResumen.setAttribute('onclick', 'grabarBajaTrabajador()');
        }

        mostrarNotificacion('Datos de baja preparados. Presione Grabar para confirmar.', 'info');
        return;
    }

    // Proceso normal de ALTA/MODIFICACIÓN
    // 1. Validar formulario
    if (!validarFormularioTrabajador()) {
        return; // validarFormularioTrabajador ya muestra el mensaje de error
    }

    // 2. Marcar categoría "Trabajador" como completada (check verde)
    marcarCategoriaCompletada('Trabajador');

    // 3. Cambiar a pestaña Resumen
    const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
    if (tabResumenBtn) {
        cambiarCategoria(tabResumenBtn, 'resumen');
    }

    // 4. Restaurar el botón Grabar a su función original (por si estaba modificado)
    const tabResumen = document.getElementById('tabResumen');
    const btnGrabarResumen = tabResumen?.querySelector('.btn-modal-accion.primario');
    if (btnGrabarResumen) {
        btnGrabarResumen.setAttribute('onclick', 'grabarDesdeResumen()');
    }

    // 5. Mensaje de éxito
    mostrarNotificacion('Datos de trabajador guardados correctamente', 'success');
}

/**
 * Validar formulario de trabajador antes de aceptar
 */
function validarFormularioTrabajador() {
    const errores = [];

    // Validar campos requeridos
    const camposRequeridos = [
        { id: 'tipoTrabajador', nombre: 'Tipo de trabajador' },
        { id: 'regimenLaboral', nombre: 'Régimen laboral' },
        { id: 'categoriaOcupacional', nombre: 'Categoría ocupacional' },
        { id: 'nombreOcupacion', nombre: 'Ocupación' },
        { id: 'tipoContrato', nombre: 'Tipo de contrato' },
        { id: 'fechaInicioPeriodo', nombre: 'Fecha inicio período' }
    ];

    camposRequeridos.forEach(campo => {
        const elemento = document.getElementById(campo.id);
        if (elemento && !elemento.value) {
            errores.push(`- ${campo.nombre}`);
        }
    });

    if (errores.length > 0) {
        mostrarNotificacion(
            `Complete los siguientes campos obligatorios:\n${errores.join('\n')}`,
            'warning'
        );
        return false;
    }

    return true;
}

/**
 * Marcar categoría como completada con check verde
 */
function marcarCategoriaCompletada(categoria) {
    const checkId = `check${categoria}`;
    const checkElement = document.getElementById(checkId);

    if (checkElement) {
        checkElement.classList.add('completado');
        // Obtener el último span que contiene el nombre de la categoría (no el símbolo)
        const spans = checkElement.querySelectorAll('span');
        const nombreCategoria = spans.length > 1 ? spans[spans.length - 1].textContent : categoria;
        checkElement.innerHTML = `
            <i class="fas fa-check-circle" style="color: #28a745; font-size: 20px; margin-right: 8px;"></i>
            <span>${nombreCategoria}</span>
        `;
    }
}

/**
 * Grabar desde el tab Resumen (botón Grabar)
 */
function grabarDesdeResumen() {
    // Verificar que al menos una categoría esté completada
    const categoriasCompletadas = [
        'checkTrabajador',
        'checkPensionista',
        'checkFormacionLaboral',
        'checkPersonalTerceros'
    ].filter(id => {
        const elem = document.getElementById(id);
        return elem && elem.querySelector('.fa-check-circle');
    });

    if (categoriasCompletadas.length === 0) {
        mostrarNotificacion('Debe completar al menos una categoría antes de grabar', 'warning');
        return;
    }

    // Mostrar pantalla de confirmación
    grabarRegistro();
}

/**
 * Ocultar secciones del formulario
 */
function ocultarSeccionesFormulario() {
    const secciones = [
        'seccionDatosLaborales',
        'seccionSeguridadSocial',
        'seccionSituacionEducativa',
        'seccionDatosTributarios',
        'accionesFormulario',
        'notaAyuda'
    ];

    secciones.forEach(id => {
        const elem = document.getElementById(id);
        if (elem) elem.style.display = 'none';
    });
}

/**
 * Retornar al formulario desde pantalla de resumen
 */
function retornarFormulario() {
    // Ocultar pantalla de resumen
    const pantallaResumen = document.getElementById('pantallaResumenChecks');
    if (pantallaResumen) {
        pantallaResumen.style.display = 'none';
    }

    // Mostrar secciones del formulario
    const secciones = [
        'seccionDatosLaborales',
        'seccionSeguridadSocial',
        'seccionSituacionEducativa',
        'seccionDatosTributarios',
        'accionesFormulario',
        'notaAyuda'
    ];

    secciones.forEach(id => {
        const elem = document.getElementById(id);
        if (elem) elem.style.display = 'block';
    });
}

/**
 * Grabar el registro y mostrar pantalla de confirmación
 */
function grabarRegistro() {
    // Guardar el trabajador en el array y storage
    if (personaEncontrada && !modoEdicion) {
        // Helper para obtener texto de select
        const getSelectText = (id) => {
            const el = document.getElementById(id);
            return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : '';
        };

        // Helper para obtener valor de select
        const getSelectValue = (id) => {
            const el = document.getElementById(id);
            return el ? el.value : '';
        };

        // Determinar la categoría basándose en qué checks están completados
        let categoria = 'TRA'; // Por defecto Trabajador
        const checkTrabajador = document.getElementById('checkTrabajador');
        const checkPensionista = document.getElementById('checkPensionista');
        const checkFormacionLaboral = document.getElementById('checkFormacionLaboral');



        // Si hay múltiples categorías completadas, concatenar
        const categoriasCompletadas = [];
        if (checkTrabajador && checkTrabajador.classList.contains('completado')) categoriasCompletadas.push('TRA');
        if (checkPensionista && checkPensionista.classList.contains('completado')) categoriasCompletadas.push('PEN');
        if (checkFormacionLaboral && checkFormacionLaboral.classList.contains('completado')) categoriasCompletadas.push('PFL');

        if (categoriasCompletadas.length > 1) {
            categoria = categoriasCompletadas.join(' - ');
        } else if (categoriasCompletadas.length === 1) {
            categoria = categoriasCompletadas[0];
        }

        // Crear nuevo trabajador con todos los datos
        const nuevoTrabajador = {
            id: trabajadoresRegistrados.length + 1,
            categoria: categoria,
            tipoDoc: 'L.E / DNI',
            numDoc: personaEncontrada.numDoc,
            apellidos: `${personaEncontrada.apellidoPaterno} ${personaEncontrada.apellidoMaterno}`,
            nombres: personaEncontrada.nombres,
            fechaNac: personaEncontrada.fechaNacimiento,
            sexo: personaEncontrada.sexo === 'MASCULINO' ? 'Masculino' : 'Femenino',
            estado: 'Activo',
            estadoCivil: personaEncontrada.estadoCivil,
            paisEmisor: personaEncontrada.paisEmisor || 'PERÚ',
            direccion: personaEncontrada.direccion || document.getElementById('primeraDireccion')?.textContent || '',
            nacionalidad: getSelectValue('nacionalidad') || 'PERU',
            correo: document.getElementById('correoElectronico')?.value || '',
            codigoTelefono: getSelectValue('codigoTelefono') || '',
            numeroTelefono: document.getElementById('numeroTelefono')?.value || '',
            datosLaborales: {
                tipoTrabajador: getSelectText('tipoTrabajador'),
                tipoTrabajadorValue: getSelectValue('tipoTrabajador'),
                regimenLaboral: getSelectText('regimenLaboral'),
                regimenLaboralValue: getSelectValue('regimenLaboral'),
                categoriaOcupacional: getSelectText('categoriaOcupacional'),
                categoriaOcupacionalValue: getSelectValue('categoriaOcupacional'),
                tipoContrato: getSelectText('tipoContrato'),
                tipoContratoValue: getSelectValue('tipoContrato'),
                ocupacion: document.getElementById('nombreOcupacion')?.value || '',
                codigoOcupacion: document.getElementById('codigoOcupacion')?.value || '',
                fechaInicio: document.getElementById('fechaInicioPeriodo')?.value || '',
                fechaInicioTipo: document.getElementById('fechaInicioTipo')?.value || '',
                fechaFin: document.getElementById('fechaFinPeriodo')?.value || '',
                fechaFinInput: document.getElementById('fechaFinPeriodo')?.value || '',
                fechaFinTipo: document.getElementById('fechaFinTipo')?.value || '',
                fechaFinTipoInput: document.getElementById('fechaFinTipo')?.value || '',
                motivoBaja: getSelectText('motivoBaja'),
                motivoBajaValue: getSelectValue('motivoBaja'),
                tipoPago: getSelectText('tipoPago'),
                tipoPagoValue: getSelectValue('tipoPago'),
                banco: getSelectText('banco'), // NUEVO
                bancoValue: getSelectValue('banco'), // NUEVO
                numeroCuenta: document.getElementById('cuentaBancaria')?.value || '', // NUEVO
                periodicidad: getSelectText('periodicidadPago'),
                periodicidadValue: getSelectValue('periodicidadPago'),
                remuneracion: document.getElementById('montoRemuneracion')?.value || '',
                establecimiento: getSelectText('establecimiento'),
                establecimientoValue: getSelectValue('establecimiento'),
                codLocal: document.getElementById('codLocal')?.value || '',
                localText: document.getElementById('localSelect')?.options[document.getElementById('localSelect')?.selectedIndex]?.text || '',
                localValue: document.getElementById('localSelect')?.value || '',
                tipoLocal: document.getElementById('tipoLocal')?.value || '',
                situacionEspecial: getSelectText('situacionEspecial'),
                situacionEspecialValue: getSelectValue('situacionEspecial'),
                jornadaMaxima: document.getElementById('jornadaMaxima')?.checked ? 'SI' : 'NO',
                jornadaAtipica: document.getElementById('jornadaAtipica')?.checked ? 'SI' : 'NO',
                horarioNocturno: document.getElementById('horarioNocturno')?.checked ? 'SI' : 'NO',
                discapacidad: document.querySelector('input[name="discapacidad"]:checked')?.value || 'NO',
                sindicalizado: document.querySelector('input[name="sindicalizado"]:checked')?.value || 'NO'
            },
            seguridadSocial: {
                regimenSalud: getSelectText('regimenSalud'),
                regimenSaludValue: getSelectValue('regimenSalud'),
                entidadEPS: getSelectValue('entidadEPS'),
                fechaInicioSalud: document.getElementById('fechaInicioSalud')?.value || '',
                fechaFinSalud: document.getElementById('fechaFinSalud')?.value || '', // INCORPORADO
                regimenPensionario: getSelectText('regimenPensionario'),
                regimenPensionarioValue: getSelectValue('regimenPensionario'),
                cuspp: document.getElementById('cuspp')?.value || '',
                fechaInicioPension: document.getElementById('fechaInicioPension')?.value || '',
                fechaFinPension: document.getElementById('fechaFinPension')?.value || '', // INCORPORADO
                aportaSCTR: document.querySelector('input[name="aportaSCTR"]:checked')?.value || 'NO',
                coberturaPension: document.querySelector('input[name="coberturaPension"]:checked')?.value || '',
                coberturaSalud: document.querySelector('input[name="coberturaSalud"]:checked')?.value || '',
                fechaInicioCobertura: document.getElementById('fechaInicioCobertura')?.value || '',
                fechaFinCobertura: document.getElementById('fechaFinCobertura')?.value || ''
            },
            situacionEducativa: getSelectText('situacionEducativa'),
            situacionEducativaValue: getSelectValue('situacionEducativa'),
            estudios: [...estudiosAgregados],
            datosTributarios: {
                rentasExoneradas: document.querySelector('input[name="rentasExoneradas"]:checked')?.value || 'NO',
                convenioDobleImposicion: document.querySelector('input[name="convenioDobleImposicion"]:checked')?.value || 'NO',
                paisConvenio: getSelectValue('paisConvenio') // Nuevo campo
            },
            datosFormacionLaboral: {
                modalidad: document.getElementById('modalidadFormativa')?.value || '',
                seguroMedico: document.querySelector('input[name="seguroMedico"]:checked')?.value || '',
                situacionEducativa: document.getElementById('situacionEducativaFormacion')?.value || '',
                ocupacion: document.getElementById('nombreOcupacionFormacion')?.value || '',
                codigoOcupacion: document.getElementById('codigoOcupacionFormacion')?.value || '',
                centroFormacion: document.querySelector('input[name="centroFormacion"]:checked')?.value || '',
                fechaInicio: document.getElementById('fechaInicioFormacion')?.value || '',
                fechaFin: document.getElementById('fechaFinFormacion')?.value || '',
                establecimiento: document.getElementById('establecimientoFormacion')?.value || '',
                discapacidad: document.querySelector('input[name="discapacidadFormacion"]:checked')?.value || 'NO',
                horarioNocturno: document.querySelector('input[name="horarioNocturnoFormacion"]:checked')?.value || 'NO'
            },
            datosPensionista: {
                tipoPensionista: getSelectValue('tipoPensionista'),
                tipoPensionistaText: getSelectText('tipoPensionista'),
                fechaInicio: document.getElementById('fechaInicioPensionista')?.value || '',
                fechaFin: document.getElementById('fechaFinPensionista')?.value || '',
                motivoFin: getSelectValue('motivoFinPensionista'),
                motivoFinText: getSelectText('motivoFinPensionista'),
                regimenPensionario: getSelectValue('regimenPensionarioPensionista'),
                regimenPensionarioText: getSelectText('regimenPensionarioPensionista'),
                tipoPago: getSelectValue('tipoPagoPensionista'),
                tipoPagoText: getSelectText('tipoPagoPensionista'),
                banco: getSelectText('entidadBancariaPensionista'),
                bancoValue: getSelectValue('entidadBancariaPensionista'),
                numeroCuenta: document.getElementById('cuentaBancariaPensionista')?.value || '',
                situacion: document.getElementById('situacionPensionista')?.textContent || 'ACTIVO'
            }
        };

        trabajadoresRegistrados.push(nuevoTrabajador);
        guardarTrabajadoresStorage();

        // Recargar la tabla para mostrar el nuevo trabajador
        cargarTablaTrabajadores();
    } else if (modoEdicion && trabajadorEditando >= 0) {
        // Helper para obtener texto de select
        const getSelectText = (id) => {
            const el = document.getElementById(id);
            return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : '';
        };

        // Helper para obtener valor de select
        const getSelectValue = (id) => {
            const el = document.getElementById(id);
            return el ? el.value : '';
        };

        const trabajador = trabajadoresRegistrados[trabajadorEditando];

        // Actualizar datos básicos
        trabajador.nacionalidad = getSelectValue('nacionalidad') || 'PERU';
        trabajador.correo = document.getElementById('correoElectronico')?.value || '';
        trabajador.codigoTelefono = getSelectValue('codigoTelefono') || '';
        trabajador.numeroTelefono = document.getElementById('numeroTelefono')?.value || '';

        // Actualizar sub-objetos
        trabajador.datosLaborales = {
            tipoTrabajador: getSelectText('tipoTrabajador'),
            tipoTrabajadorValue: getSelectValue('tipoTrabajador'),
            regimenLaboral: getSelectText('regimenLaboral'),
            regimenLaboralValue: getSelectValue('regimenLaboral'),
            categoriaOcupacional: getSelectText('categoriaOcupacional'),
            categoriaOcupacionalValue: getSelectValue('categoriaOcupacional'),
            tipoContrato: getSelectText('tipoContrato'),
            tipoContratoValue: getSelectValue('tipoContrato'),
            ocupacion: document.getElementById('nombreOcupacion')?.value || '',
            codigoOcupacion: document.getElementById('codigoOcupacion')?.value || '',
            fechaInicio: document.getElementById('fechaInicioPeriodo')?.value || '',
            fechaInicioTipo: document.getElementById('fechaInicioTipo')?.value || '',
            fechaFin: document.getElementById('fechaFinPeriodo')?.value || '',
            fechaFinInput: document.getElementById('fechaFinPeriodo')?.value || '',
            fechaFinTipo: document.getElementById('fechaFinTipo')?.value || '',
            fechaFinTipoInput: document.getElementById('fechaFinTipo')?.value || '',
            motivoBaja: getSelectText('motivoBaja'),
            motivoBajaValue: getSelectValue('motivoBaja'),
            tipoPago: getSelectText('tipoPago'),
            tipoPagoValue: getSelectValue('tipoPago'),
            banco: getSelectText('entidadBancaria'),
            bancoValue: getSelectValue('entidadBancaria'),
            numeroCuenta: document.getElementById('cuentaBancaria')?.value || '',
            periodicidad: getSelectText('periodicidadPago'),
            periodicidadValue: getSelectValue('periodicidadPago'),
            remuneracion: document.getElementById('montoRemuneracion')?.value || '',
            establecimiento: getSelectText('establecimiento'),
            establecimientoValue: getSelectValue('establecimiento'),
            situacionEspecial: getSelectText('situacionEspecial'),
            situacionEspecialValue: getSelectValue('situacionEspecial'),
            jornadaMaxima: document.getElementById('jornadaMaxima')?.checked ? 'SI' : 'NO',
            jornadaAtipica: document.getElementById('jornadaAtipica')?.checked ? 'SI' : 'NO',
            horarioNocturno: document.getElementById('horarioNocturno')?.checked ? 'SI' : 'NO',
            discapacidad: document.querySelector('input[name="discapacidad"]:checked')?.value || 'NO',
            sindicalizado: document.querySelector('input[name="sindicalizado"]:checked')?.value || 'NO'
        };

        trabajador.seguridadSocial = {
            regimenSalud: getSelectText('regimenSalud'),
            regimenSaludValue: getSelectValue('regimenSalud'),
            entidadEPS: getSelectValue('entidadEPS'),
            fechaInicioSalud: document.getElementById('fechaInicioSalud')?.value || '',
            fechaFinSalud: document.getElementById('fechaFinSalud')?.value || '', // INCORPORADO
            regimenPensionario: getSelectText('regimenPensionario'),
            regimenPensionarioValue: getSelectValue('regimenPensionario'),
            cuspp: document.getElementById('cuspp')?.value || '',
            fechaInicioPension: document.getElementById('fechaInicioPension')?.value || '',
            fechaFinPension: document.getElementById('fechaFinPension')?.value || '', // INCORPORADO
            aportaSCTR: document.querySelector('input[name="aportaSCTR"]:checked')?.value || 'NO',
            coberturaPension: document.querySelector('input[name="coberturaPension"]:checked')?.value || '',
            coberturaSalud: document.querySelector('input[name="coberturaSalud"]:checked')?.value || '',
            fechaInicioCobertura: document.getElementById('fechaInicioCobertura')?.value || '',
            fechaFinCobertura: document.getElementById('fechaFinCobertura')?.value || ''
        };

        trabajador.situacionEducativa = getSelectText('situacionEducativa');
        trabajador.situacionEducativaValue = getSelectValue('situacionEducativa');
        trabajador.estudios = [...estudiosAgregados];

        trabajador.datosTributarios = {
            rentasExoneradas: document.querySelector('input[name="rentasExoneradas"]:checked')?.value || 'NO',
            convenioDobleImposicion: document.querySelector('input[name="convenioDobleImposicion"]:checked')?.value || 'NO',
            paisConvenio: getSelectValue('paisConvenio')
        };

        trabajador.datosFormacionLaboral = {
            modalidad: document.getElementById('modalidadFormativa')?.value || '',
            seguroMedico: document.querySelector('input[name="seguroMedico"]:checked')?.value || '',
            situacionEducativa: document.getElementById('situacionEducativaFormacion')?.value || '',
            ocupacion: document.getElementById('nombreOcupacionFormacion')?.value || '',
            codigoOcupacion: document.getElementById('codigoOcupacionFormacion')?.value || '',
            centroFormacion: document.querySelector('input[name="centroFormacion"]:checked')?.value || '',
            fechaInicio: document.getElementById('fechaInicioFormacion')?.value || '',
            fechaFin: document.getElementById('fechaFinFormacion')?.value || '',
            establecimiento: document.getElementById('establecimientoFormacion')?.value || '',
            discapacidad: document.querySelector('input[name="discapacidadFormacion"]:checked')?.value || 'NO',
            horarioNocturno: document.querySelector('input[name="horarioNocturnoFormacion"]:checked')?.value || 'NO'
        };

        trabajador.datosPensionista = {
            tipoPensionista: getSelectValue('tipoPensionista'),
            tipoPensionistaText: getSelectText('tipoPensionista'),
            fechaInicio: document.getElementById('fechaInicioPensionista')?.value || '',
            fechaFin: document.getElementById('fechaFinPensionista')?.value || '',
            motivoFin: getSelectValue('motivoFinPensionista'),
            motivoFinText: getSelectText('motivoFinPensionista'),
            regimenPensionario: getSelectValue('regimenPensionarioPensionista'),
            regimenPensionarioText: getSelectText('regimenPensionarioPensionista'),
            tipoPago: getSelectValue('tipoPagoPensionista'),
            tipoPagoText: getSelectText('tipoPagoPensionista'),
            banco: getSelectText('entidadBancariaPensionista'),
            bancoValue: getSelectValue('entidadBancariaPensionista'),
            numeroCuenta: document.getElementById('cuentaBancariaPensionista')?.value || '',
            situacion: document.getElementById('situacionPensionista')?.textContent || 'ACTIVO'
        };

        guardarTrabajadoresStorage();
        cargarTablaTrabajadores();
    }

    // Ocultar pantalla de resumen
    const pantallaResumen = document.getElementById('pantallaResumenChecks');
    if (pantallaResumen) {
        pantallaResumen.style.display = 'none';
    }

    // Ocultar datos de identificación y categoría
    const datosIdentificacion = document.getElementById('seccionDatosIdentificacion');
    if (datosIdentificacion) datosIdentificacion.style.display = 'none';

    const seccionCategoria = document.getElementById('seccionCategoria');
    if (seccionCategoria) seccionCategoria.style.display = 'none';

    // Llenar datos de confirmación
    llenarDatosConfirmacion();

    // Mostrar pantalla de confirmación
    const pantallaConfirmacion = document.getElementById('pantallaConfirmacionGrabado');
    if (pantallaConfirmacion) {
        pantallaConfirmacion.style.display = 'block';
    }

    mostrarNotificacion('Registro grabado exitosamente', 'success');
}

/**
 * Llenar datos en la pantalla de confirmación
 */
function llenarDatosConfirmacion() {
    // Obtener número de documento del elemento visible
    const tipoNumDocText = document.getElementById('tipoNumeroDoc')?.textContent || '';
    const numDoc = tipoNumDocText.includes('-') ? tipoNumDocText.split('-').pop().trim() : '';

    // Llenar campos de confirmación
    const confTipoNumDoc = document.getElementById('confTipoNumDoc');
    if (confTipoNumDoc) {
        confTipoNumDoc.textContent = `L.E / DNI - ${personaEncontrada?.numDoc || numDoc || ''}`;
    }

    const confNombres = document.getElementById('confNombres');
    if (confNombres) {
        if (personaEncontrada) {
            const nombreCompleto = [
                personaEncontrada.apellidoPaterno,
                personaEncontrada.apellidoMaterno,
                personaEncontrada.nombres
            ].filter(Boolean).join(' ');
            confNombres.textContent = nombreCompleto.toUpperCase();
        } else {
            confNombres.textContent = document.getElementById('apellidosNombres')?.textContent || '';
        }
    }

    const confFechaNac = document.getElementById('confFechaNac');
    if (confFechaNac) {
        confFechaNac.textContent = personaEncontrada?.fechaNacimiento ||
            document.getElementById('fechaNacimiento')?.textContent || '';
    }
}

/**
 * Retornar al inicio (tabla de trabajadores)
 */
function retornarInicio() {
    // Ocultar pantalla de confirmación de grabado (alta)
    const pantallaConfirmacion = document.getElementById('pantallaConfirmacionGrabado');
    if (pantallaConfirmacion) {
        pantallaConfirmacion.style.display = 'none';
    }

    // Ocultar pantalla de confirmación de baja
    const pantallaConfirmacionBaja = document.getElementById('pantallaConfirmacionBaja');
    if (pantallaConfirmacionBaja) {
        pantallaConfirmacionBaja.style.display = 'none';
    }

    // Ocultar el formulario de registro
    const vistaFormulario = document.getElementById('vistaFormularioRegistro');
    if (vistaFormulario) {
        vistaFormulario.style.display = 'none';
    }

    // Mostrar la lista de trabajadores (tabla inicial)
    const vistaLista = document.getElementById('vistaListaTrabajadores');
    if (vistaLista) {
        vistaLista.style.display = 'block';
    }

    // Actualizar la tabla de trabajadores para reflejar los cambios (incluyendo bajas)
    cargarTablaTrabajadores();

    // Resetear variables
    personaEncontrada = null;
    modoEdicion = false;
    trabajadorEditando = null;

    // Limpiar formulario
    limpiarFormularioRegistro();
}

/**
 * Limpiar el formulario de registro
 */
function limpiarFormularioRegistro() {
    // Limpiar datos de identificación
    const camposTexto = ['tipoNumeroDoc', 'fechaNacimiento', 'paisEmisor', 'apellidosNombres', 'sexoPersona', 'estadoCivil'];
    camposTexto.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '';
    });

    // Limpiar campos de formulario
    const inputs = document.querySelectorAll('#vistaFormularioRegistro input, #vistaFormularioRegistro select');
    inputs.forEach(input => {
        if (input.type === 'checkbox' || input.type === 'radio') {
            input.checked = false;
        } else {
            input.value = '';
        }
    });

    // Ocultar secciones adicionales
    const seccionesOcultar = ['datosAdicionales', 'seccionCategoria', 'seccionDatosLaborales',
        'seccionSeguridadSocial', 'seccionSituacionEducativa', 'seccionDatosTributarios',
        'accionesFormulario', 'notaAyuda', 'pantallaResumenChecks', 'pantallaConfirmacionGrabado'];

    seccionesOcultar.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

/**
 * Imprimir CIR (Constancia de Información Registrada)
 */
function imprimirCIR(event) {
    if (event) event.preventDefault();

    // Recopilar datos del formulario para el CIR
    const datosCIR = recopilarDatosCIR();

    // Generar y abrir el PDF
    generarPDFConstancia(datosCIR);
}

/**
 * Recopilar todos los datos para el CIR
 */
function recopilarDatosCIR() {
    // Obtener datos del empleador desde session
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');

    // Obtener número de documento del elemento visible
    const tipoNumDocText = document.getElementById('tipoNumeroDoc')?.textContent || '';
    const numDocVisible = tipoNumDocText.includes('-') ? tipoNumDocText.split('-').pop().trim() : '';

    // Obtener apellidos y nombres del elemento visible
    const apellidosNombresText = document.getElementById('apellidosNombres')?.textContent || '';
    let apellidoPaterno = '', apellidoMaterno = '', nombres = '';
    if (apellidosNombresText.includes(',')) {
        const partes = apellidosNombresText.split(',');
        const apellidos = partes[0].trim().split(' ');
        apellidoPaterno = apellidos[0] || '';
        apellidoMaterno = apellidos.slice(1).join(' ') || '';
        nombres = partes[1]?.trim() || '';
    } else {
        const partes = apellidosNombresText.trim().split(' ');
        apellidoPaterno = partes[0] || '';
        apellidoMaterno = partes[1] || '';
        nombres = partes.slice(2).join(' ') || '';
    }

    // Helper para formatear fecha
    const formatearFecha = (fecha) => {
        if (!fecha) return '';
        if (fecha.includes('/')) return fecha;
        const p = fecha.split('-');
        return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : fecha;
    };

    // Helper para obtener texto de select
    const getSelectText = (id) => {
        const el = document.getElementById(id);
        return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : '';
    };

    return {
        empleador: {
            ruc: usuarioData.ruc || '20602311032',
            razonSocial: usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.'
        },
        trabajador: {
            tipoDoc: 'L.E / DNI',
            numDoc: personaEncontrada?.numDoc || numDocVisible || '',
            fechaNacimiento: personaEncontrada?.fechaNacimiento || document.getElementById('fechaNacimiento')?.textContent || '',
            paisDoc: personaEncontrada?.paisEmisor || document.getElementById('paisEmisor')?.textContent || 'PERÚ',
            apellidoPaterno: personaEncontrada?.apellidoPaterno || apellidoPaterno,
            apellidoMaterno: personaEncontrada?.apellidoMaterno || apellidoMaterno,
            nombres: personaEncontrada?.nombres || nombres,
            sexo: personaEncontrada?.sexo || document.getElementById('sexoPersona')?.textContent || '',
            estadoCivil: personaEncontrada?.estadoCivil || document.getElementById('estadoCivil')?.textContent || 'SOLTERO',
            nacionalidad: document.getElementById('nacionalidad')?.value || 'PERU',
            telefono: document.getElementById('numeroTelefono')?.value || '',
            correo: document.getElementById('correoElectronico')?.value || '',
            direccion: document.getElementById('primeraDireccion')?.textContent || ''
        },
        datosLaborales: {
            fechaInicio: formatearFecha(document.getElementById('fechaInicioPeriodo')?.value),
            fechaFin: formatearFecha(document.getElementById('fechaFinPeriodo')?.value),
            motivoBaja: getSelectText('motivoBaja'),
            tipoTrabajador: getSelectText('tipoTrabajador'),
            regimenLaboral: getSelectText('regimenLaboral'),
            categoriaOcupacional: getSelectText('categoriaOcupacional'),
            ocupacion: document.getElementById('nombreOcupacion')?.value || '',
            tipoContrato: getSelectText('tipoContrato'),
            tipoPago: getSelectText('tipoPago'),
            periodicidad: getSelectText('periodicidadPago'),
            remuneracion: document.getElementById('montoRemuneracion')?.value || '',
            discapacidad: document.querySelector('input[name="discapacidad"]:checked')?.value || 'NO',
            sindicalizado: document.querySelector('input[name="sindicalizado"]:checked')?.value || 'NO',
            situacionEspecial: getSelectText('situacionEspecial') || 'NINGUNA',
            situacion: 'Activo'
        },
        establecimiento: {
            ruc: usuarioData.ruc || '20602311032',
            codigo: document.getElementById('codLocal')?.value || '0000',
            tipo: document.getElementById('tipoLocal')?.value || 'DOMICILIO FISCAL',
            direccion: document.getElementById('nombreLocal')?.value || ''
        },
        seguridadSocial: {
            regimenSalud: getSelectText('regimenSalud'),
            fechaInicioSalud: formatearFecha(document.getElementById('fechaInicioSalud')?.value),
            regimenPensionario: getSelectText('regimenPensionario'),
            fechaInicioPension: formatearFecha(document.getElementById('fechaInicioPension')?.value),
            cuspp: document.getElementById('cuspp')?.value || '',
            aportaSCTR: document.querySelector('input[name="aportaSCTR"]:checked')?.value || 'NO',
            coberturaPension: document.querySelector('input[name="coberturaPension"]:checked')?.value || '',
            coberturaSalud: document.querySelector('input[name="coberturaSalud"]:checked')?.value || ''
        },
        situacionEducativa: getSelectText('situacionEducativa'),
        datosTributarios: {
            rentasExoneradas: document.querySelector('input[name="rentasExoneradas"]:checked')?.value || 'NO',
            convenioDobleImposicion: document.querySelector('input[name="convenioDobleImposicion"]:checked')?.value || 'NO'
        }
    };
}


/**
 * Generar PDF de Constancia de Alta (Formato SUNAT Real)
 */
function generarPDFConstancia(datos) {
    const ventanaPDF = window.open('', '_blank');
    const fechaHora = new Date();
    const fechaFormato = fechaHora.toLocaleDateString('es-PE');
    const horaFormato = fechaHora.toLocaleTimeString('es-PE');
    const numeroOrden = Math.floor(Math.random() * 900000000) + 100000000;

    const contenidoHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Constancia de Alta del Trabajador - Formulario 1604-1</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        @page {
    size: A4;
    margin: 20mm 25mm;
}
        
        body { 
            font-family: Arial, sans-serif; 
            font-size: 10px; 
            color: #000; 
            background: #fff;
            line-height: 1.3;
        }
.pagina-constancia {
      width: 100%;
            max-width: 700px;
            margin: 0 auto;
            padding: 30px 40px;
            background: #fff;
            position: relative;
            min-height: 100vh;
}
        
        /* Marca de agua diagonal */
        /* Marca de agua diagonal */
.marca-agua {
    position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 28px;
            color: rgba(200, 0, 0, 0.15);
            font-weight: bold;
            white-space: nowrap;
            z-index: 1000;
            pointer-events: none;
            text-transform: uppercase;
            letter-spacing: 3px;
}
        /* Header estilo SUNAT real */
        .header-sunat {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 8px;
            padding-bottom: 5px;
            border-bottom: 1px solid #000;
        }
        
        .logo-sunat img {
            height: 45px;
            width: auto;
        }
        
        .header-texto {
            text-align: right;
            font-size: 9px;
            font-weight: bold;
        }
        
        /* Título principal */
        .titulo-constancia {
            text-align: center;
            margin: 20px 0 15px 0;
        }
        
        .titulo-constancia h1 {
            font-size: 13px;
            font-weight: bold;
            margin-bottom: 3px;
            letter-spacing: 0.5px;
        }
        
        .titulo-constancia h2 {
            font-size: 11px;
            font-weight: bold;
            margin-bottom: 2px;
        }
        
        .titulo-constancia h3 {
            font-size: 10px;
            font-weight: normal;
        }
        
        /* Texto de orden */
        .texto-orden {
            font-size: 9px;
            margin-bottom: 15px;
            text-align: justify;
        }
        
        /* Secciones */
        .seccion {
            margin-bottom: 10px;
        }
        
        .seccion-titulo {
            font-size: 10px;
            font-weight: bold;
            background: #d9d9d9;
            padding: 4px 8px;
            margin-bottom: 6px;
            border: 1px solid #999;
        }
        
        .seccion-subtitulo {
            font-size: 9px;
            font-weight: bold;
            font-style: italic;
            margin: 8px 0 4px 0;
        }
        
        /* Filas de datos */
        .fila-datos {
            display: flex;
            flex-wrap: wrap;
            margin-bottom: 3px;
            font-size: 9px;
        }
        
        .campo {
            margin-right: 20px;
            margin-bottom: 2px;
        }
        
        .campo-label {
            font-weight: bold;
        }
        
        .campo-valor {
            margin-left: 5px;
        }
        
        .campo-full {
            width: 100%;
        }
        
        /* Tablas estilo SUNAT */
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 5px 0;
            font-size: 9px;
        }
        
        th {
            background: #e6e6e6;
            border: 1px solid #000;
            padding: 4px 6px;
            text-align: center;
            font-weight: bold;
            font-size: 8px;
        }
        
        td {
            border: 1px solid #000;
            padding: 4px 6px;
            font-size: 9px;
        }
        
        /* Notas al final */
        .seccion-notas {
            margin-top: 15px;
            font-size: 8px;
            border: 1px solid #ccc;
            padding: 8px;
        }
        
        .seccion-notas strong {
            display: block;
            margin-bottom: 5px;
        }
        
        .base-legal {
            margin-top: 8px;
            font-size: 7px;
        }
        
        /* Footer */
        .footer-constancia {
            margin-top: 20px;
            padding-top: 10px;
            border-top: 1px solid #ccc;
            font-size: 8px;
            text-align: center;
            color: #666;
        }
        
        /* Nota educativa */
        .nota-educativa {
            margin-top: 15px;
            padding: 8px;
            background: #fff3cd;
            border: 1px solid #ffc107;
            text-align: center;
            font-size: 9px;
            font-weight: bold;
        }
        
    @media print {
            body {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
            
            .pagina-constancia {
                max-width: 100%;
                padding: 20px;
            }
            
            .marca-agua {
                position: fixed;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
        }
    </style>
</head>
<body>
    <!-- Marca de agua -->
  <!-- Marca de agua -->
<div class="marca-agua">DOCUMENTO SOLO PARA FINES EDUCATIVOS</div>
    
    <div class="pagina-constancia">
        <!-- Header SUNAT -->
        <div class="header-sunat">
            <div class="logo-sunat">
                <img src="img/sunat.png" alt="SUNAT" onerror="this.outerHTML='<div style=\\'background:#8B0000;color:#fff;padding:8px 15px;font-weight:bold;font-size:16px;\\'>SUNAT</div>'">
            </div>
            <div class="header-texto">
                T-Registro: Registro de Prestadores
            </div>
        </div>
        
        <!-- Título -->
        <div class="titulo-constancia">
            <h1>CONSTANCIA DE ALTA DEL TRABAJADOR</h1>
            <h2>Formulario 1604-1</h2>
            <h3>Comprobante de Información Registrada</h3>
        </div>
        
        <!-- Texto de orden -->
        <p class="texto-orden">
            Con el número de orden <strong>${numeroOrden}</strong> se realizó satisfactoriamente el registro del trabajador el ${fechaFormato} a las ${horaFormato}, según el siguiente detalle:
        </p>
        
        <!-- EMPLEADOR -->
        <div class="seccion">
            <div class="seccion-titulo">EMPLEADOR</div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Número de RUC:</span><span class="campo-valor">${datos.empleador.ruc}</span></div>
                <div class="campo"><span class="campo-label">Nombre o razón social:</span><span class="campo-valor">${datos.empleador.razonSocial}</span></div>
            </div>
        </div>
        
        <!-- TRABAJADOR - Datos de identificación -->
        <div class="seccion">
            <div class="seccion-titulo">TRABAJADOR - Datos de identificación</div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Tipo y número de documento:</span><span class="campo-valor">${datos.trabajador.tipoDoc} ${datos.trabajador.numDoc}</span></div>
                <div class="campo"><span class="campo-label">Fecha de nacimiento:</span><span class="campo-valor">${datos.trabajador.fechaNacimiento}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">País emisor del documento:</span><span class="campo-valor">${datos.trabajador.paisDoc}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo campo-full"><span class="campo-label">Apellidos y nombres:</span><span class="campo-valor">${datos.trabajador.apellidoPaterno} ${datos.trabajador.apellidoMaterno} ${datos.trabajador.nombres}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Sexo:</span><span class="campo-valor">${datos.trabajador.sexo}</span></div>
                <div class="campo"><span class="campo-label">Estado civil:</span><span class="campo-valor">${datos.trabajador.estadoCivil}</span></div>
                <div class="campo"><span class="campo-label">Nacionalidad:</span><span class="campo-valor">${datos.trabajador.nacionalidad}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Teléfono:</span><span class="campo-valor">${datos.trabajador.telefono || ''}</span></div>
                <div class="campo"><span class="campo-label">Correo electrónico:</span><span class="campo-valor">${datos.trabajador.correo || ''}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo campo-full"><span class="campo-label">Primera dirección:</span><span class="campo-valor">${datos.trabajador.direccion}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo campo-full"><span class="campo-label">Referente para Centro Asistencial EsSalud:</span><span class="campo-valor">${datos.trabajador.direccion}</span></div>
            </div>
        </div>
        
        <!-- TRABAJADOR - Datos laborales -->
        <div class="seccion">
            <div class="seccion-titulo">TRABAJADOR - Datos laborales</div>
            
            <div class="seccion-subtitulo">Periodos laborales:</div>
            <table>
                <tr>
                    <th style="width:25%">Fecha de inicio</th>
                    <th style="width:25%">Fecha de fin</th>
                    <th style="width:50%">Motivo de baja</th>
                </tr>
                <tr>
                    <td>${datos.datosLaborales.fechaInicio}</td>
                    <td>${datos.datosLaborales.fechaFin || ''}</td>
                    <td>${datos.datosLaborales.motivoBaja || '-'}</td>
                </tr>
            </table>
            
            <div class="seccion-subtitulo">Tipos de trabajador:</div>
            <table>
                <tr>
                    <th style="width:25%">Fecha de inicio</th>
                    <th style="width:25%">Fecha de fin</th>
                    <th style="width:50%">Tipo de trabajador</th>
                </tr>
                <tr>
                    <td>${datos.datosLaborales.fechaInicio}</td>
                    <td></td>
                    <td>${datos.datosLaborales.tipoTrabajador}</td>
                </tr>
            </table>
            
            <div class="seccion-subtitulo">Establecimientos donde labora:</div>
            <table>
                <tr>
                    <th>RUC del empleador</th>
                    <th>Código</th>
                    <th>Tipo</th>
                    <th>Establecimiento</th>
                </tr>
                <tr>
                    <td>${datos.establecimiento.ruc}</td>
                    <td>${datos.establecimiento.codigo}</td>
                    <td>${datos.establecimiento.tipo}</td>
                    <td>${datos.establecimiento.direccion}</td>
                </tr>
            </table>
            
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Régimen laboral:</span><span class="campo-valor">${datos.datosLaborales.regimenLaboral}</span></div>
                <div class="campo"><span class="campo-label">Categoría:</span><span class="campo-valor">${datos.datosLaborales.categoriaOcupacional}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Ocupación:</span><span class="campo-valor">${datos.datosLaborales.ocupacion}</span></div>
                <div class="campo"><span class="campo-label">Tipo de contrato:</span><span class="campo-valor">${datos.datosLaborales.tipoContrato}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Tipo de pago y periodicidad de ingreso:</span><span class="campo-valor">${datos.datosLaborales.tipoPago} / ${datos.datosLaborales.periodicidad}</span></div>
                <div class="campo"><span class="campo-label">Remuneración básica:</span><span class="campo-valor">${datos.datosLaborales.remuneracion || ''}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">¿Persona con discapacidad?</span><span class="campo-valor">${datos.datosLaborales.discapacidad}</span></div>
                <div class="campo"><span class="campo-label">¿Sindicalizado?</span><span class="campo-valor">${datos.datosLaborales.sindicalizado}</span></div>
                <div class="campo"><span class="campo-label">Jornada laboral:</span><span class="campo-valor"></span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Situación:</span><span class="campo-valor">${datos.datosLaborales.situacionEspecial || 'Ninguna'}</span></div>
                <div class="campo"><span class="campo-label">Situación:</span><span class="campo-valor">${datos.datosLaborales.situacion}</span></div>
            </div>
        </div>
        
        <!-- TRABAJADOR - Datos de seguridad social -->
        <div class="seccion">
            <div class="seccion-titulo">TRABAJADOR - Datos de seguridad social</div>
            
            <div class="seccion-subtitulo">Régimen de aseguramiento de salud:</div>
            <table>
                <tr>
                    <th>Régimen de salud</th>
                    <th>Fecha de inicio</th>
                    <th>Fecha de fin</th>
                    <th>Entidad Prestadora de Salud</th>
                </tr>
                <tr>
                    <td>${datos.seguridadSocial.regimenSalud}</td>
                    <td>${datos.seguridadSocial.fechaInicioSalud}</td>
                    <td></td>
                    <td></td>
                </tr>
            </table>
            
            <div class="seccion-subtitulo">Régimen pensionario:</div>
            <table>
                <tr>
                    <th>Régimen pensionario</th>
                    <th>Fecha de inicio</th>
                    <th>Fecha de fin</th>
                    <th>CUSPP</th>
                </tr>
                <tr>
                    <td>${datos.seguridadSocial.regimenPensionario}</td>
                    <td>${datos.seguridadSocial.fechaInicioPension}</td>
                    <td></td>
                    <td>${datos.seguridadSocial.cuspp || ''}</td>
                </tr>
            </table>
            
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Aporte al SCTR:</span><span class="campo-valor">${datos.seguridadSocial.aportaSCTR || ''}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Cobertura pensión:</span><span class="campo-valor">${datos.seguridadSocial.coberturaPension || ''}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Cobertura de salud:</span><span class="campo-valor">${datos.seguridadSocial.coberturaSalud || ''}</span></div>
            </div>
        </div>
        
        <!-- TRABAJADOR - Datos de la Situación Educativa -->
        <div class="seccion">
            <div class="seccion-titulo">TRABAJADOR - Datos de la Situación Educativa</div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Situación Educativa:</span><span class="campo-valor">${datos.situacionEducativa || ''}</span></div>
            </div>
        </div>
        
        <!-- TRABAJADOR - Datos adicionales referidos al ingreso -->
        <div class="seccion">
            <div class="seccion-titulo">TRABAJADOR - Datos adicionales referidos al ingreso</div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Número de RUC (CAS):</span><span class="campo-valor"></span></div>
                <div class="campo"><span class="campo-label">¿Percibe rentas de 5ta exoneradas (Inc. e) Art 19 de la LIR?</span><span class="campo-valor">${datos.datosTributarios.rentasExoneradas}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">¿Aplica convenio para evitar doble imposición?</span><span class="campo-valor">${datos.datosTributarios.convenioDobleImposicion}</span></div>
            </div>
        </div>
        
        <!-- Notas -->
        <div class="seccion-notas">
            <strong>Notas:</strong>
            <p>Los trabajadores que por primera vez ingresan a trabajar a un centro laboral se encuentran obligados a elegir un sistema pensionario y comunicarlo a su empleador, a través de la presentación del "Formato de Elección del Sistema Pensionario", dentro del plazo legal.</p>
            <p style="margin-top:5px;">El Empleador deberá consignar en el T-Registro, el régimen pensionario que corresponda al sistema elegido por el trabajador o el que aplique ante la falta de presentación del citado Formato, una vez finalizado el plazo legal de elección.</p>
            <div class="base-legal">
                <strong>Base Legal:</strong><br>
                Artículo 16° de la Ley N° 28991, modificado por el artículo 5° de la Ley N° 29903.
            </div>
        </div>
        
        <!-- Footer -->
        <div class="footer-constancia">
            Documento generado el ${fechaFormato} a las ${horaFormato}
        </div>
        
        <!-- Nota educativa (solo en pantalla, no en impresión) -->
       
        
    </div>
    
    <script>
        window.onload = function() { window.print(); }
    </script>
</body>
</html>`;

    ventanaPDF.document.write(contenidoHTML);
    ventanaPDF.document.close();
}

// ========== FUNCIONES PARA BAJA DE TRABAJADOR ==========

/**
 * Variable para almacenar datos de baja
 */
let datosBajaTrabajador = null;

/**
 * Verificar si se seleccionó un motivo de baja
 */
function verificarMotivoBaja() {
    const motivoBaja = document.getElementById('motivoBaja');
    const fechaFin = document.getElementById('fechaFinPeriodo');

    if (motivoBaja && motivoBaja.value) {
        // Si se selecciona un motivo de baja, la fecha de fin es requerida
        if (fechaFin && !fechaFin.value) {
            // Establecer fecha actual como predeterminada
            const hoy = new Date().toISOString().split('T')[0];
            fechaFin.value = hoy;
        }
        mostrarNotificacion('Motivo de baja seleccionado. Complete la fecha de fin.', 'info');
    }
}

/**
 * Procesar la baja de un trabajador
 */
function procesarBajaTrabajador() {
    const motivoBaja = document.getElementById('motivoBaja');
    const fechaFin = document.getElementById('fechaFinPeriodo');

    if (!motivoBaja || !motivoBaja.value) {
        mostrarNotificacion('Debe seleccionar un motivo de baja', 'warning');
        return false;
    }

    if (!fechaFin || !fechaFin.value) {
        mostrarNotificacion('Debe ingresar la fecha de fin del periodo laboral', 'warning');
        return false;
    }

    // Validar que la fecha de fin sea posterior a la fecha de inicio
    const fechaInicio = document.getElementById('fechaInicioPeriodo');
    if (fechaInicio && fechaInicio.value && fechaFin.value < fechaInicio.value) {
        mostrarNotificacion('La fecha de fin no puede ser anterior a la fecha de inicio', 'error');
        return false;
    }

    return true;
}

/**
 * Grabar la baja del trabajador
 */
function grabarBajaTrabajador() {
    if (!procesarBajaTrabajador()) return;

    // Recopilar datos para la constancia de baja
    datosBajaTrabajador = recopilarDatosBaja();

    // Helper para obtener texto y valor de select
    const getSelectText = (id) => {
        const el = document.getElementById(id);
        return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : '';
    };
    const getSelectValue = (id) => {
        const el = document.getElementById(id);
        return el ? el.value : '';
    };

    // Actualizar estado del trabajador
    if (modoEdicion && trabajadorEditando !== null) {
        const trab = trabajadoresRegistrados[trabajadorEditando];
        trab.estado = 'Baja';
        trab.motivoBaja = datosBajaTrabajador.datosLaborales.motivoBaja;
        trab.fechaBaja = datosBajaTrabajador.datosLaborales.fechaFin;

        // Guardar situación educativa actual
        trab.situacionEducativa = getSelectText('situacionEducativa');
        trab.situacionEducativaValue = getSelectValue('situacionEducativa');
        trab.estudios = [...estudiosAgregados];

        // ACTUALIZAR TODOS los datos laborales (incluyendo datos bancarios)
        trab.datosLaborales = {
            tipoTrabajador: getSelectText('tipoTrabajador'),
            tipoTrabajadorValue: getSelectValue('tipoTrabajador'),
            regimenLaboral: getSelectText('regimenLaboral'),
            regimenLaboralValue: getSelectValue('regimenLaboral'),
            categoriaOcupacional: getSelectText('categoriaOcupacional'),
            categoriaOcupacionalValue: getSelectValue('categoriaOcupacional'),
            tipoContrato: getSelectText('tipoContrato'),
            tipoContratoValue: getSelectValue('tipoContrato'),
            ocupacion: document.getElementById('nombreOcupacion')?.value || '',
            codigoOcupacion: document.getElementById('codigoOcupacion')?.value || '',
            fechaInicio: document.getElementById('fechaInicioPeriodo')?.value || '',
            fechaInicioTipo: document.getElementById('fechaInicioTipo')?.value || '',
            fechaFin: document.getElementById('fechaFinPeriodo')?.value || '',
            fechaFinInput: document.getElementById('fechaFinPeriodo')?.value || '',
            fechaFinTipo: document.getElementById('fechaFinTipo')?.value || '',
            fechaFinTipoInput: document.getElementById('fechaFinTipo')?.value || '',
            motivoBaja: getSelectText('motivoBaja'),
            motivoBajaValue: getSelectValue('motivoBaja'),
            tipoPago: getSelectText('tipoPago'),
            tipoPagoValue: getSelectValue('tipoPago'),
            banco: getSelectText('entidadBancaria'),
            bancoValue: getSelectValue('entidadBancaria'),
            numeroCuenta: document.getElementById('cuentaBancaria')?.value || '',
            periodicidad: getSelectText('periodicidadPago'),
            periodicidadValue: getSelectValue('periodicidadPago'),
            remuneracion: document.getElementById('montoRemuneracion')?.value || '',
            establecimiento: getSelectText('establecimiento'),
            establecimientoValue: getSelectValue('establecimiento'),
            situacionEspecial: getSelectText('situacionEspecial'),
            situacionEspecialValue: getSelectValue('situacionEspecial'),
            jornadaMaxima: document.getElementById('jornadaMaxima')?.checked ? 'SI' : 'NO',
            jornadaAtipica: document.getElementById('jornadaAtipica')?.checked ? 'SI' : 'NO',
            horarioNocturno: document.getElementById('horarioNocturno')?.checked ? 'SI' : 'NO',
            discapacidad: document.querySelector('input[name="discapacidad"]:checked')?.value || 'NO',
            sindicalizado: document.querySelector('input[name="sindicalizado"]:checked')?.value || 'NO'
        };

        // Guardar fechaBaja también en formato input
        const fechaFinInputDir = document.getElementById('fechaFinPeriodo')?.value || '';
        trab.fechaBajaInput = fechaFinInputDir;

        // ACTUALIZAR TODOS los datos de Seguridad Social
        trab.seguridadSocial = {
            regimenSalud: getSelectText('regimenSalud'),
            regimenSaludValue: getSelectValue('regimenSalud'),
            entidadEPS: getSelectValue('entidadEPS'),
            fechaInicioSalud: document.getElementById('fechaInicioSalud')?.value || '',
            fechaFinSalud: document.getElementById('fechaFinSalud')?.value || '',
            regimenPensionario: getSelectText('regimenPensionario'),
            regimenPensionarioValue: getSelectValue('regimenPensionario'),
            cuspp: document.getElementById('cuspp')?.value || '',
            fechaInicioPension: document.getElementById('fechaInicioPension')?.value || '',
            fechaFinPension: document.getElementById('fechaFinPension')?.value || '',
            aportaSCTR: document.querySelector('input[name="aportaSCTR"]:checked')?.value || 'NO',
            coberturaPension: document.querySelector('input[name="coberturaPension"]:checked')?.value || '',
            coberturaSalud: document.querySelector('input[name="coberturaSalud"]:checked')?.value || '',
            fechaInicioCobertura: document.getElementById('fechaInicioCobertura')?.value || '',
            fechaFinCobertura: document.getElementById('fechaFinCobertura')?.value || ''
        };

        // Actualizar datos tributarios
        trab.datosTributarios = {
            rentasExoneradas: document.querySelector('input[name="rentasExoneradas"]:checked')?.value || 'NO',
            convenioDobleImposicion: document.querySelector('input[name="convenioDobleImposicion"]:checked')?.value || 'NO',
            paisConvenio: getSelectValue('paisConvenio')
        };

        // Actualizar datos de formación laboral
        trab.datosFormacionLaboral = {
            modalidad: document.getElementById('modalidadFormativa')?.value || '',
            seguroMedico: document.querySelector('input[name="seguroMedico"]:checked')?.value || '',
            situacionEducativa: document.getElementById('situacionEducativaFormacion')?.value || '',
            ocupacion: document.getElementById('nombreOcupacionFormacion')?.value || '',
            codigoOcupacion: document.getElementById('codigoOcupacionFormacion')?.value || '',
            centroFormacion: document.querySelector('input[name="centroFormacion"]:checked')?.value || '',
            fechaInicio: document.getElementById('fechaInicioFormacion')?.value || '',
            fechaFin: document.getElementById('fechaFinFormacion')?.value || '',
            establecimiento: document.getElementById('establecimientoFormacion')?.value || '',
            discapacidad: document.querySelector('input[name="discapacidadFormacion"]:checked')?.value || 'NO',
            horarioNocturno: document.querySelector('input[name="horarioNocturnoFormacion"]:checked')?.value || 'NO'
        };

        guardarTrabajadoresStorage();
    }

    // Actualizar la pantalla de confirmación de baja
    document.getElementById('confBajaTipoNumDoc').textContent = `L.E / DNI - ${datosBajaTrabajador.trabajador.numDoc}`;
    document.getElementById('confBajaFechaNac').textContent = datosBajaTrabajador.trabajador.fechaNacimiento;
    document.getElementById('confBajaPaisDoc').textContent = datosBajaTrabajador.trabajador.paisDoc;
    document.getElementById('confBajaNombres').textContent = `${datosBajaTrabajador.trabajador.apellidoPaterno} ${datosBajaTrabajador.trabajador.apellidoMaterno} ${datosBajaTrabajador.trabajador.nombres}`;

    // Ocultar la sección de datos de identificación y categoría
    const seccionDatosId = document.getElementById('seccionDatosIdentificacion');
    if (seccionDatosId) seccionDatosId.style.display = 'none';

    const seccionCategoria = document.getElementById('seccionCategoria');
    if (seccionCategoria) seccionCategoria.style.display = 'none';

    // Mostrar la pantalla de confirmación de baja (para imprimir CIR)
    const pantallaConfirmacionBaja = document.getElementById('pantallaConfirmacionBaja');
    if (pantallaConfirmacionBaja) pantallaConfirmacionBaja.style.display = 'block';

    // Restaurar el botón Grabar del tabResumen a su función original
    const tabResumen = document.getElementById('tabResumen');
    const btnGrabarResumen = tabResumen?.querySelector('.btn-modal-accion.primario');
    if (btnGrabarResumen) {
        btnGrabarResumen.setAttribute('onclick', 'grabarDesdeResumen()');
    }

    mostrarNotificacion('Baja registrada correctamente', 'success');
}


/**
 * Recopilar datos para la constancia de baja
 */
function recopilarDatosBaja() {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');

    const tipoNumDocText = document.getElementById('tipoNumeroDoc')?.textContent || '';
    const numDocVisible = tipoNumDocText.includes('-') ? tipoNumDocText.split('-').pop().trim() : '';

    const apellidosNombresText = document.getElementById('apellidosNombres')?.textContent || '';
    let apellidoPaterno = '', apellidoMaterno = '', nombres = '';
    if (apellidosNombresText.includes(',')) {
        const partes = apellidosNombresText.split(',');
        const apellidos = partes[0].trim().split(' ');
        apellidoPaterno = apellidos[0] || '';
        apellidoMaterno = apellidos.slice(1).join(' ') || '';
        nombres = partes[1]?.trim() || '';
    } else {
        const partes = apellidosNombresText.trim().split(' ');
        apellidoPaterno = partes[0] || '';
        apellidoMaterno = partes[1] || '';
        nombres = partes.slice(2).join(' ') || '';
    }

    const formatearFecha = (fecha) => {
        if (!fecha) return '';
        if (fecha.includes('/')) return fecha;
        const p = fecha.split('-');
        return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : fecha;
    };

    const getSelectText = (id) => {
        const el = document.getElementById(id);
        return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : '';
    };

    return {
        empleador: {
            ruc: usuarioData.ruc || '20602311032',
            razonSocial: usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.'
        },
        trabajador: {
            tipoDoc: 'L.E / DNI',
            numDoc: personaEncontrada?.numDoc || numDocVisible || '',
            fechaNacimiento: personaEncontrada?.fechaNacimiento || document.getElementById('fechaNacimiento')?.textContent || '',
            paisDoc: personaEncontrada?.paisEmisor || document.getElementById('paisEmisor')?.textContent || 'PERÚ',
            apellidoPaterno: personaEncontrada?.apellidoPaterno || apellidoPaterno,
            apellidoMaterno: personaEncontrada?.apellidoMaterno || apellidoMaterno,
            nombres: personaEncontrada?.nombres || nombres
        },
        datosLaborales: {
            fechaInicio: formatearFecha(document.getElementById('fechaInicioPeriodo')?.value),
            fechaFin: formatearFecha(document.getElementById('fechaFinPeriodo')?.value),
            motivoBaja: getSelectText('motivoBaja'),
            motivoBajaCodigo: document.getElementById('motivoBaja')?.value || ''
        },
        fechaHoraBaja: new Date()
    };
}

/**
 * Imprimir Constancia de Baja (Formulario 1604-3)
 */
function imprimirConstanciaBaja(event) {
    if (event) event.preventDefault();

    if (!datosBajaTrabajador) {
        datosBajaTrabajador = recopilarDatosBaja();
    }

    generarPDFConstanciaBaja(datosBajaTrabajador);
}

/**
 * Generar PDF de Constancia de Baja (Formulario 1604-3)
 */
function generarPDFConstanciaBaja(datos) {
    const ventanaPDF = window.open('', '_blank');
    const fechaHora = datos.fechaHoraBaja || new Date();

    const dia = String(fechaHora.getDate()).padStart(2, '0');
    const mes = String(fechaHora.getMonth() + 1).padStart(2, '0');
    const anio = fechaHora.getFullYear();
    const hora = String(fechaHora.getHours()).padStart(2, '0');
    const minutos = String(fechaHora.getMinutes()).padStart(2, '0');
    const segundos = String(fechaHora.getSeconds()).padStart(2, '0');

    const fechaFormato = `${dia}/${mes}/${anio}`;
    const horaFormato = `${hora}:${minutos}:${segundos}`;

    // Generar número de orden aleatorio
    const numeroOrden = Math.floor(80000000 + Math.random() * 10000000);

    const contenidoHTML = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Constancia de Baja - T-Registro - Formulario 1604-3</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        @page {
            size: A4;
            margin: 20mm 25mm;
        }
        
        body { 
            font-family: Arial, sans-serif; 
            font-size: 10px; 
            color: #000; 
            background: #fff;
            line-height: 1.3;
        }
        
        .pagina-constancia {
            width: 100%;
            max-width: 210mm;
            margin: 0 auto;
            padding: 20px 35px;
            background: #fff;
            position: relative;
        }
        
        /* Marca de agua diagonal */
        .marca-agua {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-35deg);
            font-size: 38px;
            color: rgba(180, 0, 0, 0.10);
            font-weight: bold;
            white-space: nowrap;
            z-index: 1000;
            pointer-events: none;
            text-transform: uppercase;
            letter-spacing: 4px;
        }
        
        /* Header estilo SUNAT real */
        .header-sunat {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 8px;
            padding-bottom: 5px;
            border-bottom: 1px solid #000;
        }
        
        .logo-sunat img {
            height: 45px;
            width: auto;
        }
        
        .header-texto {
            text-align: right;
            font-size: 9px;
            font-weight: bold;
        }
        
        /* Título principal */
        .titulo-constancia {
            text-align: center;
            margin: 20px 0 15px 0;
        }
        
        .titulo-constancia h1 {
            font-size: 13px;
            font-weight: bold;
            margin-bottom: 3px;
            letter-spacing: 0.5px;
        }
        
        .titulo-constancia h2 {
            font-size: 11px;
            font-weight: bold;
            margin-bottom: 2px;
        }
        
        .titulo-constancia h3 {
            font-size: 10px;
            font-weight: normal;
        }
        
        /* Texto de orden */
        .texto-orden {
            font-size: 9px;
            margin-bottom: 15px;
            text-align: justify;
        }
        
        /* Secciones */
        .seccion {
            margin-bottom: 10px;
        }
        
        .seccion-titulo {
            font-size: 10px;
            font-weight: bold;
            background: #d9d9d9;
            padding: 4px 8px;
            margin-bottom: 6px;
            border: 1px solid #999;
        }
        
        .seccion-subtitulo {
            font-size: 9px;
            font-weight: bold;
            font-style: italic;
            margin: 8px 0 4px 0;
        }
        
        /* Filas de datos */
        .fila-datos {
            display: flex;
            flex-wrap: wrap;
            margin-bottom: 3px;
            font-size: 9px;
        }
        
        .campo {
            margin-right: 20px;
            margin-bottom: 2px;
        }
        
        .campo-label {
            font-weight: bold;
        }
        
        .campo-valor {
            margin-left: 5px;
        }
        
        .campo-full {
            width: 100%;
        }
        
        /* Tablas estilo SUNAT */
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 5px 0;
            font-size: 9px;
        }
        
        th {
            background: #e6e6e6;
            border: 1px solid #000;
            padding: 4px 6px;
            text-align: center;
            font-weight: bold;
            font-size: 8px;
        }
        
        td {
            border: 1px solid #000;
            padding: 4px 6px;
            font-size: 9px;
        }
        
        /* Notas al final */
        .seccion-notas {
            margin-top: 15px;
            font-size: 8px;
            border: 1px solid #ccc;
            padding: 8px;
        }
        
        .seccion-notas strong {
            display: block;
            margin-bottom: 5px;
        }
        
        /* Footer */
        .footer-constancia {
            margin-top: 20px;
            padding-top: 10px;
            border-top: 1px solid #ccc;
            font-size: 8px;
            text-align: center;
            color: #666;
        }
        
        /* Nota educativa */
        .nota-educativa {
            margin-top: 15px;
            padding: 8px;
            background: #fff3cd;
            border: 1px solid #ffc107;
            text-align: center;
            font-size: 9px;
            font-weight: bold;
        }
        
        @media print {
            body { background: #fff; margin: 0; }
            .pagina-constancia { 
                max-width: 100%; 
                padding: 15px 40px;
            }
            .marca-agua {
                position: fixed;
            }
            .nota-educativa {
                display: none;
            }
        }
    </style>
</head>
<body>
    <!-- Marca de agua -->
    <div class="marca-agua">DOCUMENTO SOLO PARA FINES EDUCATIVOS</div>
    
    <div class="pagina-constancia">
        <!-- Header SUNAT -->
        <div class="header-sunat">
            <div class="logo-sunat">
                <img src="img/sunat.png" alt="SUNAT" onerror="this.outerHTML='<div style=\\'background:#8B0000;color:#fff;padding:8px 15px;font-weight:bold;font-size:16px;\\'>SUNAT</div>'">
            </div>
            <div class="header-texto">
                T-Registro: Registro de Prestadores
            </div>
        </div>
        
        <!-- Título -->
        <div class="titulo-constancia">
            <h1>CONSTANCIA DE BAJA DEL TRABAJADOR</h1>
            <h2>Formulario 1604-3</h2>
            <h3>Comprobante de Información Registrada</h3>
        </div>
        
        <!-- Texto de orden -->
        <p class="texto-orden">
            Con el número de orden <strong>${numeroOrden}</strong> se realizó satisfactoriamente la baja del registro del trabajador el ${fechaFormato} a las ${horaFormato}, según el siguiente detalle:
        </p>
        
        <!-- EMPLEADOR -->
        <div class="seccion">
            <div class="seccion-titulo">EMPLEADOR</div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Número de RUC:</span><span class="campo-valor">${datos.empleador.ruc}</span></div>
                <div class="campo"><span class="campo-label">Nombre o razón social:</span><span class="campo-valor">${datos.empleador.razonSocial}</span></div>
            </div>
        </div>
        
        <!-- TRABAJADOR - Datos de identificación -->
        <div class="seccion">
            <div class="seccion-titulo">TRABAJADOR - Datos de identificación</div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Tipo y número de documento:</span><span class="campo-valor">${datos.trabajador.tipoDoc} ${datos.trabajador.numDoc}</span></div>
                <div class="campo"><span class="campo-label">Fecha de nacimiento:</span><span class="campo-valor">${datos.trabajador.fechaNacimiento}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">País emisor del documento:</span><span class="campo-valor">${datos.trabajador.paisDoc}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo campo-full"><span class="campo-label">Apellidos y nombres:</span><span class="campo-valor">${datos.trabajador.apellidoPaterno} ${datos.trabajador.apellidoMaterno} ${datos.trabajador.nombres}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Sexo:</span><span class="campo-valor">${datos.trabajador.sexo || ''}</span></div>
                <div class="campo"><span class="campo-label">Estado civil:</span><span class="campo-valor">${datos.trabajador.estadoCivil || ''}</span></div>
                <div class="campo"><span class="campo-label">Nacionalidad:</span><span class="campo-valor">${datos.trabajador.nacionalidad || 'PERU'}</span></div>
            </div>
        </div>
        
        <!-- DATOS DE LA BAJA -->
        <div class="seccion">
            <div class="seccion-titulo">TRABAJADOR - Datos de la Baja</div>
            
            <div class="seccion-subtitulo">Periodo laboral:</div>
            <table>
                <tr>
                    <th style="width:25%">Fecha de inicio</th>
                    <th style="width:25%">Fecha de fin</th>
                    <th style="width:50%">Motivo de baja</th>
                </tr>
                <tr>
                    <td>${datos.datosLaborales.fechaInicio || ''}</td>
                    <td>${datos.datosLaborales.fechaFin}</td>
                    <td>${datos.datosLaborales.motivoBaja}</td>
                </tr>
            </table>
            
            <div class="fila-datos" style="margin-top: 10px;">
                <div class="campo"><span class="campo-label">Régimen laboral:</span><span class="campo-valor">${datos.datosLaborales.regimenLaboral || ''}</span></div>
                <div class="campo"><span class="campo-label">Categoría:</span><span class="campo-valor">${datos.datosLaborales.categoriaOcupacional || ''}</span></div>
            </div>
            <div class="fila-datos">
                <div class="campo"><span class="campo-label">Ocupación:</span><span class="campo-valor">${datos.datosLaborales.ocupacion || ''}</span></div>
                <div class="campo"><span class="campo-label">Tipo de contrato:</span><span class="campo-valor">${datos.datosLaborales.tipoContrato || ''}</span></div>
            </div>
        </div>
        
        <!-- Notas -->
        <div class="seccion-notas">
            <strong>Notas:</strong>
            <p>La baja del trabajador ha sido registrada en el T-Registro. El empleador debe cumplir con las obligaciones laborales correspondientes hasta la fecha de cese efectivo.</p>
        </div>
        
        <!-- Footer -->
        <div class="footer-constancia">
            Documento generado el ${fechaFormato} a las ${horaFormato}
        </div>
        
        <!-- Nota educativa (solo en pantalla, no en impresión) -->
        <div class="nota-educativa">
            DOCUMENTO CON FINES EDUCATIVOS - SIMULADOR T-REGISTRO
        </div>
        
    </div>
    
    <script>
        window.onload = function() { window.print(); }
    </script>
</body>
</html>`;

    ventanaPDF.document.write(contenidoHTML);
    ventanaPDF.document.close();
}

/**
 * Modificar la función aceptarFormulario para detectar si es una baja
 */
const originalAceptarFormulario = typeof aceptarFormulario === 'function' ? aceptarFormulario : null;

function aceptarFormularioConBaja() {
    const motivoBaja = document.getElementById('motivoBaja');

    // Si hay motivo de baja seleccionado, procesar como baja
    if (motivoBaja && motivoBaja.value) {
        if (!procesarBajaTrabajador()) return;

        // Mostrar pantalla de resumen con opción de baja
        // Cambiar al tab "Resumen de Prestadores" con indicador de baja
        const checkTrabajador = document.getElementById('checkTrabajador');
        if (checkTrabajador) {
            checkTrabajador.innerHTML = '<span style="color: #dc3545; font-weight: bold;">●</span> <span>Trabajador</span>';
        }

        const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
        if (tabResumenBtn) {
            cambiarCategoria(tabResumenBtn, 'resumen');
        }

        // Modificar el botón Grabar del tabResumen para procesar baja
        const tabResumen = document.getElementById('tabResumen');
        const btnGrabarResumen = tabResumen?.querySelector('.btn-modal-accion.primario');
        if (btnGrabarResumen) {
            btnGrabarResumen.setAttribute('onclick', 'grabarBajaTrabajador()');
        }

        mostrarNotificacion('Datos de baja preparados. Presione Grabar para confirmar.', 'info');
    } else {
        // Proceso normal de alta/modificación
        if (originalAceptarFormulario) {
            originalAceptarFormulario();
        } else {
            aceptarFormularioOriginal();
        }
    }
}

/**
 * Función original de aceptar formulario (respaldo)
 */
function aceptarFormularioOriginal() {
    // Marcar categoría "Trabajador" como completada (check verde)
    marcarCategoriaCompletada('Trabajador');

    // Cambiar a pestaña Resumen
    const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
    if (tabResumenBtn) {
        cambiarCategoria(tabResumenBtn, 'resumen');
    }

    mostrarNotificacion('Datos de trabajador guardados correctamente', 'success');

}

// ========== FUNCIONES PERSONAL EN FORMACIÓN LABORAL ==========

function buscarOcupacionFormacion(texto) {
    const lista = document.getElementById('listaOcupacionesFormacion');
    if (!lista) return;

    if (!texto || texto.length < 1) {
        lista.style.display = 'none';
        lista.innerHTML = '';
        return;
    }

    const textoLower = texto.toLowerCase();
    const resultados = CATALOGO_T30_OCUPACION_PRIVADA.filter(o =>
        o.nombre.toLowerCase().includes(textoLower) ||
        o.codigo.includes(texto)
    ).slice(0, 15);

    if (resultados.length === 0) {
        lista.innerHTML = '<div class="item-ocupacion sin-resultado">No se encontraron coincidencias</div>';
        lista.style.display = 'block';
        return;
    }

    lista.innerHTML = resultados.map(o => `
        <div class="item-ocupacion" onclick="seleccionarOcupacionFormacion('${o.codigo}', '${o.nombre.replace(/'/g, "\\'")}')">
            ${o.nombre}
        </div>
    `).join('');

    lista.style.display = 'block';
}

function mostrarListaOcupacionesFormacion() {
    const input = document.getElementById('nombreOcupacionFormacion');
    if (input && input.value) {
        buscarOcupacionFormacion(input.value);
    }
}

function seleccionarOcupacionFormacion(codigo, nombre) {
    document.getElementById('codigoOcupacionFormacion').value = codigo;
    document.getElementById('nombreOcupacionFormacion').value = nombre;
    document.getElementById('listaOcupacionesFormacion').style.display = 'none';
}

/**
 * Verificar motivo de baja para Pensionista
 */
function verificarMotivoBajaPensionista() {
    const motivo = document.getElementById('motivoFinPensionista').value;
    const fechaFin = document.getElementById('fechaFinPensionista');
    const situacion = document.getElementById('situacionPensionista');

    if (motivo) {
        // Si hay motivo, la situación pasa a BAJA
        if (situacion) {
            situacion.textContent = 'BAJA';
            situacion.className = 'valor-situacion-baja';
        }
        // Y la fecha fin es obligatoria (se podría pre-llenar con hoy)
        if (fechaFin && !fechaFin.value) {
            const hoy = new Date().toISOString().split('T')[0];
            fechaFin.value = hoy;
        }
    } else {
        // Si no hay motivo, situación ACTIVO
        if (situacion) {
            situacion.textContent = 'ACTIVO';
            situacion.className = 'valor-situacion-activo';
        }
    }
}

/**
 * Aceptar datos de Pensionista
 */
function aceptarPensionista() {
    // Validar campos requeridos
    const tipo = document.getElementById('tipoPensionista').value;
    const regimen = document.getElementById('regimenPensionarioPensionista').value;
    const fechaInicio = document.getElementById('fechaInicioPensionista').value;

    if (!tipo || !regimen || !fechaInicio) {
        mostrarNotificacion('Complete el Tipo de Pensionista, Régimen y Fecha de Inicio', 'warning');
        return;
    }

    // Validaciones de Baja
    const motivo = document.getElementById('motivoFinPensionista').value;
    const fechaFin = document.getElementById('fechaFinPensionista').value;

    if (motivo && !fechaFin) {
        mostrarNotificacion('Si indica motivo de fin, debe ingresar la fecha de fin', 'warning');
        return;
    }

    if (!motivo && fechaFin) {
        mostrarNotificacion('Si indica fecha de fin, debe seleccionar un motivo', 'warning');
        return;
    }

    // Marcar check de pensionista
    const check = document.getElementById('checkPensionista');
    if (check) {
        check.classList.add('completado');
        const icon = check.querySelector('i') || document.createElement('i');
        icon.className = 'fas fa-check-circle check-verde';
        if (!check.querySelector('i')) check.prepend(icon);
    }

    // Volver al resumen
    const tabResumen = document.querySelector('.tab-categoria[onclick*="resumen"]');
    if (tabResumen) {
        cambiarCategoria(tabResumen, 'resumen');
    }
}

function aceptarFormacionLaboral() {
    // Validar campos requeridos
    const modalidad = document.getElementById('modalidadFormativa').value;
    const situacion = document.getElementById('situacionEducativaFormacion').value;

    if (!modalidad || !situacion) {
        mostrarNotificacion('Complete los datos obligatorios', 'warning');
        return;
    }

    // Marcar check verde
    marcarCategoriaCompletada('FormacionLaboral');

    // Cambiar a Resumen
    const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
    if (tabResumenBtn) {
        cambiarCategoria(tabResumenBtn, 'resumen');
    }

    mostrarNotificacion('Datos de formación laboral aceptados', 'success');
}

// ========== FUNCIONES PARA PENSIONISTA ==========

/**
 * Activar/Desactivar el campo Motivo de fin según la fecha de fin
 * El campo solo se habilita cuando hay una fecha de fin ingresada
 */
function activarMotivoFinPensionista() {
    const fechaFin = document.getElementById('fechaFinPensionista');
    const motivoFin = document.getElementById('motivoFinPensionista');

    if (!fechaFin || !motivoFin) return;

    if (fechaFin.value) {
        // Hay fecha de fin, habilitar el campo de motivo
        motivoFin.disabled = false;
    } else {
        // No hay fecha de fin, deshabilitar y limpiar el motivo
        motivoFin.disabled = true;
        motivoFin.value = '';
    }
}

/**
 * Mostrar/Ocultar campo de cuenta bancaria para Pensionista
 * Se muestra cuando el tipo de pago es "DEPOSITO"
 */
function mostrarCampoBancoPensionista() {
    const tipoPago = document.getElementById('tipoPagoPensionista');
    const campoBancario = document.getElementById('campoBancarioPensionista');

    if (!tipoPago || !campoBancario) return;

    if (tipoPago.value === 'DEPOSITO') {
        campoBancario.style.display = 'block';
    } else {
        campoBancario.style.display = 'none';
        // Limpiar campos bancarios cuando se oculta
        const entidad = document.getElementById('entidadBancariaPensionista');
        const cuenta = document.getElementById('cuentaBancariaPensionista');
        if (entidad) entidad.value = '';
        if (cuenta) cuenta.value = '';
    }
}

/**
 * Aceptar formulario de Pensionista
 */
function aceptarPensionista() {
    // Validar campos obligatorios
    const tipo = document.getElementById('tipoPensionista')?.value;
    const regimen = document.getElementById('regimenPensionarioPensionista')?.value;
    const fechaInicio = document.getElementById('fechaInicioPensionista')?.value;
    const tipoPago = document.getElementById('tipoPagoPensionista')?.value;

    if (!tipo || !regimen || !fechaInicio || !tipoPago) {
        mostrarNotificacion('Debe completar los datos obligatorios del pensionista', 'warning');
        return;
    }

    // Validar cuenta bancaria si es depósito
    if (tipoPago === 'DEPOSITO') {
        const banco = document.getElementById('entidadBancariaPensionista')?.value;
        const cuenta = document.getElementById('cuentaBancariaPensionista')?.value;
        if (!banco) {
            mostrarNotificacion('Debe seleccionar una entidad bancaria', 'warning');
            return;
        }
    }

    // Detectar si es una BAJA (Fecha Fin + Motivo)
    const fechaFin = document.getElementById('fechaFinPensionista')?.value;
    const motivoFin = document.getElementById('motivoFinPensionista')?.value;

    if (fechaFin && motivoFin) {
        // ES UNA BAJA - Preparar UI Baja
        const checkPensionista = document.getElementById('checkPensionista');
        if (checkPensionista) {
            checkPensionista.innerHTML = '<span style="color: #dc3545; font-weight: bold; font-size: 20px; margin-right: 8px;">●</span> <span>Pensionista</span>';
            checkPensionista.classList.add('baja-pendiente');
            checkPensionista.classList.add('completado');
        }

        const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
        if (tabResumenBtn) {
            cambiarCategoria(tabResumenBtn, 'resumen');
        }

        // Modificar botón Grabar en Resumen
        const tabResumen = document.getElementById('tabResumen');
        const btnGrabarResumen = tabResumen?.querySelector('.btn-modal-accion.primario');
        if (btnGrabarResumen) {
            btnGrabarResumen.setAttribute('onclick', 'grabarBajaGenerica()');
        }

        mostrarNotificacion('Datos de baja preparados. Grabe para confirmar.', 'info');
        return;
    }

    // Marcar check verde (ALTA/MODIFICACION NORMAL)
    marcarCategoriaCompletada('Pensionista');

    // Cambiar a Resumen
    const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
    if (tabResumenBtn) {
        cambiarCategoria(tabResumenBtn, 'resumen');
    }

    mostrarNotificacion('Datos de pensionista aceptados', 'success');
}

/**
 * Aceptar formulario de Formación Laboral
 * (Se deja stub para futura implementación completa de baja PFL)
 */
function aceptarFormacionLaboral() {
    // Validaciones básicas 
    const modalidad = document.getElementById('modalidadFormativa')?.value;
    if (!modalidad) {
        mostrarNotificacion('Debe seleccionar la modalidad formativa', 'warning');
        return;
    }

    // Detectar BAJA (Fecha Fin llena)
    const fechaFin = document.getElementById('fechaFinFormacion')?.value;
    if (fechaFin) {
        const check = document.getElementById('checkFormacionLaboral');
        if (check) {
            check.innerHTML = '<span style="color: #dc3545; font-weight: bold; font-size: 20px; margin-right: 8px;">●</span> <span>Personal en formación laboral</span>';
            check.classList.add('baja-pendiente');
            check.classList.add('completado');
        }

        const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
        if (tabResumenBtn) cambiarCategoria(tabResumenBtn, 'resumen');

        const tabResumen = document.getElementById('tabResumen');
        const btnGrabarResumen = tabResumen?.querySelector('.btn-modal-accion.primario');
        if (btnGrabarResumen) {
            btnGrabarResumen.setAttribute('onclick', 'grabarBajaGenerica()');
        }

        mostrarNotificacion('Datos de fin de formación preparados. Grabe para confirmar.', 'info');
        return;
    }

    marcarCategoriaCompletada('FormacionLaboral');

    // Cambiar a Resumen
    const tabResumenBtn = document.querySelector('.tab-categoria[onclick*="resumen"]');
    if (tabResumenBtn) {
        cambiarCategoria(tabResumenBtn, 'resumen');
    }

    mostrarNotificacion('Datos de formación laboral aceptados', 'success');
}

/**
 * Grabar Baja Genérica (Dispatcher)
 */
function grabarBajaGenerica() {
    const checkPensionista = document.getElementById('checkPensionista');
    const checkFormacion = document.getElementById('checkFormacionLaboral');

    if (checkPensionista && checkPensionista.classList.contains('baja-pendiente')) {
        procesarBajaPensionista();
    } else if (checkFormacion && checkFormacion.classList.contains('baja-pendiente')) {
        procesarBajaFormacion();
    } else {
        // Fallback a trabajador regular
        grabarBajaTrabajador();
    }
}

/**
 * Procesar Baja de Pensionista
 */
function procesarBajaPensionista() {
    const fechaFin = document.getElementById('fechaFinPensionista')?.value;
    const motivoFinEl = document.getElementById('motivoFinPensionista');

    if (!fechaFin || !motivoFinEl || !motivoFinEl.value) {
        mostrarNotificacion('Faltan datos para procesar la baja', 'error');
        return;
    }

    const motivoTexto = motivoFinEl.options[motivoFinEl.selectedIndex].text;

    // Preparar datos para el PDF
    // Reutilizamos personaEncontrada para cabecera, y mockeamos structure de trabajador para reutilizar función PDF

    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');

    const datosBaja = {
        empleador: {
            ruc: usuarioData.ruc || '20602311032',
            razonSocial: usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.'
        },
        trabajador: {
            tipoDoc: 'L.E / DNI',
            numDoc: personaEncontrada.numDoc,
            fechaNacimiento: personaEncontrada?.fechaNacimiento || '01/01/1980',
            paisDoc: personaEncontrada?.paisEmisor || 'PERÚ',
            apellidoPaterno: personaEncontrada.apellidoPaterno,
            apellidoMaterno: personaEncontrada.apellidoMaterno,
            nombres: personaEncontrada.nombres,
            sexo: personaEncontrada?.sexo || '-',
            estadoCivil: personaEncontrada?.estadoCivil || '-',
            nacionalidad: personaEncontrada?.nacionalidad || 'PERÚ'
        },
        datosLaborales: {
            fechaInicio: document.getElementById('fechaInicioPensionista')?.value || '',
            fechaFin: fechaFin,
            motivoBaja: motivoTexto,
            regimenLaboral: document.getElementById('regimenPensionarioPensionista')?.value || 'RÉGIMEN PENSIONARIO',
            categoriaOcupacional: 'PENSIONISTA',
            ocupacion: '-',
            tipoContrato: '-'
        }
    };

    // Impresión automática deshabilitada
    /* 
    if (typeof generarPDFConstanciaBaja === 'function') {
        generarPDFConstanciaBaja(datosBaja);
    } 
    */

    // Actualizar registro en memoria y storage
    if (modoEdicion && trabajadorEditando !== null) {
        const t = trabajadoresRegistrados[trabajadorEditando];
        t.estado = 'Baja';
        if (t.datosPensionista) {
            t.datosPensionista.situacion = 'BAJA';
            t.datosPensionista.fechaFin = fechaFin;
            t.datosPensionista.motivoFin = motivoFinEl.value;
        }
        guardarTrabajadoresStorage();
    }

    mostrarNotificacion('Baja de pensionista registrada correctamente', 'success');

    // MOSTRAR PANTALLA CONFIRMACIÓN
    window.datosBajaActual = datosBaja;
    const pantalla = document.getElementById('pantallaConfirmacionBaja');

    if (document.getElementById('confBajaTipoNumDoc')) document.getElementById('confBajaTipoNumDoc').textContent = `L.E / DNI - ${datosBaja.trabajador.numDoc}`;
    if (document.getElementById('confBajaFechaNac')) document.getElementById('confBajaFechaNac').textContent = datosBaja.trabajador.fechaNacimiento;
    if (document.getElementById('confBajaPaisDoc')) document.getElementById('confBajaPaisDoc').textContent = datosBaja.trabajador.paisDoc;
    if (document.getElementById('confBajaNombres')) document.getElementById('confBajaNombres').textContent = `${datosBaja.trabajador.apellidoPaterno} ${datosBaja.trabajador.apellidoMaterno} ${datosBaja.trabajador.nombres}`;

    const tbody = pantalla?.querySelector('.tabla-baja tbody');
    if (tbody) {
        tbody.innerHTML = `
            <tr>
                <td>Pensionista</td>
                <td style="color:#ce1126; font-weight:bold;">Baja</td>
                <td><a href="#" class="link-imprimir-cir" onclick="generarBajaActual(event)">Imprimir CIR</a></td>
            </tr>
        `;
    }

    const seccionDatosId = document.getElementById('seccionDatosIdentificacion');
    if (seccionDatosId) seccionDatosId.style.display = 'none';
    const seccionCategoria = document.getElementById('seccionCategoria');
    if (seccionCategoria) seccionCategoria.style.display = 'none';

    if (pantalla) pantalla.style.display = 'block';
}

/**
 * Procesar Fin de Formación Laboral (Baja)
 */
function procesarBajaFormacion() {
    const fechaFin = document.getElementById('fechaFinFormacion')?.value;

    if (!fechaFin) {
        mostrarNotificacion('Faltan datos para procesar el fin de formación', 'error');
        return;
    }

    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const modalidadEl = document.getElementById('modalidadFormativa');
    const modalidadTexto = modalidadEl ? modalidadEl.options[modalidadEl.selectedIndex].text : 'MODALIDAD FORMATIVA';

    const datosBaja = {
        empleador: {
            ruc: usuarioData.ruc || '20602311032',
            razonSocial: usuarioData.razonSocial || 'EMPRESA DEMO S.A.C.'
        },
        trabajador: {
            tipoDoc: 'L.E / DNI',
            numDoc: personaEncontrada?.numDoc,
            fechaNacimiento: personaEncontrada?.fechaNacimiento || '01/01/1990',
            paisDoc: personaEncontrada?.paisEmisor || 'PERÚ',
            apellidoPaterno: personaEncontrada?.apellidoPaterno,
            apellidoMaterno: personaEncontrada?.apellidoMaterno,
            nombres: personaEncontrada?.nombres,
            sexo: personaEncontrada?.sexo || '-',
            estadoCivil: personaEncontrada?.estadoCivil || '-',
            nacionalidad: personaEncontrada?.nacionalidad || 'PERÚ'
        },
        datosLaborales: {
            fechaInicio: document.getElementById('fechaInicioFormacion')?.value || '',
            fechaFin: fechaFin,
            motivoBaja: 'TÉRMINO DE MODALIDAD FORMATIVA',
            regimenLaboral: 'MODALIDAD FORMATIVA',
            categoriaOcupacional: modalidadTexto,
            ocupacion: document.getElementById('nombreOcupacionFormacion')?.value || '-',
            tipoContrato: '-'
        }
    };

    // Actualizar storage
    if (modoEdicion && trabajadorEditando !== null && trabajadoresRegistrados[trabajadorEditando]) {
        const t = trabajadoresRegistrados[trabajadorEditando];
        t.estado = 'Baja';
        if (t.datosFormacionLaboral) {
            t.datosFormacionLaboral.situacion = 'BAJA';
            t.datosFormacionLaboral.fechaFin = fechaFin;
        }
        guardarTrabajadoresStorage();
    }

    mostrarNotificacion('Fin de formación registrado', 'success');

    // MOSTRAR PANTALLA CONFIRMACIÓN
    window.datosBajaActual = datosBaja;
    const pantalla = document.getElementById('pantallaConfirmacionBaja');

    if (document.getElementById('confBajaTipoNumDoc')) document.getElementById('confBajaTipoNumDoc').textContent = `L.E / DNI - ${datosBaja.trabajador.numDoc}`;
    if (document.getElementById('confBajaFechaNac')) document.getElementById('confBajaFechaNac').textContent = datosBaja.trabajador.fechaNacimiento;
    if (document.getElementById('confBajaPaisDoc')) document.getElementById('confBajaPaisDoc').textContent = datosBaja.trabajador.paisDoc;
    if (document.getElementById('confBajaNombres')) document.getElementById('confBajaNombres').textContent = `${datosBaja.trabajador.apellidoPaterno} ${datosBaja.trabajador.apellidoMaterno} ${datosBaja.trabajador.nombres}`;

    const tbody = pantalla?.querySelector('.tabla-baja tbody');
    if (tbody) {
        tbody.innerHTML = `
            <tr>
                <td>Personal en formación laboral</td>
                <td style="color:#ce1126; font-weight:bold;">Baja</td>
                <td><a href="#" class="link-imprimir-cir" onclick="generarBajaActual(event)">Imprimir CIR</a></td>
            </tr>
        `;
    }

    const seccionDatosId = document.getElementById('seccionDatosIdentificacion');
    if (seccionDatosId) seccionDatosId.style.display = 'none';
    const seccionCategoria = document.getElementById('seccionCategoria');
    if (seccionCategoria) seccionCategoria.style.display = 'none';

    if (pantalla) pantalla.style.display = 'block';
}

function generarBajaActual(e) {
    if (e) e.preventDefault();
    if (window.datosBajaActual && typeof generarPDFConstanciaBaja === 'function') {
        generarPDFConstanciaBaja(window.datosBajaActual);
    } else {
        mostrarNotificacion('No hay datos para imprimir', 'error');
    }
}