<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Factura Electrónica - SUNAT</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/factura-electronica.css?v=<?php echo time(); ?>">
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
        <aside class="sidebar" id="sidebarFactura">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i><span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>
            <div class="menu-title">COMPROBANTES DE PAGO</div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuFE(this)"><i
                    class="fas fa-caret-right"></i><span>Comprobantes de Pago</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuFE(this)"><i
                    class="fas fa-caret-right"></i><span>Comprobantes de Pago Físico</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuFE(this)"><i
                    class="fas fa-caret-right"></i><span>Certificado Digital Tributario - CDT</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuFE(this)"><i
                    class="fas fa-caret-right"></i><span>Otros Sistemas de Emisión Electrónica</span></div>
            <div class="menu-subtitle" onclick="toggleSubmenuFE(this)"><i class="fas fa-caret-down"></i><span>SEE -
                    SOL</span></div>
            <div class="submenu-items" style="display:block;">
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuFE(this)"><i
                        class="fas fa-caret-right"></i><span>Recibo por Honorarios Electrónicos</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="recibo-honorarios.php" class="menu-item">Emitir Recibo</a>
                    <a href="#" class="menu-item">Consultar Recibos</a>
                </div>
                <div class="menu-subtitle-inner" onclick="toggleSubmenuFE(this)"><i
                        class="fas fa-caret-down"></i><span>Factura Electrónica</span></div>
                <div class="submenu-items-inner" style="display:block;">
                    <a href="factura-electronica.php" class="menu-item active">Emitir Factura <i
                            class="fas fa-chevron-right"></i></a>
                    <a href="nota-credito-factura.php" class="menu-item">Emitir Nota de Crédito</a>
                    <a href="nota-debito-factura.php" class="menu-item">Emitir Nota de Débito</a>
                    <a href="consultas-factura.php" class="menu-item">Consultar Factura y Nota</a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuFE(this)"><i
                        class="fas fa-caret-right"></i><span>Boleta de Venta Electrónica</span></div>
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
            <!-- ========== PASO 1: CONFIGURACIÓN ========== -->
            <div id="paso1Configuracion" class="paso-contenido">
                <div class="tabla-configuracion">
                    <table class="tabla-preguntas">
                        <tbody>
                            <tr>
                                <td class="pregunta-label">Indique el Tipo de Transacción</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="tipoTransaccion" value="CONTADO" checked> Al Contado</label>
                                    <label><input type="radio" name="tipoTransaccion" value="CREDITO"> Al Crédito</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si existen operaciones sujetas a Detracción</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="sujetaDetraccion" value="SI"> Sí</label>
                                    <label><input type="radio" name="sujetaDetraccion" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si es una Factura de Exportación</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="esExportacion" value="SI"> Sí</label>
                                    <label><input type="radio" name="esExportacion" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Consigne el RUC del Contribuyente Receptor de la Factura</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <input type="text" id="rucCliente" class="campo-input-config" maxlength="11"
                                        placeholder="Ingrese RUC">
                                    <button class="btn-buscar-doc" onclick="buscarCliente()"><i
                                            class="fas fa-search"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Factura se emite por un Pago Anticipado</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="pagoAnticipado" value="SI"> Sí</label>
                                    <label><input type="radio" name="pagoAnticipado" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la factura la emite un Emisor Itinerante</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="emisorItinerante" value="SI"> Sí</label>
                                    <label><input type="radio" name="emisorItinerante" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique el Establecimiento del Emisor donde entregue el bien o preste el servicio</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="establecimientoEmisor" value="SI"> Sí</label>
                                    <label><input type="radio" name="establecimientoEmisor" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Consigne la dirección donde entregue el bien o preste el servicio</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="direccionEntrega" value="SI"> Sí</label>
                                    <label><input type="radio" name="direccionEntrega" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Factura se emite por venta de combustible y/o mantenimiento de un vehículo</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="ventaCombustible" value="SI"> Sí</label>
                                    <label><input type="radio" name="ventaCombustible" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique el Tipo de Moneda de la Factura</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <select id="tipoMoneda" class="campo-select-config">
                                        <option value="PEN" selected>SOLES</option>
                                        <option value="USD">DÓLARES AMERICANOS</option>
                                        <option value="EUR">EUROS</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Factura tiene Descuentos o Deduce Anticipos</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="tieneDescuentos" value="SI"> Sí</label>
                                    <label><input type="radio" name="tieneDescuentos" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Factura tiene ISC</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="tieneISC" value="SI"> Sí</label>
                                    <label><input type="radio" name="tieneISC" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Factura tiene Operaciones Gratuitas</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="opGratuitas" value="SI"> Sí</label>
                                    <label><input type="radio" name="opGratuitas" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Factura tiene Cargos u Otros Tributos que no forman parte de la base imponible del IGV</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="otrosCargos" value="SI"> Sí</label>
                                    <label><input type="radio" name="otrosCargos" value="NO" checked> No</label>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="botones-paso">
                        <button class="btn-accion primario" onclick="continuarPaso2()"><i
                                class="fas fa-arrow-right"></i> Continuar</button>
                        <button class="btn-accion" onclick="cancelarEmision()"><i class="fas fa-times"></i>
                            Cancelar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 2: DATOS DE LA FACTURA ========== -->
            <div id="paso2DatosFactura" class="paso-contenido" style="display:none;">
                <div class="tabla-configuracion">
                    <!-- CABECERA: Datos cliente + Fechas -->
                    <div class="paso2-cabecera">
                        <div class="cabecera-izq">
                            <div class="fila-dato">
                                <label>Número de documento</label>
                                <span class="separador">:</span>
                                <input type="text" id="mostrarNumDoc" class="input-dato" readonly>
                            </div>
                            <div class="fila-dato">
                                <label>Razón Social</label>
                                <span class="separador">:</span>
                                <input type="text" id="mostrarRazonSocial" class="input-dato largo" readonly>
                            </div>
                            <div class="fila-dato">
                                <label>Establecimiento Emisor</label>
                                <span class="separador">:</span>
                                <input type="text" id="mostrarEstablecimiento" class="input-dato largo" readonly>
                                <button class="btn-registrar" onclick="abrirRegistroCliente()">Registrar</button>
                            </div>
                            <div class="fila-dato">
                                <label>Tipo Moneda</label>
                                <span class="separador">:</span>
                                <input type="text" id="mostrarTipoMoneda" class="input-dato" value="SOLES" readonly>
                            </div>
                        </div>
                        <div class="cabecera-der">
                            <div class="fila-fecha">
                                <label>Fecha de Emisión :</label>
                                <input type="date" id="fechaEmision" class="input-fecha">
                            </div>
                        </div>
                    </div>

                    <!-- Sección de Items -->
                    <div class="paso2-items">
                        <div class="items-titulo">
                            <div class="items-botones">
                                <button class="btn-item-sunat" onclick="abrirModalItem()"><i class="fas fa-plus-circle"></i> Adicionar</button>
                                <button class="btn-item-sunat" onclick="editarItem()" id="btnEditarItem" disabled><i class="fas fa-edit"></i> Editar</button>
                                <button class="btn-item-sunat" onclick="eliminarItem()" id="btnEliminarItem" disabled><i class="fas fa-minus-circle"></i> Eliminar</button>
                            </div>
                        </div>
                        <div class="tabla-items-wrapper">
                            <table class="tabla-items-sunat" id="tablaItems">
                                <thead>
                                    <tr>
                                        <th style="width:30px;">-</th>
                                        <th style="width:30px;">-</th>
                                        <th>Bien/Servicio</th>
                                        <th>Gravado/Exonerado/<br>Inafecto</th>
                                        <th>Unidad Medida</th>
                                        <th>Cantidad</th>
                                        <th>Código</th>
                                        <th>Descripción</th>
                                        <th>Valor Unitario(*)</th>
                                        <th>Descuento(*)</th>
                                        <th>IGV</th>
                                        <th>ISC</th>
                                        <th>Importe de Venta(**)</th>
                                        <th>ICBPER</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyItems"></tbody>
                            </table>
                        </div>
                    </div>

                    <!-- TOTALES DEBAJO DE LA TABLA (a la derecha) -->
                    <div class="paso2-totales-arriba">
                        <div class="totales-caja-arriba">
                            <div class="fila-monto"><label>Sub Total Ventas :</label><input type="text"
                                    id="subTotalVentas" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Anticipos :</label><input type="text"
                                    id="totalAnticipos" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Descuentos :</label><input type="text"
                                    id="totalDescuentos" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Valor de Venta :</label><input type="text"
                                    id="valorVenta" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>ISC :</label><input type="text" id="totalISC"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>IGV :</label><input type="text" id="totalIGV"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>ICBPER :</label><input type="text" id="totalICBPER"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Otros Cargos :</label><input type="text"
                                    id="totalOtrosCargos" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Otros Tributos :</label><input type="text"
                                    id="totalOtrosTributos" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Monto de Redondeo :</label><input type="text"
                                    id="montoRedondeo" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto destacado"><label>Importe Total :</label><input type="text"
                                    id="importeTotal" class="input-monto total" value="S/ 0.00" readonly></div>
                        </div>
                    </div>

                    <!-- SECCIÓN INFERIOR: Botones -->
                    <div class="paso2-inferior">
                        <div class="paso2-inf-izq">
                            <div class="notas-factura">
                                <p>(*) Sin impuestos.</p>
                                <p>(**) Incluye impuestos, de ser Op. Gravada.</p>
                            </div>
                            <div class="botones-paso2">
                                <button class="btn-paso2" onclick="retrocederPaso1()"><i
                                        class="fas fa-chevron-left"></i> Retroceder</button>
                                <button class="btn-paso2" onclick="continuarPaso3()"><i
                                        class="fas fa-chevron-right"></i> Continuar</button>
                                <button class="btn-paso2 cancelar" onclick="cancelarEmision()"><i
                                        class="fas fa-times"></i> Cancelar</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 3: INFORMACIÓN ADICIONAL ========== -->
            <div id="paso3Observaciones" class="paso-contenido" style="display:none;">
                <div class="tabla-configuracion">
                    <div class="info-adicional-titulo">INFORMACIÓN ADICIONAL</div>
                    <div class="nota-panel-paso3">
                        <p>En esta pantalla podrá consignar:</p>
                        <ul>
                            <li>Algún comentario u observación a la factura que está emitiendo.</li>
                            <li>Documentos relacionados a la factura.</li>
                            <li>Información relacionada a la factura.</li>
                            <li>Información que sustenta el traslado de bienes.</li>
                            <li>Placa del vehículo automotor, tratándose de venta de combustible y/o mantenimiento del mismo.</li>
                        </ul>
                    </div>
                    <table class="tabla-preguntas">
                        <tbody>
                            <tr>
                                <td class="pregunta-label">Consigne las observaciones de la Factura</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <input type="text" id="observaciones" class="campo-input-config largo"
                                        maxlength="500" placeholder="">
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Consigne los Documentos Relacionados de la Factura</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <button class="btn-docs" onclick="abrirDocumentosRelacionados()">Documentos
                                        Relacionados</button>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Consigne Información Relacionada a la Factura</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <button class="btn-docs" onclick="abrirInfoRelacionada()">Información
                                        Relacionada</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="botones-paso-info">
                        <button class="btn-paso-circular" onclick="retrocederPaso2()"><i class="fas fa-arrow-left"></i> Retroceder</button>
                        <button class="btn-paso-circular" onclick="continuarPaso4()"><i class="fas fa-arrow-right"></i> Continuar</button>
                        <button class="btn-paso-cancelar" onclick="cancelarEmision()"><i class="fas fa-times"></i> Cancelar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 4: PRELIMINAR FACTURA ========== -->
            <div id="paso4Resumen" class="paso-contenido" style="display:none;">
                <div class="preliminar-container">
                    <div class="preliminar-titulo">PRELIMINAR DE FACTURA ELECTRÓNICA</div>

                    <!-- Cabecera con datos emisor -->
                    <div class="preliminar-cabecera">
                        <div class="emisor-info">
                            <div class="emisor-nombre" id="prelEmisorNombre">EMPRESA DEMO S.A.C.</div>
                            <div class="emisor-razon" id="prelEmisorRazon">ORTIZ BERNAL EDWARD JOSE</div>
                            <div class="emisor-direccion" id="prelEmisorDireccion">AV. VENEZUELA URB. CIUDAD DEL PESCADOR MZA. F 4 LOTE. 6</div>
                            <div class="emisor-ubigeo" id="prelEmisorUbigeo">BELLAVISTA - PROV. CONST. DEL CALLAO - PROV. CONST. DEL CALLAO</div>
                        </div>
                        <div class="factura-recuadro">
                            <div class="recuadro-titulo">FACTURA<br>ELECTRÓNICA</div>
                            <div class="recuadro-ruc" id="prelRUC">RUC: 20000000001</div>
                        </div>
                    </div>

                    <!-- Datos del comprobante -->
                    <div class="preliminar-datos">
                        <div class="dato-fila">
                            <span class="dato-label">Fecha de<br>Emisión</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelFechaEmision"></span>
                            <span class="dato-label-right">Forma de pago :</span>
                            <span class="dato-valor" id="prelFormaPago">Contado</span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Señor(es)</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor dato-cliente" id="prelCliente"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">RUC</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelDocumento"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Dirección del<br>Cliente</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelDireccionCliente"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Establecimiento<br>del Emisor</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelEstablecimiento"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Tipo de<br>Moneda</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelMoneda">SOLES</span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Observación</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelObservacion"></span>
                        </div>
                    </div>

                    <!-- Tabla de items -->
                    <div class="preliminar-tabla-container">
                        <table class="preliminar-tabla" id="tablaResumen">
                            <thead>
                                <tr>
                                    <th>Cantidad</th>
                                    <th>Unidad Medida</th>
                                    <th>Descripción</th>
                                    <th>Valor Unitario(*)</th>
                                    <th>Descuento(*)</th>
                                    <th>Importe de Venta(**)</th>
                                    <th>ICBPER</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyResumen"></tbody>
                        </table>
                    </div>

                    <!-- Sección inferior con valor operaciones gratuitas y totales -->
                    <div class="preliminar-inferior-factura">
                        <div class="preliminar-gratuitas">
                            <div class="gratuitas-fila">
                                <span>Valor de Venta de Operaciones Gratuitas :</span>
                                <input type="text" id="resOpGratuitas" class="input-gratuitas" value="S/ 0.00" readonly>
                            </div>
                            <div class="notas-preliminar">
                                <p>(*) Sin impuestos.</p>
                                <p>(**) Incluye impuestos, de ser Op. Gravada.</p>
                            </div>
                        </div>
                        <div class="preliminar-totales-derecha">
                            <div class="total-fila"><span>Sub Total Ventas :</span><span id="resSubTotal">S/ 0.00</span></div>
                            <div class="total-fila"><span>Anticipos :</span><span id="resAnticipos">S/ 0.00</span></div>
                            <div class="total-fila"><span>Descuentos :</span><span id="resDescuentos">S/ 0.00</span></div>
                            <div class="total-fila"><span>Valor Venta :</span><span id="resValorVenta">S/ 0.00</span></div>
                            <div class="total-fila"><span>ISC :</span><span id="resISC">S/ 0.00</span></div>
                            <div class="total-fila"><span>IGV :</span><span id="resIGV">S/ 0.00</span></div>
                            <div class="total-fila"><span>ICBPER :</span><span id="resICBPER">S/ 0.00</span></div>
                            <div class="total-fila"><span>Otros Cargos :</span><span id="resOtrosCargos">S/ 0.00</span></div>
                            <div class="total-fila"><span>Otros Tributos :</span><span id="resOtrosTributos">S/ 0.00</span></div>
                            <div class="total-fila"><span>Monto de redondeo :</span><span id="resRedondeo">S/ 0.00</span></div>
                            <div class="total-fila total-destacado"><span>Importe Total :</span><span id="resImporteTotal">S/ 0.00</span></div>
                        </div>
                    </div>

                    <!-- Monto en letras -->
                    <div class="preliminar-letras">
                        <strong>SON:</strong> <span id="montoEnLetras">CERO Y 00/100 SOLES</span>
                    </div>

                    <!-- Botones -->
                    <div class="preliminar-botones">
                        <button class="btn-preliminar" onclick="retrocederPaso3()"><i class="fas fa-undo"></i>
                            Retroceder</button>
                        <button class="btn-preliminar btn-emitir" onclick="emitirFactura()"><i
                                class="fas fa-file-invoice"></i> Emitir</button>
                        <button class="btn-preliminar btn-cerrar" onclick="cancelarEmision()"><i
                                class="fas fa-times"></i> Cerrar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 5: FACTURA EMITIDA ========== -->
            <div id="paso5Emitida" class="paso-contenido" style="display:none;">
                <div class="preliminar-container">
                    <!-- Cabecera con datos emisor -->
                    <div class="preliminar-cabecera">
                        <div class="emisor-info">
                            <div class="emisor-nombre" id="emitidaEmisorNombre">EMPRESA DEMO S.A.C.</div>
                            <div class="emisor-razon" id="emitidaEmisorRazon">ORTIZ BERNAL EDWARD JOSE</div>
                            <div class="emisor-direccion" id="emitidaEmisorDireccion">AV. VENEZUELA URB. CIUDAD DEL PESCADOR MZA. F 4 LOTE. 6</div>
                            <div class="emisor-ubigeo" id="emitidaEmisorUbigeo">BELLAVISTA - PROV. CONST. DEL CALLAO - PROV. CONST. DEL CALLAO</div>
                        </div>
                        <div class="factura-recuadro">
                            <div class="recuadro-titulo">FACTURA<br>ELECTRÓNICA</div>
                            <div class="recuadro-ruc" id="emitidaRUC">RUC: 20000000001</div>
                            <div class="recuadro-serie" id="serieNumero">E001-1</div>
                        </div>
                    </div>

                    <!-- Datos del comprobante -->
                    <div class="preliminar-datos">
                        <div class="dato-fila">
                            <span class="dato-label">Fecha de<br>Emisión</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="fechaEmisionFinal"></span>
                            <span class="dato-label-right">Forma de pago :</span>
                            <span class="dato-valor" id="emitidaFormaPago">Contado</span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Señor(es)</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor dato-cliente" id="emitidaCliente"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">RUC</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="emitidaDocumento"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Dirección del<br>Cliente</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="emitidaDireccionCliente"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Establecimiento<br>del Emisor</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="emitidaEstablecimiento"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Tipo de<br>Moneda</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="emitidaMoneda">SOLES</span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Observación</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="emitidaObservacion"></span>
                        </div>
                    </div>

                    <!-- Tabla de items -->
                    <div class="preliminar-tabla-container">
                        <table class="preliminar-tabla" id="tablaEmitida">
                            <thead>
                                <tr>
                                    <th>Cantidad</th>
                                    <th>Unidad Medida</th>
                                    <th>Descripción</th>
                                    <th>Valor Unitario(*)</th>
                                    <th>Descuento(*)</th>
                                    <th>Importe de Venta(**)</th>
                                    <th>ICBPER</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyEmitida"></tbody>
                        </table>
                    </div>

                    <!-- Sección inferior con valor operaciones gratuitas y totales -->
                    <div class="preliminar-inferior-factura">
                        <div class="preliminar-gratuitas">
                            <div class="gratuitas-fila">
                                <span>Valor de Venta de Operaciones<br>Gratuitas :</span>
                                <input type="text" id="emitidaOpGratuitas" class="input-gratuitas" value="S/ 0.00" readonly>
                            </div>
                            <div class="notas-preliminar">
                                <p>(*) Sin impuestos.</p>
                                <p>(**) Incluye impuestos, de ser Op. Gravada.</p>
                            </div>
                            <div class="monto-letras-emitida">
                                <strong>SON:</strong> <span id="emitidaMontoLetras">CERO Y 00/100 SOLES</span>
                            </div>
                            <div class="enviar-correo-emitida">
                                <label>e-mail:</label>
                                <input type="email" id="emailEnvio" placeholder="">
                                <button class="btn-enviar-email" onclick="enviarCorreo()"><i
                                        class="fas fa-envelope"></i> Enviar correo</button>
                            </div>
                        </div>
                        <div class="preliminar-totales-derecha">
                            <div class="total-fila"><span>Sub Total Ventas :</span><span id="emitidaSubTotal">S/ 0.00</span></div>
                            <div class="total-fila"><span>Anticipos :</span><span id="emitidaAnticipos">S/ 0.00</span></div>
                            <div class="total-fila"><span>Descuentos :</span><span id="emitidaDescuentos">S/ 0.00</span></div>
                            <div class="total-fila"><span>Valor Venta :</span><span id="emitidaValorVenta">S/ 0.00</span></div>
                            <div class="total-fila"><span>ISC :</span><span id="emitidaISC">S/ 0.00</span></div>
                            <div class="total-fila"><span>IGV :</span><span id="emitidaIGV">S/ 0.00</span></div>
                            <div class="total-fila"><span>ICBPER :</span><span id="emitidaICBPER">S/ 0.00</span></div>
                            <div class="total-fila"><span>Otros Cargos :</span><span id="emitidaOtrosCargos">S/ 0.00</span></div>
                            <div class="total-fila"><span>Otros Tributos :</span><span id="emitidaOtrosTributos">S/ 0.00</span></div>
                            <div class="total-fila"><span>Monto de redondeo :</span><span id="emitidaRedondeo">S/ 0.00</span></div>
                            <div class="total-fila total-destacado"><span>Importe Total :</span><span id="importeTotalFinal">S/ 0.00</span></div>
                        </div>
                    </div>

                    <!-- Mensaje de validación SUNAT -->
                    <div class="footer-validacion-factura">
                        Esta es una representación impresa de la factura electrónica, generada en el Sistema de SUNAT. Puede verificarla utilizando su clave SOL.
                    </div>

                    <!-- Botones de acción -->
                    <div class="emitida-botones">
                        <button class="btn-emitida btn-pdf" onclick="descargarPDF()"><i class="fas fa-file-pdf"></i>
                            Descargar PDF</button>
                        <button class="btn-emitida btn-xml" onclick="descargarXML()"><i class="fas fa-file-code"></i>
                            Descargar XML</button>
                        <button class="btn-emitida btn-imprimir" onclick="imprimirFactura()"><i class="fas fa-print"></i>
                            Imprimir</button>
                        <button class="btn-emitida btn-cerrar-final" onclick="cerrarYNueva()"><i
                                class="fas fa-times"></i> Cerrar</button>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- ========== MODAL: NUEVO ITEM (Estilo SUNAT) ========== -->
    <div id="modalItem" class="modal-overlay" style="display:none;">
        <div class="modal-item-sunat">
            <div class="modal-header-sunat">
                <span>Nuevo Item</span>
                <button class="btn-cerrar-modal-sunat" onclick="cerrarModalItem()">&times;</button>
            </div>
            <div class="modal-body-sunat">
                <!-- Bien / Servicio -->
                <div class="campo-sunat">
                    <div class="radio-grupo-sunat">
                        <label><input type="radio" name="tipoBienServicio" value="BIEN" checked> Bien</label>
                        <label><input type="radio" name="tipoBienServicio" value="SERVICIO"> Servicio</label>
                    </div>
                </div>

                <!-- Cantidad -->
                <div class="campo-sunat">
                    <label>Cantidad</label>
                    <span class="dos-puntos">:</span>
                    <input type="number" id="itemCantidad" class="input-sunat" value="1" min="1" step="1">
                </div>

                <!-- Unidad de Medida -->
                <div class="campo-sunat">
                    <label>Unidad de Medida</label>
                    <span class="dos-puntos">:</span>
                    <select id="itemUnidadMedida" class="select-sunat">
                        <option value="4A">BOBINAS</option>
                        <option value="BJ">BALDE</option>
                        <option value="BLL">BARRILES</option>
                        <option value="BG">BOLSA</option>
                        <option value="BO">BOTELLAS</option>
                        <option value="BX">CAJA</option>
                        <option value="AV">CAPSULA</option>
                        <option value="RL">CARRETE</option>
                        <option value="CT">CARTONES</option>
                        <option value="CMK">CENTIMETRO CUADRADO</option>
                        <option value="CMQ">CENTIMETRO CUBICO</option>
                        <option value="CMT">CENTIMETRO LINEAL</option>
                        <option value="CEN">CIENTO DE UNIDADES</option>
                        <option value="CY">CILINDRO</option>
                        <option value="CJ">CONOS</option>
                        <option value="QD">CUARTO DE DOCENA</option>
                        <option value="DZN">DOCENA</option>
                        <option value="DZP">DOCENA POR 10**6</option>
                        <option value="CH">ENVASE</option>
                        <option value="BE">FARDO</option>
                        <option value="JR">FRASCO</option>
                        <option value="GLI">GALON INGLES (4,545956L)</option>
                        <option value="GRM">GRAMO</option>
                        <option value="GRO">GRUESA</option>
                        <option value="LTN">TONELADA LARGA</option>
                        <option value="HLT">HECTOLITRO</option>
                        <option value="LEF">HOJA</option>
                        <option value="HUR">HORA</option>
                        <option value="JG">JARRA</option>
                        <option value="SET">JUEGO</option>
                        <option value="KGM">KILOGRAMO</option>
                        <option value="KTM">KILOMETRO</option>
                        <option value="KWH">KILOVATIO HORA</option>
                        <option value="KT">KIT</option>
                        <option value="CA">LATAS</option>
                        <option value="LBR">LIBRAS</option>
                        <option value="LTR">LITRO</option>
                        <option value="HT">MEDIA HORA</option>
                        <option value="HD">MEDIA DOCENA</option>
                        <option value="MWH">MEGAWATT HORA</option>
                        <option value="M">METRO</option>
                        <option value="MTK">METRO CUADRADO</option>
                        <option value="MTQ">METRO CUBICO</option>
                        <option value="MGM">MILIGRAMO</option>
                        <option value="MLT">MILILITRO</option>
                        <option value="MMT">MILIMETRO</option>
                        <option value="MMK">MILIMETRO CUADRADO</option>
                        <option value="MMQ">MILIMETRO CUBICO</option>
                        <option value="MLL">MILLARES</option>
                        <option value="UM">MILLON DE UNIDADES</option>
                        <option value="ONZ">ONZAS</option>
                        <option value="PF">PALETAS</option>
                        <option value="PK">PAQUETE</option>
                        <option value="PR">PAR</option>
                        <option value="FOT">PIES</option>
                        <option value="FTK">PIES CUADRADOS</option>
                        <option value="FTQ">PIES CUBICOS</option>
                        <option value="C62">PIEZAS</option>
                        <option value="PG">PLACAS</option>
                        <option value="ST">PLIEGO</option>
                        <option value="INH">PULGADAS</option>
                        <option value="RM">RESMA</option>
                        <option value="SA">SACO</option>
                        <option value="SEC">SEGUNDO</option>
                        <option value="U2">TABLETA O BLISTER</option>
                        <option value="DR">TAMBOR</option>
                        <option value="STN">TONELADA CORTA</option>
                        <option value="TNE">TONELADAS</option>
                        <option value="BT">TORNILLO</option>
                        <option value="TU">TUBOS</option>
                        <option value="NIU" selected>UNIDAD (BIENES)</option>
                        <option value="ZZ">UNIDAD (SERVICIOS)</option>
                        <option value="GLL">US GALLON (3,7843L)</option>
                        <option value="RD">VARILLA</option>
                        <option value="YRD">YARDA</option>
                        <option value="YDK">YARDA CUADRADA</option>
                    </select>
                </div>

                <!-- Código -->
                <div class="campo-sunat">
                    <label>Código</label>
                    <span class="dos-puntos">:</span>
                    <input type="text" id="itemCodigo" class="input-sunat" maxlength="30">
                </div>

                <!-- Descripción (TEXTAREA) -->
                <div class="campo-sunat campo-descripcion">
                    <label>Descripción</label>
                    <span class="dos-puntos">:</span>
                    <textarea id="itemDescripcion" class="textarea-sunat" maxlength="500" rows="2"></textarea>
                </div>

                <!-- Impuesto Bolsas Plásticas -->
                <div class="campo-sunat">
                    <label>Impuesto Bolsas<br>Plásticas</label>
                    <span class="dos-puntos">:</span>
                    <div class="radio-grupo-sunat">
                        <label><input type="radio" name="impBolsas" value="SI"> SI</label>
                        <label><input type="radio" name="impBolsas" value="NO" checked> NO</label>
                    </div>
                </div>

                <!-- Valor Unitario -->
                <div class="campo-sunat">
                    <label>Valor Unitario</label>
                    <span class="dos-puntos">:</span>
                    <input type="number" id="itemValorUnitario" class="input-sunat input-monto-sunat" value="0.00"
                        min="0" step="0.01">
                </div>

                <!-- Descuento -->
                <div class="campo-sunat">
                    <label>Descuento</label>
                    <span class="dos-puntos">:</span>
                    <input type="text" id="itemDescuento" class="input-sunat input-readonly" value="S/ 0.00" readonly>
                </div>

                <!-- ISC -->
                <div class="campo-sunat" id="campoISC">
                    <label>ISC</label>
                    <span class="dos-puntos">:</span>
                    <select id="itemTipoISC" class="select-sunat select-pequeno">
                        <option value="">-</option>
                        <option value="01">Sistema al Valor</option>
                        <option value="02">Sistema Específico</option>
                    </select>
                    <input type="number" id="itemPorcentajeISC" class="input-sunat input-porcentaje" value="0" min="0"
                        step="0.01">
                    <span class="texto-porcentaje">%</span>
                    <input type="text" id="itemMontoISC" class="input-sunat input-readonly input-monto-resultado"
                        value="S/ 0.00" readonly>
                </div>

                <!-- IGV -->
                <div class="campo-sunat">
                    <label>IGV</label>
                    <span class="dos-puntos">:</span>
                    <div class="radio-grupo-sunat">
                        <label><input type="radio" name="itemIGVPorcentaje" value="18" checked> 18 %</label>
                        <label><input type="radio" name="itemIGVPorcentaje" value="10"> 10 %</label>
                    </div>
                </div>

                <div class="campo-sunat">
                    <label></label>
                    <span class="dos-puntos"></span>
                    <div class="radio-grupo-sunat">
                        <label><input type="radio" name="itemTipoIGV" value="GRAVADO" checked> Gravado</label>
                        <label><input type="radio" name="itemTipoIGV" value="EXONERADO"> Exonerado</label>
                        <label><input type="radio" name="itemTipoIGV" value="INAFECTO"> Inafecto</label>
                    </div>
                </div>

                <div class="campo-sunat">
                    <label></label>
                    <span class="dos-puntos"></span>
                    <input type="text" id="itemMontoIGV" class="input-sunat input-readonly input-monto-resultado"
                        value="S/ 0.00" readonly>
                </div>

                <!-- ICBPER -->
                <div class="campo-sunat">
                    <label>ICBPER</label>
                    <span class="dos-puntos">:</span>
                    <input type="text" class="input-sunat input-readonly input-pequeno" value="S/ 0.00" readonly>
                    <select id="itemICBPER" class="select-sunat select-pequeno">
                        <option value="">-</option>
                        <option value="0.50">S/ 0.50 por bolsa</option>
                    </select>
                    <input type="text" id="itemMontoICBPER" class="input-sunat input-readonly input-monto-resultado"
                        value="S/ 0.00" readonly>
                </div>

                <!-- Impuesto ICBPER -->
                <div class="campo-sunat">
                    <label>Impuesto ICBPER</label>
                    <span class="dos-puntos">:</span>
                    <input type="text" id="itemImpuestoICBPER" class="input-sunat input-readonly" value="S/ 0.00"
                        readonly>
                </div>

                <!-- Importe Total del Item -->
                <div class="campo-sunat ">
                    <label>Importe Total del<br>Item</label>
                    <span class="dos-puntos">:</span>
                    <input type="text" id="itemImporteTotal" class="input-sunat input-readonly input-total"
                        value="S/ 0.00" readonly>
                </div>
            </div>
            <div class="modal-footer-sunat">
                <button class="btn-sunat btn-aceptar" onclick="agregarItem()"><i class="fas fa-check"></i>
                    Aceptar</button>
                <button class="btn-sunat btn-cancelar" onclick="cerrarModalItem()"><i class="fas fa-times"></i>
                    Cancelar</button>
            </div>
        </div>
    </div>

    <!-- ========== MODAL: CONFIRMAR ========== -->
    <div id="modalConfirmar" class="modal-overlay" style="display:none;">
        <div class="modal-confirmar">
            <div class="modal-header-confirmar"><span>Confirmar</span><button class="btn-cerrar-modal"
                    onclick="cerrarModalConfirmar()">&times;</button></div>
            <div class="modal-body-confirmar">
                <div class="icono-pregunta"><i class="fas fa-question-circle"></i></div>
                <p>¿Está Ud. seguro de emitir una Factura Electrónica?</p>
            </div>
            <div class="modal-footer-confirmar"><button class="btn-modal"
                    onclick="confirmarEmision()">Aceptar</button><button class="btn-modal"
                    onclick="cerrarModalConfirmar()">Cancelar</button></div>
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

    <script src="js/factura-electronica.js?v=<?php echo time(); ?>"></script>

</body>

</html>