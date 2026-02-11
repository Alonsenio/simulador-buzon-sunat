<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nota de Débito Electrónica - SUNAT</title>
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
        <aside class="sidebar" id="sidebarND">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i><span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>
            <div class="menu-title">COMPROBANTES DE PAGO</div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuND(this)"><i class="fas fa-caret-right"></i><span>Comprobantes de Pago</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuND(this)"><i class="fas fa-caret-right"></i><span>Comprobantes de Pago Físico</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuND(this)"><i class="fas fa-caret-right"></i><span>Certificado Digital Tributario - CDT</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuND(this)"><i class="fas fa-caret-right"></i><span>Otros Sistemas de Emisión Electrónica</span></div>
            <div class="menu-subtitle" onclick="toggleSubmenuND(this)"><i class="fas fa-caret-down"></i><span>SEE - SOL</span></div>
            <div class="submenu-items" style="display:block;">
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuND(this)"><i class="fas fa-caret-right"></i><span>Recibo por Honorarios Electrónicos</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="recibo-honorarios.php" class="menu-item">Emitir Recibo</a>
                    <a href="#" class="menu-item">Consultar Recibos</a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuND(this)"><i class="fas fa-caret-right"></i><span>Factura Electrónica</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="factura-electronica.php" class="menu-item">Emitir Factura</a>
                    <a href="nota-credito-factura.php" class="menu-item">Emitir Nota de Crédito</a>
                    <a href="nota-debito-factura.php" class="menu-item">Emitir Nota de Débito</a>
                   <a href="consultas-factura.php" class="menu-item">Consultar Factura y Nota</a>
                </div>
                <div class="menu-subtitle-inner" onclick="toggleSubmenuND(this)"><i class="fas fa-caret-down"></i><span>Boleta de Venta Electrónica</span></div>
                <div class="submenu-items-inner" style="display:block;">
                    <a href="boleta-venta.php" class="menu-item">Emitir Boleta de Venta</a>
                    <a href="nota-credito.php" class="menu-item">Emitir Nota de Crédito</a>
                    <a href="nota-debito.php" class="menu-item active">Emitir Nota de Débito <i class="fas fa-chevron-right"></i></a>
                  <a href="consultas-boleta.php" class="menu-item">Consultar Boleta de Venta y Nota</a>
                </div>
            </div>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- ========== PASO 1: DATOS ========== -->
            <div id="paso1DatosND" class="paso-contenido">
                <div class="nc-form-container">
                    <div class="nc-titulo">Emisión Notas de Débito Electrónicas</div>
                    <table class="nc-tabla-form">
                        <tbody>
                            <tr>
                                <td class="nc-label">Tipo de Nota de Débito</td>
                                <td class="nc-separador">:</td>
                                <td class="nc-campo">
                                    <select id="tipoNotaDebito" class="nc-select" onchange="cambiarTipoND()">
                                        <option value="">- Seleccione -</option>
                                        <option value="01">Intereses por Mora</option>
                                        <option value="02">Aumento en el Valor</option>
                                        <option value="03">Penalidad</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td class="nc-label">Número de BVE respecto de la cual se emite la Nota de Débito</td>
                                <td class="nc-separador">:</td>
                                <td class="nc-campo">
                                    <input type="text" id="serieBVE" class="nc-input nc-input-serie" value="EB01" maxlength="4" readonly>
                                    <input type="text" id="numeroBVE" class="nc-input nc-input-numero" maxlength="8">
                                    <button class="nc-btn-ver" onclick="verBoletaVenta()"><i class="fas fa-check"></i> Ver Boleta de Venta</button>
                                </td>
                            </tr>
                            <tr>
                                <td class="nc-label">Motivo o sustento por el cual se emite la Nota de Débito</td>
                                <td class="nc-separador">:</td>
                                <td class="nc-campo">
                                    <input type="text" id="motivoND" class="nc-input nc-input-largo" maxlength="250">
                                </td>
                            </tr>
                            <tr id="filaIntereses" style="display:none;">
                                <td class="nc-label">Intereses por Mora</td>
                                <td class="nc-separador">:</td>
                                <td class="nc-campo">
                                    <input type="number" id="montoIntereses" class="nc-input nc-input-numero" step="0.01" min="0" placeholder="0.00">
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="nc-botones-form">
                        <button class="nc-btn" onclick="continuarND()"><i class="fas fa-play"></i> Continuar</button>
                        <button class="nc-btn nc-btn-cancelar" onclick="cancelarND()"><i class="fas fa-times"></i> Cancelar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 2: ITEMS ========== -->
            <div id="paso2ItemsND" class="paso-contenido" style="display:none;">
                <div class="nc-form-container">
                    <div class="nc-titulo">Notas de Débito</div>
                    <table class="nc-tabla-form" style="margin-bottom:0;">
                        <tbody>
                            <tr><td class="nc-label">Tipo de Nota de Débito</td><td class="nc-separador">:</td><td class="nc-campo"><span id="resumenTipoND">-</span></td></tr>
                            <tr><td class="nc-label">Número de BVE respecto de la cual se emite la Nota de Débito</td><td class="nc-separador">:</td><td class="nc-campo"><span id="resumenSerie">EB01</span> - <span id="resumenNumero">1</span><button class="nc-btn-ver" onclick="verBoletaVenta()" style="margin-left:10px;"><i class="fas fa-check"></i> Ver Boleta de Venta</button></td></tr>
                            <tr><td class="nc-label">Motivo o sustento por el cual se emitirá la Nota de Débito</td><td class="nc-separador">:</td><td class="nc-campo"><span id="resumenMotivo">-</span></td></tr>
                        </tbody>
                    </table>
                    <div style="padding:10px 15px;background:#e8f4f8;font-size:12px;font-weight:600;">Seleccione el Item de la Boleta de Venta Electrónica</div>
                    <table class="nc-tabla-items"><thead><tr><th style="width:80px;">Selección</th><th>Unidad Medida</th><th>Cantidad</th><th>Descripción</th><th>Valor Unitario</th></tr></thead><tbody id="tbodyItemsND"></tbody></table>
                    <div class="nc-botones-form">
                        <button class="nc-btn" onclick="retrocederAPaso1()"><i class="fas fa-undo"></i> Retroceder</button>
                        <button class="nc-btn" onclick="continuarAPreliminar()"><i class="fas fa-play"></i> Continuar</button>
                        <button class="nc-btn nc-btn-cancelar" onclick="cancelarND()"><i class="fas fa-times"></i> Cancelar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 3: PRELIMINAR ========== -->
            <div id="paso3PreliminarND" class="paso-contenido" style="display:none;">
                <div class="nc-resumen-container">
                    <div style="text-align:center;font-size:14px;font-weight:600;padding:10px;background:#f5f5f5;border:1px solid #ddd;margin-bottom:15px;">PRELIMINAR DE NOTA DE DÉBITO</div>
                    <div class="nc-cabecera">
                        <div class="nc-emisor-info">
                            <div class="nc-emisor-nombre" id="ndEmisorNombre">DISTRIBUIDORA</div>
                            <div class="nc-emisor-razon" id="ndEmisorRazon">EMPRESA DEMO S.A.C.</div>
                            <div class="nc-emisor-direccion" id="ndEmisorDireccion">AV. SIMULADOR 123</div>
                            <div class="nc-emisor-ubigeo" id="ndEmisorUbigeo">LIMA - LIMA - LIMA</div>
                            <div style="font-size:10px;margin-top:5px;">Fecha de Emisión: <span id="ndFechaEmision">01/01/2025</span></div>
                        </div>
                        <div class="nc-recuadro">
                            <div class="nc-recuadro-titulo">NOTA DE DÉBITO<br>ELECTRÓNICA</div>
                            <div class="nc-recuadro-ruc" id="ndRUC">RUC: 20000000000</div>
                        </div>
                    </div>
                    <div class="nc-tipo-destacado"><span id="ndTipoTexto">AUMENTO EN EL VALOR</span></div>
                    <div class="nc-datos-comprobante">
                        <div class="nc-dato-fila"><span class="nc-dato-label">Boleta de Venta Electrónica</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndBoletaRef">EB01 - 0001</span></div>
                        <div class="nc-dato-fila"><span class="nc-dato-label">Señor(es)</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndCliente">-</span></div>
                        <div class="nc-dato-fila"><span class="nc-dato-label">DNI/RUC</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndClienteDoc">-</span></div>
                        <div class="nc-dato-fila"><span class="nc-dato-label">Tipo de Moneda</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndMoneda">SOLES</span></div>
                        <div class="nc-dato-fila"><span class="nc-dato-label">Motivo o Sustento</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndMotivo">-</span></div>
                    </div>
                    <div class="nc-tabla-container"><table class="nc-tabla-items"><thead><tr><th>Cantidad</th><th>Unidad Medida</th><th>Código</th><th>Descripción</th><th>Valor Unitario</th></tr></thead><tbody id="tbodyPreliminarND"></tbody></table></div>
                    <div class="nc-totales-wrapper"><div class="nc-totales-derecha">
                        <div class="nc-total-fila"><span>Valor Venta :</span><span id="ndValorVenta">S/ 0.00</span></div>
                        <div class="nc-total-fila"><span>ISC :</span><span id="ndISC">S/ 0.00</span></div>
                        <div class="nc-total-fila"><span>IGV :</span><span id="ndIGV">S/ 0.00</span></div>
                        <div class="nc-total-fila"><span>Otros Cargos :</span><span>S/ 0.00</span></div>
                        <div class="nc-total-fila"><span>Otros Tributos :</span><span>S/ 0.00</span></div>
                        <div class="nc-total-fila nc-total-destacado"><span>Importe Total :</span><span id="ndImporteTotal">S/ 0.00</span></div>
                    </div></div>
                    <div class="nc-botones-resumen">
                        <button class="nc-btn-accion" onclick="retrocederAPaso2()"><i class="fas fa-undo"></i> Retroceder</button>
                        <button class="nc-btn-accion nc-btn-emitir" onclick="emitirND()"><i class="fas fa-save"></i> Emitir</button>
                        <button class="nc-btn-accion nc-btn-cerrar" onclick="cancelarND()"><i class="fas fa-times"></i> Cerrar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 4: EMITIDA ========== -->
            <div id="paso4EmitidaND" class="paso-contenido" style="display:none;">
                <div class="marca-agua-print">DOCUMENTO EDUCATIVO</div>
                <div class="nc-emitida-container">
                    <div class="nc-cabecera">
                        <div class="nc-emisor-info">
                            <div class="nc-emisor-nombre" id="ndEmitidaEmisorNombre">DISTRIBUIDORA</div>
                            <div class="nc-emisor-razon" id="ndEmitidaEmisorRazon">EMPRESA DEMO S.A.C.</div>
                            <div class="nc-emisor-direccion" id="ndEmitidaEmisorDireccion">AV. SIMULADOR 123</div>
                            <div class="nc-emisor-ubigeo" id="ndEmitidaEmisorUbigeo">LIMA - LIMA - LIMA</div>
                            <div style="font-size:10px;margin-top:5px;">Fecha de Emisión: <span id="ndEmitidaFechaEmision">01/01/2025</span></div>
                        </div>
                        <div class="nc-recuadro">
                            <div class="nc-recuadro-titulo">NOTA DE DÉBITO<br>ELECTRÓNICA</div>
                            <div class="nc-recuadro-ruc" id="ndEmitidaRUC">RUC: 20000000000</div>
                            <div class="nc-recuadro-serie" id="ndEmitidaSerie">FB01-00000001</div>
                        </div>
                    </div>
                    <div class="nc-tipo-destacado"><span id="ndEmitidaTipoTexto">AUMENTO EN EL VALOR</span></div>
                    <div class="nc-datos-comprobante">
                        <div class="nc-dato-fila"><span class="nc-dato-label">Boleta de Venta Electrónica</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndEmitidaBoletaRef">EB01 - 0001</span></div>
                        <div class="nc-dato-fila"><span class="nc-dato-label">Señor(es)</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndEmitidaCliente">-</span></div>
                        <div class="nc-dato-fila"><span class="nc-dato-label">DNI/RUC</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndEmitidaClienteDoc">-</span></div>
                        <div class="nc-dato-fila"><span class="nc-dato-label">Tipo de Moneda</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndEmitidaMoneda">SOLES</span></div>
                        <div class="nc-dato-fila"><span class="nc-dato-label">Motivo o Sustento</span><span class="nc-dato-separador">:</span><span class="nc-dato-valor" id="ndEmitidaMotivo">-</span></div>
                    </div>
                    <div class="nc-tabla-container"><table class="nc-tabla-items"><thead><tr><th>Cantidad</th><th>Unidad Medida</th><th>Código</th><th>Descripción</th><th>Valor Unitario</th></tr></thead><tbody id="tbodyEmitidaND"></tbody></table></div>
                    <div class="nc-totales-wrapper"><div class="nc-totales-derecha">
                        <div class="nc-total-fila"><span>Valor Venta :</span><span id="ndEmitidaValorVenta">S/ 0.00</span></div>
                        <div class="nc-total-fila"><span>ISC :</span><span id="ndEmitidaISC">S/ 0.00</span></div>
                        <div class="nc-total-fila"><span>IGV :</span><span id="ndEmitidaIGV">S/ 0.00</span></div>
                        <div class="nc-total-fila"><span>Otros Cargos :</span><span>S/ 0.00</span></div>
                        <div class="nc-total-fila"><span>Otros Tributos :</span><span>S/ 0.00</span></div>
                        <div class="nc-total-fila nc-total-destacado"><span>Importe Total :</span><span id="ndEmitidaImporteTotal">S/ 0.00</span></div>
                    </div></div>
                    <div class="nc-letras"><strong>SON:</strong> <span id="ndEmitidaMontoLetras">CERO Y 00/100 SOLES</span></div>
                    <div class="nc-footer-validacion">Esta es una representación impresa de la Nota de Débito Electrónica, generada en el Sistema de la SUNAT. El Emisor Electrónico puede verificarla utilizando su clave SOL, el Adquirente o Usuario puede consultar su validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe" target="_blank">www.sunat.gob.pe</a>, en Opciones sin Clave SOL/ Consulta de Validez del CPE.</div>
                    <div class="nc-emitida-botones">
                        <button class="nc-btn-emitida nc-btn-pdf" onclick="descargarPDFND()"><i class="fas fa-file-pdf"></i> Descargar PDF</button>
                        <button class="nc-btn-emitida nc-btn-xml" onclick="descargarXMLND()"><i class="fas fa-file-code"></i> Descargar XML</button>
                        <button class="nc-btn-emitida nc-btn-imprimir" onclick="imprimirND()"><i class="fas fa-print"></i> Imprimir</button>
                        <button class="nc-btn-emitida nc-btn-cerrar-final" onclick="cerrarYNuevaND()"><i class="fas fa-times"></i> Cerrar</button>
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
    <!-- MODAL: VER BOLETA -->
    <div id="modalVerBoleta" class="modal-overlay" style="display:none;">
        <div class="modal-ver-boleta">
            <div class="modal-header-boleta"><span>Boleta de Venta</span><button class="btn-cerrar-modal" onclick="cerrarModalBoleta()">&times;</button></div>
            <div class="modal-body-boleta" id="modalBoletaContenido"></div>
        </div>
    </div>

    <!-- MODAL: CAPTURA ND -->
    <div id="modalCapturaND" class="modal-overlay" style="display:none;">
        <div class="modal-confirmar" style="width:500px;">
            <div class="modal-header-confirmar"><span>Captura ND - <span id="modalTituloTipo">Aumento en el valor</span></span><button class="btn-cerrar-modal" onclick="cerrarModalCaptura()">&times;</button></div>
            <div class="modal-body-confirmar" style="text-align:left;padding:15px;">
                <div style="display:flex;margin-bottom:10px;font-size:11px;"><label style="min-width:150px;">Cantidad</label><span style="width:20px;text-align:center;">:</span><input type="text" id="capturaCantidad" style="flex:1;padding:4px;border:1px solid #abadb3;" readonly></div>
                <div style="display:flex;margin-bottom:10px;font-size:11px;"><label style="min-width:150px;">Unidad de Medida</label><span style="width:20px;text-align:center;">:</span><input type="text" id="capturaUnidad" style="flex:1;padding:4px;border:1px solid #abadb3;" readonly></div>
                <div style="display:flex;margin-bottom:10px;font-size:11px;"><label style="min-width:150px;">Descripción</label><span style="width:20px;text-align:center;">:</span><textarea id="capturaDescripcion" style="flex:1;padding:4px;border:1px solid #abadb3;min-height:50px;" readonly></textarea></div>
                <div style="display:flex;margin-bottom:10px;font-size:11px;"><label style="min-width:150px;">Aumento en el valor unitario</label><span style="width:20px;text-align:center;">:</span><input type="number" id="capturaAumento" style="flex:1;padding:4px;border:1px solid #abadb3;" step="0.01" min="0" placeholder="0.00"></div>
                <div style="display:flex;margin-bottom:10px;font-size:11px;"><label style="min-width:150px;">ISC</label><span style="width:20px;text-align:center;">:</span><input type="text" id="capturaISC" style="flex:1;padding:4px;border:1px solid #abadb3;background:#f0f0f0;" value="S/ 0.00" readonly></div>
                <div style="display:flex;margin-bottom:10px;font-size:11px;"><label style="min-width:150px;">IGV (18 %)</label><span style="width:20px;text-align:center;">:</span><input type="text" id="capturaIGV" style="flex:1;padding:4px;border:1px solid #abadb3;background:#f0f0f0;" value="S/ 0.00" readonly></div>
                <div style="display:flex;margin-bottom:10px;font-size:11px;"><label style="min-width:150px;">Importe de Venta</label><span style="width:20px;text-align:center;">:</span><input type="text" id="capturaImporte" style="flex:1;padding:4px;border:1px solid #abadb3;background:#f0f0f0;" value="S/ 0.00" readonly></div>
            </div>
            <div class="modal-footer-confirmar"><button class="btn-modal" onclick="aceptarCaptura()"><i class="fas fa-check"></i> Aceptar</button><button class="btn-modal" onclick="cerrarModalCaptura()"><i class="fas fa-times"></i> Cancelar</button></div>
        </div>
    </div>

    <!-- MODAL: CONFIRMAR -->
    <div id="modalConfirmarND" class="modal-overlay" style="display:none;">
        <div class="modal-confirmar">
            <div class="modal-header-confirmar"><span>Confirmar</span><button class="btn-cerrar-modal" onclick="cerrarModalConfirmarND()">&times;</button></div>
            <div class="modal-body-confirmar"><div class="icono-pregunta"><i class="fas fa-question-circle"></i></div><p>¿Está Ud. seguro de emitir una Nota de Débito?</p></div>
            <div class="modal-footer-confirmar"><button class="btn-modal" onclick="confirmarEmisionND()">Aceptar</button><button class="btn-modal" onclick="cerrarModalConfirmarND()">Cancelar</button></div>
        </div>
    </div>

    <script src="js/nota-debito.js?v=<?php echo time(); ?>"></script>
</body>
</html>