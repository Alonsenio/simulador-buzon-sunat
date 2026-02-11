<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nota de Crédito Electrónica - SUNAT</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/nota-credito.css?v=<?php echo time(); ?>">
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
        <aside class="sidebar" id="sidebarNC">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i><span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>
            <div class="menu-title">COMPROBANTES DE PAGO</div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuNC(this)"><i
                    class="fas fa-caret-right"></i><span>Comprobantes de Pago</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuNC(this)"><i
                    class="fas fa-caret-right"></i><span>Comprobantes de Pago Físico</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuNC(this)"><i
                    class="fas fa-caret-right"></i><span>Certificado Digital Tributario - CDT</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuNC(this)"><i
                    class="fas fa-caret-right"></i><span>Otros Sistemas de Emisión Electrónica</span></div>
            <div class="menu-subtitle" onclick="toggleSubmenuNC(this)"><i class="fas fa-caret-down"></i><span>SEE -
                    SOL</span></div>
            <div class="submenu-items" style="display:block;">
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuNC(this)"><i
                        class="fas fa-caret-right"></i><span>Recibo por Honorarios Electrónicos</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="recibo-honorarios.php" class="menu-item">Emitir Recibo</a>
                    <a href="#" class="menu-item">Consultar Recibos</a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuNC(this)"><i
                        class="fas fa-caret-right"></i><span>Factura Electrónica</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="factura-electronica.php" class="menu-item">Emitir Factura</a>
                    <a href="nota-credito-factura.php" class="menu-item">Emitir Nota de Crédito</a>
                    <a href="nota-debito-factura.php" class="menu-item">Emitir Nota de Débito</a>
                  <a href="consultas-factura.php" class="menu-item">Consultar Factura y Nota</a>
                </div>
                <div class="menu-subtitle-inner" onclick="toggleSubmenuNC(this)"><i
                        class="fas fa-caret-down"></i><span>Boleta de Venta Electrónica</span></div>
                <div class="submenu-items-inner" style="display:block;">
                    <a href="boleta-venta.php" class="menu-item">Emitir Boleta de Venta</a>
                    <a href="nota-credito.php" class="menu-item active">Emitir Nota de Crédito <i
                            class="fas fa-chevron-right"></i></a>
                    <a href="nota-debito.php" class="menu-item">Emitir Nota de Débito</a>
                <a href="consultas-boleta.php" class="menu-item">Consultar Boleta de Venta y Nota</a>
                </div>
            </div>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- ========== PASO 1: DATOS DE LA NOTA DE CRÉDITO ========== -->
            <div id="paso1DatosNC" class="paso-contenido">
                <div class="nc-form-container">
                    <div class="nc-titulo">Emisión Notas de Crédito Electrónicas</div>
                    
                    <table class="nc-tabla-form">
                        <tbody>
                            <tr>
                                <td class="nc-label">Fecha de Emisión</td>
                                <td class="nc-separador">:</td>
                                <td class="nc-campo">
                                    <select id="fechaEmisionNC" class="nc-select-fecha">
                                        <!-- Se llenará con JS -->
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td class="nc-label">Tipo de Nota de Crédito</td>
                                <td class="nc-separador">:</td>
                                <td class="nc-campo">
                                    <select id="tipoNotaCredito" class="nc-select" onchange="cambiarTipoNC()">
                                        <option value="">- Seleccione -</option>
                                        <option value="01">Anulacion de la Operacion</option>
                                        <option value="02">Anulacion por Error en el RUC</option>
                                        <option value="03">Devolucion Total</option>
                                        <option value="04">Correccion por error en la descripcion</option>
                                        <option value="05">Devolucion por item</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td class="nc-label">Número de BVE respecto de la cual se emite la Nota de Crédito</td>
                                <td class="nc-separador">:</td>
                                <td class="nc-campo">
                                    <input type="text" id="serieBVE" class="nc-input nc-input-serie" value="EB01" maxlength="4">
                                    <input type="text" id="numeroBVE" class="nc-input nc-input-numero" placeholder="" maxlength="8">
                                    <button class="nc-btn-ver" onclick="verBoletaVenta()"><i class="fas fa-check"></i> Ver Boleta de Venta</button>
                                </td>
                            </tr>
                            <tr>
                                <td class="nc-label">Motivo o sustento por el cual se emitirá la Nota de Crédito</td>
                                <td class="nc-separador">:</td>
                                <td class="nc-campo">
                                    <input type="text" id="motivoNC" class="nc-input nc-input-largo" placeholder="" maxlength="250">
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    
                    <div class="nc-botones-form">
                        <button class="nc-btn" onclick="continuarNC()"><i class="fas fa-play"></i> Continuar</button>
                        <button class="nc-btn nc-btn-cancelar" onclick="cancelarNC()"><i class="fas fa-times"></i> Cancelar</button>
                    </div>
                    
                    <div id="mensajeInfoNC" class="nc-mensaje-info" style="display:none;">
                        <p id="textoInfoNC"></p>
                        <p class="nc-mensaje-consulta"><strong>Recuerde que puede consultar sus boletas de ventas y notas electrónicas en la opción de CONSULTA</strong></p>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 2: RESUMEN/VISTA PREVIA ========== -->
            <div id="paso2ResumenNC" class="paso-contenido" style="display:none;">
                <div class="nc-resumen-container">
                    <!-- Cabecera con datos emisor -->
                    <div class="nc-cabecera">
                        <div class="nc-emisor-info">
                            <div class="nc-emisor-nombre" id="ncEmisorNombre">DISTRIBUIDORA</div>
                            <div class="nc-emisor-razon" id="ncEmisorRazon">EMPRESA DEMO S.A.C.</div>
                            <div class="nc-emisor-direccion" id="ncEmisorDireccion">AV. SIMULADOR 123</div>
                            <div class="nc-emisor-ubigeo" id="ncEmisorUbigeo">LIMA - LIMA - LIMA</div>
                        </div>
                        <div class="nc-recuadro">
                            <div class="nc-recuadro-titulo">NOTA DE CRÉDITO<br>ELECTRÓNICA</div>
                            <div class="nc-recuadro-ruc" id="ncRUC">RUC: 20000000000</div>
                            <div class="nc-recuadro-serie" id="ncSerieNumero">EB01-0001</div>
                        </div>
                    </div>

                    <!-- Tipo de NC destacado -->
                    <div class="nc-tipo-destacado">
                        <span id="ncTipoTexto">ANULACIÓN DE LA OPERACIÓN</span>
                    </div>

                    <!-- Datos del comprobante relacionado -->
                    <div class="nc-datos-comprobante">
                        <div class="nc-dato-fila">
                            <span class="nc-dato-label">Boleta de Venta Electrónica</span>
                            <span class="nc-dato-separador">:</span>
                            <span class="nc-dato-valor" id="ncBoletaRef">EB01 - 0001</span>
                        </div>
                        <div class="nc-dato-fila">
                            <span class="nc-dato-label">Señor(es)</span>
                            <span class="nc-dato-separador">:</span>
                            <span class="nc-dato-valor" id="ncCliente">-</span>
                        </div>
                        <div class="nc-dato-fila">
                            <span class="nc-dato-label">Tipo de Moneda</span>
                            <span class="nc-dato-separador">:</span>
                            <span class="nc-dato-valor" id="ncMoneda">SOLES</span>
                        </div>
                        <div class="nc-dato-fila">
                            <span class="nc-dato-label">Motivo o Sustento</span>
                            <span class="nc-dato-separador">:</span>
                            <span class="nc-dato-valor" id="ncMotivo">ANULACION TOTAL DE LA OPERACION</span>
                        </div>
                    </div>

                    <!-- Tabla de items -->
                    <div class="nc-tabla-container">
                        <table class="nc-tabla-items">
                            <thead>
                                <tr>
                                    <th>Cantidad</th>
                                    <th>Unidad Medida</th>
                                    <th>Código</th>
                                    <th>Descripción</th>
                                    <th>Valor Unitario(*)</th>
                                    <th>Importe de Venta(**)</th>
                                </tr>
                            </thead>
                            <tbody id="ncTbodyItems"></tbody>
                        </table>
                    </div>

                    <!-- Totales lado derecho -->
                    <div class="nc-totales-wrapper">
                        <div class="nc-totales-derecha">
                            <div class="nc-total-fila"><span>Otros Cargos :</span><span id="ncOtrosCargos">S/0.00</span></div>
                            <div class="nc-total-fila"><span>Otros Tributos :</span><span id="ncOtrosTributos">S/0.00</span></div>
                            <div class="nc-total-fila nc-total-destacado"><span>Importe Total :</span><span id="ncImporteTotal">S/0.00</span></div>
                        </div>
                    </div>

                    <!-- Monto en letras -->
                    <div class="nc-letras">
                        <strong>SON:</strong> <span id="ncMontoLetras">CERO Y 00/100 SOLES</span>
                    </div>

                    <!-- Sección inferior: Notas y Operaciones -->
                    <div class="nc-inferior">
                        <div class="nc-notas">
                            <p>(*) Sin impuestos.</p>
                            <p>(**) Incluye impuestos, de ser Op. Gravada.</p>
                        </div>
                        <div class="nc-operaciones">
                            <div class="nc-op-fila"><span>Op. Gravada :</span><span id="ncOpGravada">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Op. Exonerada :</span><span id="ncOpExonerada">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Op. Inafecta :</span><span id="ncOpInafecta">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>ISC :</span><span id="ncISC">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>IGV :</span><span id="ncIGV">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Otros Cargos :</span><span id="ncOtrosCargos2">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Otros Tributos :</span><span id="ncOtrosTributos2">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Monto de Redondeo :</span><span id="ncRedondeo">S/ 0.00</span></div>
                            <div class="nc-op-fila nc-total-destacado"><span>Importe Total :</span><span id="ncImporteTotal2">S/ 0.00</span></div>
                        </div>
                    </div>

                    <!-- Botones -->
                    <div class="nc-botones-resumen">
                        <button class="nc-btn-accion" onclick="retrocederNC()"><i class="fas fa-undo"></i> Retroceder</button>
                        <button class="nc-btn-accion nc-btn-emitir" onclick="emitirNC()"><i class="fas fa-file-invoice"></i> Emitir</button>
                        <button class="nc-btn-accion nc-btn-cerrar" onclick="cerrarNC()"><i class="fas fa-times"></i> Cerrar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 3: NC EMITIDA ========== -->
            <div id="paso3EmitidaNC" class="paso-contenido" style="display:none;">
                <div class="marca-agua-print">DOCUMENTO EDUCATIVO</div>
                <div class="nc-emitida-container">
                    <!-- Cabecera con datos emisor -->
                    <div class="nc-cabecera">
                        <div class="nc-emisor-info">
                            <div class="nc-emisor-nombre" id="ncEmitidaEmisorNombre">DISTRIBUIDORA</div>
                            <div class="nc-emisor-razon" id="ncEmitidaEmisorRazon">EMPRESA DEMO S.A.C.</div>
                            <div class="nc-emisor-direccion" id="ncEmitidaEmisorDireccion">AV. SIMULADOR 123</div>
                            <div class="nc-emisor-ubigeo" id="ncEmitidaEmisorUbigeo">LIMA - LIMA - LIMA</div>
                        </div>
                        <div class="nc-recuadro">
                            <div class="nc-recuadro-titulo">NOTA DE CRÉDITO<br>ELECTRÓNICA</div>
                            <div class="nc-recuadro-ruc" id="ncEmitidaRUC">RUC: 20000000000</div>
                            <div class="nc-recuadro-serie" id="ncEmitidaSerieNumero">EB01-0001</div>
                        </div>
                    </div>

                    <!-- Tipo de NC destacado -->
                    <div class="nc-tipo-destacado">
                        <span id="ncEmitidaTipoTexto">ANULACIÓN DE LA OPERACIÓN</span>
                    </div>

                    <!-- Datos del comprobante relacionado -->
                    <div class="nc-datos-comprobante">
                        <div class="nc-dato-fila">
                            <span class="nc-dato-label">Boleta de Venta Electrónica</span>
                            <span class="nc-dato-separador">:</span>
                            <span class="nc-dato-valor" id="ncEmitidaBoletaRef">EB01 - 0001</span>
                        </div>
                        <div class="nc-dato-fila">
                            <span class="nc-dato-label">Señor(es)</span>
                            <span class="nc-dato-separador">:</span>
                            <span class="nc-dato-valor" id="ncEmitidaCliente">-</span>
                        </div>
                        <div class="nc-dato-fila">
                            <span class="nc-dato-label">Tipo de Moneda</span>
                            <span class="nc-dato-separador">:</span>
                            <span class="nc-dato-valor" id="ncEmitidaMoneda">SOLES</span>
                        </div>
                        <div class="nc-dato-fila">
                            <span class="nc-dato-label">Motivo o Sustento</span>
                            <span class="nc-dato-separador">:</span>
                            <span class="nc-dato-valor" id="ncEmitidaMotivo">ANULACION TOTAL DE LA OPERACION</span>
                        </div>
                    </div>

                    <!-- Tabla de items -->
                    <div class="nc-tabla-container">
                        <table class="nc-tabla-items">
                            <thead>
                                <tr>
                                    <th>Cantidad</th>
                                    <th>Unidad Medida</th>
                                    <th>Código</th>
                                    <th>Descripción</th>
                                    <th>Valor Unitario(*)</th>
                                    <th>Importe de Venta(**)</th>
                                </tr>
                            </thead>
                            <tbody id="ncEmitidaTbodyItems"></tbody>
                        </table>
                    </div>

                    <!-- Totales lado derecho -->
                    <div class="nc-totales-wrapper">
                        <div class="nc-totales-derecha">
                            <div class="nc-total-fila"><span>Otros Cargos :</span><span id="ncEmitidaOtrosCargos">S/0.00</span></div>
                            <div class="nc-total-fila"><span>Otros Tributos :</span><span id="ncEmitidaOtrosTributos">S/0.00</span></div>
                            <div class="nc-total-fila nc-total-destacado"><span>Importe Total :</span><span id="ncEmitidaImporteTotal">S/0.00</span></div>
                        </div>
                    </div>

                    <!-- Monto en letras -->
                    <div class="nc-letras">
                        <strong>SON:</strong> <span id="ncEmitidaMontoLetras">CERO Y 00/100 SOLES</span>
                    </div>

                    <!-- Sección inferior: Notas y Operaciones -->
                    <div class="nc-inferior">
                        <div class="nc-notas">
                            <p>(*) Sin impuestos.</p>
                            <p>(**) Incluye impuestos, de ser Op. Gravada.</p>
                        </div>
                        <div class="nc-operaciones">
                            <div class="nc-op-fila"><span>Op. Gravada :</span><span id="ncEmitidaOpGravada">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Op. Exonerada :</span><span id="ncEmitidaOpExonerada">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Op. Inafecta :</span><span id="ncEmitidaOpInafecta">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>ISC :</span><span id="ncEmitidaISC">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>IGV :</span><span id="ncEmitidaIGV">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Otros Cargos :</span><span id="ncEmitidaOtrosCargos2">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Otros Tributos :</span><span id="ncEmitidaOtrosTributos2">S/ 0.00</span></div>
                            <div class="nc-op-fila"><span>Monto de Redondeo :</span><span id="ncEmitidaRedondeo">S/ 0.00</span></div>
                            <div class="nc-op-fila nc-total-destacado"><span>Importe Total :</span><span id="ncEmitidaImporteTotal2">S/ 0.00</span></div>
                        </div>
                    </div>

                    <!-- Mensaje de validación SUNAT -->
                    <div class="nc-footer-validacion">
                        Esta es una representación impresa de la Nota de Crédito Electrónica, generada en el Sistema de
                        la SUNAT. El Emisor Electrónico puede verificarla utilizando su clave SOL, el Adquirente o
                        Usuario puede consultar su validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe"
                            target="_blank">www.sunat.gob.pe</a>, en Opciones sin Clave SOL/ Consulta de Validez del
                        CPE.
                    </div>

                    <!-- Botones de acción -->
                    <div class="nc-emitida-botones">
                        <button class="nc-btn-emitida nc-btn-pdf" onclick="descargarPDFNC()"><i class="fas fa-file-pdf"></i>
                            Descargar PDF</button>
                        <button class="nc-btn-emitida nc-btn-xml" onclick="descargarXMLNC()"><i class="fas fa-file-code"></i>
                            Descargar XML</button>
                        <button class="nc-btn-emitida nc-btn-imprimir" onclick="imprimirNC()"><i class="fas fa-print"></i>
                            Imprimir</button>
                        <button class="nc-btn-emitida nc-btn-cerrar-final" onclick="cerrarYNuevaNC()"><i
                                class="fas fa-times"></i> Cerrar</button>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- ========== MODAL: VER BOLETA ========== -->
    <div id="modalVerBoleta" class="modal-overlay" style="display:none;">
        <div class="modal-ver-boleta">
            <div class="modal-header-boleta">
                <span>Boleta de Venta</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalBoleta()">&times;</button>
            </div>
            <div class="modal-body-boleta" id="modalBoletaContenido">
                <!-- Se llenará con JS -->
            </div>
        </div>
    </div>

    <!-- ========== MODAL: CONFIRMAR ========== -->
    <div id="modalConfirmarNC" class="modal-overlay" style="display:none;">
        <div class="modal-confirmar">
            <div class="modal-header-confirmar"><span>Confirmar</span><button class="btn-cerrar-modal"
                    onclick="cerrarModalConfirmarNC()">&times;</button></div>
            <div class="modal-body-confirmar">
                <div class="icono-pregunta"><i class="fas fa-question-circle"></i></div>
                <p>¿Está Ud. seguro de emitir una Nota de Crédito?</p>
            </div>
            <div class="modal-footer-confirmar">
                <button class="btn-modal" onclick="confirmarEmisionNC()">Aceptar</button>
                <button class="btn-modal" onclick="cerrarModalConfirmarNC()">Cancelar</button>
            </div>
        </div>
    </div>


    <!-- Footer -->
    <footer style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px;">
      <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es
        responsable por el uso de la plataforma.</p>
      <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
        <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
        <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de Privacidad</a>
      </div>
    </footer>

    <script src="js/nota-credito.js?v=<?php echo time(); ?>"></script>

</body>

</html>