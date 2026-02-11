<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Guía de Remisión Electrónica - SUNAT</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css?v=<?php echo time(); ?>">
    <link rel="stylesheet" href="css/guia-remision.css?v=<?php echo time(); ?>">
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
        <aside class="sidebar" id="sidebarGRE">
            <div class="sidebar-header" onclick="volverMenuSOL()">
                <i class="fas fa-home"></i><span>Ir al inicio</span>
                <i class="fas fa-chevron-left" style="margin-left:auto;"></i>
            </div>
            <div class="menu-title">GUÍA DE REMISIÓN ELECTRÓNICA</div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuGRE(this)">
                <i class="fas fa-caret-right"></i><span>Guía de Remisión Electrónica</span>
            </div>
            <div class="submenu-items" style="display:none;">
                <a href="#" class="menu-item">Consultar GRE</a>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuGRE(this)">
                <i class="fas fa-caret-right"></i><span>Baja de GRE</span>
            </div>
            <div class="submenu-items" style="display:none;">
                <a href="baja-guia-remision.php" class="menu-item">Baja de GRE <i class="fas fa-chevron-right"></i></a>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuGRE(this)">
                <i class="fas fa-caret-right"></i><span>Catálogo de frecuentes</span>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuGRE(this)">
                <i class="fas fa-caret-right"></i><span>Consulta de GRE</span>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuGRE(this)">
                <i class="fas fa-caret-right"></i><span>Consulta de obligados</span>
            </div>
            <div class="menu-subtitle" onclick="toggleSubmenuGRE(this)">
                <i class="fas fa-caret-down"></i><span>Emisión de GRE</span>
            </div>
            <div class="submenu-items" style="display:block;">
                <a href="guia-remision.php" class="menu-item active">Emisión de GRE <i class="fas fa-chevron-right"></i></a>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuGRE(this)">
                <i class="fas fa-caret-right"></i><span>Emisión de GRE - por eventos</span>
            </div>
            <div class="menu-subtitle collapsed" onclick="toggleSubmenuGRE(this)">
                <i class="fas fa-caret-right"></i><span>No conformidad de GRE</span>
            </div>
        </aside>

        <!-- Contenido Principal -->
        <main class="main-content">
            <!-- Título de la página -->
            <div class="page-title-bar">
                <h2>Emisión de GRE</h2>
            </div>

            <!-- Indicador de pasos -->
            <div class="steps-indicator">
                <div class="step active" id="stepIndicator1"></div>
                <div class="step" id="stepIndicator2"></div>
                <div class="step" id="stepIndicator3"></div>
                <div class="step" id="stepIndicator4"></div>
                <div class="step" id="stepIndicator5"></div>
                <div class="step" id="stepIndicator6"></div>
            </div>

            <!-- ========== PASO 1: DATOS DE EMISIÓN - TODO EN UNA VISTA ========== -->
            <div id="paso1DatosEmision" class="paso-contenido">
                <div class="paso-header">
                    <span class="paso-numero">1. Datos de emisión</span>
                    <a href="#" class="ayuda-link"><i class="fas fa-info-circle"></i> Ayuda</a>
                </div>

                <div class="contenido-centrado">
                    <!-- Botones tipo guía - CENTRADOS -->
                    <div class="tipo-guia-selector">
                        <button class="btn-tipo-guia" id="btnRemitente" onclick="seleccionarTipoGuia('remitente')">
                            Remitente
                        </button>
                        <button class="btn-tipo-guia" id="btnTransportista" onclick="seleccionarTipoGuia('transportista')">
                            Transportista
                        </button>
                    </div>

                    <!-- Datos del emisor -->
                    <div class="datos-emisor-gre">
                        <div class="fila-dato-gre">
                            <label>RUC</label>
                            <span id="rucEmisor">20606951559</span>
                        </div>
                        <div class="fila-dato-gre">
                            <label>Apellidos y nombres, denominación o razón social</label>
                            <span id="razonSocialEmisor">GANADERIA CORAZON DE JESUS S.A.C.</span>
                        </div>
                    </div>

                    <!-- OPCIONES QUE APARECEN AL HACER CLIC EN REMITENTE/TRANSPORTISTA -->
                    <div id="opcionesEmision" class="opciones-emision" style="display:none;">
                        <!-- Comercio exterior -->
                        <div class="seccion-comercio-exterior">
                            <div class="pregunta-comercio">
                                <span>¿Es una operación de comercio exterior?</span>
                                <div class="radio-options">
                                    <label><input type="radio" name="comercioExterior" value="SI"> Sí</label>
                                    <label><input type="radio" name="comercioExterior" value="NO" checked> No</label>
                                </div>
                            </div>
                        </div>

                        <!-- Motivo de traslado -->
                        <div class="seccion-motivo-traslado">
                            <label class="motivo-label">Motivo de traslado</label>
                            <select id="motivoTraslado" class="select-motivo" onchange="validarMotivoTraslado()">
                                <option value="">Seleccione</option>
                                <option value="01">Venta</option>
                                <option value="02">Compra</option>
                                <option value="03">Venta con entrega a terceros</option>
                                <option value="04">Traslado entre establecimientos de la misma empresa</option>
                                <option value="05">Consignación</option>
                                <option value="06">Devolución</option>
                                <option value="07">Recojo de bienes transformados</option>
                                <option value="08">Importación</option>
                                <option value="09">Exportación</option>
                                <option value="13">Otros</option>
                            </select>
                        </div>
                    </div>

                    <div class="botones-paso-gre">
                        <button class="btn-gre btn-siguiente" id="btnSiguiente1" onclick="continuarPasoTerminos()" disabled>
                            Siguiente
                        </button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 2: TÉRMINOS Y CONDICIONES (SIEMPRE APARECE) ========== -->
            <div id="paso2Terminos" class="paso-contenido" style="display:none;">
                <div class="paso-header">
                    <span class="paso-numero">2. Términos y condiciones</span>
                    <a href="#" class="ayuda-link"><i class="fas fa-info-circle"></i> Ayuda</a>
                </div>

                <div class="contenido-centrado">
                    <div class="terminos-seccion">
                        <div class="terminos-texto">
                            <p class="saludo">Sr. Contribuyente</p>
                            <p>Con la primera emisión de su Guía de Remisión Electrónica en su calidad de remitente, adquirirá la condición de emisor electrónico de las Guía de Remisión Electrónica en el Sistema de Emisión Electrónico – SOL, salvo que tal condición se haya obtenido por determinación de la SUNAT.</p>
                            <p>El ser emisor electrónico de Guía de Remisión Electrónica genera los siguientes efectos:</p>
                            <p><strong>1. En cuanto a la emisión electrónica:</strong></p>
                            <p class="indented">a. De tratarse de una emisión de Guía de Remisión Electrónica de manera voluntaria obtendrá la calidad de emisor electrónico por elección.</p>
                            <p class="indented">b. De tratarse de una emisión de Guía de Remisión Electrónica por determinados bienes o motivos de traslado regulados por Resolución de Superintendencia, adquirirá la calidad de emisor electrónico por determinación parcial de la SUNAT.</p>
                            <p><strong>2.</strong> La sustitución por parte de la SUNAT en el cumplimiento de las obligaciones del emisor electrónico de almacenar, archivar y conservar las Guías de Remisión Electrónica que emitan.</p>
                            <p><strong>3.</strong> La SUNAT, para el cumplimiento de sus funciones, podrá hacer uso de la información de las Guías de Remisión Electrónica que conserve.</p>
                            <p><strong>4.</strong> Deberá cumplir con las demás disposiciones previstas en la Resolución de Superintendencia N° 255-2015-SUNAT y normas modificatorias.</p>
                        </div>
                        <div class="terminos-checkbox">
                            <label>
                                <input type="checkbox" id="aceptoTerminos" onchange="validarTerminos()">
                                Declaro tener conocimiento y acepto las condiciones para ser Emisor Electrónico de Guía de Remisión Electrónica.
                            </label>
                        </div>
                    </div>

                    <div class="botones-paso-gre">
                        <button class="btn-gre btn-volver" onclick="volverPaso1()">Volver</button>
                        <button class="btn-gre btn-siguiente" id="btnSiguiente2" onclick="continuarPaso2()" disabled>Siguiente</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 3: DOCUMENTOS RELACIONADOS ========== -->
            <div id="paso3Documentos" class="paso-contenido" style="display:none;">
                <div class="paso-header">
                    <div>
                    <span class="paso-numero">3. Documentos Relacionados</span> <br>
                    <span class="motivo-display">Motivo: <span id="motivoDisplay"></span></span>
                    </div>
                    <a href="#" class="ayuda-link"><i class="fas fa-info-circle"></i> Ayuda</a>
                </div>

                <div class="contenido-centrado">
                    <p class="texto-info-gre">Agrega documentos relacionados</p>
                    
                    <button class="btn-agregar-gre" onclick="abrirModalDocumento()">
                        <i class="fas fa-plus"></i> Agregar
                    </button>

                    <div class="botones-paso-gre">
                        <button class="btn-gre btn-volver" onclick="volverPasoTerminos()">Volver</button>
                        <button class="btn-gre btn-siguiente" onclick="verificarDocumentos()">Siguiente</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 4: BIENES A TRANSPORTAR ========== -->
            <div id="paso4Bienes" class="paso-contenido" style="display:none;">
                <div class="paso-header">
                    <div>
                    <span class="paso-numero">4. Bienes a transportar</span> <br>
                    <span class="motivo-display">Motivo: <span id="motivoDisplayBienes"></span></span>
                    </div>
                    <a href="#" class="ayuda-link"><i class="fas fa-info-circle"></i> Ayuda</a>
                </div>

                <div class="contenido-centrado">
                    <!-- Detalle de bienes -->
                    <div class="seccion-bienes-gre">
                        <h4>Detalle de bienes</h4>
                        <div class="tabla-bienes-gre-wrapper">
                            <table class="tabla-bienes-gre" id="tablaBienesGRE">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Bien normalizado</th>
                                        <th>Código Bien</th>
                                        <th>Cod. prod. Sunat</th>
                                        <th>Cod. subpar. nacional</th>
                                        <th>Cod. GTIN</th>
                                        <th>Descripción detallada</th>
                                        <th>Unid. medida</th>
                                        <th>Cantidad</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyBienesGRE">
                                    <tr class="fila-vacia">
                                        <td colspan="9">No hay registros disponibles</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="bienes-acciones-gre">
                            <button class="btn-agregar-bien-gre" onclick="abrirModalBien()">
                                <i class="fas fa-plus"></i> Agregar
                            </button>
                            <a href="#" class="link-bienes-frecuentes" onclick="mostrarBienesFrecuentes(); return false;">
                                <i class="fas fa-search"></i> Bienes Frecuentes
                            </a>
                        </div>
                    </div>

                    <!-- Datos generales de la carga -->
                    <div class="seccion-carga-gre">
                        <h4>Datos generales de la carga</h4>
                        <div class="campos-carga-gre">
                            <div class="campo-carga">
                                <label>Unidad de medida de peso bruto</label>
                                <select id="unidadPesoBruto" class="select-gre">
                                    <option value="">Seleccione</option>
                                    <option value="KGM">KILOGRAMO</option>
                                    <option value="TNE">TONELADAS</option>
                                </select>
                            </div>
                            <div class="campo-carga">
                                <label>Peso bruto total de la carga</label>
                                <input type="number" id="pesoBrutoTotal" class="input-gre" step="0.01" min="0" placeholder="ESCRIBA">
                            </div>
                        </div>
                    </div>

                    <div class="botones-paso-gre">
                        <button class="btn-gre btn-volver" onclick="volverPaso3()">Volver</button>
                        <button class="btn-gre btn-siguiente" onclick="continuarPaso5()">Siguiente</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 5: PUNTO DE PARTIDA Y LLEGADA ========== -->
            <div id="paso5Ubicaciones" class="paso-contenido" style="display:none;">
                <div class="paso-header">
                    <div>
                    <span class="paso-numero">5. Punto de partida y llegada</span> <br>
                    <span class="motivo-display">Motivo: <span id="motivoDisplayUbicaciones"></span></span>
                    </div>
                    <a href="#" class="ayuda-link"><i class="fas fa-info-circle"></i> Ayuda</a>
                </div>

                <div class="contenido-centrado">
                    <!-- Punto de partida -->
                    <div class="seccion-ubicacion">
                        <p class="texto-ubicacion">Agrega el punto de partida</p>
                        <div id="partidaSeleccionada" class="ubicacion-seleccionada" style="display:none;">
                            <label class="ubicacion-item">
                                <input type="checkbox" checked disabled>
                                <span id="partidaTexto"></span>
                            </label>
                            <button class="btn-quitar-ubicacion" onclick="quitarUbicacion('partida')"><i class="fas fa-times"></i></button>
                        </div>
                        <button class="btn-agregar-gre" id="btnAgregarPartida" onclick="abrirModalUbicacion('partida')">
                            <i class="fas fa-plus"></i> Agregar
                        </button>
                    </div>

                    <!-- Punto de llegada -->
                    <div class="seccion-ubicacion">
                        <p class="texto-ubicacion">Agrega el punto de llegada</p>
                        <div id="llegadaSeleccionada" class="ubicacion-seleccionada" style="display:none;">
                            <label class="ubicacion-item">
                                <input type="checkbox" checked disabled>
                                <span id="llegadaTexto"></span>
                            </label>
                            <button class="btn-quitar-ubicacion" onclick="quitarUbicacion('llegada')"><i class="fas fa-times"></i></button>
                        </div>
                        <button class="btn-agregar-gre" id="btnAgregarLlegada" onclick="abrirModalUbicacion('llegada')">
                            <i class="fas fa-plus"></i> Agregar
                        </button>
                    </div>

                    <div class="botones-paso-gre">
                        <button class="btn-gre btn-volver" onclick="volverPaso4()">Volver</button>
                        <button class="btn-gre btn-siguiente" id="btnSiguiente5" onclick="continuarPaso6()">Siguiente</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 6: DATOS DE TRANSPORTE ========== -->
            <div id="paso6Transporte" class="paso-contenido" style="display:none;">
                <div class="paso-header">
                    <div>
                    <span class="paso-numero">6. Datos de transporte</span> <br>
                    <span class="motivo-display">Motivo: <span id="motivoDisplayTransporte"></span></span>
                    </div>
                    <a href="#" class="ayuda-link"><i class="fas fa-info-circle"></i> Ayuda</a>
                </div>

                <div class="contenido-centrado">
                    <!-- Modalidad de transporte -->
                    <div class="seccion-modalidad">
                        <p class="texto-modalidad">Seleccione Modalidad de traslado</p>
                        <div class="botones-modalidad">
                            <button class="btn-modalidad" id="btnPrivado" onclick="seleccionarModalidad('privado')">Transporte Privado</button>
                            <button class="btn-modalidad" id="btnPublico" onclick="seleccionarModalidad('publico')">Transporte Público</button>
                        </div>
                        
                        <div class="opciones-transporte">
                            <label class="checkbox-transporte">
                                <input type="checkbox" id="chkTransbordo"> Realiza transbordo programado
                            </label>
                            <label class="checkbox-transporte">
                                <input type="checkbox" id="chkVehiculoM1"> Traslado en vehículos de categoría M1 o L
                            </label>
                        </div>
                    </div>

                    <!-- Sección para transporte PRIVADO -->
                    <div id="seccionPrivado" class="seccion-transporte-tipo" style="display:none;">
                        <p class="texto-seccion">Datos de la autorización especial para el traslado de la carga <span class="texto-opcional">(opcional)</span></p>
                        <button class="btn-agregar-gre" onclick="abrirModalAutorizacion()">
                            <i class="fas fa-plus"></i> Agregar
                        </button>
                    </div>

                    <!-- Sección para transporte PÚBLICO -->
                    <div id="seccionPublico" class="seccion-transporte-tipo" style="display:none;">
                        <p class="texto-seccion">Datos del transportista</p>
                        
                        <div id="transportistaSeleccionado" class="transportista-item-seleccionado" style="display:none;">
                            <span class="icono-check"><i class="fas fa-check-circle"></i></span>
                            <span class="transportista-info">
                                <span class="info-label">RUC</span>
                                <span class="info-valor" id="transportistaRucDisplay"></span>
                                <span class="info-valor" id="transportistaNombreDisplay"></span>
                                <span class="info-label" id="transportistaMtcLabel" style="display:none;">MTC</span>
                            </span>
                            <button class="btn-eliminar-transportista" onclick="eliminarTransportista()"><i class="fas fa-times"></i></button>
                        </div>
                        
                        <div class="transportista-acciones" id="transportistaAcciones">
                            <button class="btn-agregar-gre" onclick="abrirModalTransportista()">
                                <i class="fas fa-plus"></i> Agregar
                            </button>
                            <a href="#" class="link-frecuentes" onclick="mostrarTransportistasFrecuentes(); return false;">
                                <i class="fas fa-search"></i> Ver transportistas frecuentes
                            </a>
                        </div>
                        
                        <label class="checkbox-transporte">
                            <input type="checkbox" id="chkRegistrarVehiculos"> Registrar vehículos y conductores del transportista
                        </label>
                        <p class="nota-legal">"de acuerdo con el último párrafo del numeral 3.1 del artículo 3) de la RS N° 255-2015-SUNAT y modificatorias"</p>
                        
                        <div class="seccion-fecha-entrega">
                            <p class="texto-seccion">Fecha de entrega de bienes al transportista</p>
                            <input type="date" id="fechaEntregaTransportista" class="input-fecha-gre">
                            
                            <label class="checkbox-transporte">
                                <input type="checkbox" id="chkRetornoVehiculo"> Retorno de vehículo con envases o embalajes vacíos
                            </label>
                        </div>
                    </div>

                    <div class="botones-paso-gre">
                        <button class="btn-gre btn-volver" onclick="volverPaso5()">Volver</button>
                        <button class="btn-gre btn-siguiente" id="btnSiguiente6" onclick="mostrarResumen()">Siguiente</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 7: RESUMEN ========== -->
            <div id="paso7Resumen" class="paso-contenido" style="display:none;">
                <div class="contenido-centrado">
                    <!-- Puntos de partida y llegada -->
                    <div class="resumen-ubicaciones">
                        <div class="resumen-ubicacion">
                            <h4 class="titulo-azul">Punto de partida</h4>
                            <p id="resumenPartida">-</p>
                        </div>
                        <div class="resumen-ubicacion">
                            <h4 class="titulo-azul">Punto de llegada</h4>
                            <p id="resumenLlegada">-</p>
                        </div>
                    </div>

                    <!-- Bienes a transportar -->
                    <div class="resumen-seccion">
                        <h4 class="titulo-azul">Bienes a transportar</h4>
                        <div class="tabla-resumen-wrapper">
                            <table class="tabla-resumen-bienes">
                                <thead>
                                    <tr>
                                        <th>N°</th>
                                        <th>Bien normalizado</th>
                                        <th>Código bien</th>
                                        <th>Cod. prod. SUNAT</th>
                                        <th>Cod. subpar. arancelaria</th>
                                        <th>Cod. GTIN</th>
                                        <th>Descripción detallada</th>
                                        <th>Unid. medida</th>
                                        <th>Cantidad</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyResumenBienes"></tbody>
                            </table>
                        </div>
                        <div class="resumen-peso">
                            <p>Unidad de medida del peso bruto: <span id="resumenUnidadPeso">KGM</span></p>
                            <p>Peso bruto total de la carga: <span id="resumenPesoBruto">-</span></p>
                        </div>
                    </div>

                    <!-- Datos del traslado -->
                    <div class="resumen-seccion">
                        <h4 class="titulo-azul">Datos del traslado</h4>
                        <div class="resumen-dos-columnas">
                            <div class="resumen-columna">
                                <p>Modalidad de traslado: <span id="resumenModalidad">-</span></p>
                                <p>Indicador de traslado en vehículos de categoría M1 o L: <span id="resumenM1">No</span></p>
                                <p>Fecha de entrega de bienes al transportista: <span id="resumenFechaEntrega">-</span></p>
                            </div>
                            <div class="resumen-columna">
                                <p>Indicador de transbordo programado: <span id="resumenTransbordo">No</span></p>
                                <p>Indicador de retorno de vehículo con envases o embalajes vacíos: <span id="resumenRetorno">No</span></p>
                                <p>Indicador para registrar vehículos y conductores del transportista: <span id="resumenRegistrarVehiculos">No</span></p>
                            </div>
                        </div>
                    </div>

                    <!-- Datos del transportista -->
                    <div class="resumen-seccion" id="resumenSeccionTransportista">
                        <h4 class="titulo-azul">Datos del Transportista</h4>
                        <p id="resumenTransportistaInfo">-</p>
                        <p>N° de Registro MTC: <span id="resumenMTC">-</span></p>
                        <p>Entidad emisora de la autorización especial: <span id="resumenEntidadAutorizacion">-</span></p>
                    </div>

                    <!-- Observaciones -->
                    <div class="resumen-seccion">
                        <h4>Observaciones:</h4>
                        <textarea id="observacionesGRE" class="textarea-observaciones" placeholder="Ingrese observaciones (opcional)"></textarea>
                    </div>

                    <div class="botones-paso-gre">
                        <button class="btn-gre btn-volver" onclick="volverPaso6()">Volver</button>
                        <button class="btn-gre btn-emitir" onclick="emitirGuia()">Emitir GRE</button>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 8: EMITIDA ========== -->
            <div id="paso8Emitida" class="paso-contenido" style="display:none;">
                <div class="contenido-centrado">
                    <div class="guia-emitida-container">
                        <div class="guia-emitida-cabecera">
                            <div class="emisor-info-emitida">
                                <div class="emisor-nombre-emitida" id="emitidaEmisorNombre">EMPRESA DEMO MYPE S.A.C.</div>
                            </div>
                            <div class="guia-recuadro-emitida">
                                <div class="recuadro-titulo-emitida">GUÍA DE REMISIÓN<br>ELECTRÓNICA - REMITENTE</div>
                                <div class="recuadro-ruc-emitida" id="emitidaRUC">RUC: 20606951559</div>
                                <div class="recuadro-serie-emitida" id="emitidaSerie">T001-00000001</div>
                            </div>
                        </div>
                        <div class="guia-emitida-datos" id="datosEmitidosContainer"></div>
                        <div class="guia-emitida-tabla-container">
                            <table class="guia-emitida-tabla" id="tablaEmitidaBienes">
                                <thead>
                                    <tr>
                                        <th>Item</th>
                                        <th>Código</th>
                                        <th>Descripción</th>
                                        <th>Cantidad</th>
                                        <th>Unidad de medida</th>
                                    </tr>
                                </thead>
                                <tbody id="tbodyEmitidaBienes"></tbody>
                            </table>
                        </div>
                        <div class="footer-validacion-emitida">
                            Esta es una representación impresa de la Guía de Remisión Electrónica, generada en el Sistema de Emisión Electrónico de la SUNAT. Consulta de validez en SUNAT Virtual: <a href="http://www.sunat.gob.pe" target="_blank">www.sunat.gob.pe</a>
                        </div>
                        <div class="emitida-botones">
                            <button class="btn-emitida btn-pdf" onclick="descargarPDF()"><i class="fas fa-file-pdf"></i> Descargar PDF</button>
                            <button class="btn-emitida btn-xml" onclick="descargarXML()"><i class="fas fa-file-code"></i> Descargar XML</button>
                            <button class="btn-emitida btn-imprimir" onclick="imprimirGuia()"><i class="fas fa-print"></i> Imprimir</button>
                            <button class="btn-emitida btn-nueva" onclick="nuevaGuia()"><i class="fas fa-plus"></i> Nueva Guía</button>
                            <button class="btn-emitida btn-cerrar-final" onclick="cerrarGuia()"><i class="fas fa-times"></i> Cerrar</button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- ========== MODALES ========== -->
    <!-- Modal Agregar Documento -->
    <div id="modalDocumento" class="modal-overlay" style="display:none;">
        <div class="modal-documento-gre">
            <div class="modal-header-documento">
                <span>Agregar Documento</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalDocumento()">&times;</button>
            </div>
            <div class="modal-body-documento">
                <div class="campo-modal">
                    <label>Tipo de documento relacionado</label>
                    <select id="tipoDocRelacionado" class="select-modal-doc">
                        <option value="">Seleccione</option>
                        <option value="01">Constancia de Depósito - Detracción</option>
                        <option value="02">Código de autorización emitida por el SCOP</option>
                        <option value="99">Otros, de acuerdo con selección</option>
                    </select>
                </div>
                <div class="campo-modal" id="campoNumDocRelacionado" style="display:none;">
                    <label>Número de documento</label>
                    <input type="text" id="numDocRelacionado" class="input-modal" placeholder="Número">
                </div>
                <div class="campo-modal" id="campoEmisorRelacionado" style="display:none;">
                    <label>RUC Emisor</label>
                    <input type="text" id="emisorRelacionado" class="input-modal" placeholder="RUC" maxlength="11">
                </div>
            </div>
            <div class="modal-footer-documento">
                <button class="btn-modal-gre" onclick="agregarDocumento()">Agregar</button>
            </div>
        </div>
    </div>

    <!-- Modal Mensaje Sin Documentos -->
    <div id="modalSinDocumentos" class="modal-overlay" style="display:none;">
        <div class="modal-mensaje-gre">
            <div class="modal-header-mensaje">
                <span>Mensaje</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalSinDocumentos()">&times;</button>
            </div>
            <div class="modal-body-mensaje">
                <div class="icono-pausa"><i class="fas fa-pause-circle"></i></div>
                <p>No se ha registrado ningún documento relacionado. ¿Desea continuar?</p>
            </div>
            <div class="modal-footer-mensaje">
                <button class="btn-modal-no" onclick="cerrarModalSinDocumentos()">NO</button>
                <button class="btn-modal-si" onclick="continuarSinDocumentos()">SI</button>
            </div>
        </div>
    </div>

    <!-- Modal Atención Sin Documento -->
    <div id="modalAtencionSinDoc" class="modal-overlay" style="display:none;">
        <div class="modal-atencion">
            <div class="modal-header-atencion">
                <span>Atención Contribuyente</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalAtencionSinDoc()">&times;</button>
            </div>
            <div class="modal-body-atencion">
                <p>Usted está emitiendo una Guía de Remisión Electrónica Remitente sin documento relacionado</p>
            </div>
            <div class="modal-footer-atencion">
                <button class="btn-modal-gre" onclick="cerrarModalAtencionSinDoc()">Entendido</button>
            </div>
        </div>
    </div>

    <!-- Modal Atención SPOT/IVAP -->
    <div id="modalAtencion" class="modal-overlay" style="display:none;">
        <div class="modal-atencion">
            <div class="modal-header-atencion">
                <span>Atención Contribuyente</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalAtencion()">&times;</button>
            </div>
            <div class="modal-body-atencion">
                <p>Le recordamos que si va a trasladar bienes afectos al SPOT o al IVAP se debe consignar los números de las Constancias de Depósito respectivas en esta sección.</p>
            </div>
            <div class="modal-footer-atencion">
                <button class="btn-modal-gre" onclick="cerrarModalAtencion()">Entendido</button>
            </div>
        </div>
    </div>

    <!-- Modal Agregar Bien -->
    <div id="modalBien" class="modal-overlay" style="display:none;">
        <div class="modal-bien-gre">
            <div class="modal-header-bien">
                <span>Agregar Bien</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalBien()">&times;</button>
            </div>
            <div class="modal-body-bien">
                <div class="bien-row">
                    <div class="bien-checkbox">
                        <label><input type="checkbox" id="bienNormalizado"> Bien normalizado</label>
                    </div>
                    <div class="bien-link">
                        <a href="#" onclick="mostrarListaBienes(); return false;">Visualice <span class="link-azul">la lista de bienes</span></a>
                    </div>
                </div>
                <div class="bien-campos-row">
                    <div class="campo-bien">
                        <label>Código del bien</label>
                        <input type="text" id="itemCodigoBien" class="input-bien">
                    </div>
                    <div class="campo-bien">
                        <label>Código de subpartida nacional</label>
                        <input type="text" id="itemSubpartida" class="input-bien">
                    </div>
                </div>
                <div class="bien-campos-row">
                    <div class="campo-bien">
                        <label>Código de producto SUNAT</label>
                        <input type="text" id="itemCodSunat" class="input-bien">
                    </div>
                    <div class="campo-bien">
                        <label>Código GTIN</label>
                        <input type="text" id="itemGTIN" class="input-bien">
                    </div>
                </div>
                <div class="campo-bien campo-full">
                    <label>Descripción detallada del bien</label>
                    <textarea id="itemDescripcion" class="textarea-bien" rows="3" placeholder=""></textarea>
                </div>
                <div class="bien-campos-row">
                    <div class="campo-bien">
                        <label>Unidad de medida del bien</label>
                        <select id="itemUnidad" class="select-bien">
                            <option value="">Seleccione</option>
                            <option value="4A">BOBINAS</option>
                            <option value="BJ">BALDE</option>
                            <option value="BLL">BARRILES</option>
                            <option value="BG">BOLSA</option>
                            <option value="BO">BOTELLAS</option>
                            <option value="BX">CAJA</option>
                            <option value="CT">CARTONES</option>
                            <option value="CMT">CENTIMETRO LINEAL</option>
                            <option value="CEN">CIENTO DE UNIDADES</option>
                            <option value="CY">CILINDRO</option>
                            <option value="DZN">DOCENA</option>
                            <option value="BE">FARDO</option>
                            <option value="GRM">GRAMO</option>
                            <option value="KGM">KILOGRAMO</option>
                            <option value="KT">KIT</option>
                            <option value="CA">LATAS</option>
                            <option value="LBR">LIBRAS</option>
                            <option value="LTR">LITRO</option>
                            <option value="M">METRO</option>
                            <option value="MTK">METRO CUADRADO</option>
                            <option value="MTQ">METRO CUBICO</option>
                            <option value="MGM">MILIGRAMO</option>
                            <option value="MLT">MILILITRO</option>
                            <option value="MMT">MILIMETRO</option>
                            <option value="MLL">MILLARES</option>
                            <option value="ONZ">ONZAS</option>
                            <option value="PF">PALETAS</option>
                            <option value="PK">PAQUETE</option>
                            <option value="PR">PAR</option>
                            <option value="C62">PIEZAS</option>
                            <option value="SA">SACO</option>
                            <option value="TNE">TONELADAS</option>
                            <option value="TU">TUBOS</option>
                            <option value="NIU" selected>UNIDAD (BIENES)</option>
                            <option value="ZZ">UNIDAD (SERVICIOS)</option>
                        </select>
                    </div>
                    <div class="campo-bien">
                        <label>Cantidad</label>
                        <input type="number" id="itemCantidad" class="input-bien" min="1" step="1" value="" placeholder="ESCRIBA">
                    </div>
                </div>
                <div class="bien-checkbox-frecuente">
                    <label><input type="checkbox" id="guardarBienFrecuente"> Guardar como bien frecuente</label>
                </div>
            </div>
            <div class="modal-footer-bien">
                <button class="btn-modal-agregar-bien" onclick="agregarBien()">Agregar</button>
            </div>
        </div>
    </div>

    <!-- Modal Confirmar Emisión -->
    <div id="modalConfirmar" class="modal-overlay" style="display:none;">
        <div class="modal-confirmar-gre">
            <div class="modal-header-confirmar">
                <span>Mensaje</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalConfirmar()">&times;</button>
            </div>
            <div class="modal-body-confirmar">
                <p>¿Está seguro de emitir la Guía de Remisión Electrónica - Remitente? Esta acción no se puede revertir</p>
            </div>
            <div class="modal-footer-confirmar">
                <button class="btn-modal-cancelar" onclick="cerrarModalConfirmar()">Cancelar</button>
                <button class="btn-modal-aceptar" onclick="confirmarEmision()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Atención Contribuyente Post Emisión -->
    <div id="modalAtencionEmision" class="modal-overlay" style="display:none;">
        <div class="modal-atencion">
            <div class="modal-header-atencion">
                <span>Atención Contribuyente</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalAtencionEmision()">&times;</button>
            </div>
            <div class="modal-body-atencion">
                <p>Estimado contribuyente, se procederá a mostrar la representación impresa de la GRE emitida. Dicha representación no tiene validez para fines tributarios. También contiene la imagen del código QR, el cual le sirve como constancia ante alguna acción de control móvil por parte de la administración tributaria.</p>
            </div>
            <div class="modal-footer-atencion">
                <button class="btn-modal-gre btn-modal-aceptar" onclick="cerrarModalAtencionEmision()">Entendido</button>
            </div>
        </div>
    </div>

    <!-- Modal Ubicación (Punto de partida/llegada) -->
    <div id="modalUbicacion" class="modal-overlay" style="display:none;">
        <div class="modal-ubicacion-gre">
            <div class="modal-header-ubicacion">
                <span id="tituloModalUbicacion">Punto de partida</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalUbicacion()">&times;</button>
            </div>
            <div class="modal-body-ubicacion">
                <label class="radio-establecimiento">
                    <input type="radio" name="tipoEstablecimiento" value="remitente" checked> Establecimiento del Remitente
                </label>
                
                <p class="texto-seleccione">Seleccione un establecimiento:</p>
                
                <div class="buscar-establecimiento">
                    <label>Buscar:</label>
                    <input type="text" id="buscarEstablecimiento" class="input-buscar" onkeyup="filtrarEstablecimientos()">
                </div>
                
                <div class="tabla-establecimientos-wrapper">
                    <table class="tabla-establecimientos">
                        <thead>
                            <tr>
                                <th></th>
                                <th>Tipo</th>
                                <th>Ubigeo</th>
                                <th>Domicilio</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyEstablecimientos">
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="modal-footer-ubicacion">
                <button class="btn-modal-agregar" onclick="agregarUbicacion()">Agregar</button>
            </div>
        </div>
    </div>

    <!-- Modal Agregar Transportista -->
    <div id="modalTransportista" class="modal-overlay" style="display:none;">
        <div class="modal-transportista-gre">
            <div class="modal-header-transportista">
                <span>Agregar Transportista</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalTransportista()">&times;</button>
            </div>
            <div class="modal-body-transportista">
                <div class="transportista-row">
                    <div class="campo-transportista">
                        <label>Número de RUC</label>
                        <input type="text" id="rucTransportistaModal" class="input-transportista" maxlength="11" oninput="buscarTransportistaRUC()">
                    </div>
                    <div class="campo-transportista campo-largo">
                        <label>Apellidos y nombres, denominación o razón social</label>
                        <input type="text" id="nombreTransportistaModal" class="input-transportista" readonly>
                    </div>
                </div>
                <div class="campo-transportista">
                    <label>Número de registro MTC</label>
                    <input type="text" id="registroMtcModal" class="input-transportista">
                </div>
                
                <p class="subtitulo-transportista">Datos de la autorización especial para el traslado de la carga</p>
                <div class="transportista-row">
                    <div class="campo-transportista">
                        <label>Entidad emisora de la autorización</label>
                        <select id="entidadAutorizacion" class="select-transportista">
                            <option value="">Seleccione</option>
                            <option value="MTC">MTC - Ministerio de Transportes y Comunicaciones</option>
                            <option value="SUCAMEC">SUCAMEC</option>
                            <option value="SENASA">SENASA</option>
                            <option value="SERFOR">SERFOR</option>
                        </select>
                    </div>
                    <div class="campo-transportista">
                        <label>Número de autorización</label>
                        <input type="text" id="numAutorizacionModal" class="input-transportista">
                    </div>
                </div>
                
                <label class="checkbox-frecuente">
                    <input type="checkbox" id="guardarTransportistaFrecuente"> Guardar como transportista frecuente
                </label>
            </div>
            <div class="modal-footer-transportista">
                <button class="btn-modal-aceptar" onclick="agregarTransportista()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Mensaje Sin Autorización -->
    <div id="modalSinAutorizacion" class="modal-overlay" style="display:none;">
        <div class="modal-mensaje-gre">
            <div class="modal-header-mensaje">
                <span>Mensaje</span>
                <button class="btn-cerrar-modal" onclick="cerrarModalSinAutorizacion()">&times;</button>
            </div>
            <div class="modal-body-mensaje">
                <p>No se ha ingresado el número de autorización emitido por la entidad seleccionada. ¿Desea continuar?</p>
            </div>
            <div class="modal-footer-mensaje">
                <button class="btn-modal-no" onclick="cerrarModalSinAutorizacion()">No</button>
                <button class="btn-modal-si" onclick="continuarSinAutorizacion()">Si</button>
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
    <script src="js/guia-remision.js?v=<?php echo time(); ?>"></script>
</body>

</html>