<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>REMYPE - Fin del Registro</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/remype.css">
    <link rel="stylesheet" href="css/remype-paso4.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <!-- Header Superior -->
    <div class="header-top-bar">
        <div class="header-top-content">
            <span class="header-link">GUÍA DE ACCESO AL REMYPE</span>
            <span class="header-separator">|</span>
            <a href="#" class="header-link" onclick="cerrarSesion()">CERRAR SESIÓN</a>
        </div>
    </div>

    <!-- Header Principal REMYPE con imagen banner -->
    <header class="header-remype">
        <div class="header-banner-container">
            <img src="img/banner.png" alt="REMYPE - Registro Nacional de la Micro y Pequeña Empresa" class="header-banner">
        </div>
    </header>

    <!-- Contenedor Principal Centrado -->
    <div class="page-wrapper">
        <div class="page-container">
            <!-- Barra de Bienvenida -->
            <div class="welcome-bar">
                <div class="welcome-text">
                    <span>BIENVENIDO(A) AL REMYPE : <strong id="rucUsuario">20611373831</strong></span>
                    <br>
                    <span id="razonSocialUsuario" class="razon-social">GIABRANT IMPORTS S.A.C.</span>
                </div>
            </div>

            <!-- Contenedor del formulario -->
            <div class="main-container">
                <!-- Sidebar - Vista Inicial -->
                <aside class="sidebar" id="sidebarInicial">
                    <button class="btn-navegacion">Navegación</button>
                    <div class="nav-item" onclick="window.location.href='remype.php'">
                        <i class="fas fa-home"></i>
                        <span>Empresa</span>
                    </div>
                    <div class="nav-item" onclick="window.location.href='remype-paso2.php'">
                        <i class="fas fa-star"></i>
                        <span>Trabajadores</span>
                    </div>
                    <div class="nav-item" onclick="window.location.href='remype-paso3.php'">
                        <i class="fas fa-star"></i>
                        <span>Socios</span>
                    </div>
                    <div class="nav-item active" id="navFinRegistro">
                        <i class="fas fa-star"></i>
                        <span>Fin del Registro</span>
                    </div>
                    <button class="btn-solicitud" id="btnSolicitud">Solicitud Incompleta</button>
                </aside>

                <!-- Sidebar - Vista Finalizada -->
                <aside class="sidebar" id="sidebarFinalizado" style="display:none;">
                    <button class="btn-navegacion">Navegación</button>
                    <div class="nav-item" onclick="window.location.href='remype.php'">
                        <i class="fas fa-home"></i>
                        <span>Empresa</span>
                    </div>
                    <div class="nav-item" onclick="window.location.href='remype-paso2.php'">
                        <i class="fas fa-star"></i>
                        <span>Trabajadores</span>
                    </div>
                    <div class="nav-item" onclick="window.location.href='remype-paso3.php'">
                        <i class="fas fa-star"></i>
                        <span>Socios</span>
                    </div>
                    <div class="nav-item">
                        <i class="fas fa-star"></i>
                        <span>Fin del Registro</span>
                    </div>
                    <div class="nav-item active">
                        <i class="fas fa-home"></i>
                        <span>Estado de Solicitud</span>
                    </div>
                    <button class="btn-acreditacion-finalizada">Acreditación Finalizada</button>
                    <button class="btn-imprimir-acreditacion" onclick="imprimirAcreditacion()">
                        <i class="fas fa-print"></i> Imprimir Acreditacion
                    </button>
                </aside>

                <!-- Contenido Principal - Vista Inicial (Declaraciones) -->
                <main class="content" id="vistaDeclaraciones">
                    <!-- Título del Paso -->
                    <div class="paso-header">
                        <div class="paso-numero">
                            <span class="numero">4</span>
                        </div>
                        <div class="paso-titulo">
                            <span class="paso-text">Paso</span>
                            <span class="registro-text">Fin del Registro</span>
                        </div>
                    </div>

                    <!-- Sección: Fin del Registro -->
                    <div class="section">
                        <div class="section-header">
                            <span>Fin del Registro</span>
                        </div>
                        <div class="section-content">
                            <!-- Declaraciones -->
                            <div class="declaraciones-container">
                                <ol class="lista-declaraciones">
                                    <li>El declarante, al confirmar el registro de la información contenida en el formulario virtual, acepta su condicion de declaracion jurada y asume la responsabilidad y las sanciones que se derivan en caso de comprobarse fraude o falsedad.</li>
                                    <li>El declarante manifiesta que su empresa no conforma grupo económico que en conjunto no cumpla con las caracteristicas de ser una MYPE, tenga vinculacion económica con otras empresas o grupos económicos nacionales o extranjeros que no cumplan con dichas caracteristicas o dividan sus unidades económicas.</li>
                                    <li>El declarante manifiesta que su empresa no se dedica al rubro de bares, discotecas o juegos de azar.</li>
                                </ol>

                                <p class="advertencia-mtpe">
                                    En caso el MTPE verifique fraude o falsedad en la declaración está facultado a cancelar el registro en el REMYPE.
                                </p>

                                <ol class="lista-declaraciones lista-secundaria" start="1">
                                    <li>El declarante autoriza la utilización de su correo electrónico, a fin de recibir notificaciones vinculadas a la administración del REMYPE.</li>
                                </ol>
                            </div>

                            <!-- Previsualización -->
                            <div class="previsualizacion-container">
                                <p class="texto-previsualizacion">PREVISUALIZAR SUS DATOS Y VERIFICAR SI ESTA CONFORME.</p>
                                <button class="btn-vista-previa" onclick="abrirVistaPrevia()">
                                    Vista Previa de Solicitud
                                </button>
                            </div>

                            <!-- Mensaje para culminar -->
                            <p class="mensaje-culminar">
                                PARA CULMINAR SU PROCESO DE INSCRIPCION HAGA CLIC EN VISTA PREVIA DE SOLICITUD
                            </p>
                        </div>
                    </div>
                </main>

                <!-- Contenido Principal - Vista Final (Solicitud Finalizada) -->
                <main class="content" id="vistaFinalizada" style="display:none;">
                    <!-- Sección: Fin del Registro -->
                    <div class="section">
                        <div class="section-header">
                            <span>Fin del Registro</span>
                        </div>
                        <div class="section-content section-content-finalizada">
                            <p class="advertencia-anulacion-inline">
                                EL MTPE QUEDA AUTORIZADO A ANULAR, DE OFICIO O A PETICION DE PARTE, LA INSCRIPCION EN EL REMYPE, EN CUYO CASO PERDERAN LOS BENEFICIOS DE LEY.
                            </p>

                            <div class="descarga-container-inline">
                                <h3 class="titulo-descarga">DESCARGAR SU SOLICITUD DE REGISTRO AL REMYPE</h3>
                                <div class="icono-pdf">
                                    <i class="fas fa-file-pdf"></i>
                                    <span>(FORMATO PDF)</span>
                                </div>
                                <button class="btn-descargar" onclick="descargarSolicitud()">
                                    Descargar Solicitud
                                </button>
                            </div>

                            <p class="mensaje-culminado-inline">
                                HA CULMINADO CON SU PROCESO DE INSCRIPCION
                            </p>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    </div>

    <!-- Modal: Bienvenida al Paso 4 -->
    <div id="modalBienvenidaPaso4" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="cerrarModalBienvenida()">&times;</button>
            <div class="modal-header">
                <span>Mensaje Importante</span>
            </div>
            <div class="modal-body">
                <p class="modal-step modal-excelente">EXCELENTE !</p>
                <p class="modal-message">Ud. culminó con el proceso de registro de datos, ahora debe</p>
                <p class="modal-message"><span class="modal-highlight-inline">Aceptar y Declarar</span> los datos que ha registrado y</p>
                <p class="modal-message">continuar con la Inscripción.</p>
                <div class="modal-image">
                    <div class="estrella-icon">
                        <i class="fas fa-star"></i>
                    </div>
                </div>
            </div>
            <button class="btn-aceptar" onclick="cerrarModalBienvenida()">Aceptar</button>
        </div>
    </div>

    <!-- Modal: Vista Previa de Solicitud -->
    <div id="modalVistaPrevia" class="modal modal-vista-previa">
        <div class="modal-content modal-vista-previa-content">
            <button class="modal-close" onclick="cerrarVistaPrevia()">&times;</button>
            <div class="modal-header">
                <span>Vista Previa - Solicitud de Acreditación</span>
            </div>
            <div class="modal-body modal-vista-previa-body">
                <!-- Información de la empresa -->
                <div class="seccion-vista-previa">
                    <div class="seccion-header-vista">
                        <span>Información de la empresa</span>
                    </div>
                    <div class="seccion-content-vista">
                        <div class="dato-vista">
                            <span class="label-vista">Número de RUC :</span>
                            <span class="valor-vista" id="vistaRuc">20611373831</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Razón Social :</span>
                            <span class="valor-vista" id="vistaRazonSocial">GIABRANT IMPORTS S.A.C.</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Actividad Económica :</span>
                            <span class="valor-vista" id="vistaActividad">COMERCIO AL POR MAYOR</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Fecha de Inicio de Actividades :</span>
                            <span class="valor-vista" id="vistaFechaInicio">01/01/2020</span>
                        </div>
                    </div>
                </div>

                <!-- Dirección del Domicilio Fiscal -->
                <div class="seccion-vista-previa">
                    <div class="seccion-header-vista">
                        <span>Dirección del Domicilio Fiscal</span>
                    </div>
                    <div class="seccion-content-vista">
                        <div class="dato-vista">
                            <span class="label-vista">Departamento :</span>
                            <span class="valor-vista" id="vistaDepartamento">LIMA</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Provincia :</span>
                            <span class="valor-vista" id="vistaProvincia">LIMA</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Distrito :</span>
                            <span class="valor-vista" id="vistaDistrito">COMAS</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Dirección :</span>
                            <span class="valor-vista" id="vistaDireccion">CAL.CALLE 37 MZA. N2 LOTE. 44 URB. EL PINAR</span>
                        </div>
                    </div>
                </div>

                <!-- Modalidad / Tipo Contribuyente -->
                <div class="seccion-vista-previa">
                    <div class="seccion-header-vista">
                        <span>Modalidad / Tipo Contribuyente</span>
                    </div>
                    <div class="seccion-content-vista">
                        <div class="dato-vista">
                            <span class="label-vista">Tipo :</span>
                            <span class="valor-vista" id="vistaTipoContribuyente">SOCIEDAD ANONIMA CERRADA</span>
                        </div>
                    </div>
                </div>

                <!-- Representante Legal -->
                <div class="seccion-vista-previa">
                    <div class="seccion-header-vista">
                        <span>Representante Legal</span>
                    </div>
                    <div class="seccion-content-vista">
                        <div class="dato-vista">
                            <span class="label-vista">Documento de Identidad :</span>
                            <span class="valor-vista" id="vistaDocRepresentante">75856268</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Apellido Paterno :</span>
                            <span class="valor-vista" id="vistaApPaterno">CACERES</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Apellido Materno :</span>
                            <span class="valor-vista" id="vistaApMaterno">FELICIANO</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Nombres :</span>
                            <span class="valor-vista" id="vistaNombres">JOSE ABEL</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Telefono :</span>
                            <span class="valor-vista" id="vistaTelefono">999999999</span>
                        </div>
                        <div class="dato-vista">
                            <span class="label-vista">Correo Electrónico :</span>
                            <span class="valor-vista" id="vistaCorreo">ejemplo@correo.com</span>
                        </div>
                    </div>
                </div>

                <!-- Mensaje de conformidad -->
                <p class="mensaje-conformidad">
                    De estar conforme con la prévisualización de sus Datos , por favor haga clic en el botón Acepto y Declaro , caso contrario Editar Datos
                </p>

                <!-- Botones de acción -->
                <div class="botones-vista-previa">
                    <button class="btn-acepto-declaro" onclick="aceptarYDeclarar()">
                        <i class="fas fa-plus-circle"></i>
                        Acepto y Declaro
                    </button>
                    <button class="btn-editar-datos" onclick="editarDatos()">
                        <i class="fas fa-plus-circle"></i>
                        Editar Datos
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal: COMUNICADO 1 - Casilla Electrónica -->
    <div id="modalComunicado1" class="modal modal-comunicado">
        <div class="modal-content modal-comunicado-content">
            <button class="modal-close" onclick="cerrarComunicado1()">&times;</button>
            <div class="comunicado-header-bar"></div>
            <div class="comunicado-body">
                <h2 class="comunicado-titulo">COMUNICADO</h2>
                <div class="comunicado-linea-roja"></div>
                
                <h3 class="comunicado-subtitulo">MTPE informa que las unidades económicas inscritas en REMYPE deben registrarse en la Casilla Electrónica</h3>
                
                <p class="comunicado-texto">
                    Mediante el Decreto Supremo N° 004-2024-TR, aprobado por Resolución Ministerial N°209-2024-TR, el Ministerio de Trabajo y Promoción del Empleo (MTPE) estableció la obligatoriedad de la notificación vía Casilla Electrónica de los actos administrativos, actuaciones sobre servicios prestados en exclusividad y actuaciones administrativas que corresponden ser notificados.
                </p>
                
                <p class="comunicado-texto">
                    En ese sentido, el MTPE comunica a todas las unidades económicas inscritas en el Registro Nacional de la Micro y Pequeña Empresa (REMYPE) la obligatoriedad de registrarse en la Casilla Electrónica. Para ello, los usuarios deben realizar los siguientes pasos:
                </p>
                
                <ol class="comunicado-lista">
                    <li>Ingresar al portal web <a href="https://www.gob.pe/mtpe" target="_blank" class="comunicado-link">https://www.gob.pe/mtpe</a> o haciendo clic en Casilla Electrónica | Ministerio de Trabajo</li>
                    <li>Seleccionar el ícono "Casilla Electrónica" y presionar en "Ingresa a la plataforma".</li>
                    <li>Pulsar en "Crear mi cuenta" y seleccionar "Persona natural" (con la creación de credenciales a través de la plataforma) o "Persona Jurídica y entidad pública" con la CLAVE SOL de SUNAT).</li>
                </ol>
            </div>
            <button class="btn-cerrar-comunicado" onclick="cerrarComunicado1()">Cerrar</button>
        </div>
    </div>

    <!-- Modal: COMUNICADO 2 - N° 001-2024/REMYPE -->
    <div id="modalComunicado2" class="modal modal-comunicado">
        <div class="modal-content modal-comunicado-content">
            <button class="modal-close" onclick="cerrarComunicado2()">&times;</button>
            <div class="comunicado-header-bar"></div>
            <div class="comunicado-body">
                <h2 class="comunicado-titulo">COMUNICADO</h2>
                <h3 class="comunicado-numero">N.° 001-2024/REMYPE</h3>
                <div class="comunicado-linea-roja"></div>
                
                <p class="comunicado-texto">
                    Se comunica a las empresas y público en general que, a partir del 4 de julio de 2024, para la atención de las consultas sobre el Registro Nacional de la Micro y Pequeña Empresa- REMYPE, únicamente se encontrará disponible el correo electrónico <a href="mailto:notificaciones.remype@trabajo.gob.pe" class="comunicado-link">notificaciones.remype@trabajo.gob.pe</a>.
                </p>
                
                <p class="comunicado-texto">
                    Sin perjuicio de ello, el procedimiento de inscripción en el REMYPE de empresas nuevas se continuará realizando con regularidad a través de la página web del Ministerio de Trabajo y Promoción del Empleo; así como la atención de las solicitudes vinculadas al registro, las que pueden ser presentadas a través de la mesa de partes.
                </p>
                
                <p class="comunicado-texto">
                    En caso se presenten inconvenientes con el sistema informático del REMYPE, se encuentra disponible el correo electrónico <a href="mailto:soporte@trabajo.gob.pe" class="comunicado-link">soporte@trabajo.gob.pe</a>.
                </p>
                
                <p class="comunicado-fecha">Jesús María, 3 de julio de 2024</p>
                
                <div class="comunicado-logos">
                    <div class="logo-item">
                        <span class="logo-text-peru">PERÚ</span>
                        <span class="logo-subtext">Ministerio de Trabajo<br>y Promoción del Empleo</span>
                    </div>
                    <div class="logo-item">
                        <span class="logo-text-ponche">Dale<br>Ponche<br>al Perú</span>
                    </div>
                    <div class="logo-item">
                        <span class="logo-text-bicen">BICENTENARIO<br>PERÚ 2024</span>
                    </div>
                </div>
            </div>
            <button class="btn-cerrar-comunicado" onclick="cerrarComunicado2()">Cerrar</button>
        </div>
    </div>

    <!-- Footer -->
    <footer class="footer-academico">
        <p class="disclaimer">Simulador REMYPE - Uso Académico Exclusivo. El alumno es responsable por el uso de la plataforma.</p>
        <div class="footer-links">
            <a href="terminos.php">Términos y Condiciones</a>
            <a href="privacidad.php">Política de Privacidad</a>
        </div>
    </footer>

    <!-- Solo cargar remype-paso4.js para evitar conflictos -->
    <script src="js/remype-paso4.js"></script>
</body>
</html>