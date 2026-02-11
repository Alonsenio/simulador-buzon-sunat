<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boleta de Venta Electrónica - SUNAT</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/boleta-venta.css?v=<?php echo time(); ?>">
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
        <aside class="sidebar" id="sidebarBoleta">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i><span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>
            <div class="menu-title">COMPROBANTES DE PAGO</div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBV(this)"><i
                    class="fas fa-caret-right"></i><span>Comprobantes de Pago</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBV(this)"><i
                    class="fas fa-caret-right"></i><span>Comprobantes de Pago Físico</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBV(this)"><i
                    class="fas fa-caret-right"></i><span>Certificado Digital Tributario - CDT</span></div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuBV(this)"><i
                    class="fas fa-caret-right"></i><span>Otros Sistemas de Emisión Electrónica</span></div>
            <div class="menu-subtitle" onclick="toggleSubmenuBV(this)"><i class="fas fa-caret-down"></i><span>SEE -
                    SOL</span></div>
            <div class="submenu-items" style="display:block;">
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuBV(this)"><i
                        class="fas fa-caret-right"></i><span>Recibo por Honorarios Electrónicos</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="recibo-honorarios.php" class="menu-item">Emitir Recibo</a>
                    <a href="#" class="menu-item">Consultar Recibos</a>
                </div>
                <div class="menu-subtitle-inner collapsed" onclick="toggleSubmenuBV(this)"><i
                        class="fas fa-caret-right"></i><span>Factura Electrónica</span></div>
                <div class="submenu-items-inner" style="display:none;">
                    <a href="factura-electronica.php" class="menu-item">Emitir Factura</a>
                    <a href="nota-credito-factura.php" class="menu-item">Emitir Nota de Crédito</a>
                    <a href="nota-debito-factura.php" class="menu-item">Emitir Nota de Débito</a>
                    <a href="consultas-factura.php" class="menu-item">Consultar Factura y Nota</a>
                </div>
                <div class="menu-subtitle-inner" onclick="toggleSubmenuBV(this)"><i
                        class="fas fa-caret-down"></i><span>Boleta de Venta Electrónica</span></div>
                <div class="submenu-items-inner" style="display:block;">
                    <a href="boleta-venta.php" class="menu-item active">Emitir Boleta de Venta <i
                            class="fas fa-chevron-right"></i></a>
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
                                <td class="pregunta-label">Indique si es una Boleta de Venta de Exportación</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="esExportacion" value="SI"> Sí</label>
                                    <label><input type="radio" name="esExportacion" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Seleccione el Tipo de documento y número de documento del
                                    Cliente, Adquirente o Usuario, de la Boleta de Venta</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <select id="tipoDocCliente" class="campo-select-config"
                                        onchange="cambiarTipoDocumento()">
                                        <option value="">- Seleccione -</option>
                                        <option value="0">SIN DOCUMENTO</option>
                                        <option value="1">DOC. NACIONAL DE IDENTIDAD</option>
                                        <option value="4">CARNÉ DE EXTRANJERÍA</option>
                                        <option value="6" selected>REG. ÚNICO DE CONTRIBUYENTES</option>
                                        <option value="7">PASAPORTE</option>
                                        <option value="A">CÉDULA DIPLOMÁTICA</option>
                                        <option value="B">DOC.IDENT.PAIS.RESIDENCIA-NO.D</option>
                                        <option value="C">TAX IDENTIFICATION NUMBER</option>
                                        <option value="D">IDENTIFICATION NUMBER</option>
                                        <option value="E">PERMISO TEMP.PERMANENCIA - PT</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Consigne el Número del Documento del Cliente</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <input type="text" id="numDocCliente" class="campo-input-config" maxlength="11"
                                        placeholder="Ingrese RUC o DNI">
                                    <button class="btn-buscar-doc" onclick="buscarCliente()"><i
                                            class="fas fa-search"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Consigne Apellidos y Nombres del Cliente, o Denominación o
                                    Razón Social cuando corresponda</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <input type="text" id="nombreCliente" class="campo-input-config largo"
                                        placeholder="Nombre o Razón Social">
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Boleta de Venta se emite por un Pago Anticipado
                                </td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="pagoAnticipado" value="SI"> Sí</label>
                                    <label><input type="radio" name="pagoAnticipado" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si consignará el establecimiento del emisor o
                                    Identifique si la venta es por Emisor Itinerante</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="establecimiento" value="SI"> Sí</label>
                                    <label><input type="radio" name="establecimiento" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si consignará la dirección donde entregue el bien o
                                    preste el servicio</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="direccionEntrega" value="SI"> Sí</label>
                                    <label><input type="radio" name="direccionEntrega" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique el Tipo de Moneda de la Boleta de Venta</td>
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
                                <td class="pregunta-label">Indique si la Boleta de Venta tiene Descuentos o Deduce
                                    Anticipos</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="tieneDescuentos" value="SI"> Sí</label>
                                    <label><input type="radio" name="tieneDescuentos" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Boleta de Venta tiene ISC</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="tieneISC" value="SI"> Sí</label>
                                    <label><input type="radio" name="tieneISC" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Boleta de Venta tiene Operaciones Gratuitas
                                </td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <label><input type="radio" name="opGratuitas" value="SI"> Sí</label>
                                    <label><input type="radio" name="opGratuitas" value="NO" checked> No</label>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Indique si la Boleta de Venta tiene Cargos u Otros Tributos
                                    que no forman parte de la base imponible del IGV</td>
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

            <!-- ========== PASO 2: DATOS DE LA BOLETA ========== -->
            <div id="paso2DatosBoleta" class="paso-contenido" style="display:none;">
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
                                <label>Nombre del Cliente</label>
                                <span class="separador">:</span>
                                <input type="text" id="mostrarNombreCliente" class="input-dato largo" readonly>
                            </div>
                            <div class="fila-dato">
                                <label>Dirección del Cliente</label>
                                <span class="separador">:</span>
                                <input type="text" id="mostrarDireccionCliente" class="input-dato largo" readonly>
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
                                <label>Fecha de Vencimiento :</label>
                                <input type="date" id="fechaVencimiento" class="input-fecha">
                            </div>
                            <div class="fila-fecha">
                                <label>Fecha de Emisión :</label>
                                <input type="date" id="fechaEmision" class="input-fecha">
                            </div>
                        </div>
                    </div>

                    <!-- TABLA DE ITEMS -->
                    <div class="paso2-items">
                        <div class="items-titulo">

                            <div class="items-botones">
                                <button class="btn-item-sunat" onclick="abrirModalItem()"><i
                                        class="fas fa-plus-circle"></i> Adicionar</button>
                                <button class="btn-item-sunat" onclick="editarItem()" id="btnEditarItem" disabled><i
                                        class="fas fa-edit"></i> Editar</button>
                                <button class="btn-item-sunat" onclick="eliminarItem()" id="btnEliminarItem" disabled><i
                                        class="fas fa-minus-circle"></i> Eliminar</button>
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
                            <div class="fila-monto"><label>Otros Cargos :</label><input type="text"
                                    id="totalOtrosCargos" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Otros Tributos :</label><input type="text"
                                    id="totalOtrosTributos" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>ICBPER :</label><input type="text" id="totalICBPER"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto destacado"><label>Importe Total :</label><input type="text"
                                    id="importeTotal" class="input-monto total" value="S/ 0.00" readonly></div>
                        </div>
                    </div>

                    <!-- SECCIÓN INFERIOR: space-between -->
                    <div class="paso2-inferior">
                        <!-- Izquierda: Notas y Botones -->
                        <div class="paso2-inf-izq">
                            <div class="notas-boleta">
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
                        <!-- Derecha: Desglose de operaciones -->
                        <div class="paso2-inf-der">
                            <div class="fila-monto"><label>Op. Gravada :</label><input type="text" id="opGravada"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Op. Exonerada :</label><input type="text" id="opExonerada"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Op. Inafecta :</label><input type="text" id="opInafecta"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>ISC :</label><input type="text" id="totalISC"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>IGV :</label><input type="text" id="totalIGV"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>ICBPER :</label><input type="text" id="totalICBPER2"
                                    class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Otros Cargos :</label><input type="text"
                                    id="totalOtrosCargos2" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Otros Tributos :</label><input type="text"
                                    id="totalOtrosTributos2" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto"><label>Monto de Redondeo :</label><input type="text"
                                    id="montoRedondeo" class="input-monto" value="S/ 0.00" readonly></div>
                            <div class="fila-monto destacado"><label>Importe Total :</label><input type="text"
                                    id="importeTotal2" class="input-monto total" value="S/ 0.00" readonly></div>
                        </div>
                    </div>
                </div>
            </div>


            <!-- ========== PASO 3: OBSERVACIONES ========== -->
            <div id="paso3Observaciones" class="paso-contenido" style="display:none;">
                <div class="tabla-configuracion">
                    <div class="nota-panel-paso3">
                        <p>Esta pantalla es opcional, y sirve para consignar:</p>
                        <ul>
                            <li>Algún comentario u observación a la Boleta de Venta que está emitiendo.</li>
                            <li>Un documento relacionado a la Boleta de Venta.</li>
                            <li>Información relacionada a la Boleta de Venta - Sector Público.</li>
                        </ul>
                    </div>
                    <table class="tabla-preguntas">
                        <tbody>
                            <tr>
                                <td class="pregunta-label">Consigne las observaciones de la Boleta de Venta</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <input type="text" id="observaciones" class="campo-input-config largo"
                                        maxlength="500" placeholder="Observaciones (opcional)">
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Consigne los Documentos Relacionados de la Boleta de Venta
                                </td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <button class="btn-docs" onclick="abrirDocumentosRelacionados()">Documentos
                                        Relacionados</button>
                                </td>
                            </tr>
                            <tr>
                                <td class="pregunta-label">Consigne Información Relacionada a la Boleta de Venta</td>
                                <td class="pregunta-separador">:</td>
                                <td class="pregunta-respuesta">
                                    <button class="btn-docs" onclick="abrirInfoRelacionada()">Información
                                        Relacionada</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="botones-paso">
                        <button class="btn-accion" onclick="retrocederPaso2()"><i class="fas fa-arrow-left"></i>
                            Retroceder</button>
                        <button class="btn-accion primario" onclick="continuarPaso4()"><i
                                class="fas fa-arrow-right"></i> Continuar</button>
                        <button class="btn-accion" onclick="cancelarEmision()"><i class="fas fa-times"></i>
                            Cancelar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 4: PRELIMINAR BOLETA ========== -->
            <div id="paso4Resumen" class="paso-contenido" style="display:none;">
                <div class="preliminar-container">
                    <div class="preliminar-titulo">PRELIMINAR DE BOLETA DE VENTA ELECTRÓNICA</div>

                    <!-- Cabecera con datos emisor -->
                    <div class="preliminar-cabecera">
                        <div class="emisor-info">
                            <div class="emisor-nombre" id="prelEmisorNombre">DISTRIBUIDORA VILCAPOMA</div>
                            <div class="emisor-razon" id="prelEmisorRazon">VILCAPOMA VILCHEZ PATRICIA MADELEINE</div>
                            <div class="emisor-direccion" id="prelEmisorDireccion">AV. SANTA ROSA MZA. M8 LOTE. 07 ASC.
                                PORTALES DE NIEVERIA BAJAR EN ESCALERA PASANDO HUANEC</div>
                            <div class="emisor-ubigeo" id="prelEmisorUbigeo">LURIGANCHO - LIMA - LIMA</div>
                        </div>
                        <div class="boleta-recuadro">
                            <div class="recuadro-titulo">BOLETA DE VENTA<br>ELECTRÓNICA</div>
                            <div class="recuadro-ruc" id="prelRUC">RUC: 10701006793</div>
                        </div>
                    </div>

                    <!-- Datos del comprobante -->
                    <div class="preliminar-datos">
                        <div class="dato-fila">
                            <span class="dato-label">Fecha de<br>Vencimiento</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelFechaVenc"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Fecha de<br>Emisión</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelFechaEmision"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Señor(es)</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor dato-cliente" id="prelCliente"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">DNI</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="prelDocumento"></span>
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

                    <!-- Totales lado derecho -->
                    <div class="preliminar-totales-wrapper">
                        <div class="preliminar-totales-derecha">
                            <div class="total-fila"><span>Otros Cargos :</span><span id="resOtrosCargos">S/ 0.00</span>
                            </div>
                            <div class="total-fila"><span>Otros Tributos :</span><span id="resOtrosTributos">S/
                                    0.00</span></div>
                            <div class="total-fila"><span>ICBPER :</span><span id="resICBPER">S/ 0.00</span></div>
                            <div class="total-fila total-destacado"><span>Importe Total :</span><span
                                    id="resImporteTotal">S/ 0.00</span></div>
                        </div>
                    </div>

                    <!-- Monto en letras -->
                    <div class="preliminar-letras">
                        <strong>SON:</strong> <span id="montoEnLetras">CERO Y 00/100 SOLES</span>
                    </div>

                    <!-- Sección inferior: Notas y Operaciones -->
                    <div class="preliminar-inferior">
                        <div class="preliminar-notas">
                            <p>(*) Sin impuestos.</p>
                            <p>(**) Incluye impuestos, de ser Op. Gravada.</p>
                        </div>
                        <div class="preliminar-operaciones">
                            <div class="op-fila"><span>Op. Gravada :</span><span id="resOpGravada">S/ 0.00</span></div>
                            <div class="op-fila"><span>Op. Exonerada :</span><span id="resOpExonerada">S/ 0.00</span>
                            </div>
                            <div class="op-fila"><span>Op. Inafecta :</span><span id="resOpInafecta">S/ 0.00</span>
                            </div>
                            <div class="op-fila"><span>ISC :</span><span id="resISC">S/ 0.00</span></div>
                            <div class="op-fila"><span>IGV :</span><span id="resIGV">S/ 0.00</span></div>
                            <div class="op-fila"><span>ICBPER :</span><span id="resICBPER2">S/ 0.00</span></div>
                            <div class="op-fila"><span>Otros Cargos :</span><span id="resOtrosCargos2">S/ 0.00</span>
                            </div>
                            <div class="op-fila"><span>Otros Tributos :</span><span id="resOtrosTributos2">S/
                                    0.00</span></div>
                            <div class="op-fila"><span>Monto de Redondeo :</span><span id="resRedondeo">S/ 0.00</span>
                            </div>
                            <div class="op-fila total-destacado"><span>Importe Total :</span><span
                                    id="resImporteTotal2">S/ 0.00</span></div>
                        </div>
                    </div>

                    <!-- Botones -->
                    <div class="preliminar-botones">
                        <button class="btn-preliminar" onclick="retrocederPaso3()"><i class="fas fa-undo"></i>
                            Retroceder</button>
                        <button class="btn-preliminar btn-emitir" onclick="emitirBoleta()"><i
                                class="fas fa-file-invoice"></i> Emitir</button>
                        <button class="btn-preliminar btn-cerrar" onclick="cancelarEmision()"><i
                                class="fas fa-times"></i> Cerrar</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 5: BOLETA EMITIDA ========== -->
            <div id="paso5Emitida" class="paso-contenido" style="display:none;">
                <!-- Marca de agua para impresión -->
                <div class="marca-agua-print">DOCUMENTO EDUCATIVO</div>
                <div class="preliminar-container">
                    <!-- Cabecera con datos emisor -->
                    <div class="preliminar-cabecera">
                        <div class="emisor-info">
                            <div class="emisor-nombre" id="emitidaEmisorNombre">DISTRIBUIDORA VILCAPOMA</div>
                            <div class="emisor-razon" id="emitidaEmisorRazon">VILCAPOMA VILCHEZ PATRICIA MADELEINE</div>
                            <div class="emisor-direccion" id="emitidaEmisorDireccion">AV. SANTA ROSA MZA. M8 LOTE. 07
                                ASC. PORTALES DE NIEVERIA BAJAR EN ESCALERA PASANDO HUANEC</div>
                            <div class="emisor-ubigeo" id="emitidaEmisorUbigeo">LURIGANCHO - LIMA - LIMA</div>
                        </div>
                        <div class="boleta-recuadro">
                            <div class="recuadro-titulo">BOLETA DE VENTA<br>ELECTRÓNICA</div>
                            <div class="recuadro-ruc" id="emitidaRUC">RUC: 10701006793</div>
                            <div class="recuadro-serie" id="serieNumero">EB01-1011</div>
                        </div>
                    </div>

                    <!-- Mensaje de éxito -->


                    <!-- Datos del comprobante -->
                    <div class="preliminar-datos">
                        <div class="dato-fila">
                            <span class="dato-label">Fecha de<br>Vencimiento</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="emitidaFechaVenc"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Fecha de<br>Emisión</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="fechaEmisionFinal"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">Señor(es)</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor dato-cliente" id="emitidaCliente"></span>
                        </div>
                        <div class="dato-fila">
                            <span class="dato-label">DNI</span>
                            <span class="dato-separador">:</span>
                            <span class="dato-valor" id="emitidaDocumento"></span>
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

                    <!-- Totales lado derecho -->
                    <div class="preliminar-totales-wrapper">
                        <div class="preliminar-totales-derecha">
                            <div class="total-fila"><span>Otros Cargos :</span><span id="emitidaOtrosCargos">S/
                                    0.00</span></div>
                            <div class="total-fila"><span>Otros Tributos :</span><span id="emitidaOtrosTributos">S/
                                    0.00</span></div>
                            <div class="total-fila"><span>ICBPER :</span><span id="emitidaICBPER">S/ 0.00</span></div>
                            <div class="total-fila total-destacado"><span>Importe Total :</span><span
                                    id="importeTotalFinal">S/ 0.00</span></div>
                        </div>
                    </div>

                    <!-- Monto en letras -->
                    <div class="preliminar-letras">
                        <strong>SON:</strong> <span id="emitidaMontoLetras">CERO Y 00/100 SOLES</span>
                    </div>

                    <!-- Sección inferior: Notas y Operaciones -->
                    <div class="preliminar-inferior">
                        <div class="preliminar-notas">
                            <p>(*) Sin impuestos.</p>
                            <p>(**) Incluye impuestos, de ser Op. Gravada.</p>
                            <div class="enviar-correo-emitida">
                                <label>e-mail:</label>
                                <input type="email" id="emailEnvio" placeholder="">
                                <button class="btn-enviar-email" onclick="enviarCorreo()"><i
                                        class="fas fa-envelope"></i> Enviar correo</button>
                            </div>
                        </div>
                        <div class="preliminar-operaciones">
                            <div class="op-fila"><span>Op. Gravada :</span><span id="emitidaOpGravada">S/ 0.00</span>
                            </div>
                            <div class="op-fila"><span>Op. Exonerada :</span><span id="emitidaOpExonerada">S/
                                    0.00</span></div>
                            <div class="op-fila"><span>Op. Inafecta :</span><span id="emitidaOpInafecta">S/ 0.00</span>
                            </div>
                            <div class="op-fila"><span>ISC :</span><span id="emitidaISC">S/ 0.00</span></div>
                            <div class="op-fila"><span>IGV :</span><span id="emitidaIGV">S/ 0.00</span></div>
                            <div class="op-fila"><span>ICBPER :</span><span id="emitidaICBPER2">S/ 0.00</span></div>
                            <div class="op-fila"><span>Otros Cargos :</span><span id="emitidaOtrosCargos2">S/
                                    0.00</span></div>
                            <div class="op-fila"><span>Otros Tributos :</span><span id="emitidaOtrosTributos2">S/
                                    0.00</span></div>
                            <div class="op-fila"><span>Monto de Redondeo :</span><span id="emitidaRedondeo">S/
                                    0.00</span></div>
                            <div class="op-fila total-destacado"><span>Importe Total :</span><span
                                    id="emitidaImporteTotal2">S/ 0.00</span></div>
                        </div>
                    </div>

                    <!-- Mensaje de validación SUNAT -->
                    <div class="footer-validacion-boleta">
                        Esta es una representación impresa de la Boleta de Venta Electrónica, generada en el Sistema de
                        la SUNAT. El Emisor Electrónico puede verificarla utilizando su clave SOL, el Adquirente o
                        Usuario puede consultar su validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe"
                            target="_blank">www.sunat.gob.pe</a>, en Opciones sin Clave SOL/ Consulta de Validez del
                        CPE.
                    </div>

                    <!-- Botones de acción -->
                    <div class="emitida-botones">
                        <button class="btn-emitida btn-pdf" onclick="descargarPDF()"><i class="fas fa-file-pdf"></i>
                            Descargar PDF</button>
                        <button class="btn-emitida btn-xml" onclick="descargarXML()"><i class="fas fa-file-code"></i>
                            Descargar XML</button>
                        <button class="btn-emitida btn-imprimir" onclick="imprimirBoleta()"><i class="fas fa-print"></i>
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
                <p>¿Está Ud. seguro de emitir una Boleta de Venta Electrónica?</p>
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

    <script src="js/boleta-venta.js?v=<?php echo time(); ?>"></script>

</body>



</html>