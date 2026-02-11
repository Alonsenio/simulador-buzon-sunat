<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Baja de GRE - SUNAT</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/baja-guia-remision.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>

<body>
    <!-- Header SUNAT -->
    <header class="main-header">
        <div class="logo-sunat"><img src="img/sunat.png" alt="SUNAT"></div>
        <div class="header-buttons">
            <a href="#" class="header-btn"><i class="fas fa-envelope"></i> Buzón Electrónico</a>
            <a href="#" class="header-btn"><i class="fas fa-star"></i> Favoritos <i class="fas fa-caret-down"></i></a>
            <a href="#" class="header-btn" onclick="window.print()"><i class="fas fa-print"></i> Imprimir</a>
        </div>
    </header>

    <!-- Barra de usuario -->
    <div class="user-bar">
        <div class="user-bar-left"><span id="fechaHora"></span></div>
        <div class="welcome-text"><span>Bienvenido, <strong id="nombreUsuario">USUARIO</strong></span></div>
        <div class="user-bar-right">
            <span class="domicilio">Domicilio: <span id="estadoDomicilio">Habido</span></span>
            <button class="btn-salir" onclick="cerrarSesion()">Salir</button>
        </div>
    </div>

    <!-- Contenedor Principal -->
    <div class="main-container">
        <!-- Sidebar -->
        <aside class="sidebar" id="sidebarBaja">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i><span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>
            <div class="menu-title">GUÍA DE REMISIÓN ELECTRÓNICA</div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBaja(this)">
                <i class="fas fa-caret-right"></i><span>Guía de Remisión Electrónica</span>
            </div>
            <div class="submenu-items" style="display:none;">
                <a href="guia-remision.php" class="menu-item">Emisión de GRE</a>
            </div>
            <div class="menu-subtitle" onclick="toggleSubmenuBaja(this)">
                <i class="fas fa-caret-down"></i><span>Baja de GRE</span>
            </div>
            <div class="submenu-items" style="display:block;">
                <a href="baja-guia-remision.php" class="menu-item active">Baja de GRE <i class="fas fa-chevron-right"></i></a>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBaja(this)">
                <i class="fas fa-caret-right"></i><span>Catálogo de frecuentes</span>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBaja(this)">
                <i class="fas fa-caret-right"></i><span>Consulta de GRE</span>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBaja(this)">
                <i class="fas fa-caret-right"></i><span>Consulta de obligados</span>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBaja(this)">
                <i class="fas fa-caret-right"></i><span>Emisión de GRE</span>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBaja(this)">
                <i class="fas fa-caret-right"></i><span>Emisión de GRE - por eventos</span>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBaja(this)">
                <i class="fas fa-caret-right"></i><span>No conformidad de GRE</span>
            </div>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- Título de la página -->
            <div class="page-title-bar">
                <span class="titulo-pagina">Baja de GRE</span>
                <a href="#" class="help-link"><i class="fas fa-question-circle"></i> Ayuda</a>
            </div>

            <!-- ========== PASO 1: DATOS DE LA GUÍA ========== -->
            <div id="paso1DatosGuia" class="paso-contenido">
                <div class="paso-header">
                    <h2 class="titulo-seccion">Datos de Guía de Remisión Electrónica</h2>
                </div>
                <div class="contenido-centrado">
                    <div class="formulario-baja">
                        <div class="fila-campos">
                            <div class="campo-baja">
                                <label>Tipo de GRE</label>
                                <select id="tipoGRE" class="select-baja" onchange="validarPaso1()">
                                    <option value="">Seleccione</option>
                                    <option value="remitente">GRE - Remitente</option>
                                    <option value="transportista">GRE - Transportista</option>
                                </select>
                            </div>
                            <div class="campo-baja">
                                <label>Serie de la GRE</label>
                                <input type="text" id="serieGRE" class="input-baja" placeholder="ESCRIBA" maxlength="4" oninput="this.value = this.value.toUpperCase(); validarPaso1()">
                            </div>
                        </div>
                        <div class="fila-campos">
                            <div class="campo-baja">
                                <label>Número de la GRE</label>
                                <input type="text" id="numeroGRE" class="input-baja" placeholder="ESCRIBA" maxlength="8" oninput="validarPaso1()">
                            </div>
                            <div class="campo-baja">
                                <label>Tipo de baja</label>
                                <select id="tipoBaja" class="select-baja" onchange="validarPaso1()">
                                    <option value="">Seleccione</option>
                                    <option value="durante">Durante el traslado, por cambio de destinatario</option>
                                    <option value="antes">Antes de iniciar el traslado</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="botones-paso">
                        <button id="btnSiguiente1" class="btn-siguiente" onclick="buscarGuia()" disabled>Siguiente</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 2: INFORMACIÓN PRELIMINAR ========== -->
            <div id="paso2Preliminar" class="paso-contenido" style="display:none;">
                <div class="paso-header">
                    <h2 class="titulo-seccion">Información Preliminar</h2>
                </div>
                <div class="contenido-centrado">
                    <div class="seccion-info">
                        <h3 class="subtitulo-seccion">Baja de Guía de Remisión Electrónica</h3>
                        <div class="datos-guia-baja">
                            <p><span class="label-dato">Tipo de GRE:</span> <span id="infTipoGRE">-</span></p>
                            <p><span class="label-dato">Numeración de GRE:</span> <span id="infNumeracion">-</span></p>
                            <p><span class="label-dato">Fecha y hora de emisión de la GRE:</span> <span id="infFechaEmision">-</span></p>
                            <p><span class="label-dato">Modalidad de Transporte:</span> <span id="infModalidad">-</span></p>
                            <p><span class="label-dato">Numeración de GRE - por eventos asociados:</span> <span id="infEventos">-</span></p>
                            <p><span class="label-dato">Tipo de baja:</span> <span id="infTipoBaja">-</span></p>
                        </div>
                    </div>
                    <div class="botones-paso">
                        <button class="btn-volver" onclick="volverPaso1()">Volver</button>
                        <button class="btn-dar-baja" onclick="confirmarBaja()">Dar de Baja</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 3: BAJA REALIZADA ========== -->
            <div id="paso3BajaRealizada" class="paso-contenido" style="display:none;">
                <div class="contenido-centrado">
                    <div class="mensaje-exito-baja">
                        <i class="fas fa-check"></i>
                        <div class="mensaje-texto">
                            Baja de Guía de Remisión Electrónica<br>realizada con éxito
                        </div>
                    </div>
                    <div class="seccion-info-baja">
                        <h3 class="subtitulo-seccion">Baja de Guía de Remisión Electrónica</h3>
                        <div class="datos-guia-baja">
                            <p><span class="label-dato">Fecha y hora de la baja:</span> <span id="bajaFechaHora">-</span></p>
                            <p><span class="label-dato">Tipo de GRE:</span> <span id="bajaTipoGRE">-</span></p>
                            <p><span class="label-dato">Numeración de GRE:</span> <span id="bajaNumeracion">-</span></p>
                            <p><span class="label-dato">Fecha y hora de emisión de la GRE:</span> <span id="bajaFechaEmision">-</span></p>
                            <p><span class="label-dato">Modalidad de Transporte:</span> <span id="bajaModalidad">-</span></p>
                            <p><span class="label-dato">Numeración de GRE - por eventos asociados:</span> <span id="bajaEventos">-</span></p>
                            <p><span class="label-dato">Tipo de baja:</span> <span id="bajaTipoBaja">-</span></p>
                        </div>
                        <p class="nota-consulta">Podrá realizar consultas de las Guías de Remisión Electrónicas en el menú principal en la opción <strong>Consulta de GRE</strong></p>
                    </div>
                    <div class="botones-baja-final">
                        <button class="btn-enviar-correo" onclick="enviarCorreo()"><i class="fas fa-envelope"></i> Enviar Correo Electrónico</button>
                        <button class="btn-descargar-pdf" onclick="descargarPDFBaja()"><i class="fas fa-file-pdf"></i> Descargar PDF</button>
                        <button class="btn-nueva-baja" onclick="nuevaBaja()"><i class="fas fa-plus"></i> Nueva Baja</button>
                    </div>
                </div>
            </div>
        </main>
    </div>

     <footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
      <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es
        responsable por el uso de la plataforma.</p>
      <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
        <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
        <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de Privacidad</a>
      </div>
    </footer>
    <!-- ========== MODALES ========== -->
    <!-- Modal Atención Contribuyente -->
    <div id="modalAtencion" class="modal-overlay" style="display:none;">
        <div class="modal-baja modal-atencion">
            <div class="modal-header-baja bg-azul">
                <span>Atención Contribuyente</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalAtencion()">&times;</button>
            </div>
            <div class="modal-body-baja">
                <p>Estimado contribuyente, la baja de la GRE puede estar sujeto a una verificación o fiscalización posterior por parte de la Administración Tributaria</p>
            </div>
            <div class="modal-footer-baja">
                <button class="btn-modal-azul" onclick="cerrarModalAtencion()">Entendido</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Baja -->
    <div id="modalConfirmar" class="modal-overlay" style="display:none;">
        <div class="modal-baja modal-confirmar">
            <div class="modal-header-baja bg-oscuro">
                <span>Mensaje de confirmación</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalConfirmar()">&times;</button>
            </div>
            <div class="modal-body-baja">
                <p>¿Estás seguro de realizar la Baja de la GRE <span id="confirmarSerie">T001-1</span>? (Esta acción no se podrá revertir)</p>
            </div>
            <div class="modal-footer-baja botones-dos">
                <button class="btn-modal-gris" onclick="cerrarModalConfirmar()">Cancelar</button>
                <button class="btn-modal-azul" onclick="ejecutarBaja()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Guía No Encontrada -->
    <div id="modalNoEncontrada" class="modal-overlay" style="display:none;">
        <div class="modal-baja modal-mensaje">
            <div class="modal-header-baja bg-rojo">
                <span>Mensaje</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalNoEncontrada()">&times;</button>
            </div>
            <div class="modal-body-baja texto-centrado">
                <div class="icono-error"><i class="fas fa-times-circle"></i></div>
                <p>No se encontró la Guía de Remisión Electrónica con los datos ingresados o ya fue dada de baja.</p>
            </div>
            <div class="modal-footer-baja">
                <button class="btn-modal-azul" onclick="cerrarModalNoEncontrada()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Enviar Correo -->
    <div id="modalEnviarCorreo" class="modal-overlay" style="display:none;">
        <div class="modal-baja modal-correo">
            <div class="modal-header-baja bg-azul">
                <span>Enviar por Correo Electrónico</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalCorreo()">&times;</button>
            </div>
            <div class="modal-body-baja">
                <div class="campo-correo">
                    <label>Correo electrónico</label>
                    <input type="email" id="emailBaja" class="input-baja" placeholder="ejemplo@correo.com">
                </div>
            </div>
            <div class="modal-footer-baja botones-dos">
                <button class="btn-modal-gris" onclick="cerrarModalCorreo()">Cancelar</button>
                <button class="btn-modal-azul" onclick="enviarCorreoEmail()">Enviar</button>
            </div>
        </div>
    </div>

    

    <script src="js/baja-guia-remision.js"></script>
</body>
</html>