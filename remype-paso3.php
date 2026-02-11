<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>REMYPE - Registro de Socios</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/remype.css">
    <link rel="stylesheet" href="css/remype-paso3.css">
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
                <!-- Sidebar -->
                <aside class="sidebar">
                    <button class="btn-navegacion">Navegación</button>
                    <div class="nav-item" onclick="window.location.href='remype.php'">
                        <i class="fas fa-home"></i>
                        <span>Empresa</span>
                    </div>
                    <div class="nav-item" onclick="window.location.href='remype-paso2.php'">
                        <i class="fas fa-users"></i>
                        <span>Trabajadores</span>
                    </div>
                    <div class="nav-item active">
                        <i class="fas fa-star"></i>
                        <span>Socios</span>
                    </div>
                    <button class="btn-solicitud">Solicitud Incompleta</button>
                </aside>

                <!-- Contenido Principal -->
                <main class="content">
                    <!-- Título del Paso -->
                    <div class="paso-header">
                        <div class="paso-numero">
                            <span class="numero">3</span>
                        </div>
                        <div class="paso-titulo">
                            <span class="paso-text">Paso</span>
                            <span class="registro-text">Registro de Socios</span>
                        </div>
                    </div>

                    <!-- Sección: Relación de Socios -->
                    <div class="section">
                        <div class="section-header">
                            <span>RELACION DE SOCIOS</span>
                        </div>
                        <div class="section-content">
                            <!-- Mensaje de éxito cuando se guarda un socio -->
                            <div id="mensajeExito" class="mensaje-exito" style="display:none;">
                                <i class="fas fa-info-circle"></i>
                                <span id="mensajeTexto">NOMBRE APELLIDO ha sido registrado como Socio(a) Satisfactoriamente</span>
                                <button onclick="cerrarMensajeExito()">×</button>
                            </div>

                            <!-- Tabla de socios -->
                            <div class="tabla-socios-container">
                                <table class="tabla-socios">
                                    <thead>
                                        <tr>
                                            <th class="sortable" onclick="ordenarTabla('dni')">
                                                DNI <i class="fas fa-sort"></i>
                                            </th>
                                            <th class="sortable" onclick="ordenarTabla('apellidoPaterno')">
                                                Ape. Paterno <i class="fas fa-sort"></i>
                                            </th>
                                            <th class="sortable" onclick="ordenarTabla('apellidoMaterno')">
                                                Ape. Materno <i class="fas fa-sort"></i>
                                            </th>
                                            <th class="sortable" onclick="ordenarTabla('nombres')">
                                                Nombres <i class="fas fa-sort"></i>
                                            </th>
                                            <th>Accion</th>
                                            <th>Accion</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tablaSocios">
                                        <tr class="no-records">
                                            <td colspan="6">No records found.</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <!-- Botones de acción -->
                            <div class="botones-accion">
                                <button class="btn-nuevo-socio" onclick="abrirFormularioSocio()">
                                    <i class="fas fa-plus"></i>
                                    Nuevo Socio
                                </button>
                                <button class="btn-continuar-registro" onclick="continuarConRegistro()">
                                    <i class="fas fa-plus-circle"></i>
                                    Continuar con el Registro
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    </div>

    <!-- Modal de Bienvenida al Paso 3 -->
    <div id="modalBienvenidaPaso3" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="cerrarModalBienvenida()">&times;</button>
            <div class="modal-header">
                <span>Mensaje Importante</span>
            </div>
            <div class="modal-body">
                <p class="modal-step">BIENVENIDO AL PASO Nro. #3</p>
                <p class="modal-message">EN ESTE PASO USTED DEBE REGISTRAR A SUS <span class="modal-highlight-inline">SOCIOS</span></p>
                <p class="modal-message">PARA CONTINUAR CON EL REGISTRO.</p>
                <div class="modal-image">
                    <div class="socios-icon">
                        <i class="fas fa-user-circle"></i>
                        <i class="fas fa-briefcase"></i>
                    </div>
                </div>
            </div>
            <button class="btn-aceptar" onclick="cerrarModalBienvenida()">Aceptar</button>
        </div>
    </div>

    <!-- Modal: Formulario de Datos del Socio -->
    <div id="modalFormularioSocio" class="modal modal-formulario-socio">
        <div class="modal-content modal-formulario-socio-content">
            <button class="modal-close" onclick="cerrarFormularioSocio()">&times;</button>
            <div class="modal-header">
                <span>Formulario de Datos del Socio</span>
            </div>
            <div class="modal-body modal-formulario-socio-body">
                <form id="formSocio">
                    <!-- Sección: Datos del Socio -->
                    <div class="form-section">
                        <div class="form-section-header">
                            <span>DATOS DEL SOCIO</span>
                        </div>
                        <div class="form-section-content">
                            <div class="form-row-socio">
                                <label>Tipo de Socio :</label>
                                <div class="form-inline">
                                    <select id="tipoSocio" class="select-socio" onchange="cambiarTipoSocio()">
                                        <option value="PERSONA_NATURAL">PERSONA NATURAL</option>
                                        <option value="PERSONA_JURIDICA">PERSONA JURIDICA</option>
                                    </select>
                                </div>
                            </div>

                            <div class="form-row-socio">
                                <label>Documento de Identidad:</label>
                                <div class="form-inline">
                                    <select id="tipoDocumentoSocio" class="select-documento-socio">
                                        <option value="DNI">DOCUMENTO NACIONAL DE IDENTIDAD</option>
                                        <option value="CE">CARNET DE EXTRANJERÍA</option>
                                        <option value="RUC">RUC</option>
                                    </select>
                                    <input type="text" id="numeroDocumentoSocio" class="input-documento-socio" maxlength="8" placeholder="">
                                    <button type="button" class="btn-validar-dni-socio" onclick="validarDNISocio()">
                                        <i class="fas fa-search"></i>
                                        Validar DNI
                                    </button>
                                    <button type="button" class="btn-ayuda-dni" onclick="mostrarAyudaDNISocio()" title="Ver DNIs de prueba disponibles">
                                        <i class="fas fa-info-circle"></i>
                                    </button>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-socio">
                                <label>Apellido Paterno :</label>
                                <div class="form-inline">
                                    <input type="text" id="apellidoPaternoSocio" class="input-text-socio" readonly>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <div class="form-row-socio">
                                <label>Apellido Materno :</label>
                                <div class="form-inline">
                                    <input type="text" id="apellidoMaternoSocio" class="input-text-socio" readonly>
                                </div>
                            </div>

                            <div class="form-row-socio">
                                <label>Nombres :</label>
                                <div class="form-inline">
                                    <input type="text" id="nombresSocio" class="input-text-socio" readonly>
                                    <span class="required-mark">(*)</span>
                                </div>
                            </div>

                            <!-- Campos requeridos -->
                            <div class="campos-requeridos-socio">
                                <span>(*) Campos Requeridos</span>
                            </div>
                        </div>
                    </div>

                    <!-- Mensaje de advertencia -->
                    <div class="mensaje-verificacion-socio">
                        <span>VERIFIQUE BIEN LA INFORMACION INGRESADA PORQUE UNA VEZ ACEPTADA LA SOLICITUD, NO HAY LUGAR A MODIFICACION ALGUNA</span>
                    </div>

                    <!-- Botones del formulario -->
                    <div class="botones-formulario-socio">
                        <button type="button" class="btn-guardar-socio" onclick="guardarSocio()">
                            <i class="fas fa-check"></i>
                            Guardar Socio
                        </button>
                        <button type="button" class="btn-cancelar-socio" onclick="cerrarFormularioSocio()">
                            <i class="fas fa-check"></i>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Modal de Ayuda DNI - Socios -->
    <div id="modalDniAyudaSocio" class="modal">
        <div class="modal-content modal-dni-ayuda">
            <button class="modal-close" onclick="cerrarModalDniAyudaSocio()">&times;</button>
            <div class="modal-header">
                <i class="fas fa-id-card"></i>
                <span>DNIs Ficticios de Prueba - Socios</span>
            </div>
            <div class="modal-body">
                <p class="modal-info-text">
                    <i class="fas fa-info-circle"></i>
                    Estos son DNIs ficticios habilitados para el simulador. Haga clic en "Usar" para seleccionar uno.
                </p>
                <table class="tabla-dni-ficticios">
                    <thead>
                        <tr>
                            <th>DNI</th>
                            <th>Nombre Completo</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>41739628</code></td>
                            <td>QUISPE HUANCA, MARCOS ANTONIO</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniSocio('41739628')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>52847163</code></td>
                            <td>ROJAS MENDEZ, PATRICIA ELENA</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniSocio('52847163')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>63951874</code></td>
                            <td>CHAVEZ PAREDES, LUIS MIGUEL</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniSocio('63951874')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>74163952</code></td>
                            <td>MAMANI CONDORI, ROSA MARIA</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniSocio('74163952')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>85274163</code></td>
                            <td>FERNANDEZ VILCHEZ, CARLOS EDUARDO</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniSocio('85274163')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                        <tr>
                            <td><code>96385274</code></td>
                            <td>TORRES AQUINO, MARIA LUISA</td>
                            <td><button type="button" class="btn-usar-dni" onclick="usarDniSocio('96385274')"><i class="fas fa-check"></i> Usar</button></td>
                        </tr>
                    </tbody>
                </table>
                <p class="modal-warning-text">
                    <i class="fas fa-exclamation-triangle"></i>
                    Estos DNIs son exclusivos para uso académico en el simulador.
                </p>
            </div>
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

    <script src="js/remype.js"></script>
    <script src="js/remype-paso3.js"></script>
</body>
</html>