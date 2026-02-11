<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Consultas Factura y Nota - SUNAT</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/consultas-factura.css?v=<?php echo time(); ?>">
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
        <aside class="sidebar" id="sidebarCF">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i><span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>
            <div class="menu-title">COMPROBANTES DE PAGO</div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCF(this)"><i class="fas fa-caret-right"></i><span>Comprobantes de Pago</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCF(this)"><i class="fas fa-caret-right"></i><span>Comprobantes de Pago Físico</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCF(this)"><i class="fas fa-caret-right"></i><span>Certificado Digital Tributario - CDT</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuCF(this)"><i class="fas fa-caret-right"></i><span>Otros Sistemas de Emisión Electrónica</span></div>
            <div class="menu-subtitle" onclick="toggleSubmenuCF(this)"><i class="fas fa-caret-down"></i><span>SEE - SOL</span></div>
            <div class="submenu-items" style="display:block;">
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuCF(this)"><i class="fas fa-caret-right"></i><span>Recibo por Honorarios Electrónicos</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="recibo-honorarios.php" class="menu-item">Emitir Recibo</a>
                    <a href="#" class="menu-item">Consultar Recibos</a>
                </div>
                <div class="menu-subtitle-inner" onclick="toggleSubmenuCF(this)"><i class="fas fa-caret-down"></i><span>Factura Electrónica</span></div>
                <div class="submenu-items-inner" style="display:block;">
                    <a href="factura-electronica.php" class="menu-item">Emitir Factura</a>
                    <a href="nota-credito-factura.php" class="menu-item">Emitir Nota de Crédito</a>
                    <a href="nota-debito-factura.php" class="menu-item">Emitir Nota de Débito</a>
                    <a href="consultas-factura.php" class="menu-item active">Consultar Factura y Nota <i class="fas fa-chevron-right"></i></a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuCF(this)"><i class="fas fa-caret-right"></i><span>Boleta de Venta Electrónica</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="boleta-venta.php" class="menu-item">Emitir Boleta de Venta</a>
                    <a href="nota-credito.php" class="menu-item">Emitir Nota de Crédito</a>
                    <a href="nota-debito.php" class="menu-item">Emitir Nota de Débito</a>
                    <a href="consultas-boleta.php" class="menu-item">Consultar Boleta de Venta y Nota</a>
                </div>
            </div>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- ========== VISTA 1: FORMULARIO DE CONSULTA ========== -->
            <div id="vistaFormulario" class="vista-contenido">
                <div class="consulta-form-container">
                    <div class="consulta-titulo">Consultas Factura, Nota de Crédito y Débito Electrónicas</div>
                    
                    <table class="consulta-tabla-form">
                        <tbody>
                            <tr>
                                <td class="consulta-label">Fecha de Inicio</td>
                                <td class="consulta-separador">:</td>
                                <td class="consulta-campo">
                                    <input type="text" id="fechaInicio" class="consulta-input-fecha" maxlength="10" oninput="formatearFechaInput(this)">
                                    <i class="fas fa-calendar-alt consulta-icono-fecha"></i>
                                    <span class="consulta-formato">(formato dd/mm/yyyy)</span>
                                </td>
                            </tr>
                            <tr>
                                <td class="consulta-label">Fecha de Fin</td>
                                <td class="consulta-separador">:</td>
                                <td class="consulta-campo">
                                    <input type="text" id="fechaFin" class="consulta-input-fecha" maxlength="10" oninput="formatearFechaInput(this)">
                                    <i class="fas fa-calendar-alt consulta-icono-fecha"></i>
                                    <span class="consulta-formato">(formato dd/mm/yyyy)</span>
                                </td>
                            </tr>
                            <tr>
                                <td class="consulta-label">Tipo de Consulta</td>
                                <td class="consulta-separador">:</td>
                                <td class="consulta-campo">
                                    <select id="tipoConsulta" class="consulta-select">
                                        <option value="FE_EMITIDAS">FE Emitidas</option>
                                        <option value="FE_RECIBIDAS">FE Recibidas</option>
                                        <option value="FE_RECHAZADAS">FE Rechazadas</option>
                                        <option value="NC_EMITIDAS">NC Emitidas</option>
                                        <option value="NC_RECIBIDAS">NC Recibidas</option>
                                        <option value="ND_EMITIDAS">ND Emitidas</option>
                                        <option value="ND_RECIBIDAS">ND Recibidas</option>
                                    </select>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div class="consulta-botones">
                        <button class="consulta-btn" onclick="ejecutarConsulta()">
                            <i class="fas fa-check-circle"></i> Aceptar
                        </button>
                        <button class="consulta-btn" onclick="solicitarDescargaMasiva()">
                            <i class="fas fa-download"></i> Solicitar descarga Masiva
                        </button>
                        <button class="consulta-btn consulta-btn-cancelar" onclick="salirConsulta()">
                            <i class="fas fa-times"></i> Salir
                        </button>
                    </div>
                </div>
            </div>

            <!-- ========== VISTA 2: RESULTADOS ========== -->
            <div id="vistaResultados" class="vista-contenido" style="display:none;">
                <div class="resultados-container">
                    <div class="consulta-titulo">Consultas Factura, Nota de Crédito y Débito Electrónicas</div>
                    
                    <div class="resultados-subtitulo">
                        <span id="tituloResultado">Facturas Electrónicas Emitidas del Periodo</span>
                        <span id="periodoResultado" class="periodo-destacado"></span>
                    </div>

                    <div class="resultados-tabla-container">
                        <table class="resultados-tabla">
                            <thead>
                                <tr>
                                    <th>Fecha de Emisión</th>
                                    <th>Nro. Factura Electrónica</th>
                                    <th>Receptor</th>
                                    <th>Importe Total</th>
                                    <th>NCE de Anulación<br>de la Operación</th>
                                    <th>Fecha de Rechazo</th>
                                    <th>Comprobante<br>Anulado</th>
                                    <th>Visualizar CP</th>
                                    <th>Descargar CP (XML)</th>
                                    <th>Descargar PDF</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyResultados">
                            </tbody>
                        </table>
                    </div>

                    <div class="resultados-botones">
                        <button class="consulta-btn" onclick="imprimirResultados()">
                            <i class="fas fa-print"></i> Imprimir
                        </button>
                        <button class="consulta-btn consulta-btn-cancelar" onclick="cerrarResultados()">
                            <i class="fas fa-times"></i> Cerrar
                        </button>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- ========== MODAL: VER COMPROBANTE ========== -->
    <div id="modalVerCP" class="modal-overlay" style="display:none;">
        <div class="modal-ver-cp">
            <div class="modal-header-cp">
                <span>Vista Previa del Comprobante</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalCP()">&times;</button>
            </div>
            <div class="modal-body-cp" id="contenidoModalCP">
            </div>
            <div class="modal-footer-cp">
                <button class="consulta-btn" onclick="cerrarModalCP()">Cerrar</button>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
        <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo.</p>
    </footer>

    <script src="js/consultas-factura.js?v=<?php echo time(); ?>"></script>
</body>

</html>