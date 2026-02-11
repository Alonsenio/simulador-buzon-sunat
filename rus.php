<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SUNAT - Formulario Virtual N° 1611 - NUEVO RUS</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <link rel="stylesheet" href="css/styles.css">
    <style>
        /* Estilos específicos para RUS para ajustar anchos si es necesario */
        .rus-categoria-select {
            width: 100%;
            padding: 6px 8px;
            border: 1px solid #999;
            border-radius: 2px;
            background-color: #ededed;
            font-size: 11px;
            font-family: inherit;
        }

        /* Toast personalizado para imitar el de la imagen (Azul) */
        .toast-sunat-blue {
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #0064b0;
            /* Azul SUNAT */
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: flex-start;
            gap: 15px;
            z-index: 9999;
            width: 400px;
            font-size: 13px;
            animation: slideInRight 0.5s ease-out;
        }

        .toast-sunat-blue .toast-icon {
            font-size: 20px;
        }

        .toast-sunat-blue .toast-close {
            margin-left: auto;
            cursor: pointer;
            opacity: 0.8;
        }

        .toast-sunat-blue .toast-close:hover {
            opacity: 1;
        }

        .casilla-row{
            border: none;
        }

       .casilla-label {
    flex: none;
    min-width: 300px;
}
.casilla-label.total-label{
    text-align: start;
}.casilla-row.total-row{
    background-color: #fff;
}
.casilla-input{
    width: 400px;
}
.casilla-input-group{
    justify-content: start;
}

.rus-categoria-select{
    width: 400px;
    padding: 6px 8px;
    border: 1px solid #999;
    border-radius: 2px;
    background-color: #fff;
    font-size: 11px;
}
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }

            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        .casilla-input.calculated {
    background-color: #cccccccc;
    border: 1px solid #cccccccc;
}
    </style>
</head>

<body>
    <!-- HEADER SUNAT -->
    <header class="main-header">
        <div class="logo-sunat" style="display: flex; align-items: center; gap: 12px;">
            <img src="img/sunat.png" alt="Logo SUNAT">
            <span style="color: #ccc; font-size: 24px; font-weight: 300;">|</span>
            <div style="display: flex; flex-direction: column;">
                <span style="font-size: 16px; font-weight: 700; color: #1565c0;">SIMULADOR</span>
                <span style="font-size: 9px; color: #666;">Entorno de Pruebas</span>
            </div>
        </div>
        <div class="header-buttons">
            <div class="bandeja-container">
                <button class="header-btn bandeja" onclick="toggleBandeja()">
                    <span class="badge" id="badgeBandeja">0</span>
                    <i class="fa-solid fa-cart-shopping"></i>
                    Bandeja de Presentación/Pagos
                    <i class="fas fa-caret-down"></i>
                </button>
                <div class="bandeja-dropdown" id="bandejaDropdown">
                    <div class="bandeja-header">
                        <span>Monto total: S/. <span id="bandejaMontoTotal">0</span></span>
                        <span class="bandeja-items-count"><span id="bandejaItemsCount">0</span> item(s)</span>
                    </div>
                    <div class="bandeja-body" id="bandejaBody">
                        <div class="bandeja-empty">
                            <i class="fas fa-inbox"></i>
                            <p>No hay formularios en la bandeja</p>
                        </div>
                    </div>
                    <div class="bandeja-footer">
                        <button class="btn-bandeja-presentar" onclick="presentarDesdeDropdown()"
                            id="btnBandejaPresentar" disabled>
                            Presentar/Pagar
                        </button>
                    </div>
                </div>
            </div>
            <a href="#" class="header-btn">
                <i class="fas fa-envelope"></i>
                Buzón Electrónico
            </a>
            <a href="#" class="header-btn">
                <i class="fas fa-star"></i>
                Favoritos
                <i class="fas fa-caret-down"></i>
            </a>
            <a href="#" class="header-btn" onclick="window.print()">
                <i class="fa-solid fa-print"></i>
                Imprimir
            </a>
        </div>
    </header>

    <!-- BARRA DE USUARIO -->
    <div class="user-bar">
        <div class="user-bar-left">
            <span id="fechaActual"></span>
        </div>
        <div class="welcome-text">
            <span>Bienvenido, <strong id="nombreUsuario">USUARIO</strong></span>
        </div>
        <div class="user-bar-right">
            <span class="domicilio">Domicilio: <span id="estadoDomicilio">Habido</span></span>
            <button class="btn-salir" onclick="cerrarSesion()">Salir</button>
        </div>
    </div>

    <!-- CONTENEDOR PRINCIPAL -->
    <div class="main-container">
        <!-- SIDEBAR -->
        <aside class="sidebar" id="sidebar">
            <div class="sidebar-toggle" onclick="toggleSidebar()">
                <i class="fas fa-chevron-left" id="toggleIcon"></i>
            </div>
            <div class="sidebar-header" onclick="window.location.href='index.php'">
                <i class="fa-solid fa-house"></i>
                <span>Ir al inicio</span>
            </div>
            <nav class="sidebar-menu">
                <div class="menu-section">
                    <div class="menu-title">MIS DECLARACIONES Y PAGOS</div>
                    <div class="menu-subsection">
                        <div class="menu-subtitle collapsed" onclick="toggleSubmenu(this)">
                            <i class="fas fa-caret-right"></i>
                            Presentación y Pago
                        </div>
                        <div class="submenu-items">
                            <div class="menu-subtitle-inner">
                                <i class="fas fa-caret-right"></i>
                                Declara Fácil
                            </div>
                            <a href="index.php" class="menu-item">
                                IGV Renta Mensual - 621
                                <i class="fas fa-chevron-right"></i>
                            </a>
                            <a href="#" class="menu-item">Agentes de Retención IGV - 626</a>
                            <a href="#" class="menu-item">Agentes de Percepción IGV Hidrocarburos - 633</a>
                            <a href="#" class="menu-item">Juegos y Apuestas Deportivas a Distancia e ISC - FV 696</a>
                            <a href="#" class="menu-item">Agentes de Percepción IGV Ventas internas - 697</a>
                            <a href="#" class="menu-item">Impuesto a las Transacciones Financieras (ITF) - 695</a>
                            <a href="#" class="menu-item">Otras Retenciones - Formulario 0617</a>
                            <a href="#" class="menu-item">Impuesto Temporal a los Activos Netos - 0648</a>
                        </div>
                    </div>
                    <div class="menu-subtitle collapsed" onclick="toggleSubmenu(this)">
                        <i class="fas fa-caret-right"></i>
                        Presentación PDT
                    </div>
                    <div class="menu-subtitle" onclick="toggleSubmenu(this)">
                        <i class="fas fa-caret-right"></i>
                        Pago y presentación de otras declaraciones
                    </div>
                    <div class="submenu-items">
                        <a href="#" class="menu-item">Arrendamiento - 1683</a>
                        <a href="rus.php" class="menu-item active">
                            Nuevo RUS - 1611
                            <i class="fas fa-chevron-right"></i>
                        </a>
                        <a href="#" class="menu-item">Trabajadores del Hogar - 1676</a>
                        <a href="#" class="menu-item">Trabajadores Independientes - 616</a>
                    </div>
                </div>
                <div class="menu-section">
                    <div class="menu-subtitle collapsed" onclick="toggleSubmenu(this)">
                        <i class="fas fa-caret-right"></i>
                        Boletas de Pago
                    </div>
                </div>
                <div class="menu-section">
                    <div class="menu-subtitle collapsed" onclick="toggleSubmenu(this)">
                        <i class="fas fa-caret-right"></i>
                        Pago de Aduanas
                    </div>
                </div>
                <div class="menu-section">
                    <div class="menu-subtitle collapsed" onclick="toggleSubmenu(this)">
                        <i class="fas fa-caret-right"></i>
                        Declaraciones Anuales
                    </div>
                </div>
                <div class="menu-section">
                    <div class="menu-title">CONSULTAS</div>
                    <div class="menu-subsection">
                        <div class="menu-subtitle collapsed" onclick="toggleSubmenu(this)">
                            <i class="fas fa-caret-right"></i>
                            Consultas de Presentación y Pago
                        </div>
                        <div class="submenu-items">
                            <a href="#" class="menu-item" onclick="mostrarConsultaDeclaraciones(); return false;">
                                Consulta de Declaraciones y Pagos
                                <i class="fas fa-chevron-right"></i>
                            </a>
                            <a href="#" class="menu-item">Consulta de Constancias</a>
                            <a href="#" class="menu-item">Consulta de NPD</a>
                            <a href="#" class="menu-item">Consulta de Pago de Detracciones</a>
                            <a href="#" class="menu-item">Consulta de Inconsistencias</a>
                        </div>
                    </div>
                </div>
            </nav>
        </aside>

        <!-- CONTENIDO PRINCIPAL -->
        <main class="main-content">
            <!-- NAVEGACIÓN DE PASOS -->
            <div class="steps-nav">
                <div class="steps-container">
                    <button class="step-tab" data-step="1" id="tabStep1" onclick="irAPaso(1)">Seleccione</button>
                    <button class="step-tab active" data-step="2" id="tabStep2" onclick="irAPaso(2)">Complete</button>
                    <button class="step-tab" data-step="3" id="tabStep3" onclick="irAPaso(3)">Presente/Pague</button>
                    <button class="step-tab" data-step="4" id="tabStep4" onclick="irAPaso(4)">Constancia</button>
                </div>
                <div class="steps-info">
                    <span class="importe-total">Importe Total a pagar <strong>S/. <span
                                id="importeTotal">0</span></strong></span>
                    <button class="btn-ayuda">Ayuda General <i class="fas fa-caret-down"></i></button>
                </div>
            </div>

            <!-- PASO 1: SELECCIONE (Oculto visualmente en flujo directo pero existe en DOM) -->
            <div id="step1Content" class="step-content hidden">
                <div class="step-instruction">
                    <p><strong>Paso 1:</strong> Seleccione el formulario.</p>
                </div>
                <!-- Contenido simplificado paso 1 -->
                <div class="form-panel">
                    <div class="panel-body" style="padding: 20px;">
                        <p>Nuevo RUS - 1611 seleccionado.</p>
                        <button class="btn-nav primary" onclick="irAPaso(2)">Siguiente</button>
                    </div>
                </div>
            </div>

            <!-- PASO 2: COMPLETE -->
            <div id="step2Content" class="step-content">
                <div class="step-instruction">
                    <p><strong>Paso 2:</strong> Complete o revise los datos del formulario seleccionado. Luego agréguelo
                        a la bandeja de Declaración y Pago.</p>
                    <div class="instruction-buttons">
                        <button class="btn-action green"><i class="fas fa-undo"></i> Recuperar</button>
                    </div>
                </div>

                <!-- Mensaje contribuyente -->
                <div class="mensaje-contribuyente">
                    <span>Luego de llenar el formulario, asegurese de agregarlo a la BANDEJA.</span>
                    <i class="fas fa-check"></i>
                </div>

                <div class="form-panel" style="border:none">
                    <div class="panel-header">
                        <span class="panel-title">
                            Formulario Virtual N° 1611 - NUEVO RUS
                            <i class="fas fa-question-circle"></i>
                        </span>
                        <div class="panel-actions"><i class="fas fa-star"></i></div>
                    </div>

                    <div class="panel-body" style="padding: 0;">
                        <!-- Tabla de campos estilo SUNAT -->
                        <div class="casillas-grid">

                            <!-- Período -->
                            <div class="casilla-row">
                                <span class="casilla-label">Periodo Tributario:</span>
                                <div class="casilla-input-group">
                                    <span class="casilla-num">007</span>
                                    <input type="month" id="periodo" class="casilla-input" style="background-color: #ededed;">
                                </div>
                            </div>

                            <!-- Rectificatoria -->
                            <div class="casilla-row">
                                <span class="casilla-label">¿Es una declaracion rectificatoria?:</span>
                                <div class="radio-inline">
                                    <label><input type="radio" name="rectificatoria" value="si"> Si</label>
                                    <label><input type="radio" name="rectificatoria" value="no" checked> No</label>
                                </div>
                            </div>

                            <!-- Ingresos Brutos -->
                            <div class="casilla-row">
                                <span class="casilla-label">Total de ingresos brutos:</span>
                                <div class="casilla-input-group">
                                    <span class="casilla-num">507</span>
                                    <input type="text" id="ingresosBrutos" class="casilla-input"
                                        oninput="calcularCategoria()">
                                    <i class="fas fa-question-circle info-icon"></i>
                                </div>
                            </div>

                            <!-- Compras -->
                            <div class="casilla-row">
                                <span class="casilla-label">Total de adquisiciones o compras:</span>
                                <div class="casilla-input-group">
                                    <span class="casilla-num">607</span>
                                    <input type="text" id="compras" class="casilla-input" oninput="calcularCategoria()">
                                    <i class="fas fa-question-circle info-icon"></i>
                                </div>
                            </div>

                            <!-- Categoría -->
                            <div class="casilla-row">
                                <span class="casilla-label">Categoria:</span>
                                <div class="casilla-input-group">
                                    <span class="casilla-num">400</span>
                                    <select id="categoria" class="rus-categoria-select"
                                        onchange="calcularCuotaManual()">
                                        <option value="">Seleccione Categoría</option>
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                    </select>
                                    <i class="fas fa-question-circle info-icon"></i>
                                </div>
                            </div>

                            <!-- Cuota Mensual -->
                            <div class="casilla-row" >
                                <span class="casilla-label">Monto de cuota mensual:</span>
                                <div class="casilla-input-group">
                                    <span class="casilla-num">503</span>
                                    <input type="text" id="cuotaMensual" class="casilla-input calculated" readonly>
                                    <i class="fas fa-question-circle info-icon"></i>
                                </div>
                            </div>

                            <!-- Interés Moratorio -->
                            <div class="casilla-row">
                                <span class="casilla-label">Interés moratorio:</span>
                                <div class="casilla-input-group">
                                    <span class="casilla-num">504</span>
                                    <input type="text" id="interesMoratorio" class="casilla-input calculated" value="0"
                                        oninput="calcularTotalPagar()">
                                    <i class="fas fa-question-circle info-icon"></i>
                                </div>
                            </div>

                            <!-- Compensación -->
                            <div class="casilla-row">
                                <span class="casilla-label">Compensación de las percepciones del IGV:</span>
                                <div class="casilla-input-group">
                                    <span class="casilla-num">509</span>
                                    <input type="text" id="compensacion" class="casilla-input" value="0"
                                        oninput="calcularTotalPagar()">
                                    <i class="fas fa-question-circle info-icon"></i>
                                </div>
                            </div>

                            <!-- Importe a Pagar -->
                            <div class="casilla-row total-row">
                                <span class="casilla-label total-label">Importe a pagar:</span>
                                <div class="casilla-input-group">
                                    <span class="casilla-num">505</span>
                                    <input type="text" id="importePagar" class="casilla-input total-input" readonly>
                                    <i class="fas fa-question-circle info-icon"></i>
                                </div>
                            </div>
                        </div>

                        <!-- Botón Agregar a Bandeja -->
                        <div style="padding: 15px; display: flex; justify-content: flex-end;">
                            <button class="btn-action" style="background-color: #a01830; border-color: #a01830;"
                                onclick="agregarABandeja()">
                                <i class="fas fa-plus"></i> Agregar a bandeja
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 3: PRESENTE/PAGUE ========== -->
            <div id="step3Content" class="step-content hidden">
                <div class="step-instruction">
                    <p><strong>Paso 3:</strong> Presente, si realizará un pago previamente seleccione el medio a
                        utilizar.</p>
                </div>

                <div class="mensaje-advertencia">
                    <span>Sr. Contribuyente una vez que se confirme el(los) pago con su entidad bancaria se le estará
                        generando una boleta de pago por cada tributo pagado.</span>
                    <i class="fas fa-check advertencia-check"></i>
                </div>

                <div class="paso3-layout">
                    <div class="paso3-opciones">
                        <!-- Cargo en Cuenta Bancaria -->
                        <div class="pago-section">
                            <div class="pago-header collapsible" onclick="togglePagoSection(this)">
                                <span>Cargo en Cuenta Bancaria</span>
                                <i class="fas fa-plus"></i>
                            </div>
                            <div class="pago-body">
                                <div class="bancos-grid">
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="bcp">
                                        <div class="banco-logo bcp"><img src="img/logobcp.webp"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="scotiabank">
                                        <div class="banco-logo scotiabank"><img src="img/skotiabank.svg"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="interbank">
                                        <div class="banco-logo interbank"><img src="img/interbank.png"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="bbva">
                                        <div class="banco-logo bbva"><img src="img/bbva.png"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="citibank">
                                        <div class="banco-logo citibank"><img src="img/citibank.png"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="banbif">
                                        <div class="banco-logo banbif"><img src="img/banbif.svg"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="santander">
                                        <div class="banco-logo santander"><img src="img/santader.webp"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="comercio">
                                        <div class="banco-logo comercio"><img src="img/banco-comercio.webp"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="pichincha">
                                        <div class="banco-logo pichincha"><img src="img/pichincha.png"></div>
                                    </label>
                                    <label class="banco-option">
                                        <input type="radio" name="metodoPago" value="gnb">
                                        <div class="banco-logo gnb"><img src="img/bancognb.png"></div>
                                    </label>
                                </div>
                                <p class="nota-banco">Previamente debe haber celebrado un convenio de afiliación con su
                                    banco. Para tal efecto contáctese con su banco o sectorista.</p>
                            </div>
                        </div>

                        <!-- Cargo en Cuenta de Detracciones -->
                        <div class="pago-section">
                            <div class="pago-header collapsible" onclick="togglePagoSection(this)">
                                <span>Cargo en Cuenta de Detracciones - Cuenta Convencional</span>
                                <i class="fas fa-plus"></i>
                            </div>
                            <div class="pago-body">
                                <label class="banco-option banco-nacion">
                                    <input type="radio" name="metodoPago" value="nacion">
                                    <div class="banco-logo nacion">
                                        <img src="img/banco-nacion.png">
                                    </div>
                                </label>
                                <p class="nota-banco">Servicio disponible Lunes a Sábado de 08:00 am. a 08:00 pm.</p>
                            </div>
                        </div>

                        <!-- Tarjeta de Crédito o Débito -->
                        <div class="pago-section">
                            <div class="pago-header collapsible" onclick="togglePagoSection(this)">
                                <span>Tarjeta de Crédito o Débito</span>
                                <i class="fas fa-plus"></i>
                            </div>
                            <div class="pago-body">
                                <label class="banco-option tarjetas-option">
                                    <input type="radio" name="metodoPago" value="tarjeta">
                                    <div class="tarjetas-logos">
                                        <span class="banco-logo tarjeta-visa">
                                            <img src="img/visa.png">
                                        </span>
                                        <span class="banco-logo tarjeta-mc">
                                            <img src="img/mastercad.webp">
                                        </span>
                                        <span class="banco-logo tarjeta-amex">
                                            <img src="img/amex.png">
                                        </span>
                                        <span class="banco-logo tarjeta-diners">
                                            <img src="img/dinners.webp">
                                        </span>
                                    </div>
                                </label>
                                <p class="nota-banco">Seleccione su tarjeta de Crédito o Débito</p>
                            </div>
                        </div>
                    </div>

                    <!-- Panel lateral Importe Total -->
                    <div class="paso3-importe">
                        <div class="importe-total-box">
                            <div class="importe-label">
                                <i class="fas fa-shopping-cart"></i>
                                Importe Total
                            </div>
                            <div class="importe-valor">
                                S/ <span id="importeTotalPago">0</span>
                            </div>
                            <button class="btn-presentar" onclick="confirmarPresentacion()">
                                Presentar/Pagar <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <div class="mensaje-advertencia" style="margin-top: 20px;">
                    "Sr. Contribuyente verifique sus cuentas antes de realizar el pago."
                </div>

                <div class="nav-buttons" style="margin-top: 20px;">
                    <button class="btn-nav" onclick="irAPaso(2)">
                        <i class="fas fa-chevron-left"></i> Anterior
                    </button>
                </div>
            </div>

            <!-- ========== PASO 4: CONSTANCIA ========== -->
            <div id="step4Content" class="step-content hidden">
                <div class="step-instruction">
                    <p><strong>Paso 4:</strong> Constancia agregada y de detalle de Declaración y/o pago del (de los)
                        formulario(s) presentado(s).</p>
                </div>

                <div class="constancia-actions-top">
                    <button class="btn-action-top" onclick="guardarConstanciaRUS()"><i class="fas fa-save"></i>
                        Guardar</button>
                    <button class="btn-action-top" onclick="window.print()"><i class="fas fa-print"></i>
                        Imprimir</button>
                    <button class="btn-action-top"><i class="fas fa-envelope"></i>
                        Enviar</button>
                </div>

                <!-- Tab Resumen de Transacciones (única tab, sin NPS) -->
                <div class="constancia-tab-content" style="display: block;">
                    <div class="constancia-nps-header">Resumen de Transacciones</div>

                    <fieldset class="datos-generales-fieldset">
                        <legend>Datos Generales</legend>
                        <p><strong>RUC:</strong> <span id="constRuc">-----------</span></p>
                        <p><strong>Nombre o Razón Social:</strong> <span id="constRazonSocial">-----------------</span>
                        </p>
                        <p><strong>Fecha de presentación:</strong> <span id="constFecha">--/--/----
                                --:--:--</span></p>
                    </fieldset>

                    <table class="resumen-table">
                        <thead>
                            <tr>
                                <th>Form</th>
                                <th>Descripción</th>
                                <th>N° Orden</th>
                                <th>Período</th>
                                <th>Tributo</th>
                                <th>Nro. Documento</th>
                                <th>Monto de pago</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1611</td>
                                <td>Nuevo RUS</td>
                                <td id="constNumOrden">-----------</td>
                                <td id="constPeriodoT">------</td>
                                <td>Nuevo RUS - Categoría <span id="constCat"></span></td>
                                <td>-</td>
                                <td id="constMonto">S/0</td>
                                <td class="acciones-cell">
                                    <div style="display: flex; flex-direction: column; gap: 5px;">
                                        <a href="#" class="link-accion" onclick="mostrarDetalleDeclaracionRUS()">Ver
                                            detalle</a>
                                        <a href="#" class="link-accion" onclick="verConstanciaDetalle()">Ver
                                            constancia</a>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colspan="6" style="text-align: right;">Cantidad de formularios</td>
                                <td colspan="2">1</td>
                            </tr>
                        </tfoot>
                    </table>

                    <div class="ver-todas-constancias">
                        <a href="#">Ver todas las constancias</a>
                    </div>
                </div>
            </div>

            <!-- Modal Constancia Detalle -->
            <div id="modalConstancia" class="modal-overlay">
                <div class="modal-content modal-constancia-simple">
                    <div class="modal-header-detalle-sunat">
                        <div class="modal-btns-sunat">
                            <button class="btn-modal-sunat" onclick="guardarConstanciaRUSPDF()"><i class="fas fa-save"></i>
                                Guardar</button>
                            <button class="btn-modal-sunat" onclick="imprimirConstanciaRUS()"><i class="fas fa-print"></i>
                                Imprimir</button>
                            <button class="btn-modal-sunat"><i class="fas fa-envelope"></i> Enviar</button>
                        </div>
                        <button class="modal-close-x" onclick="cerrarModalConstancia()">×</button>
                    </div>
                    <div class="modal-body-constancia-simple">
                        <div class="constancia-header-warning">
                            <i class="fas fa-exclamation-triangle"></i>
                            DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS
                        </div>
                        <fieldset class="fieldset-constancia-sunat">
                            <legend>Datos de la Declaración:</legend>
                            <p><strong>RUC:</strong> <span id="modalConstRuc">20100066603</span></p>
                            <p><strong>Razón Social:</strong> <span id="modalConstRazon">JUAN PEREZ</span></p>
                            <p><strong>Período:</strong> <span id="modalConstPeriodo">01/2025</span></p>
                            <p><strong>Tipo de Declaración:</strong> Original</p>
                        </fieldset>
                        <fieldset class="fieldset-constancia-sunat">
                            <legend>Detalle de Pago:</legend>
                            <table class="tabla-tributos-constancia">
                                <thead>
                                    <tr>
                                        <th>Tributo</th>
                                        <th>Monto Pago</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>4131 - NUEVO RUS</td>
                                        <td id="modalConstMonto">S/ 20</td>
                                    </tr>
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td><strong>Total a pagar</strong></td>
                                        <td id="modalConstTotal"><strong>S/ 20</strong></td>
                                    </tr>
                                </tfoot>
                            </table>
                        </fieldset>
                    </div>
                </div>
            </div>

        </main>
    </div>

    <!-- Modal Detalle Declaración (EXACTO COMO PDT 621) -->
    <div id="modalDetalleRUS" class="modal-overlay">
        <div class="modal-content modal-detalle-completo">
            <div class="modal-header-detalle-sunat">
                <div class="modal-btns-sunat">
                    <button class="btn-modal-sunat" onclick="guardarDetalleRUSPDF()"><i class="fas fa-save"></i>
                        Guardar</button>
                    <button class="btn-modal-sunat" onclick="imprimirDetalleRUS()"><i class="fas fa-print"></i>
                        Imprimir</button>
                    <button class="btn-modal-sunat" onclick="enviarDetalleRUS()"><i
                            class="fas fa-envelope"></i> Enviar</button>
                </div>
                <button class="modal-close-x" onclick="cerrarModalDetalleRUS()">×</button>
            </div>
            <div class="modal-body-detalle-completo" id="modalDetalleContenido">
                <!-- AVISO DE SIMULADOR -->
                <div class="constancia-header-warning">
                    <i class="fas fa-exclamation-triangle"></i>
                    DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS
                </div>
                <!-- Encabezado del formulario -->
                <div class="detalle-header-box">
                    <div class="detalle-logo-section">
                        <div class="sunat-title">SUNAT</div>
                        <div class="sunat-subtitle">DECLARACIÓN PAGO</div>
                        <div class="sunat-form-number">1611</div>
                    </div>
                    <div class="detalle-title-section">
                        <h2>Nuevo RUS</h2>
                    </div>
                    <div class="detalle-copia-section">
                        <p>Copia para el Contribuyente</p>
                    </div>
                </div>

                <!-- Datos del contribuyente -->
                <table class="detalle-datos-table">
                    <tr>
                        <td class="label-cell">RUC</td>
                        <td class="value-cell" id="modalDetalleRuc">----------</td>
                        <td class="label-cell"></td>
                        <td class="value-cell"></td>
                    </tr>
                    <tr>
                        <td class="label-cell">Razón Social</td>
                        <td class="value-cell" id="modalDetalleRazon">-----------------</td>
                        <td class="label-cell">Período</td>
                        <td class="value-cell" id="modalDetallePeriodo">------</td>
                    </tr>
                    <tr>
                        <td class="label-cell">Número de Orden</td>
                        <td class="value-cell" id="modalDetalleNumOrden">----------</td>
                        <td class="label-cell">Fecha de Presentación</td>
                        <td class="value-cell" id="modalDetalleFecha">--/--/----</td>
                    </tr>
                    <tr>
                        <td class="label-cell">Tipo de Declaración</td>
                        <td class="value-cell">Original</td>
                        <td class="label-cell">Tipo de Moneda</td>
                        <td class="value-cell">Soles</td>
                    </tr>
                </table>

                <!-- DETALLE RUS -->
                <div class="detalle-seccion">
                    <table class="detalle-casillas-table">
                        <thead>
                            <tr>
                                <th colspan="2">CONCEPTOS</th>
                                <th>IMPORTE (S/)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colspan="2">Total Ingresos Brutos</td>
                                <td class="cas-valor" id="modalDetalleIngresos">0.00</td>
                            </tr>
                            <tr>
                                <td colspan="2">Total Adquisiciones o Compras</td>
                                <td class="cas-valor" id="modalDetalleCompras">0.00</td>
                            </tr>
                            <tr>
                                <td colspan="2">Categoría</td>
                                <td class="cas-valor" id="modalDetalleCat">-</td>
                            </tr>
                            <tr>
                                <td colspan="2">Monto de Cuota Mensual</td>
                                <td class="cas-valor" id="modalDetalleCuota">0.00</td>
                            </tr>
                            <tr>
                                <td colspan="2">Interés Moratorio</td>
                                <td class="cas-valor" id="modalDetalleInteres">0.00</td>
                            </tr>
                            <tr>
                                <td colspan="2">Compensación de Percepciones de IGV</td>
                                <td class="cas-valor" id="modalDetalleCompensacion">0.00</td>
                            </tr>
                            <tr class="fila-total-deuda">
                                <td colspan="2"><strong>IMPORTE A PAGAR</strong></td>
                                <td class="cas-valor"><strong id="modalDetalleTotal">0.00</strong></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <script src="js/rus.js"></script>
    <script>
        // Inicializar submenús collapsed al cargar la página
        document.addEventListener('DOMContentLoaded', function() {
            const collapsedMenus = document.querySelectorAll('.menu-subtitle.collapsed');
            collapsedMenus.forEach(menu => {
                const submenu = menu.nextElementSibling;
                if (submenu && submenu.classList.contains('submenu-items')) {
                    submenu.style.display = 'none';
                }
            });
        });
    </script>
</body>

</html>