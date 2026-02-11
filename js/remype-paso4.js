/* =====================================================
   REMYPE PASO 4 - JavaScript
   Fin del Registro
   ===================================================== */

// Variables globales con nombres únicos para evitar conflictos
var paso4SolicitudFinalizada = false;

// =====================================================
// INICIALIZACIÓN
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    // Verificar sesión
    var usuarioStr = sessionStorage.getItem('sunat_usuario');
    if (!usuarioStr) {
        window.location.href = 'login.php?redirect=remype-paso4';
        return;
    }
    
    var datosUsuario = JSON.parse(usuarioStr);
    
    // Cargar datos del usuario en la página
    document.getElementById('rucUsuario').textContent = datosUsuario.ruc;
    document.getElementById('razonSocialUsuario').textContent = datosUsuario.razonSocial;
    
    // Cargar datos para la vista previa
    cargarDatosVistaPreviaPaso4(datosUsuario);
    
    // Verificar si ya finalizó anteriormente
    var yaFinalizo = sessionStorage.getItem('remype_solicitud_finalizada');
    if (yaFinalizo === 'true') {
        mostrarVistaFinalizada();
    } else {
        // Mostrar modal de bienvenida solo si no ha finalizado
        setTimeout(function() {
            mostrarModalBienvenida();
        }, 500);
    }
});

// =====================================================
// CARGAR DATOS PARA VISTA PREVIA
// =====================================================

function cargarDatosVistaPreviaPaso4(datosUsuario) {
    // Datos de la empresa (del usuario logueado)
    document.getElementById('vistaRuc').textContent = datosUsuario.ruc || '20611373831';
    document.getElementById('vistaRazonSocial').textContent = datosUsuario.razonSocial || 'GIABRANT IMPORTS S.A.C.';
    
    // Cargar datos del registro de empresa si existen
    var datosRegistro = sessionStorage.getItem('remype_datos_empresa');
    if (datosRegistro) {
        var empresa = JSON.parse(datosRegistro);
        document.getElementById('vistaActividad').textContent = empresa.actividadEconomica || 'COMERCIO AL POR MAYOR';
        document.getElementById('vistaFechaInicio').textContent = empresa.fechaInicioActividades || '01/01/2020';
        document.getElementById('vistaDepartamento').textContent = empresa.departamento || 'LIMA';
        document.getElementById('vistaProvincia').textContent = empresa.provincia || 'LIMA';
        document.getElementById('vistaDistrito').textContent = empresa.distrito || 'COMAS';
        document.getElementById('vistaDireccion').textContent = empresa.direccion || 'CAL.CALLE 37 MZA. N2 LOTE. 44 URB. EL PINAR';
        document.getElementById('vistaTipoContribuyente').textContent = empresa.tipoContribuyente || 'SOCIEDAD ANONIMA CERRADA';
    }
    
    // Cargar datos del representante legal (del primer trabajador registrado)
    var trabajadoresStr = sessionStorage.getItem('remype_trabajadores');
    if (trabajadoresStr) {
        var trabajadores = JSON.parse(trabajadoresStr);
        if (trabajadores.length > 0) {
            var representante = trabajadores[0];
            document.getElementById('vistaDocRepresentante').textContent = representante.numeroDocumento || '';
            document.getElementById('vistaApPaterno').textContent = representante.apellidoPaterno || '';
            document.getElementById('vistaApMaterno').textContent = representante.apellidoMaterno || '';
            document.getElementById('vistaNombres').textContent = representante.nombres || '';
            document.getElementById('vistaTelefono').textContent = representante.telefono || '';
            document.getElementById('vistaCorreo').textContent = representante.correo || '';
        }
    }
}

// =====================================================
// MODAL BIENVENIDA
// =====================================================

function mostrarModalBienvenida() {
    var modal = document.getElementById('modalBienvenidaPaso4');
    if (modal) {
        modal.classList.add('active');
    }
}

function cerrarModalBienvenida() {
    var modal = document.getElementById('modalBienvenidaPaso4');
    if (modal) {
        modal.classList.remove('active');
    }
}

// =====================================================
// VISTA PREVIA
// =====================================================

function abrirVistaPrevia() {
    var modal = document.getElementById('modalVistaPrevia');
    if (modal) {
        modal.classList.add('active');
    }
}

function cerrarVistaPrevia() {
    var modal = document.getElementById('modalVistaPrevia');
    if (modal) {
        modal.classList.remove('active');
    }
}

// =====================================================
// COMUNICADOS MTPE
// =====================================================

function mostrarComunicado1() {
    var modal = document.getElementById('modalComunicado1');
    if (modal) {
        modal.classList.add('active');
    }
}

function cerrarComunicado1() {
    var modal = document.getElementById('modalComunicado1');
    if (modal) {
        modal.classList.remove('active');
    }
    // Mostrar segundo comunicado después de cerrar el primero
    setTimeout(function() {
        mostrarComunicado2();
    }, 300);
}

function mostrarComunicado2() {
    var modal = document.getElementById('modalComunicado2');
    if (modal) {
        modal.classList.add('active');
    }
}

function cerrarComunicado2() {
    var modal = document.getElementById('modalComunicado2');
    if (modal) {
        modal.classList.remove('active');
    }
    // Mostrar vista finalizada después de cerrar el segundo comunicado
    setTimeout(function() {
        mostrarVistaFinalizada();
        mostrarAlertaPaso4('¡Solicitud procesada exitosamente!', 'success');
    }, 300);
}

// =====================================================
// ACEPTAR Y DECLARAR
// =====================================================

function aceptarYDeclarar() {
    // Confirmar acción
    if (!confirm('¿Está seguro de que desea Aceptar y Declarar?\n\nEsta acción finalizará su proceso de inscripción.')) {
        return;
    }
    
    // Cerrar vista previa
    cerrarVistaPrevia();
    
    // Mostrar mensaje de procesamiento
    mostrarAlertaPaso4('Procesando su solicitud...', 'info');
    
    // Simular procesamiento
    setTimeout(function() {
        // Marcar solicitud como finalizada
        paso4SolicitudFinalizada = true;
        sessionStorage.setItem('remype_solicitud_finalizada', 'true');
        sessionStorage.setItem('remype_fecha_finalizacion', new Date().toISOString());
        
        // Generar código de solicitud
        var codigoSolicitud = generarCodigoSolicitud();
        sessionStorage.setItem('remype_codigo_solicitud', codigoSolicitud);
        
        // Generar número de registro
        var numeroRegistro = generarNumeroRegistro();
        sessionStorage.setItem('remype_numero_registro', numeroRegistro);
        
        // Mostrar primer comunicado (luego se encadenan)
        mostrarComunicado1();
    }, 1500);
}

function editarDatos() {
    // Cerrar vista previa
    cerrarVistaPrevia();
    
    // Preguntar qué desea editar
    var opcion = confirm('¿Desea volver al registro de datos de la empresa?\n\nPresione "Aceptar" para ir a datos de empresa.\nPresione "Cancelar" para ir a datos de trabajadores.');
    
    if (opcion) {
        window.location.href = 'remype.php';
    } else {
        window.location.href = 'remype-paso2.php';
    }
}

// =====================================================
// GENERAR CÓDIGOS
// =====================================================

function generarCodigoSolicitud() {
    var fecha = new Date();
    var año = fecha.getFullYear();
    var numero = Math.floor(Math.random() * 900000) + 100000;
    return numero.toString().substring(0, 4) + año.toString().substring(2) + numero.toString().substring(4) + '-' + año;
}

function generarNumeroRegistro() {
    var fecha = new Date();
    var año = fecha.getFullYear();
    var numero = Math.floor(Math.random() * 9000000) + 1000000;
    return '000' + numero + '-' + año;
}

// =====================================================
// MOSTRAR VISTA FINALIZADA
// =====================================================

function mostrarVistaFinalizada() {
    // Ocultar sidebar inicial y vista de declaraciones
    var sidebarInicial = document.getElementById('sidebarInicial');
    if (sidebarInicial) {
        sidebarInicial.style.display = 'none';
    }
    
    var vistaDeclaraciones = document.getElementById('vistaDeclaraciones');
    if (vistaDeclaraciones) {
        vistaDeclaraciones.style.display = 'none';
    }
    
    // Mostrar sidebar finalizado y vista finalizada
    var sidebarFinalizado = document.getElementById('sidebarFinalizado');
    if (sidebarFinalizado) {
        sidebarFinalizado.style.display = 'block';
    }
    
    var vistaFinalizada = document.getElementById('vistaFinalizada');
    if (vistaFinalizada) {
        vistaFinalizada.style.display = 'block';
    }
}

// =====================================================
// DESCARGAR SOLICITUD PDF
// =====================================================

function descargarSolicitud() {
    // Obtener todos los datos
    var usuarioStr = sessionStorage.getItem('sunat_usuario');
    var datosUsuario = usuarioStr ? JSON.parse(usuarioStr) : {};
    
    var datosEmpresaStr = sessionStorage.getItem('remype_datos_empresa');
    var datosEmpresa = datosEmpresaStr ? JSON.parse(datosEmpresaStr) : {};
    
    var trabajadoresStr = sessionStorage.getItem('remype_trabajadores');
    var trabajadores = trabajadoresStr ? JSON.parse(trabajadoresStr) : [];
    
    var sociosStr = sessionStorage.getItem('remype_socios');
    var socios = sociosStr ? JSON.parse(sociosStr) : [];
    
    var codigoSolicitud = sessionStorage.getItem('remype_codigo_solicitud') || generarCodigoSolicitud();
    var fechaFinalizacion = sessionStorage.getItem('remype_fecha_finalizacion') || new Date().toISOString();
    
    // Generar HTML para PDF
    var html = generarHTMLSolicitud(datosUsuario, datosEmpresa, trabajadores, socios, codigoSolicitud, fechaFinalizacion);
    
    // Abrir en nueva ventana para imprimir
    var ventana = window.open('', '_blank');
    ventana.document.write(html);
    ventana.document.close();
    
    // Esperar a que cargue y luego imprimir
    setTimeout(function() {
        ventana.print();
    }, 500);
}

// =====================================================
// IMPRIMIR ACREDITACIÓN
// =====================================================

function imprimirAcreditacion() {
    // Obtener todos los datos
    var usuarioStr = sessionStorage.getItem('sunat_usuario');
    var datosUsuario = usuarioStr ? JSON.parse(usuarioStr) : {};
    
    var datosEmpresaStr = sessionStorage.getItem('remype_datos_empresa');
    var datosEmpresa = datosEmpresaStr ? JSON.parse(datosEmpresaStr) : {};
    
    var trabajadoresStr = sessionStorage.getItem('remype_trabajadores');
    var trabajadores = trabajadoresStr ? JSON.parse(trabajadoresStr) : [];
    
    var numeroRegistro = sessionStorage.getItem('remype_numero_registro') || generarNumeroRegistro();
    var fechaFinalizacion = sessionStorage.getItem('remype_fecha_finalizacion') || new Date().toISOString();
    
    // Generar HTML para la acreditación
    var html = generarHTMLAcreditacion(datosUsuario, datosEmpresa, trabajadores, numeroRegistro, fechaFinalizacion);
    
    // Abrir en nueva ventana para imprimir
    var ventana = window.open('', '_blank');
    ventana.document.write(html);
    ventana.document.close();
    
    // Esperar a que cargue y luego imprimir
    setTimeout(function() {
        ventana.print();
    }, 500);
}

// =====================================================
// GENERAR HTML ACREDITACIÓN
// =====================================================

function generarHTMLAcreditacion(datosUsuario, datosEmpresa, trabajadores, numeroRegistro, fechaFinalizacion) {
    var fecha = new Date(fechaFinalizacion);
    var fechaFormateada = fecha.toLocaleDateString('es-PE');
    var horaFormateada = fecha.toLocaleTimeString('es-PE');
    var codigoNro = Math.floor(Math.random() * 900000) + 100000;
    
    // Obtener representante legal
    var representante = trabajadores.length > 0 ? trabajadores[0] : {};
    var nombreRepresentante = (representante.nombres || 'JOSE ABEL') + ' ' + 
                             (representante.apellidoPaterno || 'CACERES') + ' ' + 
                             (representante.apellidoMaterno || 'FELICIANO');
    
    var html = '<!DOCTYPE html><html lang="es"><head>';
    html += '<meta charset="UTF-8">';
    html += '<title>Acreditación REMYPE - DOCUMENTO EDUCATIVO</title>';
    html += '<style>' + generarEstilosAcreditacion() + '</style>';
    html += '</head><body>';
    
    html += '<div class="pagina-acreditacion">';
    
    // Marca de agua diagonal
    html += '<div class="marca-agua">DOCUMENTO SOLO PARA FINES EDUCATIVOS - SIN VALIDEZ LEGAL</div>';
    
    // Encabezado con logo
    html += '<div class="header-acreditacion">';
    html += '<img src="img/logotrabajo.png" alt="Ministerio de Trabajo y Promoción del Empleo" class="logo-ministerio">';
    html += '</div>';
    
    // Título
    html += '<div class="titulo-principal">';
    html += '<h2>REGISTRO NACIONAL DE LA MICRO Y PEQUEÑA EMPRESA</h2>';
    html += '<h3>REMYPE</h3>';
    html += '<h1>ACREDITACIÓN</h1>';
    html += '</div>';
    
    // Datos de la empresa
    html += '<div class="datos-acreditacion">';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">RUC Nº :</span>';
    html += '<span class="valor">' + (datosUsuario.ruc || '20611373831') + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Razón Social :</span>';
    html += '<span class="valor">' + (datosUsuario.razonSocial || 'EMPRESA DEMO S.A.C.') + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Actividad Económica (*) :</span>';
    html += '<span class="valor">' + (datosEmpresa.actividadEconomica || 'COMERCIO AL POR MAYOR') + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">CIIU (*) :</span>';
    html += '<span class="valor">4690</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Domicilio :</span>';
    html += '<span class="valor">' + (datosEmpresa.direccion || 'CAL. CALLE 37 MZA. N2 LOTE. 44 URB. EL PINAR') + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Distrito :</span>';
    html += '<span class="valor">' + (datosEmpresa.distrito || 'COMAS') + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Provincia :</span>';
    html += '<span class="valor">' + (datosEmpresa.provincia || 'LIMA') + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Departamento :</span>';
    html += '<span class="valor">' + (datosEmpresa.departamento || 'LIMA') + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Gerente General :</span>';
    html += '<span class="valor">' + nombreRepresentante + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Representante Legal :</span>';
    html += '<span class="valor">' + nombreRepresentante + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato destacado">';
    html += '<span class="etiqueta">Queda Acreditada como :</span>';
    html += '<span class="valor rojo">PEQUEÑA EMPRESA</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Número de Registro - Solicitud de Inscripción</span>';
    html += '<span class="valor subrayado">' + numeroRegistro + '</span>';
    html += '</div>';
    
    html += '<div class="fila-dato">';
    html += '<span class="etiqueta">Fecha de presentación - Solicitud de Inscripción REMYPE:</span>';
    html += '<span class="valor">' + fechaFormateada + '</span>';
    html += '</div>';
    
    html += '</div>'; // fin datos-acreditacion
    
    // Notas al pie
    html += '<div class="notas-pie">';
    html += '<p>(*) CIIU v3: 4690</p>';
    html += '<p>(*) Actividad Económica v3: COMERCIO AL POR MAYOR NO ESPECIALIZADO</p>';
    html += '</div>';
    
    // Declaración jurada
    html += '<div class="declaracion-jurada">';
    html += '<p>Esta acreditación es en base a la declaración jurada realizada en el sistema virtual del REMYPE por la empresa acreditada, la misma que se encuentra sujeta a una fiscalización posterior por parte de la Autoridad Administrativa de Trabajo. En caso, de comprobar fraude o falsedad en la declaración presentada por la empresa acreditada, la Autoridad Administrativa de Trabajo procederá a declarar nulo el registro. Asimismo, si la conducta se adecua a los supuestos delitos contra la fe pública del Código Penal; ello será comunicado al Ministerio Público para que interponga la acción penal correspondiente, de conformidad con el Art. 32° de la Ley N° 27444.</p>';
    html += '<p class="nota-efectos">La fecha de expedición de la Constancia de Acreditación al REMYPE tiene efectos retroactivos a la fecha de presentación de la solicitud para la inscripción en el REMYPE, a efectos de acceder a los beneficios de las Micro y Pequeñas Empresas.</p>';
    html += '</div>';
    
    // Fecha de expedición
    html += '<div class="fecha-expedicion">';
    html += '<span class="etiqueta">Fecha de Expedición :</span>';
    html += '<span class="valor">' + fechaFormateada + '</span>';
    html += '</div>';
    
    // Código y datos de impresión
    html += '<div class="pie-documento">';
    html += '<div class="pie-izquierda">';
    html += '<p>Código Nro. ' + codigoNro + '</p>';
    html += '<p>Impreso el ' + fechaFormateada + ' ' + horaFormateada + '</p>';
    html += '</div>';
    html += '<div class="pie-derecha">';
    html += '<p class="web">www.mintra.gob.pe</p>';
    html += '<p class="direccion">Av. Salaverry 655<br>Jesús María<br>T: (511) 6306000</p>';
    html += '</div>';
    html += '</div>';
    
    // Marca de agua en el centro (logo MTPE como imagen)
    html += '<div class="marca-agua-centro">';
    html += '<img src="img/logotrabajo.png" alt="MTPE" class="marca-agua-logo">';
    html += '</div>';
    
    html += '</div>'; // fin pagina-acreditacion
    
    html += '</body></html>';
    
    return html;
}

// =====================================================
// ESTILOS CSS PARA ACREDITACIÓN
// =====================================================

function generarEstilosAcreditacion() {
    return `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: Arial, sans-serif;
            font-size: 11px;
            color: #333;
            background: #fff;
        }
        
        .pagina-acreditacion {
            width: 100%;
            max-width: 700px;
            margin: 0 auto;
            padding: 30px 40px;
            background: #fff;
            position: relative;
            min-height: 100vh;
        }
        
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
        
        /* Marca de agua centro (logo imagen) */
        .marca-agua-centro {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 0;
            pointer-events: none;
        }
        
        .marca-agua-logo {
            width: 300px;
            height: auto;
            opacity: 0.08;
        }
        
        .header-acreditacion {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid #8b0000;
        }
        
        .logo-ministerio {
            height: 60px;
            width: auto;
        }
        
        .titulo-principal {
            text-align: center;
            margin-bottom: 25px;
        }
        
        .titulo-principal h2 {
            font-size: 12px;
            color: #333;
            font-weight: normal;
            margin-bottom: 5px;
        }
        
        .titulo-principal h3 {
            font-size: 11px;
            color: #666;
            font-weight: normal;
            margin-bottom: 10px;
        }
        
        .titulo-principal h1 {
            font-size: 28px;
            color: #8b0000;
            font-weight: bold;
            letter-spacing: 2px;
        }
        
        .datos-acreditacion {
            margin-bottom: 20px;
            position: relative;
            z-index: 1;
        }
        
        .fila-dato {
            display: flex;
            margin-bottom: 8px;
            line-height: 1.6;
        }
        
        .fila-dato .etiqueta {
            width: 220px;
            flex-shrink: 0;
            color: #333;
        }
        
        .fila-dato .valor {
            flex: 1;
            color: #333;
        }
        
        .fila-dato .valor.rojo {
            color: #8b0000;
            font-weight: bold;
        }
        
        .fila-dato .valor.subrayado {
            text-decoration: underline;
        }
        
        .fila-dato.destacado {
            margin-top: 15px;
            margin-bottom: 15px;
        }
        
        .notas-pie {
            font-size: 9px;
            color: #666;
            margin-bottom: 15px;
            border-top: 1px solid #ddd;
            padding-top: 10px;
        }
        
        .notas-pie p {
            margin-bottom: 3px;
        }
        
        .declaracion-jurada {
            font-size: 9px;
            color: #333;
            text-align: justify;
            line-height: 1.5;
            margin-bottom: 20px;
            padding: 10px;
            background: #f9f9f9;
            border: 1px solid #ddd;
        }
        
        .declaracion-jurada .nota-efectos {
            margin-top: 10px;
            font-style: italic;
        }
        
        .fecha-expedicion {
            display: flex;
            margin-bottom: 30px;
            font-size: 12px;
        }
        
        .fecha-expedicion .etiqueta {
            width: 150px;
        }
        
        .fecha-expedicion .valor {
            text-decoration: underline;
        }
        
        .pie-documento {
            font-size: 9px;
            color: #666;
            border-top: 1px solid #ddd;
            padding-top: 15px;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
        }
        
        .pie-izquierda {
            text-align: left;
        }
        
        .pie-izquierda p {
            margin-bottom: 3px;
        }
        
        .pie-derecha {
            text-align: right;
        }
        
        .pie-derecha .web {
            font-weight: bold;
            margin-bottom: 5px;
        }
        
        .pie-derecha .direccion {
            line-height: 1.4;
        }
        
        @media print {
            body {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
            
            .pagina-acreditacion {
                max-width: 100%;
                padding: 20px;
            }
            
            .marca-agua {
                position: fixed;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
        }
    `;
}

// =====================================================
// GENERAR HTML SOLICITUD
// =====================================================

function generarHTMLSolicitud(datosUsuario, datosEmpresa, trabajadores, socios, codigoSolicitud, fechaFinalizacion) {
    var fecha = new Date(fechaFinalizacion);
    var fechaFormateada = fecha.toLocaleDateString('es-PE');
    var horaFormateada = fecha.toLocaleTimeString('es-PE');
    
    var html = '<!DOCTYPE html><html lang="es"><head>';
    html += '<meta charset="UTF-8">';
    html += '<title>Solicitud de Trámite REMYPE - DOCUMENTO EDUCATIVO</title>';
    html += '<style>' + generarEstilosPDF() + '</style>';
    html += '</head><body>';
    
    // Página 1 - Información de la Empresa
    html += '<div class="pagina">';
    
    // Marca de agua
    html += '<div class="marca-agua-solicitud">DOCUMENTO SOLO PARA FINES EDUCATIVOS</div>';
    
    // Encabezado
    html += '<div class="encabezado-titulo">Solicitud de Trámite para el Registro al REMYPE</div>';
    
    // Banner
    html += '<div class="banner-container">';
    html += '<img src="img/banner.png" class="banner-img" onerror="this.style.display=\'none\'">';
    html += '</div>';
    
    // Sección: Información de la empresa
    html += '<div class="seccion">';
    html += '<div class="seccion-header">Información de la empresa</div>';
    html += '<div class="seccion-content">';
    html += '<div class="fila"><span class="label">Número de RUC :</span><span class="valor">' + (datosUsuario.ruc || '') + '</span></div>';
    html += '<div class="fila"><span class="label">Razón Social :</span><span class="valor">' + (datosUsuario.razonSocial || '') + '</span></div>';
    html += '<div class="fila"><span class="label">Actividad Económica :</span><span class="valor">' + (datosEmpresa.actividadEconomica || 'COMERCIO AL POR MAYOR') + '</span></div>';
    html += '<div class="fila"><span class="label">Fecha de Inicio de Actividades :</span><span class="valor">' + (datosEmpresa.fechaInicioActividades || '') + '</span></div>';
    html += '<div class="fila"><span class="label">Código de Solicitud :</span><span class="valor">' + codigoSolicitud + '</span></div>';
    html += '</div></div>';
    
    // Sección: Dirección
    html += '<div class="seccion">';
    html += '<div class="seccion-header">Dirección del Domicilio Fiscal</div>';
    html += '<div class="seccion-content">';
    html += '<div class="fila"><span class="label">Departamento :</span><span class="valor">' + (datosEmpresa.departamento || 'LIMA') + '</span></div>';
    html += '<div class="fila"><span class="label">Provincia :</span><span class="valor">' + (datosEmpresa.provincia || 'LIMA') + '</span></div>';
    html += '<div class="fila"><span class="label">Distrito :</span><span class="valor">' + (datosEmpresa.distrito || '') + '</span></div>';
    html += '<div class="fila"><span class="label">Dirección :</span><span class="valor">' + (datosEmpresa.direccion || '') + '</span></div>';
    html += '</div></div>';
    
    // Sección: Modalidad
    html += '<div class="seccion">';
    html += '<div class="seccion-header">Modalidad / Tipo Contribuyente</div>';
    html += '<div class="seccion-content">';
    html += '<div class="fila"><span class="label">Tipo :</span><span class="valor">' + (datosEmpresa.tipoContribuyente || 'SOCIEDAD ANONIMA CERRADA') + '</span></div>';
    html += '</div></div>';
    
    // Sección: Rango de Ventas
    html += '<div class="seccion">';
    html += '<div class="seccion-header">Rango de Ventas Anuales</div>';
    html += '<div class="seccion-content">';
    html += '<div class="fila"><span class="label">Rango :</span><span class="valor">PEQUEÑA EMPRESA (150 - 1700 UIT)</span></div>';
    html += '</div></div>';
    
    // Sección: Representante Legal
    var representante = trabajadores.length > 0 ? trabajadores[0] : {};
    html += '<div class="seccion">';
    html += '<div class="seccion-header">Representante Legal</div>';
    html += '<div class="seccion-content">';
    html += '<div class="fila"><span class="label">Documento de Identidad :</span><span class="valor">' + (representante.numeroDocumento || '') + '</span></div>';
    html += '<div class="fila"><span class="label">Apellidos :</span><span class="valor">' + (representante.apellidoPaterno || '') + ' ' + (representante.apellidoMaterno || '') + '</span></div>';
    html += '<div class="fila"><span class="label">Nombres :</span><span class="valor">' + (representante.nombres || '') + '</span></div>';
    html += '<div class="fila"><span class="label">Teléfono :</span><span class="valor">' + (representante.telefono || '') + '</span></div>';
    html += '<div class="fila"><span class="label">Correo Electrónico :</span><span class="valor">' + (representante.correo || '') + '</span></div>';
    html += '</div></div>';
    
    // Declaración
    html += '<div class="declaracion">';
    html += '<p>El declarante, al confirmar el registro de la información contenida en este formulario, acepta su condición de declaración jurada y asume la responsabilidad y las sanciones que se derivan en caso de comprobarse fraude o falsedad.</p>';
    html += '</div>';
    
    // Fecha de impresión
    html += '<div class="fecha-impresion">Impreso el ' + fechaFormateada + ' a las ' + horaFormateada + '</div>';
    
    html += '</div>'; // Fin página 1
    
    // Página 2 - Trabajadores (si hay)
    if (trabajadores.length > 0) {
        html += '<div class="pagina page-break">';
        html += '<div class="marca-agua-solicitud">DOCUMENTO SOLO PARA FINES EDUCATIVOS</div>';
        html += '<div class="encabezado-titulo">Solicitud de Trámite para el Registro al REMYPE - Trabajadores</div>';
        
        html += '<div class="seccion">';
        html += '<div class="seccion-header">Trabajadores de la empresa (' + trabajadores.length + ')</div>';
        html += '<div class="seccion-content">';
        
        for (var i = 0; i < trabajadores.length; i++) {
            var t = trabajadores[i];
            if (i > 0) {
                html += '<div class="separador-trabajador"></div>';
            }
            html += '<div class="fila"><span class="label">Trabajador ' + (i + 1) + ':</span><span class="valor"></span></div>';
            html += '<div class="fila"><span class="label">Documento :</span><span class="valor">' + (t.numeroDocumento || '') + '</span></div>';
            html += '<div class="fila"><span class="label">Nombres :</span><span class="valor">' + (t.nombres || '') + ' ' + (t.apellidoPaterno || '') + ' ' + (t.apellidoMaterno || '') + '</span></div>';
            html += '<div class="fila"><span class="label">Tipo de Contrato :</span><span class="valor">' + (t.tipoContrato || '') + '</span></div>';
            html += '<div class="fila"><span class="label">Tipo de Seguro :</span><span class="valor">' + (t.tipoSeguro || '') + '</span></div>';
            html += '<div class="fila"><span class="label">Régimen Pensionario :</span><span class="valor">' + (t.tipoRegimenPensionario || '') + '</span></div>';
        }
        
        html += '</div></div>';
        html += '<div class="fecha-impresion">Impreso el ' + fechaFormateada + ' a las ' + horaFormateada + '</div>';
        html += '</div>';
    }
    
    html += '</body></html>';
    
    return html;
}

// =====================================================
// ESTILOS CSS PARA EL PDF SOLICITUD
// =====================================================

function generarEstilosPDF() {
    return `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: Arial, sans-serif;
            font-size: 11px;
            color: #333;
            background: #fff;
        }
        
        .pagina {
            width: 100%;
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
            background: #fff;
            position: relative;
        }
        
        .marca-agua-solicitud {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 24px;
            color: rgba(200, 0, 0, 0.12);
            font-weight: bold;
            white-space: nowrap;
            z-index: 1000;
            pointer-events: none;
        }
        
        .page-break {
            page-break-before: always;
        }
        
        .encabezado-titulo {
            background: linear-gradient(180deg, #5a8bb8 0%, #3d6d99 100%);
            color: #fff;
            text-align: center;
            padding: 10px 15px;
            font-size: 13px;
            font-weight: bold;
            border-radius: 5px 5px 0 0;
        }
        
        .banner-container {
            background: linear-gradient(180deg, #b8d4e8 0%, #8bbde0 100%);
            text-align: center;
            border: 1px solid #7aadd0;
            margin-bottom: 15px;
        }
        
        .banner-img {
            width: 100%;
            height: auto;
            max-height: 190px;
        }
        
        .seccion {
            margin-bottom: 10px;
            border: 1px solid #ddd;
        }
        
        .seccion-header {
            background: linear-gradient(180deg, #2e5a8b 0%, #1e4a7b 100%);
            color: #fff;
            padding: 8px 15px;
            font-size: 11px;
            font-weight: bold;
        }
        
        .seccion-content {
            padding: 12px 15px;
            background: #fff;
        }
        
        .fila {
            display: flex;
            margin-bottom: 4px;
            line-height: 1.5;
        }
        
        .label {
            width: 220px;
            flex-shrink: 0;
            text-align: right;
            padding-right: 10px;
            color: #333;
        }
        
        .valor {
            flex: 1;
            color: #333;
        }
        
        .separador-trabajador {
            border-top: 1px solid #ccc;
            margin: 15px 0;
        }
        
        .declaracion {
            margin-top: 30px;
            padding: 20px;
            text-align: justify;
            font-size: 11px;
            line-height: 1.6;
            color: #333;
            border: 1px solid #ddd;
            background: #f9f9f9;
        }
        
        .fecha-impresion {
            text-align: right;
            margin-top: 30px;
            font-size: 10px;
            color: #666;
        }
        
        @media print {
            body {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }
            
            .pagina {
                max-width: 100%;
                padding: 10px;
            }
            
            .page-break {
                page-break-before: always;
            }
        }
    `;
}

// =====================================================
// UTILIDADES
// =====================================================

function mostrarAlertaPaso4(mensaje, tipo) {
    tipo = tipo || 'info';
    
    var alertasExistentes = document.querySelectorAll('.alerta-flotante-paso4');
    for (var i = 0; i < alertasExistentes.length; i++) {
        alertasExistentes[i].remove();
    }
    
    var alerta = document.createElement('div');
    alerta.className = 'alerta-flotante-paso4';
    
    var icono = 'fa-info-circle';
    var colorFondo = '#2196F3';
    
    if (tipo === 'success') {
        icono = 'fa-check-circle';
        colorFondo = '#4CAF50';
    } else if (tipo === 'error') {
        icono = 'fa-times-circle';
        colorFondo = '#f44336';
    } else if (tipo === 'warning') {
        icono = 'fa-exclamation-triangle';
        colorFondo = '#ff9800';
    }
    
    alerta.innerHTML = '<i class="fas ' + icono + '"></i>' +
        '<span>' + mensaje.replace(/\n/g, '<br>') + '</span>' +
        '<button onclick="this.parentElement.remove()" style="background:none;border:none;color:#fff;cursor:pointer;margin-left:15px;">' +
        '<i class="fas fa-times"></i></button>';
    
    alerta.style.cssText = 'position:fixed;top:20px;right:20px;background:' + colorFondo + 
        ';color:#fff;padding:15px 20px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.3);' +
        'display:flex;align-items:center;gap:12px;z-index:10000;max-width:400px;font-size:13px;line-height:1.4;';
    
    document.body.appendChild(alerta);
    
    setTimeout(function() {
        if (alerta.parentElement) {
            alerta.remove();
        }
    }, 5000);
}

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
        var modales = ['modalBienvenidaPaso4', 'modalVistaPrevia', 'modalComunicado1', 'modalComunicado2'];
        modales.forEach(function(id) {
            var modal = document.getElementById(id);
            if (modal && modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        });
    }
});

// Cerrar modal al hacer clic fuera
document.addEventListener('click', function(e) {
    if (e.target.id === 'modalBienvenidaPaso4') {
        cerrarModalBienvenida();
    }
    if (e.target.id === 'modalVistaPrevia') {
        cerrarVistaPrevia();
    }
});