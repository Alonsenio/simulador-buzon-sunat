<?php
/**
 * API CONSULTA DNI - Base de Datos Local
 * Consulta en tablas Estudiantes y Profesores
 * Simulador SUNAT - Uso Académico
 * 
 * VERSIÓN 2: Más datos aleatorios, códigos de departamento, carreras
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

// ========== CONFIGURACIÓN DE BASE DE DATOS ==========
define('DB_HOST', 'localhost'); // Cambia 'localhost' si tu servidor de base de datos está en otro lugar
define('DB_USER', 'root'); // Cambia 'tu_usuario' al nombre de usuario de tu base de datos
define('DB_PASS', ''); // Cambia 'tu_contraseña' a tu contraseña de base de datos
define('DB_NAME', 'capedu2024_sistemaweb'); // Cambia 'h1708101_sistemaweb' al nombre de tu base de datos

// ========== CÓDIGOS DE TELÉFONO POR DEPARTAMENTO ==========
$CODIGOS_DEPARTAMENTO = [
    'AMAZONAS' => '041',
    'ANCASH' => '043',
    'APURIMAC' => '083',
    'AREQUIPA' => '054',
    'AYACUCHO' => '066',
    'CAJAMARCA' => '076',
    'CALLAO' => '01',
    'CUSCO' => '084',
    'HUANCAVELICA' => '067',
    'HUANUCO' => '062',
    'ICA' => '056',
    'JUNIN' => '064',
    'LA LIBERTAD' => '044',
    'LAMBAYEQUE' => '074',
    'LIMA' => '01',
    'LORETO' => '065',
    'MADRE DE DIOS' => '082',
    'MOQUEGUA' => '053',
    'PASCO' => '063',
    'PIURA' => '073',
    'PUNO' => '051',
    'SAN MARTIN' => '042',
    'TACNA' => '052',
    'TUMBES' => '072',
    'UCAYALI' => '061'
];

// ========== DEPARTAMENTOS Y DISTRITOS ==========
$UBICACIONES = [
    ['departamento' => 'LIMA', 'provincia' => 'LIMA', 'distritos' => ['LIMA', 'MIRAFLORES', 'SAN ISIDRO', 'SURCO', 'LA MOLINA', 'SAN BORJA', 'LINCE', 'JESÚS MARÍA', 'MAGDALENA', 'PUEBLO LIBRE', 'SAN MIGUEL', 'BREÑA', 'LA VICTORIA', 'EL AGUSTINO', 'ATE', 'SANTA ANITA', 'LOS OLIVOS', 'SAN MARTÍN DE PORRES', 'INDEPENDENCIA', 'COMAS', 'CARABAYLLO']],
    ['departamento' => 'CALLAO', 'provincia' => 'CALLAO', 'distritos' => ['CALLAO', 'BELLAVISTA', 'LA PERLA', 'LA PUNTA', 'CARMEN DE LA LEGUA', 'VENTANILLA']],
    ['departamento' => 'AREQUIPA', 'provincia' => 'AREQUIPA', 'distritos' => ['AREQUIPA', 'CAYMA', 'CERRO COLORADO', 'YANAHUARA', 'JOSE LUIS BUSTAMANTE', 'MARIANO MELGAR', 'MIRAFLORES', 'PAUCARPATA']],
    ['departamento' => 'LA LIBERTAD', 'provincia' => 'TRUJILLO', 'distritos' => ['TRUJILLO', 'VICTOR LARCO', 'LA ESPERANZA', 'EL PORVENIR', 'FLORENCIA DE MORA', 'HUANCHACO']],
    ['departamento' => 'PIURA', 'provincia' => 'PIURA', 'distritos' => ['PIURA', 'CASTILLA', 'CATACAOS', 'TAMBOGRANDE', 'SULLANA']],
    ['departamento' => 'LAMBAYEQUE', 'provincia' => 'CHICLAYO', 'distritos' => ['CHICLAYO', 'LA VICTORIA', 'JOSE LEONARDO ORTIZ', 'LAMBAYEQUE', 'MONSEFU']],
    ['departamento' => 'JUNIN', 'provincia' => 'HUANCAYO', 'distritos' => ['HUANCAYO', 'EL TAMBO', 'CHILCA', 'PILCOMAYO', 'SAN AGUSTIN']],
    ['departamento' => 'CUSCO', 'provincia' => 'CUSCO', 'distritos' => ['CUSCO', 'WANCHAQ', 'SANTIAGO', 'SAN SEBASTIAN', 'SAN JERONIMO']],
    ['departamento' => 'ICA', 'provincia' => 'ICA', 'distritos' => ['ICA', 'LA TINGUIÑA', 'PARCONA', 'SUBTANJALLA', 'LOS AQUIJES']],
    ['departamento' => 'ANCASH', 'provincia' => 'HUARAZ', 'distritos' => ['HUARAZ', 'INDEPENDENCIA', 'CENTENARIO']]
];

// ========== CARRERAS / OCUPACIONES ==========
$CARRERAS = [
    // Tecnología
    'INGENIERÍA DE SISTEMAS',
    'INGENIERÍA DE SOFTWARE',
    'CIENCIAS DE LA COMPUTACIÓN',
    'DESARROLLO DE SOFTWARE',
    'REDES Y COMUNICACIONES',
    'CIBERSEGURIDAD',
    'INTELIGENCIA ARTIFICIAL',
    
    // Audiovisual y Diseño
    'PRODUCCIÓN AUDIOVISUAL',
    'COMUNICACIÓN AUDIOVISUAL',
    'DISEÑO GRÁFICO',
    'DISEÑO MULTIMEDIA',
    'ANIMACIÓN DIGITAL',
    'FOTOGRAFÍA PROFESIONAL',
    'EDICIÓN DE VIDEO',
    'PRODUCCIÓN MUSICAL',
    
    // Negocios
    'ADMINISTRACIÓN DE EMPRESAS',
    'CONTABILIDAD',
    'MARKETING DIGITAL',
    'NEGOCIOS INTERNACIONALES',
    'ECONOMÍA',
    'FINANZAS',
    'RECURSOS HUMANOS',
    'GESTIÓN COMERCIAL',
    
    // Salud
    'ENFERMERÍA',
    'MEDICINA',
    'ODONTOLOGÍA',
    'FARMACIA',
    'NUTRICIÓN',
    'PSICOLOGÍA',
    'FISIOTERAPIA',
    
    // Ingenierías
    'INGENIERÍA CIVIL',
    'INGENIERÍA INDUSTRIAL',
    'INGENIERÍA MECÁNICA',
    'INGENIERÍA ELÉCTRICA',
    'INGENIERÍA ELECTRÓNICA',
    'ARQUITECTURA',
    
    // Comunicaciones
    'CIENCIAS DE LA COMUNICACIÓN',
    'PERIODISMO',
    'PUBLICIDAD',
    'RELACIONES PÚBLICAS',
    
    // Educación
    'EDUCACIÓN INICIAL',
    'EDUCACIÓN PRIMARIA',
    'EDUCACIÓN SECUNDARIA',
    
    // Otros
    'DERECHO',
    'TURISMO Y HOTELERÍA',
    'GASTRONOMÍA',
    'TRADUCCIÓN E INTERPRETACIÓN'
];

// ========== DATOS FICTICIOS DE PRUEBA (DNI que no existen) ==========
$PERSONAS_FICTICIAS = [
    '02394932' => [
        'dni' => '02394932',
        'apellido_paterno' => 'GARCÍA',
        'apellido_materno' => 'LÓPEZ',
        'nombres' => 'JUAN CARLOS',
        'sexo' => 'M',
        'fecha_nacimiento' => '15/03/1990',
        'direccion' => 'AV. AREQUIPA 1234 - MIRAFLORES, LIMA, LIMA',
        'telefono' => '999888777',
        'telefono_fijo' => '01-4567890',
        'correo' => 'juan.garcia@ejemplo.com',
        'ocupacion' => 'INGENIERÍA DE SISTEMAS'
    ],
    '03847261' => [
        'dni' => '03847261',
        'apellido_paterno' => 'MENDOZA',
        'apellido_materno' => 'QUISPE',
        'nombres' => 'MARÍA ELENA',
        'sexo' => 'F',
        'fecha_nacimiento' => '22/07/1992',
        'direccion' => 'JR. CUSCO 567 - SAN ISIDRO, LIMA, LIMA',
        'telefono' => '998877666',
        'telefono_fijo' => '01-2345678',
        'correo' => 'maria.mendoza@ejemplo.com',
        'ocupacion' => 'PRODUCCIÓN AUDIOVISUAL'
    ]
];

// ========== FUNCIONES AUXILIARES ==========

/**
 * Conectar a la base de datos
 */
function conectarDB() {
    try {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8";
        $pdo = new PDO($dsn, DB_USER, DB_PASS);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        return $pdo;
    } catch (PDOException $e) {
        return null;
    }
}

/**
 * Separar apellidos (detecta paterno y materno)
 */
function separarApellidos($apellidosCompletos) {
    $apellidos = trim(strtoupper($apellidosCompletos));
    
    $patronesCompuestos = ['DE LA ', 'DE LOS ', 'DEL ', 'DE ', 'LA ', 'LAS ', 'LOS ', 'SAN ', 'SANTA '];
    
    $palabras = explode(' ', $apellidos);
    $totalPalabras = count($palabras);
    
    if ($totalPalabras == 1) {
        return ['paterno' => $palabras[0], 'materno' => ''];
    }
    
    if ($totalPalabras == 2) {
        return ['paterno' => $palabras[0], 'materno' => $palabras[1]];
    }
    
    $apellidoPaterno = '';
    $inicioMaterno = 1;
    
    foreach ($patronesCompuestos as $patron) {
        if (strpos($apellidos, $patron) === 0) {
            $longPatron = substr_count($patron, ' ');
            $inicioMaterno = $longPatron + 1;
            $apellidoPaterno = implode(' ', array_slice($palabras, 0, $inicioMaterno));
            break;
        }
    }
    
    if (empty($apellidoPaterno)) {
        $apellidoPaterno = $palabras[0];
        $inicioMaterno = 1;
    }
    
    $apellidoMaterno = implode(' ', array_slice($palabras, $inicioMaterno));
    
    return ['paterno' => $apellidoPaterno, 'materno' => $apellidoMaterno];
}

/**
 * Verificar si la dirección es válida (no solo guiones o vacía)
 */
function esDireccionValida($direccion) {
    if (empty($direccion)) return false;
    
    // Quitar espacios y guiones
    $limpio = preg_replace('/[\s\-\_\.]+/', '', $direccion);
    
    // Si queda vacío o muy corto, no es válida
    if (strlen($limpio) < 3) return false;
    
    return true;
}

/**
 * Generar fecha de nacimiento aleatoria (entre 18 y 60 años)
 */
function generarFechaNacimientoAleatoria() {
    $edadMin = 18;
    $edadMax = 60;
    $edad = rand($edadMin, $edadMax);
    $anio = date('Y') - $edad;
    $mes = str_pad(rand(1, 12), 2, '0', STR_PAD_LEFT);
    $dia = str_pad(rand(1, 28), 2, '0', STR_PAD_LEFT);
    return "$dia/$mes/$anio";
}

/**
 * Generar dirección aleatoria completa
 */
function generarDireccionAleatoria() {
    global $UBICACIONES;
    
    $tipos = ['AV.', 'JR.', 'CALLE', 'PSJE.', 'URB.', 'PROL.', 'ALAMEDA'];
    $nombres = [
        'AREQUIPA', 'LIMA', 'CUSCO', 'TACNA', 'GRAU', 'BOLOGNESI', 'SAN MARTIN', 
        'ABANCAY', 'LARCO', 'BRASIL', 'JAVIER PRADO', 'LA MARINA', 'UNIVERSITARIA',
        'COLONIAL', 'VENEZUELA', 'ALFONSO UGARTE', 'SALAVERRY', 'ANGAMOS',
        'BENAVIDES', 'PRIMAVERA', 'LOS FRUTALES', 'LAS PALMERAS', 'LOS PINOS'
    ];
    $complementos = ['', 'INT. ' . rand(1,20), 'DPTO. ' . rand(101,505), 'OF. ' . rand(1,50), 'PISO ' . rand(1,15)];
    
    $ubicacion = $UBICACIONES[array_rand($UBICACIONES)];
    $distrito = $ubicacion['distritos'][array_rand($ubicacion['distritos'])];
    
    $tipo = $tipos[array_rand($tipos)];
    $nombre = $nombres[array_rand($nombres)];
    $numero = rand(100, 3500);
    $complemento = $complementos[array_rand($complementos)];
    
    $direccion = "$tipo $nombre $numero";
    if (!empty($complemento)) {
        $direccion .= " $complemento";
    }
    $direccion .= " - $distrito, {$ubicacion['provincia']}, {$ubicacion['departamento']}";
    
    return $direccion;
}

/**
 * Generar teléfono celular aleatorio
 */
function generarTelefonoCelular() {
    $prefijos = ['9'];
    $prefijo = $prefijos[array_rand($prefijos)];
    return $prefijo . rand(10000000, 99999999);
}

/**
 * Generar teléfono fijo aleatorio con código de departamento
 */
function generarTelefonoFijo($departamento = 'LIMA') {
    global $CODIGOS_DEPARTAMENTO;
    
    $codigo = isset($CODIGOS_DEPARTAMENTO[$departamento]) ? $CODIGOS_DEPARTAMENTO[$departamento] : '01';
    $numero = rand(2000000, 9999999);
    
    return "$codigo-$numero";
}

/**
 * Obtener departamento de una dirección
 */
function obtenerDepartamentoDeDireccion($direccion) {
    global $UBICACIONES;
    
    foreach ($UBICACIONES as $ubicacion) {
        if (stripos($direccion, $ubicacion['departamento']) !== false) {
            return $ubicacion['departamento'];
        }
    }
    
    return 'LIMA'; // Por defecto
}

/**
 * Generar ocupación aleatoria
 */
function generarOcupacionAleatoria() {
    global $CARRERAS;
    return $CARRERAS[array_rand($CARRERAS)];
}

// ========== PROCESO PRINCIPAL ==========

$dni = isset($_GET['dni']) ? trim($_GET['dni']) : '';

// Validar DNI
if (empty($dni)) {
    echo json_encode(['success' => false, 'error' => 'DNI requerido']);
    exit;
}

// Limpiar DNI (solo números)
$dni = preg_replace('/[^0-9]/', '', $dni);

if (strlen($dni) < 1 || strlen($dni) > 12) {
    echo json_encode(['success' => false, 'error' => 'DNI inválido']);
    exit;
}

// 1. Primero buscar en datos ficticios de prueba
if (isset($PERSONAS_FICTICIAS[$dni])) {
    echo json_encode([
        'success' => true,
        'source' => 'ficticio',
        'data' => $PERSONAS_FICTICIAS[$dni]
    ]);
    exit;
}

// 2. Buscar en base de datos
$pdo = conectarDB();

if (!$pdo) {
    echo json_encode(['success' => false, 'error' => 'Error de conexión a BD']);
    exit;
}

$persona = null;

// Buscar en tabla Estudiantes (campo Numero)
try {
    $stmt = $pdo->prepare("SELECT Nombres, Apellidos, Sexo, Numero, Direccion, Celular, Correo, FechaIngreso FROM Estudiantes WHERE Numero = ? LIMIT 1");
    $stmt->execute([$dni]);
    $resultado = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($resultado) {
        $apellidos = separarApellidos($resultado['Apellidos']);
        
        // Verificar si la dirección es válida
        $direccion = esDireccionValida($resultado['Direccion']) 
            ? strtoupper($resultado['Direccion']) 
            : generarDireccionAleatoria();
        
        // Obtener departamento para el teléfono fijo
        $departamento = obtenerDepartamentoDeDireccion($direccion);
        
        // Verificar teléfono celular
        $celular = !empty($resultado['Celular']) && strlen(preg_replace('/\D/', '', $resultado['Celular'])) >= 9
            ? $resultado['Celular']
            : generarTelefonoCelular();
        
        $persona = [
            'dni' => $resultado['Numero'],
            'apellido_paterno' => $apellidos['paterno'],
            'apellido_materno' => $apellidos['materno'],
            'nombres' => strtoupper(trim($resultado['Nombres'])),
            'sexo' => strtoupper($resultado['Sexo']),
            'fecha_nacimiento' => generarFechaNacimientoAleatoria(),
            'direccion' => $direccion,
            'telefono' => $celular,
            'telefono_fijo' => generarTelefonoFijo($departamento),
            'correo' => $resultado['Correo'] ?? '',
            'ocupacion' => generarOcupacionAleatoria()
        ];
    }
} catch (PDOException $e) {
    // Continuar con la búsqueda en Profesores
}

// Si no se encontró, buscar en tabla Profesores (campo Dni)
if (!$persona) {
    try {
        $stmt = $pdo->prepare("SELECT Nombres, Apellidos, Sexo, Dni, Celular, Correo, FechaIngreso FROM Profesores WHERE Dni = ? LIMIT 1");
        $stmt->execute([$dni]);
        $resultado = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($resultado) {
            $apellidos = separarApellidos($resultado['Apellidos']);
            
            // Generar dirección aleatoria (no hay en tabla Profesores)
            $direccion = generarDireccionAleatoria();
            $departamento = obtenerDepartamentoDeDireccion($direccion);
            
            // Verificar teléfono celular
            $celular = !empty($resultado['Celular']) && strlen(preg_replace('/\D/', '', $resultado['Celular'])) >= 9
                ? $resultado['Celular']
                : generarTelefonoCelular();
            
            $persona = [
                'dni' => $resultado['Dni'],
                'apellido_paterno' => $apellidos['paterno'],
                'apellido_materno' => $apellidos['materno'],
                'nombres' => strtoupper(trim($resultado['Nombres'])),
                'sexo' => strtoupper($resultado['Sexo']),
                'fecha_nacimiento' => generarFechaNacimientoAleatoria(),
                'direccion' => $direccion,
                'telefono' => $celular,
                'telefono_fijo' => generarTelefonoFijo($departamento),
                'correo' => $resultado['Correo'] ?? '',
                'ocupacion' => 'DOCENTE - ' . generarOcupacionAleatoria()
            ];
        }
    } catch (PDOException $e) {
        // Error en consulta
    }
}

// Retornar resultado
if ($persona) {
    echo json_encode([
        'success' => true,
        'source' => 'database',
        'data' => $persona
    ]);
} else {
    echo json_encode([
        'success' => false,
        'error' => 'DNI no encontrado en el sistema'
    ]);
}
?>