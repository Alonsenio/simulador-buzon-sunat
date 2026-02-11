/* =====================================================
   REMYPE - JavaScript del Simulador
   Registro Nacional de la Micro y Pequeña Empresa
   ===================================================== */

// Datos ficticios de representantes legales para simulación
const REPRESENTANTES_FICTICIOS = {
    // ===== DNIs FICTICIOS PARA PRUEBAS =====
    '41739628': {
        apellidoPaterno: 'QUISPE',
        apellidoMaterno: 'HUANCA',
        nombres: 'MARCOS ANTONIO',
        genero: 'M',
        fechaNacimiento: '14/09/1982'
    },
    '52847163': {
        apellidoPaterno: 'ROJAS',
        apellidoMaterno: 'MENDEZ',
        nombres: 'PATRICIA ELENA',
        genero: 'F',
        fechaNacimiento: '23/05/1987'
    },
    '63951874': {
        apellidoPaterno: 'CHAVEZ',
        apellidoMaterno: 'PAREDES',
        nombres: 'LUIS MIGUEL',
        genero: 'M',
        fechaNacimiento: '07/12/1979'
    },
    '74163952': {
        apellidoPaterno: 'MAMANI',
        apellidoMaterno: 'CONDORI',
        nombres: 'ROSA MARIA',
        genero: 'F',
        fechaNacimiento: '30/03/1991'
    },
    '85274163': {
        apellidoPaterno: 'FERNANDEZ',
        apellidoMaterno: 'VILCHEZ',
        nombres: 'CARLOS EDUARDO',
        genero: 'M',
        fechaNacimiento: '18/08/1985'
    },
    '96385274': {
        apellidoPaterno: 'TORRES',
        apellidoMaterno: 'AQUINO',
        nombres: 'MARIA LUISA',
        genero: 'F',
        fechaNacimiento: '11/02/1983'
    }
};

// Datos de empresas ficticias según usuario logueado
const EMPRESAS_FICTICIAS = {
    '20601234567': {
        razonSocial: 'EMPRESA DEMO MYPE S.A.C.',
        actividad: 'VTA. MAY. DE OTROS PRODUCTOS.',
        fechaInicio: '16/08/2023',
        departamento: 'LIMA',
        provincia: 'LIMA',
        distrito: 'COMAS',
        tipoContribuyente: 'SOCIEDAD ANÓNIMA CERRADA',
        tipoVia: 'AVENIDA',
        nombreVia: 'PRO HOGAR',
        numero: '703',
        lote: '-',
        kilometro: '-',
        dpto: '-',
        manzana: '-',
        interior: '-',
        tipoUrbanizacion: '',
        nombreUrbanizacion: '-'
    },
    '10466025386': {
        razonSocial: 'CACERES CUTIPA GIOVANNA JUDITH',
        actividad: 'ELAB. PROD. DE PANADERÍA',
        fechaInicio: '06/03/2024',
        departamento: 'AREQUIPA',
        provincia: 'AREQUIPA',
        distrito: 'MIRAFLORES',
        tipoContribuyente: 'PERSONA NATURAL CON NEGOCIO',
        tipoVia: 'AVENIDA',
        nombreVia: 'PRO HOGAR',
        numero: '703',
        lote: '-',
        kilometro: '-',
        dpto: '-',
        manzana: '-',
        interior: '-',
        tipoUrbanizacion: '',
        nombreUrbanizacion: '-'
    },
    '20609876543': {
        razonSocial: 'COMERCIAL EJEMPLO MYPE E.I.R.L.',
        actividad: 'COMERCIO AL POR MENOR',
        fechaInicio: '01/03/2022',
        departamento: 'LIMA',
        provincia: 'LIMA',
        distrito: 'SAN JUAN DE LURIGANCHO',
        tipoContribuyente: 'EMPRESA INDIVIDUAL DE RESP. LTDA',
        tipoVia: 'AVENIDA',
        nombreVia: 'PRÓCERES DE LA INDEPENDENCIA',
        numero: '1520',
        lote: '-',
        kilometro: '-',
        dpto: '302',
        manzana: '-',
        interior: '-',
        tipoUrbanizacion: 'URBANIZACION',
        nombreUrbanizacion: 'ZÁRATE'
    },
    '20501122334': {
        razonSocial: 'SERVICIOS ESPECIAL S.R.L.',
        actividad: 'ACTIVIDADES DE CONSULTORÍA DE GESTIÓN',
        fechaInicio: '15/06/2020',
        departamento: 'LIMA',
        provincia: 'LIMA',
        distrito: 'MIRAFLORES',
        tipoContribuyente: 'SOC.COM.RESPONS. LTDA',
        tipoVia: 'CALLE',
        nombreVia: 'SCHELL',
        numero: '315',
        lote: '-',
        kilometro: '-',
        dpto: '501',
        manzana: '-',
        interior: '-',
        tipoUrbanizacion: 'URBANIZACION',
        nombreUrbanizacion: 'CENTRO'
    },
    '20507788990': {
        razonSocial: 'DISTRIBUIDORA RER S.A.C.',
        actividad: 'VTA. MAY. DE ALIMENTOS, BEBIDAS Y TABACO',
        fechaInicio: '20/01/2021',
        departamento: 'CALLAO',
        provincia: 'CALLAO',
        distrito: 'CALLAO',
        tipoContribuyente: 'SOCIEDAD ANÓNIMA CERRADA',
        tipoVia: 'AVENIDA',
        nombreVia: 'ARGENTINA',
        numero: '2580',
        lote: '-',
        kilometro: '-',
        dpto: '-',
        manzana: '-',
        interior: '-',
        tipoUrbanizacion: 'URBANIZACION',
        nombreUrbanizacion: 'INDUSTRIAL'
    },
    '20100123456': {
        razonSocial: 'CORPORACION GENERAL S.A.',
        actividad: 'ACTIVIDADES INMOBILIARIAS',
        fechaInicio: '10/05/2015',
        departamento: 'LIMA',
        provincia: 'LIMA',
        distrito: 'SAN ISIDRO',
        tipoContribuyente: 'SOCIEDAD ANONIMA',
        tipoVia: 'AVENIDA',
        nombreVia: 'JAVIER PRADO ESTE',
        numero: '4600',
        lote: '-',
        kilometro: '-',
        dpto: '1201',
        manzana: '-',
        interior: '-',
        tipoUrbanizacion: 'URBANIZACION',
        nombreUrbanizacion: 'MONTERRICO'
    },
    '20100654321': {
        razonSocial: 'INDUSTRIAS PERU S.A.C.',
        actividad: 'FABRICACIÓN DE PRODUCTOS METÁLICOS',
        fechaInicio: '08/09/2018',
        departamento: 'LIMA',
        provincia: 'LIMA',
        distrito: 'ATE',
        tipoContribuyente: 'SOCIEDAD ANÓNIMA CERRADA',
        tipoVia: 'CALLE',
        nombreVia: 'LOS TELARES',
        numero: '250',
        lote: '15',
        kilometro: '-',
        dpto: '-',
        manzana: 'B',
        interior: '-',
        tipoUrbanizacion: 'URBANIZACION',
        nombreUrbanizacion: 'INDUSTRIAL VULCANO'
    }
};

// Variables globales
let datosUsuario = null;
let datosEmpresa = null;

// =====================================================
// INICIALIZACIÓN
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    // Verificar sesión
    const usuarioStr = sessionStorage.getItem('sunat_usuario');
    if (!usuarioStr) {
        window.location.href = 'login.php?redirect=remype';
        return;
    }
    
    datosUsuario = JSON.parse(usuarioStr);
    
    // Cargar datos del usuario
    cargarDatosUsuario();
    
    // Cargar datos de la empresa
    cargarDatosEmpresa();
    
    // Mostrar modal de bienvenida
    setTimeout(() => {
        mostrarModalBienvenida();
    }, 500);
    
    // Configurar validaciones
    configurarValidaciones();
});

// =====================================================
// CARGA DE DATOS
// =====================================================

function cargarDatosUsuario() {
    if (datosUsuario) {
        document.getElementById('rucUsuario').textContent = datosUsuario.ruc;
        document.getElementById('razonSocialUsuario').textContent = datosUsuario.razonSocial;
    }
}

function cargarDatosEmpresa() {
    const ruc = datosUsuario ? datosUsuario.ruc : '20601234567';
    datosEmpresa = EMPRESAS_FICTICIAS[ruc] || EMPRESAS_FICTICIAS['20601234567'];
    
    // Llenar campos de la empresa
    document.getElementById('displayRuc').textContent = ruc;
    document.getElementById('displayRazonSocial').textContent = datosEmpresa.razonSocial;
    document.getElementById('displayActividad').textContent = datosEmpresa.actividad;
    document.getElementById('displayFechaInicio').textContent = datosEmpresa.fechaInicio;
    document.getElementById('displayDepartamento').textContent = datosEmpresa.departamento;
    document.getElementById('displayProvincia').textContent = datosEmpresa.provincia;
    document.getElementById('displayDistrito').textContent = datosEmpresa.distrito;
    document.getElementById('displayTipoContribuyente').textContent = datosEmpresa.tipoContribuyente;
    
    // Llenar campos editables
    document.getElementById('tipoVia').value = datosEmpresa.tipoVia;
    document.getElementById('nombreVia').value = datosEmpresa.nombreVia;
    document.getElementById('numero').value = datosEmpresa.numero;
    document.getElementById('lote').value = datosEmpresa.lote;
    document.getElementById('kilometro').value = datosEmpresa.kilometro;
    document.getElementById('dpto').value = datosEmpresa.dpto;
    document.getElementById('manzana').value = datosEmpresa.manzana;
    document.getElementById('interior').value = datosEmpresa.interior;
    document.getElementById('tipoUrbanizacion').value = datosEmpresa.tipoUrbanizacion;
    document.getElementById('nombreUrbanizacion').value = datosEmpresa.nombreUrbanizacion;
}

// =====================================================
// REPRESENTANTE LEGAL
// =====================================================

function actualizarDatosRepresentante() {
    const dni = document.getElementById('numeroDocumento').value.trim();
    
    if (!dni) {
        mostrarAlerta('Por favor, ingrese el número de documento', 'error');
        return;
    }
    
    if (dni.length !== 8) {
        mostrarAlerta('El DNI debe tener 8 dígitos', 'error');
        return;
    }
    
    // Simular carga
    const btnActualizar = document.querySelector('.btn-actualizar');
    const textoOriginal = btnActualizar.innerHTML;
    btnActualizar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Consultando...';
    btnActualizar.disabled = true;
    
    setTimeout(() => {
        // Buscar representante ficticio o generar uno aleatorio
        let representante = REPRESENTANTES_FICTICIOS[dni];
        
        if (!representante) {
            // Generar datos ficticios si no existe
            representante = generarRepresentanteFicticio(dni);
        }
        
        // Actualizar campos
        document.getElementById('displayApellidoPaterno').textContent = representante.apellidoPaterno;
        document.getElementById('displayApellidoMaterno').textContent = representante.apellidoMaterno;
        document.getElementById('displayNombres').textContent = representante.nombres;
        document.getElementById('genero').value = representante.genero;
        document.getElementById('displayFechaNacimiento').textContent = representante.fechaNacimiento;
        
        btnActualizar.innerHTML = textoOriginal;
        btnActualizar.disabled = false;
        
        mostrarAlerta('Datos del representante actualizados correctamente', 'success');
    }, 1500);
}

function generarRepresentanteFicticio(dni) {
    const nombres = ['JUAN', 'MARIA', 'CARLOS', 'ANA', 'LUIS', 'ROSA', 'PEDRO', 'CARMEN'];
    const apellidos = ['GARCIA', 'RODRIGUEZ', 'MARTINEZ', 'LOPEZ', 'GONZALEZ', 'HERNANDEZ', 'PEREZ', 'SANCHEZ'];
    
    const nombre1 = nombres[Math.floor(Math.random() * nombres.length)];
    const nombre2 = nombres[Math.floor(Math.random() * nombres.length)];
    const apellido1 = apellidos[Math.floor(Math.random() * apellidos.length)];
    const apellido2 = apellidos[Math.floor(Math.random() * apellidos.length)];
    
    const genero = nombre1 === 'MARIA' || nombre1 === 'ANA' || nombre1 === 'ROSA' || nombre1 === 'CARMEN' ? 'F' : 'M';
    
    const dia = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    const mes = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const anio = Math.floor(Math.random() * 30) + 1965;
    
    return {
        apellidoPaterno: apellido1,
        apellidoMaterno: apellido2,
        nombres: `${nombre1} ${nombre2}`,
        genero: genero,
        fechaNacimiento: `${dia}/${mes}/${anio}`
    };
}

// =====================================================
// VALIDACIONES
// =====================================================

function configurarValidaciones() {
    // Solo números para teléfonos
    document.getElementById('telefonoRepresentante').addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
    
    document.getElementById('telefonoEmpresa').addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9-]/g, '');
    });
    
    // Solo números para DNI
    document.getElementById('numeroDocumento').addEventListener('input', function(e) {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
    
    // Validación de email
    document.getElementById('correoRepresentante').addEventListener('blur', function(e) {
        if (this.value && !validarEmail(this.value)) {
            mostrarAlerta('Por favor, ingrese un correo electrónico válido', 'warning');
        }
    });
    
    document.getElementById('correoEmpresa').addEventListener('blur', function(e) {
        if (this.value && !validarEmail(this.value)) {
            mostrarAlerta('Por favor, ingrese un correo electrónico válido', 'warning');
        }
    });
}

function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validarCorreo(campoId) {
    const campo = document.getElementById(campoId);
    const email = campo.value.trim();
    
    if (!email) {
        mostrarAlerta('Por favor, ingrese un correo electrónico', 'error');
        return false;
    }
    
    if (!validarEmail(email)) {
        mostrarAlerta('El correo electrónico no es válido', 'error');
        return false;
    }
    
    mostrarAlerta('Correo electrónico validado correctamente', 'success');
    return true;
}

// =====================================================
// GUARDAR Y CONTINUAR
// =====================================================

function guardarYContinuar() {
    // Validar campos obligatorios
    const errores = [];
    
    const telefonoRep = document.getElementById('telefonoRepresentante').value.trim();
    const correoRep = document.getElementById('correoRepresentante').value.trim();
    const correoEmp = document.getElementById('correoEmpresa').value.trim();
    const telefonoEmp = document.getElementById('telefonoEmpresa').value.trim();
    const fechaTitulo = document.getElementById('fechaTitulo').value;
    const numeroTitulo = document.getElementById('numeroTitulo').value.trim();
    const partidaRegistral = document.getElementById('partidaRegistral').value.trim();
    
    if (!telefonoRep) errores.push('Teléfono del Representante Legal');
    if (!correoRep) errores.push('Correo Electrónico del Representante Legal');
    if (!correoEmp) errores.push('Correo Electrónico de la Empresa');
    if (!telefonoEmp) errores.push('Teléfono de la Empresa');
    
    // Validar SUNARP solo si es persona jurídica (RUC empieza con 20)
    const ruc = datosUsuario ? datosUsuario.ruc : '20601234567';
    if (ruc.startsWith('20')) {
        if (!fechaTitulo) errores.push('Fecha de Presentación del Título');
        if (!numeroTitulo) errores.push('Número de Título');
        if (!partidaRegistral) errores.push('Número de Partida Registral');
    }
    
    if (errores.length > 0) {
        mostrarAlerta('Complete los siguientes campos obligatorios:\n• ' + errores.join('\n• '), 'error');
        return;
    }
    
    // Validar formatos
    if (!validarEmail(correoRep)) {
        mostrarAlerta('El correo del representante legal no es válido', 'error');
        return;
    }
    
    if (!validarEmail(correoEmp)) {
        mostrarAlerta('El correo de la empresa no es válido', 'error');
        return;
    }
    
    // Validar fecha de título (no mayor a hoy)
    if (fechaTitulo) {
        const fechaSeleccionada = new Date(fechaTitulo);
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        
        if (fechaSeleccionada > hoy) {
            mostrarAlerta('La fecha de presentación del título no puede ser mayor a la fecha actual', 'error');
            return;
        }
    }
    
    // Guardar datos en sessionStorage para el Paso 2
    const datosPaso1 = {
        empresa: {
            ruc: ruc,
            razonSocial: datosEmpresa.razonSocial,
            actividad: datosEmpresa.actividad,
            fechaInicio: datosEmpresa.fechaInicio,
            departamento: datosEmpresa.departamento,
            provincia: datosEmpresa.provincia,
            distrito: datosEmpresa.distrito,
            tipoVia: document.getElementById('tipoVia').value,
            nombreVia: document.getElementById('nombreVia').value,
            numero: document.getElementById('numero').value,
            lote: document.getElementById('lote').value,
            kilometro: document.getElementById('kilometro').value,
            dpto: document.getElementById('dpto').value,
            manzana: document.getElementById('manzana').value,
            interior: document.getElementById('interior').value,
            tipoUrbanizacion: document.getElementById('tipoUrbanizacion').value,
            nombreUrbanizacion: document.getElementById('nombreUrbanizacion').value,
            tipoContribuyente: datosEmpresa.tipoContribuyente,
            correo: correoEmp,
            telefono: telefonoEmp
        },
        representante: {
            tipoDocumento: document.getElementById('tipoDocumento').value,
            numeroDocumento: document.getElementById('numeroDocumento').value,
            apellidoPaterno: document.getElementById('displayApellidoPaterno').textContent,
            apellidoMaterno: document.getElementById('displayApellidoMaterno').textContent,
            nombres: document.getElementById('displayNombres').textContent,
            genero: document.getElementById('genero').value,
            fechaNacimiento: document.getElementById('displayFechaNacimiento').textContent,
            telefono: telefonoRep,
            correo: correoRep,
            esTrabajador: document.getElementById('esTrabajador').value
        },
        sunarp: {
            fechaTitulo: fechaTitulo,
            numeroTitulo: numeroTitulo,
            partidaRegistral: partidaRegistral
        },
        fechaRegistro: new Date().toISOString()
    };
    
    sessionStorage.setItem('remype_paso1', JSON.stringify(datosPaso1));
    
    // Simular guardado
    const btnContinuar = document.querySelector('.btn-continuar');
    const textoOriginal = btnContinuar.innerHTML;
    btnContinuar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';
    btnContinuar.disabled = true;
    
    setTimeout(() => {
        mostrarAlerta('¡Datos del Paso 1 guardados correctamente!\n\nRedirigiendo al Paso 2...', 'success');
        
        setTimeout(() => {
            // Redirigir al Paso 2
            window.location.href = "remype-paso2.php";
        }, 1500);
    }, 2000);
}

// =====================================================
// MODALES
// =====================================================

function mostrarModalBienvenida() {
    const modal = document.getElementById('modalBienvenida');
    modal.classList.add('active');
}

function cerrarModal() {
    const modal = document.getElementById('modalBienvenida');
    modal.classList.remove('active');
}

function mostrarAyudaSunarp() {
    const modal = document.getElementById('modalAyudaSunarp');
    modal.classList.add('active');
}

function cerrarModalSunarp() {
    const modal = document.getElementById('modalAyudaSunarp');
    modal.classList.remove('active');
}

// =====================================================
// ALERTAS
// =====================================================

function mostrarAlerta(mensaje, tipo = 'info') {
    // Eliminar alertas existentes
    const alertasExistentes = document.querySelectorAll('.alerta-flotante');
    alertasExistentes.forEach(alerta => alerta.remove());
    
    // Crear nueva alerta
    const alerta = document.createElement('div');
    alerta.className = `alerta-flotante alerta-${tipo}`;
    
    let icono = 'fa-info-circle';
    let colorFondo = '#2196F3';
    
    switch(tipo) {
        case 'success':
            icono = 'fa-check-circle';
            colorFondo = '#4CAF50';
            break;
        case 'error':
            icono = 'fa-times-circle';
            colorFondo = '#f44336';
            break;
        case 'warning':
            icono = 'fa-exclamation-triangle';
            colorFondo = '#ff9800';
            break;
    }
    
    alerta.innerHTML = `
        <i class="fas ${icono}"></i>
        <span>${mensaje.replace(/\n/g, '<br>')}</span>
        <button onclick="this.parentElement.remove()" style="background:none;border:none;color:#fff;cursor:pointer;margin-left:15px;">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    alerta.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colorFondo};
        color: #fff;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        font-size: 13px;
        line-height: 1.4;
    `;
    
    // Agregar animación CSS si no existe
    if (!document.getElementById('alertaAnimationStyle')) {
        const style = document.createElement('style');
        style.id = 'alertaAnimationStyle';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(alerta);
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        if (alerta.parentElement) {
            alerta.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => alerta.remove(), 300);
        }
    }, 5000);
}

// =====================================================
// SESIÓN
// =====================================================

function cerrarSesion() {
    if (confirm('¿Está seguro de cerrar sesión?')) {
        sessionStorage.clear();
        window.location.href = 'sol.php';
    }
}

// =====================================================
// CERRAR MODALES CON ESCAPE
// =====================================================

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modalBienvenida = document.getElementById('modalBienvenida');
        const modalSunarp = document.getElementById('modalAyudaSunarp');
        
        if (modalBienvenida && modalBienvenida.classList.contains('active')) {
            cerrarModal();
        }
        if (modalSunarp && modalSunarp.classList.contains('active')) {
            cerrarModalSunarp();
        }
    }
});

// Cerrar modal al hacer clic fuera
document.addEventListener('click', function(e) {
    const modalBienvenida = document.getElementById('modalBienvenida');
    const modalSunarp = document.getElementById('modalAyudaSunarp');
    const modalDniAyuda = document.getElementById('modalDniAyuda');
    
    if (e.target === modalBienvenida) {
        cerrarModal();
    }
    if (e.target === modalSunarp) {
        cerrarModalSunarp();
    }
    if (e.target === modalDniAyuda) {
        cerrarModalDniAyuda();
    }
});

// =====================================================
// MODAL DE AYUDA CON DNIs FICTICIOS
// =====================================================

function mostrarAyudaDNI() {
    const modal = document.getElementById('modalDniAyuda');
    if (modal) {
        modal.classList.add('active');
    }
}

function cerrarModalDniAyuda() {
    const modal = document.getElementById('modalDniAyuda');
    if (modal) {
        modal.classList.remove('active');
    }
}

function usarDniFicticio(dni) {
    const campoDoc = document.getElementById('numeroDocumento');
    if (campoDoc) {
        campoDoc.value = dni;
        cerrarModalDniAyuda();
        // Actualizar automáticamente los datos
        actualizarDatosRepresentante();
    }
}