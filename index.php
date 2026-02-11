<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SUNAT - Formulario 621 IGV Renta Mensual</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Librería para generar PDFs -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <link rel="stylesheet" href="css/styles.css">
    <style>
        /* Indicador visual para casilla 301 independiente */
        #cas301 {
            background-color: #fffbeb !important;
            border: 2px solid #ffc107 !important;
        }

        #cas301:focus {
            border-color: #0064b0 !important;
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
                            Presentar/Pague/NPS
                        </button>
                    </div>
                </div>
            </div>
            <!-- Dropdown Bandeja -->

            <a href="./buzon_electronico/buzon_electronico.php" class="header-btn">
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
            <div class="sidebar-header" onclick="volverAlInicio()">
                <i class="fa-solid fa-house"></i>
                <span>Ir al inicio</span>
            </div>
            <nav class="sidebar-menu">
                <div class="menu-section">
                    <div class="menu-title">MIS DECLARACIONES Y PAGOS</div>
                    <div class="menu-subsection">
                        <div class="menu-subtitle">
                            <i class="fas fa-caret-right"></i>
                            Presentación y Pago
                        </div>
                        <div class="submenu-items">
                            <div class="menu-subtitle-inner">
                                <i class="fas fa-caret-right"></i>
                                Declara Fácil
                            </div>
                            <a href="#" class="menu-item active" onclick="mostrarFormulario621(); return false;">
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
                    <div class="menu-subtitle collapsed">
                        <i class="fas fa-caret-right"></i>
                        Presentación PDT
                    </div>
                    <div class="menu-subtitle collapsed">
                        <i class="fas fa-caret-right"></i>
                        Pago y presentación de otras declaraciones
                    </div>
                    <div class="submenu-items">
                        <a href="#" class="menu-item">Arrendamiento - 1683</a>
                        <a href="rus.php" class="menu-item">
                            Nuevo RUS - 1611
                            <i class="fas fa-chevron-right"></i>
                        </a>
                        <a href="#" class="menu-item">Trabajadores del Hogar - 1676</a>
                        <a href="#" class="menu-item">Trabajadores Independientes - 616</a>
                    </div>
                </div>
                <div class="menu-section">
                    <div class="menu-subtitle collapsed">
                        <i class="fas fa-caret-right"></i>
                        Boletas de Pago
                    </div>
                </div>
                <div class="menu-section">
                    <div class="menu-subtitle collapsed">
                        <i class="fas fa-caret-right"></i>
                        Pago de Aduanas
                    </div>
                </div>
                <div class="menu-section">
                    <div class="menu-subtitle collapsed">
                        <i class="fas fa-caret-right"></i>
                        Declaraciones Anuales
                    </div>
                </div>
                <div class="menu-section">
                    <div class="menu-title">CONSULTAS</div>
                    <div class="menu-subsection">
                        <div class="menu-subtitle">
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
                    <button class="step-tab active" data-step="1" onclick="irAPaso(1)">Seleccione</button>
                    <button class="step-tab" data-step="2" onclick="irAPaso(2)">Complete</button>
                    <button class="step-tab" data-step="3" onclick="irAPaso(3)">Presente/Pague</button>
                    <button class="step-tab" data-step="4" onclick="irAPaso(4)">Constancia</button>
                </div>
                <div class="steps-info">
                    <span class="importe-total">Importe Total a pagar <strong>S/. <span
                                id="importeTotal">0</span></strong></span>
                    <i class="fas fa-question-circle help-icon"></i>
                    <i class="fas fa-globe help-icon"></i>
                    <button class="btn-ayuda">Ayuda General <i class="fas fa-caret-down"></i></button>
                </div>
            </div>

            <!-- ========== PASO 1: SELECCIONE ========== -->
            <div id="step1Content" class="step-content">
                <div class="step-instruction">
                    <p><strong>Paso 1:</strong> Seleccione el formulario que desea presentar.</p>
                </div>
                <div class="form-panel">
                    <div class="panel-body">
                        <div class="seleccion-formulario">
                            <h3>Seleccione el formulario</h3>
                            <div class="formulario-option selected" onclick="seleccionarFormulario(this)">
                                <input type="radio" name="formulario" value="621" checked>
                                <div class="formulario-info">
                                    <strong>0621 IGV Renta Mensual</strong>
                                    <p>Declaración mensual del Impuesto General a las Ventas y Pago a Cuenta del
                                        Impuesto a la Renta</p>
                                </div>
                            </div>
                        </div>
                        <div class="nav-buttons">
                            <button class="btn-nav primary" onclick="completarPaso1()">
                                Siguiente <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 2: COMPLETE ========== -->
            <div id="step2Content" class="step-content hidden">
                <!-- Instrucción -->
                <div class="step-instruction">
                    <p><strong>Paso 2:</strong> Complete o revise los datos del formulario seleccionado. Luego agréguelo
                        a la bandeja de Declaración y Pago.</p>
                    <div class="instruction-buttons">
                        <button class="btn-action green">
                            <i class="fas fa-undo"></i>
                            Recuperar
                        </button>
                        <button class="btn-action">
                            <i class="fas fa-download"></i>
                            Importar
                        </button>
                        <button class="btn-action">
                            <i class="fas fa-sync"></i>
                            Limpiar
                        </button>
                    </div>
                </div>

                <!-- Mensaje contribuyente -->
                <div class="mensaje-contribuyente">

                    <span>Sr. Contribuyente, luego de llenar el formulario, asegúrese de agregarlo a la bandeja.</span>
                    <i class="fas fa-check"></i>
                </div>

                <!-- Panel Formulario -->
                <div class="form-panel">
                    <div class="panel-header">
                        <span class="panel-title">

                            0621 IGV Renta Mensual
                            <i class="fas fa-question-circle"></i>
                        </span>
                        <div class="panel-actions">
                            <i class="fas fa-star"></i>

                        </div>
                    </div>

                    <!-- Tabs principales -->

                    <div class="tabs-header">
                        <div class="form-tabs">
                            <button class="form-tab active" data-tab="info-general"
                                onclick="cambiarTab('info-general')">Información<br>General</button>
                            <button class="form-tab" data-tab="detalle" onclick="cambiarTab('detalle')">Detalle
                                de<br>Declaración</button>
                            <button class="form-tab" data-tab="determinacion"
                                onclick="cambiarTab('determinacion')">Determinación<br>de la Deuda</button>
                        </div>

                        <div class="panel-actions">
                            <i class="fas fa-cog"></i>
                            <i class="fas fa-caret-down"></i>
                        </div>
                    </div>

                    <!-- ===== TAB: INFORMACIÓN GENERAL ===== -->
                    <div id="tab-info-general" class="tab-content active">
                        <div class="form-section">
                            <div class="section-row three-cols">
                                <div class="form-group-box">
                                    <label class="section-label">Período Tributario</label>
                                    <div class="input-with-icon"
                                        onclick="document.getElementById('periodo').showPicker()">
                                        <label>Período:</label>
                                        <input type="month" id="periodo" class="form-input"
                                            placeholder="Seleccione período">

                                    </div>
                                </div>
                                <div class="form-group-box">
                                    <label class="section-label">Tipo de Declaración:</label>
                                    <div class="input-with-icon">
                                        <label>Declaración:</label>
                                        <select id="tipoDeclaracion" class="form-select">
                                            <option value="">Seleccionar</option>
                                            <option value="original">ORIGINAL</option>
                                            <option value="sustitutoria">SUSTITUTORIA</option>
                                            <option value="rectificatoria">RECTIFICATORIA</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="form-group-box">
                                    <label class="section-label">Tipo de Moneda:</label>
                                    <div class="input-with-icon">
                                        <label>Moneda:</label>
                                        <select id="tipoMoneda" class="form-select" disabled>
                                            <option value="soles">Soles</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <!-- Declaración sin movimiento -->
                            <div class="section-row sin-movimiento-row">
                                <div class="form-group-inline">
                                    <label>¿Presenta declaración sin movimiento?</label>
                                    <div class="radio-group-inline">
                                        <label class="radio-item-inline">
                                            <input type="radio" name="sinMovimiento" value="si"
                                                onchange="toggleSinMovimiento(true)">
                                            <span>Sí</span>
                                        </label>
                                        <label class="radio-item-inline">
                                            <input type="radio" name="sinMovimiento" value="no" checked
                                                onchange="toggleSinMovimiento(false)">
                                            <span>No</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Mensaje amarillo tributos -->
                        <div class="mensaje-tributos">
                            <span>Sr. Contribuyente, seleccione los tributos a declarar.</span>
                        </div>

                        <div class="form-section" id="seccionTributos">
                            <div class="section-row two-cols">
                                <div class="form-group-box">
                                    <label class="subsection-label">Impuesto general a las Ventas:</label>
                                    <div class="checkbox-group">
                                        <label class="checkbox-item">
                                            <input type="checkbox" name="igvCuentaPropia" value="cuenta-propia" checked>
                                            <span>IGV - Cuenta propia</span>
                                        </label>
                                        <label class="checkbox-item sub-item">
                                            <input type="checkbox" name="igvTasa18" value="tasa-18" checked
                                                onchange="onChangeTasa18()">
                                            <span>IGV - Cuenta propia tasa 18%</span>
                                        </label>
                                        <label class="checkbox-item sub-item">
                                            <input type="checkbox" id="igvTasa10" name="igvTasa10"
                                                onchange="togglePreguntasTasa10()">
                                            <span>IGV Tasa Especial 10%</span>
                                        </label>

                                        <!-- Preguntas adicionales para Tasa Especial 10% -->
                                        <div id="preguntasTasa10"
                                            style="display: none; margin-left: 30px; background: #f9f9f9; padding: 15px; border: 1px solid #ddd; margin-top: 10px;">
                                            <p style="color: #666; font-size: 11px; margin-bottom: 15px;">Al haber
                                                seleccionado la tasa especial del 10% declara:</p>

                                            <div style="margin-bottom: 15px;">
                                                <div
                                                    style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                                    <span style="font-size: 11px; flex: 1;">1. Tener como actividad
                                                        principal la actividad de restaurante, hotel o alojamiento
                                                        turístico.</span>
                                                    <div style="display: flex; gap: 15px;">
                                                        <label
                                                            style="display: flex; align-items: center; gap: 5px; font-size: 11px; cursor: pointer;">
                                                            <input type="radio" name="pregunta1Tasa10" value="si"> Sí
                                                        </label>
                                                        <label
                                                            style="display: flex; align-items: center; gap: 5px; font-size: 11px; cursor: pointer;">
                                                            <input type="radio" name="pregunta1Tasa10" value="no"> No
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div style="margin-bottom: 15px;">
                                                <div
                                                    style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                                    <span style="font-size: 11px; flex: 1;">2. Los ingresos por ventas o
                                                        prestación de servicios de las actividades señaladas representan
                                                        por lo menos el 70% del total de sus ingresos.</span>
                                                    <div style="display: flex; gap: 15px;">
                                                        <label
                                                            style="display: flex; align-items: center; gap: 5px; font-size: 11px; cursor: pointer;">
                                                            <input type="radio" name="pregunta2Tasa10" value="si"> Sí
                                                        </label>
                                                        <label
                                                            style="display: flex; align-items: center; gap: 5px; font-size: 11px; cursor: pointer;">
                                                            <input type="radio" name="pregunta2Tasa10" value="no"> No
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div style="margin-bottom: 15px;">
                                                <div
                                                    style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                                    <span style="font-size: 11px; flex: 1;">3. Tener ventas anuales de
                                                        hasta 1700 UIT.</span>
                                                    <div style="display: flex; gap: 15px;">
                                                        <label
                                                            style="display: flex; align-items: center; gap: 5px; font-size: 11px; cursor: pointer;">
                                                            <input type="radio" name="pregunta3Tasa10" value="si"> Sí
                                                        </label>
                                                        <label
                                                            style="display: flex; align-items: center; gap: 5px; font-size: 11px; cursor: pointer;">
                                                            <input type="radio" name="pregunta3Tasa10" value="no"> No
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <div
                                                    style="display: flex; justify-content: space-between; align-items: center;">
                                                    <span style="font-size: 11px; flex: 1;">4. No formar parte de un
                                                        grupo económico y no tener vinculación económica con otras
                                                        empresas o grupos económicos nacionales o extranjeros.</span>
                                                    <div style="display: flex; gap: 15px;">
                                                        <label
                                                            style="display: flex; align-items: center; gap: 5px; font-size: 11px; cursor: pointer;">
                                                            <input type="radio" name="pregunta4Tasa10" value="si"> Sí
                                                        </label>
                                                        <label
                                                            style="display: flex; align-items: center; gap: 5px; font-size: 11px; cursor: pointer;">
                                                            <input type="radio" name="pregunta4Tasa10" value="no"> No
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <label class="checkbox-item">
                                            <input type="checkbox" name="igvEstabilidad" value="estabilidad">
                                            <span>Con convenio de estabilidad</span>
                                        </label>
                                    </div>

                                    <label class="subsection-label" style="margin-top: 20px;">Impuesto a las Ventas al
                                        arroz Pilado:</label>
                                    <div class="checkbox-group">
                                        <label class="checkbox-item">
                                            <input type="checkbox" name="ivap" value="ivap">
                                            <span>IVAP</span>
                                        </label>
                                    </div>
                                </div>
                                <div class="form-group-box">
                                    <label class="subsection-label">Impuesto a la Renta/Régimen de Renta:</label>
                                    <div class="radio-group vertical">
                                        <label class="radio-item">
                                            <input type="radio" name="regimenRenta" value="general">
                                            <span>Régimen General</span>
                                        </label>
                                        <label class="radio-item">
                                            <input type="radio" name="regimenRenta" value="especial">
                                            <span>Régimen Especial</span>
                                        </label>
                                        <label class="radio-item">
                                            <input type="radio" name="regimenRenta" value="mype" checked>
                                            <span>Régimen Tributario MYPE</span>
                                        </label>
                                        <label class="radio-item">
                                            <input type="radio" name="regimenRenta" value="amazonia">
                                            <span>Régimen Amazonia</span>
                                        </label>
                                        <label class="radio-item">
                                            <input type="radio" name="regimenRenta" value="estabilidad">
                                            <span>Con convenio de Estabilidad - Pagos a cuenta de Renta</span>
                                        </label>
                                        <label class="radio-item">
                                            <input type="radio" name="regimenRenta" value="agrario">
                                            <span>Régimen Agrario – Ley 31110</span>
                                        </label>
                                        <label class="radio-item">
                                            <input type="radio" name="regimenRenta" value="acuicultura">
                                            <span>Acuicultura – Ley 31666</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>



                        <div style="margin-top: 20px; padding-top: 15px;">
                            <div class="form-group-inline">
                                <label>¿Ha realizado ventas no gravadas con el IGV en los últimos 12 meses?</label>
                                <div class="radio-group-inline">
                                    <label class="radio-item-inline">
                                        <input type="radio" name="ventasNoGravadas" value="si"
                                            onchange="toggleCasilla173(true)">
                                        <span>Sí</span>
                                    </label>
                                    <label class="radio-item-inline">
                                        <input type="radio" name="ventasNoGravadas" value="no" checked
                                            onchange="toggleCasilla173(false)">
                                        <span>No</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div class="nav-buttons-center">
                            <button class="btn-nav primary btn-siguiente" onclick="cambiarTab('detalle')">
                                Siguiente <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>

                    <!-- ===== TAB: DETALLE DE DECLARACIÓN ===== -->
                    <div id="tab-detalle" class="tab-content">
                        <!-- Sub-tabs IGV / IVAP / Renta -->
                        <div class="sub-tabs">
                            <button class="sub-tab active" data-subtab="igv" onclick="cambiarSubTab('igv')">IGV</button>
                            <button class="sub-tab" data-subtab="ivap" onclick="cambiarSubTab('ivap')">IVAP</button>
                            <button class="sub-tab" data-subtab="renta" onclick="cambiarSubTab('renta')">Renta</button>
                        </div>

                        <!-- Sub-sub-tabs Ventas / Compras / Reporte -->
                        <div id="subtab-igv" class="subtab-content active">
                            <div class="sub-sub-tabs">
                                <button class="sub-sub-tab active" data-subsubtab="ventas"
                                    onclick="cambiarSubSubTab('ventas')">Ventas</button>
                                <button class="sub-sub-tab" data-subsubtab="compras"
                                    onclick="cambiarSubSubTab('compras')">Compras</button>
                                <button class="sub-sub-tab" data-subsubtab="reporte"
                                    onclick="cambiarSubSubTab('reporte')">Reporte de inconsistencias</button>
                            </div>

                            <!-- VENTAS -->
                            <div id="subsubtab-ventas" class="subsubtab-content active">
                                <div class="casillas-grid">
                                    <div class="casilla-row">
                                        <span class="casilla-label">Ventas Netas Gravadas</span>
                                        <button class="btn-ver">Ver</button>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">100</span>
                                            <input type="text" id="cas100" class="casilla-input" value=""
                                                onchange="calcularTotales()">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">101</span>
                                            <input type="text" id="cas101" class="casilla-input calculated" value=""
                                                readonly>
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>

                                    <div class="casilla-row">
                                        <span class="casilla-label">Descuentos concedidos y/o Dev de ventas</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">102</span>
                                            <input type="text" id="cas102" class="casilla-input" value=""
                                                onchange="calcularTotales()">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">103</span>
                                            <input type="text" id="cas103" class="casilla-input calculated" value="">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>

                                    <div class="casilla-row">
                                        <span class="casilla-label">Exportaciones facturadas en el periodo (bienes y
                                            servicios).</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">106</span>
                                            <input type="text" id="cas106" class="casilla-input" value="">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <div class="casilla-row" id="casilla127-row">
                                        <span class="casilla-label">Exportaciones embarcadas en el periodo (incluye
                                            exportación de servicios).</span>
                                        <div class="casilla-input-group casilla-clickeable"
                                            onclick="abrirModalCasilla127()" title="Haga clic para abrir el asistente">
                                            <span class="casilla-num">127</span>
                                            <input type="text" id="cas127"
                                                class="casilla-input editable-yellow casilla-modal-trigger" value=""
                                                readonly tabindex="0"
                                                onkeydown="if(event.key==='Enter') abrirModalCasilla127()">
                                            <i class="fas fa-question-circle info-icon"
                                                onclick="event.stopPropagation(); abrirModalCasilla127()"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <!-- Casillas adicionales para ventas no gravadas - OCULTAS por defecto -->
                                    <div class="casilla-row casilla-ventas-no-gravadas" id="casilla105-row"
                                        style="display: none;">
                                        <span class="casilla-label">Ventas no gravadas (sin considerar export)</span>
                                        <div class="casilla-input-group casilla-clickeable"
                                            onclick="abrirModalCasilla105()" title="Haga clic para abrir el asistente">
                                            <span class="casilla-num">105</span>
                                            <input type="text" id="cas105"
                                                class="casilla-input editable-yellow casilla-modal-trigger" value=""
                                                readonly tabindex="0"
                                                onkeydown="if(event.key==='Enter') abrirModalCasilla105()">
                                            <i class="fas fa-question-circle info-icon"
                                                onclick="event.stopPropagation(); abrirModalCasilla105()"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <div class="casilla-row casilla-ventas-no-gravadas" id="casilla109-row"
                                        style="display: none;">
                                        <span class="casilla-label">Ventas no gravadas sin efecto en ratio</span>
                                        <div class="casilla-input-group casilla-clickeable"
                                            onclick="abrirModalCasilla109()" title="Haga clic para abrir el asistente">
                                            <span class="casilla-num">109</span>
                                            <input type="text" id="cas109"
                                                class="casilla-input editable-yellow casilla-modal-trigger" value=""
                                                readonly tabindex="0"
                                                onkeydown="if(event.key==='Enter') abrirModalCasilla109()">
                                            <i class="fas fa-question-circle info-icon"
                                                onclick="event.stopPropagation(); abrirModalCasilla109()"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <div class="casilla-row">
                                        <span class="casilla-label">Otras ventas (inc. ii), num 6.2 Art. 6 del
                                            Reglam</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">112</span>
                                            <input type="text" id="cas112" class="casilla-input" value="">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <div class="casilla-row total-row">
                                        <span class="casilla-label total-label">TOTAL VENTAS</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">131</span>
                                            <input type="text" id="cas131" class="casilla-input calculated total-input"
                                                value="" readonly>
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>
                                </div>

                                <div class="nav-buttons">
                                    <button class="btn-nav" onclick="cambiarTab('info-general')">
                                        <i class="fas fa-chevron-left"></i> Anterior
                                    </button>
                                    <button class="btn-nav primary" onclick="cambiarSubSubTab('compras')">
                                        Siguiente <i class="fas fa-chevron-right"></i>
                                    </button>
                                </div>
                            </div>

                            <!-- COMPRAS -->
                            <div id="subsubtab-compras" class="subsubtab-content">
                                <div class="casillas-grid">
                                    <div class="casilla-row">
                                        <span class="casilla-label">Compras Netas Destinadas a vtas. gravadas</span>
                                        <button class="btn-ver">Ver</button>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">107</span>
                                            <input type="text" id="cas107" class="casilla-input" value=""
                                                onchange="calcularTotales()">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">108</span>
                                            <input type="text" id="cas108" class="casilla-input calculated" value=""
                                                readonly>
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>

                                    <div class="casilla-row">
                                        <span class="casilla-label">Compras Netas tasa 10% Ley N° 31556 (8% IGV + 2%
                                            IPM) destinadas a Vtas Gravadas</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">156</span>
                                            <input type="text" id="cas156" class="casilla-input" value=""
                                                onchange="calcularTotales()">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">157</span>
                                            <input type="text" id="cas157" class="casilla-input calculated" value="">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>

                                    <!-- Casilla 110/111 - Compras Netas Destinadas a vtas. grav y no grav (NACIONALES) - OCULTA por defecto -->
                                    <div class="casilla-row casilla-compras-no-gravadas" id="casilla110-row"
                                        style="display: none;">
                                        <span class="casilla-label">Compras Netas Destinadas a vtas. grav y no
                                            grav</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">110</span>
                                            <input type="text" id="cas110" class="casilla-input" value=""
                                                onchange="calcularTotales()">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">111</span>
                                            <input type="text" id="cas111" class="casilla-input calculated" value=""
                                                readonly>
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>

                                    <div class="casilla-row">
                                        <span class="casilla-label">Compras Netas Destinadas a vtas. no grav</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">113</span>
                                            <input type="text" id="cas113" class="casilla-input" value="">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <div class="casilla-row">
                                        <span class="casilla-label">Compras Netas Destinadas a vtas. grav -
                                            Import</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">114</span>
                                            <input type="text" id="cas114" class="casilla-input" value=""
                                                onchange="calcularTotales()">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">115</span>
                                            <input type="text" id="cas115" class="casilla-input calculated" value="">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>

                                    <!-- Casillas adicionales para ventas no gravadas - OCULTAS por defecto -->
                                    <div class="casilla-row casilla-compras-no-gravadas" id="casilla116-row"
                                        style="display: none;">
                                        <span class="casilla-label">Compras Netas Destin vtas grav y no grav -
                                            Import</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">116</span>
                                            <input type="text" id="cas116" class="casilla-input" value=""
                                                onchange="calcularTotales()">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">117</span>
                                            <input type="text" id="cas117" class="casilla-input calculated" value=""
                                                readonly>
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>

                                    <div class="casilla-row casilla-compras-no-gravadas" id="casilla119-row"
                                        style="display: none;">
                                        <span class="casilla-label">Compras Importadas Destinadas a no gravadas</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">119</span>
                                            <input type="text" id="cas119" class="casilla-input" value=""
                                                onchange="calcularTotales()">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <div class="casilla-row">
                                        <span class="casilla-label">Compras Internas no gravadas</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">120</span>
                                            <input type="text" id="cas120" class="casilla-input" value="">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <div class="casilla-row">
                                        <span class="casilla-label">Compras Importadas no gravadas</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">122</span>
                                            <input type="text" id="cas122" class="casilla-input editable-yellow"
                                                value="">
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                        <div class="casilla-input-group"></div>
                                    </div>

                                    <div class="casilla-row total-row">
                                        <span class="casilla-label total-label">TOTAL COMPRAS</span>
                                        <div class="casilla-input-group">
                                            <span class="casilla-num">178</span>
                                            <input type="text" id="cas178" class="casilla-input calculated total-input"
                                                value="" readonly>
                                            <i class="fas fa-question-circle info-icon"></i>
                                        </div>
                                    </div>

                                    <div class="casilla-row" id="casilla173-row" style="display: none;">
                                        <span class="casilla-label">Coeficiente</span>
                                        <div class="casilla-input-group casilla-clickeable"
                                            onclick="abrirModalCoeficiente173()"
                                            title="Haga clic para abrir el asistente">
                                            <span class="casilla-num">173</span>
                                            <input type="text" id="cas173"
                                                class="casilla-input editable-yellow casilla-modal-trigger" value=""
                                                readonly tabindex="0"
                                                onkeydown="if(event.key==='Enter') abrirModalCoeficiente173()">
                                            <i class="fas fa-question-circle info-icon"
                                                onclick="event.stopPropagation(); abrirModalCoeficiente173()"></i>
                                        </div>
                                    </div>
                                </div>

                                <div class="nav-buttons">
                                    <button class="btn-nav" onclick="cambiarSubSubTab('ventas')">
                                        <i class="fas fa-chevron-left"></i> Anterior
                                    </button>
                                    <button class="btn-nav primary" onclick="cambiarSubTab('renta')">
                                        Siguiente <i class="fas fa-chevron-right"></i>
                                    </button>
                                </div>
                            </div>

                            <!-- REPORTE DE INCONSISTENCIAS -->
                            <div id="subsubtab-reporte" class="subsubtab-content">
                                <div class="empty-state">
                                    <i class="fas fa-check-circle"></i>
                                    <p>No se encontraron inconsistencias en su declaración.</p>
                                </div>
                            </div>
                        </div>

                        <!-- IVAP -->
                        <div id="subtab-ivap" class="subtab-content">
                            <div class="empty-state">
                                <i class="fas fa-info-circle"></i>
                                <p>No está afecto al IVAP.</p>
                            </div>
                        </div>

                        <!-- RENTA -->
                        <div id="subtab-renta" class="subtab-content">
                            <!--
                            <div class="renta-questions">
                                <div class="question-row">
                                    <span class="question-text">
                                        <a href="#" class="link-blue">¿El coeficiente del PDT 625</a> con Estado de Ganancias y Pérdidas al 31 de julio es menor al límite previsto en la tabla II de Acápite del Artículo 85° de la LIR, correspondiente al mes en que afectuó la suspensión?
                                    </span>
                                    <div class="radio-inline">
                                        <label><input type="radio" name="coefPdt625" value="si"> Sí</label>
                                        <label><input type="radio" name="coefPdt625" value="no" checked> No</label>
                                    </div>
                                </div>

                                <div class="question-row">
                                    <span class="question-text">
                                        <a href="#" class="link-blue">¿Ha presentado un formulario 625</a> con estado de Ganancias y Perdidas actualizadas al 31 de julio con el que suspende sus pagos a cuenta?
                                    </span>
                                    <div class="radio-inline">
                                        <label><input type="radio" name="form625" value="si"> Sí</label>
                                        <label><input type="radio" name="form625" value="no" checked> No</label>
                                    </div>
                                </div>
                            </div>
                            -->
                            <div class="casillas-grid renta-casillas">
                                <div class="casilla-row">
                                    <span class="casilla-label">Coeficiente - Art 85° inc a</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">380</span>
                                        <input type="text" id="cas380" class="casilla-input calculated" value="0.0000"
                                            readonly>
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row">
                                    <span class="casilla-label">Porcentaje - Art 85° inc b</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">315</span>
                                        <input type="text" id="cas315" class="casilla-input calculated" value="1.0">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row">
                                    <span class="casilla-label">Coeficiente Calculado (aplicado para el Cálculo de la
                                        Cas312):</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">894</span>
                                        <input type="text" id="cas894" class="casilla-input calculated" value="0.0100"
                                            readonly>
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row">
                                    <span class="casilla-label">Ingresos Netos</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">301</span>
                                        <input type="text" id="cas301" class="casilla-input" value=""
                                            onchange="calcularTotales()">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">312</span>
                                        <input type="text" id="cas312" class="casilla-input calculated" value=""
                                            readonly>
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>
                            </div>

                            <div class="mensaje-info">
                                <i class="fas fa-info-circle"></i>
                                <span>Estimado(a) contribuyente, el monto de la casilla 301 se propone con información
                                    de su registro de ventas, de considerarlo necesario, ajustar el monto de acuerdo a
                                    la normativa correspondiente.</span>
                                <button class="btn-close-msg">×</button>
                            </div>

                            <div class="nav-buttons">
                                <button class="btn-nav" onclick="irDeRentaACompras()">
                                    <i class="fas fa-chevron-left"></i> Anterior
                                </button>
                                <button class="btn-nav primary" onclick="cambiarTab('determinacion')">
                                    Siguiente <i class="fas fa-chevron-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- ===== TAB: DETERMINACIÓN DE LA DEUDA ===== -->
                    <div id="tab-determinacion" class="tab-content">
                        <div class="determinacion-section">
                            <div class="section-header collapsible">
                                <i class="fas fa-caret-down"></i>
                                <span>Aplicación de saldos a favor y otros créditos</span>
                            </div>

                            <div class="determinacion-grid">
                                <div class="grid-header">
                                    <span></span>
                                    <span class="header-igv">IGV</span>
                                    <span class="header-renta">RENTA</span>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Impuesto resultante o Saldo a favor</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">140</span>
                                        <input type="text" id="cas140" class="casilla-input" value="-826">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">302</span>
                                        <input type="text" id="cas302" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Saldo a favor del periodo anterior</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">145</span>
                                        <input type="text" id="cas145" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">303</span>
                                        <input type="text" id="cas303" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Tributo a pagar o saldo a favor</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">184</span>
                                        <input type="text" id="cas184" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">304</span>
                                        <input type="text" id="cas304" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Percepciones del período</span>
                                    <div class="casilla-input-group casilla-clickeable" onclick="abrirModalCasilla171()"
                                        title="Haga clic o presione Enter para abrir el asistente">
                                        <span class="casilla-num">171</span>
                                        <input type="text" id="cas171"
                                            class="casilla-input editable-yellow casilla-modal-trigger" value=""
                                            readonly tabindex="0"
                                            onkeydown="if(event.key==='Enter') abrirModalCasilla171()">
                                        <i class="fas fa-question-circle info-icon"
                                            onclick="event.stopPropagation(); abrirModalCasilla171()"></i>
                                    </div>
                                </div>
                                <div class="casilla-row-det">
                                    <span class="casilla-label">Saldos de percepciones de períodos anteriores</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">168</span>
                                        <input type="text" id="cas168" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Saldo de percepciones no aplicadas</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">164</span>
                                        <input type="text" id="cas164" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Retenciones del período</span>
                                    <div class="casilla-input-group casilla-clickeable" onclick="abrirModalCasilla179()"
                                        title="Haga clic o presione Enter para abrir el asistente">
                                        <span class="casilla-num">179</span>
                                        <input type="text" id="cas179"
                                            class="casilla-input editable-yellow casilla-modal-trigger" value=""
                                            readonly tabindex="0"
                                            onkeydown="if(event.key==='Enter') abrirModalCasilla179()">
                                        <i class="fas fa-question-circle info-icon"
                                            onclick="event.stopPropagation(); abrirModalCasilla179()"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">326</span>
                                        <input type="text" id="cas326" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Saldo de Retenciones de períodos anteriores</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">169</span>
                                        <input type="text" id="cas169" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Saldo de retenciones no aplicadas</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">165</span>
                                        <input type="text" id="cas165" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Compensación saldo a favor del exportador</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">305</span>
                                        <input type="text" id="cas305" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Impuestos temporal a los activos netos</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">328</span>
                                        <input type="text" id="cas328" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Pagos a Cuenta en exceso</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">336</span>
                                        <input type="text" id="cas336" class="casilla-input editable-yellow" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det subtotal-row">
                                    <span class="casilla-label">SUB TOTAL</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">681</span>
                                        <input type="text" id="cas681" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">682</span>
                                        <input type="text" id="cas682" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Pagos previos</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">185</span>
                                        <input type="text" id="cas185" class="casilla-input editable-yellow" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">317</span>
                                        <input type="text" id="cas317" class="casilla-input editable-yellow" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det">
                                    <span class="casilla-label">Interés moratorio</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">187</span>
                                        <input type="text" id="cas187" class="casilla-input editable-yellow" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">319</span>
                                        <input type="text" id="cas319" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det total-row">
                                    <span class="casilla-label">Total Deuda Tributaria</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">188</span>
                                        <input type="text" id="cas188" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">324</span>
                                        <input type="text" id="cas324" class="casilla-input" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>

                                <div class="casilla-row-det importe-row">
                                    <span class="casilla-label">Importe a Pagar</span>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">189</span>
                                        <input type="text" id="cas189" class="casilla-input editable-yellow" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                    <div class="casilla-input-group">
                                        <span class="casilla-num">307</span>
                                        <input type="text" id="cas307" class="casilla-input editable-yellow" value="">
                                        <i class="fas fa-question-circle info-icon"></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="nav-buttons">
                            <button class="btn-nav" onclick="irDeDeterminacionARenta()">
                                <i class="fas fa-chevron-left"></i> Anterior
                            </button>
                            <button class="btn-nav success" onclick="agregarABandeja()">
                                <i class="fas fa-plus"></i> Agregar a bandeja
                            </button>
                            <button class="btn-nav primary" onclick="validarFormulario()">
                                <i class="fas fa-check"></i> Validar
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- ========== PASO 3: PRESENTE/PAGUE ========== -->
            <div id="step3Content" class="step-content hidden">
                <div class="step-instruction">
                    <p><strong>Paso 3:</strong> Presente, si realizará un pago previamente seleccione el medio a
                        utilizar o genere el Número de Pago SUNAT (NPS).</p>
                </div>

                <div class="mensaje-advertencia">
                    <span>Sr. Contribuyente una vez que se confirme el(los) pago con su entidad bancaria se le estará
                        generando una boleta de pago por cada tributo pagado. Excepto si usted elige como medio de pago
                        NPS.</span>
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

                        <!-- NPS - Número de Pago SUNAT -->
                        <div class="pago-section">
                            <div class="pago-header collapsible" onclick="togglePagoSection(this)">
                                <span>NPS - Número de Pago SUNAT</span>
                                <i class="fas fa-plus"></i>
                            </div>
                            <div class="pago-body">
                                <label class="banco-option nps-option">
                                    <input type="radio" name="metodoPago" value="nps">
                                    <div class="nps-logo-container">
                                        <div class="nps-logo">nps</div>

                                    </div>
                                </label>
                                <p class="nota-banco">NPS - Número de Pago SUNAT.</p>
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
                    <button class="btn-action-top" onclick="guardarConstancia()"><i class="fas fa-save"></i>
                        Guardar</button>
                    <button class="btn-action-top" onclick="imprimirConstancia()"><i class="fas fa-print"></i>
                        Imprimir</button>
                    <button class="btn-action-top" onclick="enviarConstancia()"><i class="fas fa-envelope"></i>
                        Enviar</button>
                </div>

                <!-- Tabs de Constancia -->
                <div class="constancia-tabs">
                    <button class="constancia-tab" data-consttab="nps" onclick="cambiarConstanciaTab('nps')">Constancia
                        NPS</button>
                    <button class="constancia-tab" data-consttab="resumen"
                        onclick="cambiarConstanciaTab('resumen')">Resumen de Transacciones</button>
                </div>

                <!-- Tab Constancia NPS -->
                <div id="constancia-nps" class="constancia-tab-content" style="display: none;">
                    <div class="constancia-nps-header">Constancia NPS</div>

                    <div class="nps-info-box">
                        <p class="nps-numero"><strong>Número de Pago SUNAT:</strong> <span
                                id="npsNumero">0000000000000</span></p>

                        <p class="nps-instruccion">Usted puede realizar el pago hasta el <strong
                                id="npsFechaLimite">--/--/----</strong>. Se muestra el importe a pagar, actualizado
                            durante los 3 primeros días:</p>

                        <table class="nps-dias-table">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>DIA 1</th>
                                    <th>DIA 2</th>
                                    <th>DIA 3</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Fecha de Pago</td>
                                    <td id="npsDia1Fecha">--/--/----</td>
                                    <td id="npsDia2Fecha">--/--/----</td>
                                    <td id="npsDia3Fecha">--/--/----</td>
                                </tr>
                                <tr>
                                    <td>Monto Proyectado</td>
                                    <td id="npsDia1Monto">S/ 0</td>
                                    <td id="npsDia2Monto">S/ 0</td>
                                    <td id="npsDia3Monto">S/ 0</td>
                                </tr>
                            </tbody>
                        </table>

                        <p class="nps-bancos">Pague en cualquier oficina de los bancos Scotiabank, Interbank, Banco de
                            Crédito BCP, BBVA, Nación y BanBif. También está disponible el pago en los Agentes BCP del
                            Banco de Crédito, Agentes MultiRed del Banco de la Nación y Agentes Interbank. Además, en
                            los portales web bancarios del Scotiabank y Banco de Crédito BCP.</p>

                        <p class="nps-importante"><strong>IMPORTANTE:</strong> El presente documento no es una
                            constancia de pago.</p>
                    </div>

                    <table class="nps-tributos-table">
                        <thead>
                            <tr>
                                <th>Período</th>
                                <th>Tributos</th>
                                <th>-</th>
                                <th colspan="3">Pago</th>
                            </tr>
                            <tr class="subheader">
                                <th></th>
                                <th></th>
                                <th></th>
                                <th id="npsPagoFecha1">--/--/----</th>
                                <th id="npsPagoFecha2">--/--/----</th>
                                <th id="npsPagoFecha3">--/--/----</th>
                            </tr>
                        </thead>
                        <tbody id="npsTributosBody">
                            <tr>
                                <td id="npsPeriodoTributo">------</td>
                                <td>3121-RENTA - REGIMEN MYPE TRIBUTARIO</td>
                                <td>-</td>
                                <td id="npsTributoMonto1">S/ 0</td>
                                <td id="npsTributoMonto2">S/ 0</td>
                                <td id="npsTributoMonto3">S/ 0</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colspan="3"><strong>Total</strong></td>
                                <td id="npsTotal1">S/ 0</td>
                                <td id="npsTotal2">S/ 0</td>
                                <td id="npsTotal3">S/ 0</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <!-- Tab Resumen de Transacciones -->
                <div id="constancia-resumen" class="constancia-tab-content">
                    <div class="constancia-nps-header">Resumen de Transacciones</div>

                    <fieldset class="datos-generales-fieldset">
                        <legend>Datos Generales</legend>
                        <p><strong>RUC:</strong> <span id="resumenRuc">-----------</span></p>
                        <p><strong>Nombre o Razón Social:</strong> <span
                                id="resumenRazonSocial">-----------------</span></p>
                        <p><strong>Fecha de presentación:</strong> <span id="resumenFechaPresentacion">--/--/----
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
                                <td>0621</td>
                                <td>IGV Renta Mensual</td>
                                <td id="resumenNumOrden">-----------</td>
                                <td id="resumenPeriodo">------</td>
                                <td>Varios</td>
                                <td>-</td>
                                <td>S/0</td>
                                <td class="acciones-cell">
                                    <a href="#" class="link-accion" onclick="mostrarDetalleDeclaracion()">Ver
                                        detalle</a>
                                    <a href="#" class="link-accion" onclick="verConstancia()">Ver constancia</a>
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

                <!-- Modal Ver Detalle (Simplificado como SUNAT) -->
                <!-- Modal Ver Detalle (Desglose completo como SUNAT) -->
                <div id="modalDetalle" class="modal-overlay">
                    <div class="modal-content modal-detalle-completo">
                        <div class="modal-header-detalle-sunat">
                            <div class="modal-btns-sunat">
                                <button class="btn-modal-sunat" onclick="guardarDetalle()"><i class="fas fa-save"></i>
                                    Guardar</button>
                                <button class="btn-modal-sunat" onclick="imprimirDetalle()"><i class="fas fa-print"></i>
                                    Imprimir</button>
                                <button class="btn-modal-sunat" onclick="enviarDetalle()"><i
                                        class="fas fa-envelope"></i> Enviar</button>
                            </div>
                            <button class="modal-close-x" onclick="cerrarModalDetalle()">×</button>
                        </div>
                        <div class="modal-body-detalle-completo" id="detalleContenido">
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
                                    <div class="sunat-form-number">621</div>
                                </div>
                                <div class="detalle-title-section">
                                    <h2>IGV Renta Mensual</h2>
                                </div>
                                <div class="detalle-copia-section">
                                    <p>Copia para el Contribuyente (Pag. 1)</p>
                                </div>
                            </div>

                            <!-- Datos del contribuyente -->
                            <table class="detalle-datos-table">
                                <tr>
                                    <td class="label-cell">RUC</td>
                                    <td class="value-cell" id="detalleRuc">----------</td>
                                    <td class="label-cell"></td>
                                    <td class="value-cell"></td>
                                </tr>
                                <tr>
                                    <td class="label-cell">Razón Social</td>
                                    <td class="value-cell" id="detalleRazonSocial">-----------------</td>
                                    <td class="label-cell">Período</td>
                                    <td class="value-cell" id="detallePeriodo">------</td>
                                </tr>
                                <tr>
                                    <td class="label-cell">Número de Orden</td>
                                    <td class="value-cell" id="detalleNumOrden">----------</td>
                                    <td class="label-cell">Fecha de Presentación</td>
                                    <td class="value-cell" id="detalleFechaPres">--/--/----</td>
                                </tr>
                                <tr>
                                    <td class="label-cell">Tipo de Declaración</td>
                                    <td class="value-cell" id="detalleTipoDecl">Original</td>
                                    <td class="label-cell">Tipo de Moneda</td>
                                    <td class="value-cell">Soles</td>
                                </tr>
                            </table>

                            <!-- IGV VENTAS -->
                            <div class="detalle-seccion">

                                <table class="detalle-casillas-table">
                                    <thead>
                                        <tr>
                                            <th colspan="2" rowspan="2">IGV VENTAS</th>
                                            <th colspan="4" class="header-grupo">IGV CUENTA PROPIA</th>
                                        </tr>
                                        <tr>

                                            <th colspan="2">BASE</th>
                                            <th colspan="2">TRIBUTO</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td class="" rowspan="7">GRAVADAS</td>
                                            <td>Ventas Netas</td>
                                            <td class="cas-num">100</td>
                                            <td class="cas-valor" id="det100">0.00</td>
                                            <td class="cas-num">101</td>
                                            <td class="cas-valor" id="det101">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Ventas Netas Ley Nº 31556 10%</td>
                                            <td class="cas-num">154</td>
                                            <td class="cas-valor" id="det154">0.00</td>
                                            <td class="cas-num">155</td>
                                            <td class="cas-valor" id="det155">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Descuentos concedidos y/o devoluciones de ventas</td>
                                            <td class="cas-num">102</td>
                                            <td class="cas-valor" id="det102">0.00</td>
                                            <td class="cas-num">103</td>
                                            <td class="cas-valor" id="det103">0.00</td>
                                        </tr>
                                        <tr>

                                            <td>Ventas de bienes (Ley 27037 inc. 11.1, 11.2, 12.3 y 12.4)</td>
                                            <td class="cas-num">160</td>
                                            <td class="cas-valor" id="det160">0.00</td>
                                            <td class="cas-num">161</td>
                                            <td class="cas-valor" id="det161">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Descuentos y Devoluciones (Ley 27037)</td>
                                            <td class="cas-num">162</td>
                                            <td class="cas-valor" id="det162">0.00</td>
                                            <td class="cas-num">163</td>
                                            <td class="cas-valor" id="det163">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Exportaciones Facturadas en el período</td>
                                            <td class="cas-num">106</td>
                                            <td class="cas-valor" id="det106">0.00</td>
                                            <td rowspan="6" colspan="2"></td>

                                        </tr>
                                        <tr>
                                            <td>Exportaciones Embarcadas en el período</td>
                                            <td class="cas-num">127</td>
                                            <td class="cas-valor" id="det127">0.00</td>

                                        </tr>
                                        <tr>
                                            <td colspan="2">Ventas no Gravadas (Sin considerar exportaciones)</td>
                                            <td class="cas-num">105</td>
                                            <td class="cas-valor" id="det105">0.00</td>

                                        </tr>
                                        <tr>
                                            <td colspan="2">Ventas no Gravadas (Sin efecto en ratio)</td>
                                            <td class="cas-num">109</td>
                                            <td class="cas-valor" id="det109">0.00</td>

                                        </tr>
                                        <tr>
                                            <td colspan="2">Otras ventas (inciso ii), numeral 6.2. - art. 6 del
                                                Reglamento</td>
                                            <td class="cas-num">112</td>
                                            <td class="cas-valor" id="det112">0.00</td>

                                        </tr>
                                        <tr class="fila-total">
                                            <td colspan="2"><strong>Total</strong></td>
                                            <td class="cas-num">131</td>
                                            <td class="cas-valor" id="det131">0.00</td>

                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <!-- IGV COMPRAS -->
                            <div class="detalle-seccion">

                                <table class="detalle-casillas-table">
                                    <thead>
                                        <tr>
                                            <th colspan="2" rowspan="2">IGV COMPRAS</th>
                                            <th colspan="4" class="header-grupo">IGV CUENTA PROPIA</th>
                                        </tr>
                                        <tr>

                                            <th colspan="2">BASE</th>
                                            <th colspan="2">TRIBUTO</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td class="" rowspan="4">NACIONALES</td>
                                            <td>Compras netas destinadas a ventas gravadas exclusivamente</td>
                                            <td class="cas-num">107</td>
                                            <td class="cas-valor" id="det107">0.00</td>
                                            <td class="cas-num">108</td>
                                            <td class="cas-valor" id="det108">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Compras Netas tasa 10% Ley Nº 31556 (8% IGV + 2% IPM) destinadas a Vtas
                                                Gravadas</td>
                                            <td class="cas-num">156</td>
                                            <td class="cas-valor" id="det156">0.00</td>
                                            <td class="cas-num">157</td>
                                            <td class="cas-valor" id="det157">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Compras netas destinadas a ventas gravadas y no gravadas</td>
                                            <td class="cas-num">110</td>
                                            <td class="cas-valor" id="det110">0.00</td>
                                            <td class="cas-num">111</td>
                                            <td class="cas-valor" id="det111">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Compras netas destinadas a ventas no gravadas exclusivamente</td>
                                            <td class="cas-num">113</td>
                                            <td class="cas-valor" id="det113">0.00</td>
                                            <td colspan="2"></td>


                                        </tr>
                                        <tr>
                                            <td rowspan="3">IMPORTADAS</td>
                                            <td>Compras netas destinadas a ventas gravadas exclusivamente</td>
                                            <td class="cas-num">114</td>
                                            <td class="cas-valor" id="det114">0.00</td>
                                            <td class="cas-num">115</td>
                                            <td class="cas-valor" id="det115">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Compras netas destinadas a ventas gravadas y no gravadas</td>
                                            <td class="cas-num">116</td>
                                            <td class="cas-valor" id="det116">0.00</td>
                                            <td class="cas-num">117</td>
                                            <td class="cas-valor" id="det117">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Compras netas destinadas a ventas no gravadas exclusivamente</td>
                                            <td class="cas-num">119</td>
                                            <td class="cas-valor" id="det119">0.00</td>
                                            <td colspan="2"></td>


                                        </tr>
                                        <tr>
                                            <td colspan="2">Compras internas no gravadas</td>
                                            <td class="cas-num">120</td>
                                            <td class="cas-valor" id="det120">0.00</td>
                                            <td colspan="2"></td>

                                        </tr>
                                        <tr>
                                            <td colspan="2">Compras importadas no gravadas</td>
                                            <td class="cas-num">122</td>
                                            <td class="cas-valor" id="det122">0.00</td>
                                            <td colspan="2"></td>

                                        </tr>
                                        <tr class="fila-total">
                                            <td colspan="2"><strong>Total</strong></td>
                                            <td class="cas-num">178</td>
                                            <td class="cas-valor" id="det178">0.00</td>
                                            <td colspan="2"></td>

                                        </tr>
                                        <tr>
                                            <td colspan="2">CREDITO FISCAL ESPECIAL</td>
                                            <td class="cas-num">172</td>
                                            <td class="cas-valor" id="det172">0.00</td>
                                            <td colspan="2"></td>

                                        </tr>
                                        <tr>
                                            <td colspan="2">COEFICIENTE</td>
                                            <td class="cas-num">173</td>
                                            <td class="cas-valor" id="det173">0.00</td>
                                            <td colspan="2"></td>

                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <!-- RENTA -->
                            <div class="detalle-seccion">

                                <table class="detalle-casillas-table">
                                    <thead>
                                        <tr>
                                            <th colspan="2" rowspan="2">RENTA</th>
                                            <th colspan="4" class="header-grupo">RENTA</th>
                                        </tr>
                                        <tr>

                                            <th colspan="2">BASE</th>
                                            <th colspan="2">TRIBUTO</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td colspan="2">Ingresos Netos</td>
                                            <td class="cas-num">301</td>
                                            <td class="cas-valor" id="det301">0.00</td>
                                            <td class="cas-num">312</td>
                                            <td class="cas-valor" id="det312">0.00</td>
                                        </tr>
                                        <tr>
                                            <td colspan="2">Coeficiente</td>
                                            <td class="cas-num">380</td>
                                            <td class="cas-valor" id="det380"></td>
                                            <td colspan="2"></td>

                                        </tr>
                                        <tr>
                                            <td colspan="2">Porcentaje</td>
                                            <td class="cas-num">315</td>
                                            <td class="cas-valor" id="det315">1.0</td>
                                            <td colspan="2"></td>

                                        </tr>
                                        <tr>
                                            <td colspan="2">Pagos a Cuenta en Exeso del Presente Ejercicio</td>
                                            <td></td>
                                            <td></td>
                                            <td class="cas-num">336</td>
                                            <td class="cas-valor" id="det336">0.00</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <!-- DETERMINACION DE LA DEUDA -->
                            <div class="detalle-seccion">

                                <table class="detalle-casillas-table determinacion-table">
                                    <thead>
                                        <tr>
                                            <th>DETERMINACION DE LA DEUDA</th>
                                            <th colspan="2">IGV</th>
                                            <th colspan="2">IVAP</th>
                                            <th colspan="2">RENTA</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Impuesto Resultante o Saldo a Favor</td>
                                            <td class="cas-num">140</td>
                                            <td class="cas-valor" id="det140">0.00</td>
                                            <td class="cas-num">353</td>
                                            <td class="cas-valor" id="det353">0.00</td>
                                            <td class="cas-num">302</td>
                                            <td class="cas-valor" id="det302">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Saldo a Favor del Período anterior</td>
                                            <td class="cas-num">145</td>
                                            <td class="cas-valor" id="det145">0.00</td>
                                            <td class="cas-num">351</td>
                                            <td class="cas-valor" id="det351">0.00</td>
                                            <td class="cas-num">303</td>
                                            <td class="cas-valor" id="det303">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Tributo a Pagar o Saldo a Favor</td>
                                            <td class="cas-num">184</td>
                                            <td class="cas-valor" id="det184">0.00</td>
                                            <td class="cas-num">352</td>
                                            <td class="cas-valor" id="det352">0.00</td>
                                            <td class="cas-num">304</td>
                                            <td class="cas-valor" id="det304">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Percepciones declaradas en el período</td>
                                            <td class="cas-num">171</td>
                                            <td class="cas-valor" id="det171">0.00</td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                        <tr>
                                            <td>Saldo de percepciones de períodos anteriores</td>
                                            <td class="cas-num">168</td>
                                            <td class="cas-valor" id="det168">0.00</td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                        <tr>
                                            <td>Saldo de Percepciones no aplicadas</td>
                                            <td class="cas-num">164</td>
                                            <td class="cas-valor" id="det164">0.00</td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                        <tr>
                                            <td>Retenciones declaradas en el período</td>
                                            <td class="cas-num">179</td>
                                            <td class="cas-valor" id="det179">0.00</td>
                                            <td></td>
                                            <td></td>
                                            <td class="cas-num">326</td>
                                            <td class="cas-valor" id="det326">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Saldo de retenciones de períodos anteriores</td>
                                            <td class="cas-num">176</td>
                                            <td class="cas-valor" id="det176">0.00</td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                        <tr>
                                            <td>Saldo de Retenciones no aplicadas</td>
                                            <td class="cas-num">165</td>
                                            <td class="cas-valor" id="det165">0.00</td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                        <tr>
                                            <td>Retenciones de tercera declaradas en el período</td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td class="cas-num">326</td>
                                            <td class="cas-valor" id="det326b">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Retenciones de tercera declaradas en períodos anteriores</td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td></td>
                                            <td class="cas-num">327</td>
                                            <td class="cas-valor" id="det327">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Compensación Saldo a Favor del Exportador</td>
                                            <td class="cas-num">347</td>
                                            <td class="cas-valor" id="det347">0.00</td>
                                            <td class="cas-num">305</td>
                                            <td class="cas-valor" id="det305">0.00</td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                        <tr>
                                            <td>Impuesto Temporal a los Activos Netos</td>
                                            <td></td>
                                            <td></td>
                                            <td class="cas-num">328</td>
                                            <td class="cas-valor" id="det328">0.00</td>
                                            <td></td>
                                            <td></td>
                                        </tr>
                                        <tr class="fila-subtotal">
                                            <td><strong>Sub Total</strong></td>
                                            <td class="cas-num">681</td>
                                            <td class="cas-valor" id="det681">0.00</td>
                                            <td class="cas-num">683</td>
                                            <td class="cas-valor" id="det683">0.00</td>
                                            <td class="cas-num">682</td>
                                            <td class="cas-valor" id="det682">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Pagos previos</td>
                                            <td class="cas-num">185</td>
                                            <td class="cas-valor" id="det185">0.00</td>
                                            <td class="cas-num">342</td>
                                            <td class="cas-valor" id="det342">0.00</td>
                                            <td class="cas-num">317</td>
                                            <td class="cas-valor" id="det317">0.00</td>
                                        </tr>
                                        <tr>
                                            <td>Interés moratorio</td>
                                            <td class="cas-num">187</td>
                                            <td class="cas-valor" id="det187">0.00</td>
                                            <td class="cas-num">343</td>
                                            <td class="cas-valor" id="det343">0.00</td>
                                            <td class="cas-num">319</td>
                                            <td class="cas-valor" id="det319">0.00</td>
                                        </tr>
                                        <tr class="fila-total-deuda">
                                            <td><strong>Total deuda tributaria</strong></td>
                                            <td class="cas-num">188</td>
                                            <td class="cas-valor" id="det188">0.00</td>
                                            <td class="cas-num">344</td>
                                            <td class="cas-valor" id="det344">0.00</td>
                                            <td class="cas-num">324</td>
                                            <td class="cas-valor" id="det324">0.00</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Modal Ver Constancia (Simplificado como SUNAT) -->
                <div id="modalConstancia" class="modal-overlay">
                    <div class="modal-content modal-constancia-simple">
                        <div class="modal-header-detalle-sunat">
                            <div class="modal-btns-sunat">
                                <button class="btn-modal-sunat" onclick="guardarConstanciaModal()"><i
                                        class="fas fa-save"></i> Guardar</button>
                                <button class="btn-modal-sunat" onclick="imprimirConstanciaModal()"><i
                                        class="fas fa-print"></i> Imprimir</button>
                                <button class="btn-modal-sunat" onclick="enviarConstanciaModal()"><i
                                        class="fas fa-envelope"></i> Enviar</button>
                            </div>
                            <button class="modal-close-x" onclick="cerrarModalConstancia()">×</button>
                        </div>
                        <div class="modal-body-constancia-simple">
                            <!-- AVISO DE SIMULADOR -->
                            <div class="constancia-header-warning">
                                <i class="fas fa-exclamation-triangle"></i>
                                DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS
                            </div>
                            <!--
                            <fieldset class="fieldset-constancia-sunat">
                                <legend>Identificación de la Transacción:</legend>
                                <p><strong>Número de Formulario:</strong> <span id="constNumFormulario">0621</span></p>
                                <p><strong>Número de Orden:</strong> <span id="constNumOrden">----------</span></p>
                                <p><strong>Fecha de presentación:</strong> <span id="constFechaPresentacion">--/--/----</span></p>
                            </fieldset>
-->
                            <fieldset class="fieldset-constancia-sunat">
                                <legend>Datos de la Declaración:</legend>
                                <p><strong>RUC:</strong> <span id="constRuc">----------</span></p>
                                <p><strong>Nombre o Razón Social:</strong> <span
                                        id="constRazonSocial">-----------------</span></p>
                                <p><strong>Período:</strong> <span id="constPeriodo">------</span></p>
                                <p><strong>Semana:</strong> 0</p>
                                <p><strong>Tipo de Declaración:</strong> <span id="constTipoDeclaracion">Original</span>
                                </p>
                            </fieldset>

                            <fieldset class="fieldset-constancia-sunat">
                                <legend>Detalle de Tributos:</legend>
                                <table class="tabla-tributos-constancia">
                                    <thead>
                                        <tr>
                                            <th>Tributos</th>
                                            <th>Total Deuda</th>
                                            <th>Monto Pago</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>1011 - IGV - OPER. INT. - CTA. PROPIA</td>
                                            <td id="constIgvDeuda">S/ 0</td>
                                            <td>S/ 0</td>
                                        </tr>
                                        <tr>
                                            <td id="constTributoRentaLabel">3121 - RENTA - REGIMEN MYPE TRIBUTARIO</td>
                                            <td id="constRentaDeuda">S/ 0</td>
                                            <td>S/ 0</td>
                                        </tr>
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td><strong>Total a pagar</strong></td>
                                            <td id="constTotalDeuda"><strong>S/ 0</strong></td>
                                            <td>S/ 0</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </fieldset>

                            <div class="constancia-info-adicional">
                                <table class="tabla-resumen-constancia">
                                    <thead>
                                        <tr>
                                            <th>Período</th>
                                            <th>Tributos</th>
                                            <th>Deuda</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td id="constPeriodoResumen">------</td>
                                            <td id="constTributoRentaResumen">3121 - RENTA - REGIMEN MYPE TRIBUTARIO
                                            </td>
                                            <td id="constRentaResumen">S/ 0</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Modal Previsualización Constancia NPS -->
                <div id="modalConstanciaNPS" class="modal-overlay">
                    <div class="modal-content modal-constancia-nps">
                        <div class="modal-header-constancia">
                            <h3>Constancia NPS</h3>
                            <div class="modal-header-actions">
                                <button class="btn-action-modal" onclick="guardarConstanciaNPS()"><i
                                        class="fas fa-save"></i> Guardar</button>
                                <button class="btn-action-modal" onclick="imprimirConstanciaNPS()"><i
                                        class="fas fa-print"></i> Imprimir</button>
                                <button class="btn-action-modal" onclick="enviarConstanciaPorCorreo()"><i
                                        class="fas fa-envelope"></i> Enviar</button>
                                <button class="modal-close-x" onclick="cerrarModalConstanciaNPS()">×</button>
                            </div>
                        </div>
                        <div class="modal-body-constancia">
                            <!-- AVISO DE SIMULADOR -->
                            <div class="constancia-header-warning">
                                <i class="fas fa-exclamation-triangle"></i>
                                DOCUMENTO GENERADO POR SIMULADOR - NO TIENE VALIDEZ LEGAL - SOLO PARA FINES EDUCATIVOS
                            </div>
                            <div class="constancia-fecha-header">
                                <span>Fecha: <span id="modalNPSFecha">--/--/---- --:--:--</span></span>
                            </div>

                            <div class="constancia-nps-box">
                                <p class="nps-numero-modal"><strong>Número de Pago SUNAT :</strong> <span
                                        id="modalNPSNumero">0000000000000</span></p>
                                <p class="nps-instruccion-modal">Usted puede realizar el pago hasta el <strong
                                        id="modalNPSFechaLimite">--/--/----</strong>. Se muestra el importe a pagar,
                                    actualizado durante los 3 primeros días:</p>

                                <table class="modal-nps-dias-table">
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th>DIA 1</th>
                                            <th>DIA 2</th>
                                            <th>DIA 3</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Fecha de Pago</td>
                                            <td id="modalNPSDia1Fecha">--/--/----</td>
                                            <td id="modalNPSDia2Fecha">--/--/----</td>
                                            <td id="modalNPSDia3Fecha">--/--/----</td>
                                        </tr>
                                        <tr>
                                            <td>Monto Proyectado</td>
                                            <td id="modalNPSDia1Monto">S/ 0</td>
                                            <td id="modalNPSDia2Monto">S/ 0</td>
                                            <td id="modalNPSDia3Monto">S/ 0</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div class="constancia-bancos-box">
                                <p>Pague en cualquier oficina de los bancos de Scotiabank, Interbank, BBVA, BCP, Nación
                                    y Banbif. También está disponible el pago en los agentes BCP y agentes MultiRed del
                                    Banco de la Nación y en los portales web bancarios del Scotiabank y BCP.</p>
                                <p class="importante-modal"><strong>IMPORTANTE:</strong> El presente documento no es una
                                    constancia de pago.</p>
                            </div>

                            <table class="modal-nps-tributos-table">
                                <thead>
                                    <tr>
                                        <th>Período</th>
                                        <th>Tributo</th>
                                        <th>Tributo Asociado</th>
                                        <th>Nro. Documento</th>
                                        <th colspan="3">Pago</th>
                                    </tr>
                                    <tr class="subheader-modal">
                                        <th></th>
                                        <th></th>
                                        <th></th>
                                        <th></th>
                                        <th id="modalNPSPagoFecha1">--/--/----</th>
                                        <th id="modalNPSPagoFecha2">--/--/----</th>
                                        <th id="modalNPSPagoFecha3">--/--/----</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td id="modalNPSPeriodo">------</td>
                                        <td>3111-RENTA - REGIMEN ESPECIAL</td>
                                        <td>-</td>
                                        <td></td>
                                        <td id="modalNPSTribMonto1">S/ 0</td>
                                        <td id="modalNPSTribMonto2">S/ 0</td>
                                        <td id="modalNPSTribMonto3">S/ 0</td>
                                    </tr>
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td colspan="4"><strong>Total</strong></td>
                                        <td id="modalNPSTotal1">S/ 0</td>
                                        <td id="modalNPSTotal2">S/ 0</td>
                                        <td id="modalNPSTotal3">S/ 0</td>
                                    </tr>
                                </tfoot>
                            </table>

                            <div class="constancia-vigencia-box">
                                <p>El NPS tendrá vigencia durante 15 días calendario o hasta que se emita la Orden de
                                    Pago.</p>
                                <p>En el detalle sólo se muestra la deuda actualizada con sus intereses durante los 3
                                    primeros días.</p>
                                <p>La vigencia del NPS, no amplía el plazo de pago de la deuda, ni posterga la emisión
                                    de las órdenes de pago.</p>
                                <p>Para pagar la Orden de Pago utilice el Formulario 1668-Pago de Valor.</p>
                            </div>

                            <div class="constancia-contribuyente-box">
                                <p><strong>RUC</strong> : <span id="modalNPSRuc">-----------</span></p>
                                <p><strong>Nombre o Razón Social</strong> : <span
                                        id="modalNPSRazonSocial">-----------------</span></p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mensaje-advertencia" style="margin-top: 20px;">
                    Sr. Contribuyente las constancias de cada uno de los formularios podrá ser consultado en la web
                    SUNAT.
                </div>

                <div class="constancia-buttons">
                    <button class="btn-constancia " onclick="nuevaDeclaracion()">
                        <i class="fas fa-plus"></i>
                        Nueva Declaración
                    </button>
                </div>
            </div>
        </main>

        <!-- VISTA CONSULTA DE DECLARACIONES Y PAGOS -->
        <div id="vistaConsultaDeclaraciones" class="vista-consulta" style="display: none;">
            <div class="consulta-header-info">
                <div class="alerta-info-consulta">
                    <i class="fas fa-info-circle"></i>
                    <span>"Sr. Contribuyente, esta consulta mostrará información de la presentación de Declaraciones
                        Juradas y/o boletas de pago desde el 01/01/2018.</span>
                </div>
            </div>

            <div class="consulta-titulo">
                <h2><i class="fas fa-search"></i> Consulta de Declaraciones y Pagos</h2>
            </div>

            <div class="consulta-filtros">
                <div class="filtro-row">
                    <div class="filtro-grupo">
                        <label>Criterios de búsqueda</label>
                        <select id="criterioBusqueda" class="filtro-select">
                            <option value="general">General</option>
                        </select>
                    </div>
                </div>

                <div class="filtro-row filtro-row-3">
                    <div class="filtro-grupo">
                        <label>Número de formulario</label>
                        <select id="filtroFormulario" class="filtro-select filtro-formulario">
                            <option value="">× Todos</option>
                            <option value="0621">0621 - PDT IGV-RENTA MENSUAL</option>
                            <option value="1662">1662 - BOLETA DE PAGO VIRTUAL</option>
                        </select>
                    </div>

                    <div class="filtro-grupo">
                        <label>Rango de Fecha de presentación</label>
                        <div class="filtro-fecha-rango">
                            <div class="filtro-fecha">
                                <span>Inicio</span>
                                <input type="date" id="filtroFechaInicio" class="filtro-input-fecha">
                            </div>
                            <div class="filtro-fecha">
                                <span>Fin</span>
                                <input type="date" id="filtroFechaFin" class="filtro-input-fecha">
                            </div>
                        </div>
                    </div>

                    <div class="filtro-grupo">
                        <label>Rango de Período tributario</label>
                        <div class="filtro-periodo-rango">
                            <div class="filtro-periodo">
                                <span>Inicio</span>
                                <select id="filtroPeriodoMesInicio" class="filtro-select-sm">
                                    <option value="">MES</option>
                                    <option value="01">ENERO</option>
                                    <option value="02">FEBRERO</option>
                                    <option value="03">MARZO</option>
                                    <option value="04">ABRIL</option>
                                    <option value="05">MAYO</option>
                                    <option value="06">JUNIO</option>
                                    <option value="07">JULIO</option>
                                    <option value="08">AGOSTO</option>
                                    <option value="09">SETIEMBRE</option>
                                    <option value="10">OCTUBRE</option>
                                    <option value="11">NOVIEMBRE</option>
                                    <option value="12">DICIEMBRE</option>
                                </select>
                                <select id="filtroPeriodoAnioInicio" class="filtro-select-sm">
                                    <option value="">AÑO</option>
                                    <option value="2025">2025</option>
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                </select>
                            </div>
                            <div class="filtro-periodo">
                                <span>Fin</span>
                                <select id="filtroPeriodoMesFin" class="filtro-select-sm">
                                    <option value="">MES</option>
                                    <option value="01">ENERO</option>
                                    <option value="02">FEBRERO</option>
                                    <option value="03">MARZO</option>
                                    <option value="04">ABRIL</option>
                                    <option value="05">MAYO</option>
                                    <option value="06">JUNIO</option>
                                    <option value="07">JULIO</option>
                                    <option value="08">AGOSTO</option>
                                    <option value="09">SETIEMBRE</option>
                                    <option value="10">OCTUBRE</option>
                                    <option value="11">NOVIEMBRE</option>
                                    <option value="12">DICIEMBRE</option>
                                </select>
                                <select id="filtroPeriodoAnioFin" class="filtro-select-sm">
                                    <option value="">AÑO</option>
                                    <option value="2025">2025</option>
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="filtro-row filtro-botones">
                    <button class="btn-buscar-consulta" onclick="buscarDeclaraciones()">
                        <i class="fas fa-search"></i> Buscar
                    </button>
                    <button class="btn-limpiar-consulta" onclick="limpiarFiltrosConsulta()">
                        <i class="fas fa-sync"></i> Limpiar
                    </button>
                </div>
            </div>

            <!-- Resultados -->
            <div id="resultadosConsulta" class="consulta-resultados" style="display: none;">
                <div class="resultados-acciones">
                    <button class="btn-accion-resultado" onclick="exportarConsultaExcel()"><i
                            class="fas fa-file-excel"></i> EXCEL</button>
                    <button class="btn-accion-resultado" onclick="imprimirConsulta()"><i class="fas fa-print"></i>
                        Imprimir</button>
                    <button class="btn-accion-resultado" onclick="enviarConsultaCorreo()"><i
                            class="fas fa-envelope"></i> Enviar</button>
                </div>

                <fieldset class="fieldset-detalle-consulta">
                    <legend>Detalle de Declaración y Pagos:</legend>
                    <div class="detalle-info-consulta">
                        <p><strong>RUC:</strong> <span id="consultaRuc">-</span></p>
                        <p><strong>Nombre o razón social:</strong> <span id="consultaRazonSocial">-</span></p>
                        <p><strong>Fecha de consulta:</strong> <span id="consultaFecha">-</span></p>
                        <p><strong>Período</strong></p>
                        <p><strong>Desde:</strong> <span id="consultaPeriodoDesde">-</span> <strong>Hasta:</strong>
                            <span id="consultaPeriodoHasta">-</span>
                        </p>
                        <p><strong>Formulario:</strong> <span id="consultaFormulario">Múltiples</span></p>
                    </div>
                </fieldset>

                <div class="tabla-resultados-container">
                    <table class="tabla-resultados-consulta">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Período</th>
                                <th>Nro Formulario</th>
                                <th>Descripción</th>
                                <th>Nro Orden</th>
                                <th>Fecha de presentación</th>
                                <th>Banco</th>
                                <th>Importe Pagado</th>
                                <th></th>
                                <th></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody id="tablaDeclaracionesBody">
                            <!-- Se llena dinámicamente -->
                        </tbody>
                    </table>
                </div>

                <div id="sinResultados" class="sin-resultados" style="display: none;">
                    <i class="fas fa-inbox"></i>
                    <p>No se encontraron declaraciones para los criterios de búsqueda seleccionados.</p>
                </div>
            </div>


        </div>
    </div>

    <!-- Modal de Confirmación -->
    <div id="modalConfirmacion" class="modal-overlay">
        <div class="modal-content modal-info-sunat">
            <div class="modal-header-info">
                <span>Confirmación de Pago</span>
                <button class="modal-close-x" onclick="cerrarModal()">&times;</button>
            </div>
            <div class="modal-body-info">
                <p>Sr. Contribuyente seleccionó <strong><span id="modalMetodoPago">NPS</span></strong>, el monto a pagar
                    es: <strong>S/ <span id="modalMontoPagar">0</span></strong>, si es conforme seleccione el botón
                    Aceptar.</p>
            </div>
            <div class="modal-footer-confirmacion">
                <button class="btn-modal-aceptar" onclick="procesarPago()">Aceptar</button>
                <button class="btn-modal-no" onclick="cerrarModal()">Cancelar</button>
            </div>
        </div>
    </div>

    <!-- Modal Asistente Casilla 171 - Percepciones del período -->
    <!-- Modal Asistente Casilla 171 - Percepciones del período -->
    <div id="modalCasilla171" class="modal-overlay">
        <div class="modal-content modal-asistente-171">

            <div class="modal-body-asistente">
                <table class="tabla-asistente-171">
                    <thead>
                        <tr>
                            <th colspan="3" style="background-color: #a8a8a8; color:#fff">Asistente de la casilla 171
                            </th>
                        </tr>
                        <tr>
                            <th></th>
                            <th>CASILLA</th>
                            <th>IMPORTE</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="label-asistente">Percepciones del período</td>
                            <td class="casilla-asistente">684</td>
                            <td>
                                <input type="text" id="cas684" class="input-asistente" value="" placeholder="0">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">Percepciones del período y percepciones no declaradas en
                                períodos anteriores</td>
                            <td class="casilla-asistente">685</td>
                            <td class="casilla-685-container">
                                <input type="text" id="cas685" class="input-asistente input-685 casilla-importar"
                                    value="" placeholder="0" readonly
                                    title="Haga clic para importar archivo de percepciones">

                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="modal-footer-asistente">
                <button class="btn-asistente-salir" onclick="cerrarModalCasilla171()">Salir</button>
                <button class="btn-asistente-aceptar" onclick="aceptarModalCasilla171()">Aceptar</button>
            </div>
        </div>
    </div>
    <!-- Modal Asistente Importación Percepciones -->
    <div id="modalImportacionPercepciones" class="modal-overlay">
        <div class="modal-content modal-importacion-percepciones">
            <div class="modal-header-asistente">
                <span>Asistente Importación Percepciones</span>
                <button class="modal-close-x" onclick="cerrarModalImportacion()">&times;</button>
            </div>
            <div class="modal-body-importacion">
                <div class="mensaje-importacion">
                    <p><strong>Sr. Contribuyente,</strong> A fin de ingresar el importe de las percepciones declaradas,
                        deberá ingresar la información a través de la importación de un archivo plano. La estructura del
                        archivo plano podrá visualizarla en la ayuda del formulario.</p>
                    <p class="nota-casillas">Debe tener en cuenta que si utiliza la Casilla 685, la Casilla 684 será
                        CERO.</p>

                </div>

                <fieldset class="fieldset-importacion">
                    <legend>Tipo de archivo</legend>
                    <div class="radio-importacion">
                        <label>
                            <input type="radio" name="tipoArchivo" value="comprobante" checked>
                            Comprobante de percepción
                        </label>
                    </div>
                    <div class="radio-importacion">
                        <label>
                            <input type="radio" name="tipoArchivo" value="comprobantePago">
                            Comprobante de pago es el comprobante de percepción
                        </label>
                    </div>
                </fieldset>

                <fieldset class="fieldset-importacion">
                    <legend>Archivo</legend>
                    <div class="input-archivo-row">
                        <label>Ruta del archivo a importar:</label>
                        <input type="text" id="rutaArchivoImportar" class="input-ruta" readonly
                            placeholder="Ingrese la ruta del archivo">
                        <button class="btn-examinar" onclick="examinarArchivo()">Examinar</button>
                        <button class="btn-importar-archivo" onclick="importarArchivoPercepciones()">
                            <i class="fas fa-download"></i>
                        </button>
                        <input type="file" id="fileInputPercepciones" accept=".txt,.csv" style="display:none"
                            onchange="archivoSeleccionado(this)">
                    </div>
                </fieldset>

                <fieldset class="fieldset-importacion">
                    <legend>Resultado de la importación</legend>
                    <div class="resultado-importacion">
                        <div class="resultado-item">
                            <span>Registros cargados:</span>
                            <span id="registrosCargados" class="numero-resultado">0</span>
                        </div>
                        <div class="resultado-item">
                            <span>Registros rechazados:</span>
                            <span id="registrosRechazados" class="numero-resultado">0</span>
                        </div>
                    </div>

                    <div class="tabla-rechazados-container">
                        <div class="tabla-rechazados-header">Registros rechazados</div>
                        <table class="tabla-rechazados">
                            <thead>
                                <tr>
                                    <th>Fila</th>
                                    <th>Detalle</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyRechazados">
                                <!-- Se llena dinámicamente -->
                            </tbody>
                        </table>
                    </div>
                </fieldset>
            </div>
            <div class="modal-footer-asistente">
                <button class="btn-asistente-salir" onclick="cerrarModalImportacion()">Cancelar</button>
                <button class="btn-asistente-aceptar" onclick="guardarImportacion()">Guardar</button>
            </div>
        </div>
    </div>

    <div id="modalCasilla179" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-asistente-171">
            <div class="modal-body-asistente">
                <table class="tabla-asistente-171">
                    <thead>
                        <tr>
                            <th colspan="3" style="background-color: #a8a8a8; color:#fff">
                                Asistente de la casilla 179
                            </th>
                        </tr>
                        <tr>
                            <th>CONCEPTOS</th>
                            <th>CASILLA</th>
                            <th>IMPORTE</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="label-asistente">Retenciones del período</td>
                            <td class="casilla-asistente">686</td>
                            <td>
                                <input type="text" id="cas686" class="input-asistente" value="0"
                                    onblur="formatearNumero(this)">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">Retenciones de períodos y retenciones no declaradas en periodos
                                anteriores</td>
                            <td class="casilla-asistente">687</td>
                            <td class="casilla-685-container">
                                <input type="text" id="cas687" class="input-asistente input-685 casilla-importar"
                                    value="0" readonly title="Haga clic para importar archivo de retenciones"
                                    onclick="abrirModalImportacionRetenciones()">
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="modal-footer-asistente">
                <button class="btn-asistente-salir" onclick="cerrarModalCasilla179()">Salir</button>
                <button class="btn-asistente-aceptar" onclick="aceptarModalCasilla179()">Aceptar</button>
            </div>
        </div>
    </div>

    <div id="modalImportacionRetenciones" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-importacion-percepciones">
            <div class="modal-header-asistente">
                <span>Asistente Importación Retenciones</span>
                <button class="modal-close-x" onclick="cerrarModalImportacionRetenciones()">&times;</button>
            </div>
            <div class="modal-body-importacion">
                <div class="mensaje-importacion">
                    <p><strong>Sr. Contribuyente,</strong> A fin de ingresar el importe de las retenciones declaradas,
                        deberá ingresar la información a través de la importación de un archivo plano. La estructura del
                        archivo plano podrá visualizarla en la ayuda de formulario.</p>
                    <p class="nota-casillas">Si utiliza la Casilla 687, el sistema sumará ambos importes.</p>
                </div>

                <fieldset class="fieldset-importacion">
                    <legend>Archivo</legend>
                    <div class="input-archivo-row">
                        <label>Ruta del archivo:</label>
                        <input type="text" id="rutaArchivoRetenciones" class="input-ruta" readonly
                            placeholder="Seleccione archivo...">

                        <label for="fileInputRetenciones" class="btn-examinar"
                            style="display:inline-block; text-align:center; padding-top:5px; cursor:pointer;">Examinar</label>

                        <input type="file" id="fileInputRetenciones" accept=".txt" style="display:none"
                            onchange="archivoRetencionesSeleccionado(this)">
                    </div>
                </fieldset>

                <fieldset class="fieldset-importacion">
                    <legend>Resultado de la importación</legend>
                    <div class="resultado-importacion">
                        <div class="resultado-item">
                            <span>Registros cargados:</span>
                            <span id="cantRetencionesCargados" class="numero-resultado">0</span>
                        </div>
                        <div class="resultado-item">
                            <span>Registros rechazados:</span>
                            <span id="cantRetencionesRechazados" class="numero-resultado">0</span>
                        </div>
                    </div>

                    <div class="tabla-rechazados-container">
                        <div class="tabla-rechazados-header">Registros rechazados</div>
                        <table class="tabla-rechazados">
                            <thead>
                                <tr>
                                    <th>Fila</th>
                                    <th>Detalle del error</th>
                                </tr>
                            </thead>
                            <tbody id="tbodyRetencionesRechazados">
                            </tbody>
                        </table>
                    </div>
                </fieldset>
            </div>
            <div class="modal-footer-asistente">
                <button class="btn-asistente-salir" onclick="cerrarModalImportacionRetenciones()">Cancelar</button>
                <button class="btn-asistente-aceptar" onclick="guardarImportacionRetenciones()">Guardar</button>
            </div>
        </div>
    </div>

    <!-- Modal Asistente Casilla 105 - Ventas no gravadas (sin considerar export) -->
    <div id="modalCasilla105" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-asistente-171">
            <div class="modal-body-asistente">
                <table class="tabla-asistente-171">
                    <thead>
                        <tr>
                            <th colspan="3" style="background-color: #a8a8a8; color:#fff">
                                Asistente de la casilla 105
                            </th>
                        </tr>
                        <tr>
                            <th colspan="3"
                                style="background-color: #c41e3a; color:#fff; font-size: 11px; padding: 10px;">
                                "El monto sugerido en la casilla 228 deberá ser desagregado correctamente en las
                                casillas de este rubro"
                            </th>
                        </tr>
                        <tr>
                            <th>CONCEPTOS</th>
                            <th>CASILLA</th>
                            <th>IMPORTE</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="label-asistente">A1 - Exonerada exclusivamente por Apéndice I</td>
                            <td class="casilla-asistente">228</td>
                            <td>
                                <input type="text" id="cas228" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla105()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">A2 - Exonerada exclusivamente por Apéndice II</td>
                            <td class="casilla-asistente">229</td>
                            <td>
                                <input type="text" id="cas229" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla105()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">A3 - Exonerada de Emisores Electrónicos</td>
                            <td class="casilla-asistente">230</td>
                            <td>
                                <input type="text" id="cas230" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla105()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">A4 - Exonerada por otras Leyes Especiales (CETICOS, ZOFRATACNA,
                                AMAZONIA, otros)</td>
                            <td class="casilla-asistente">231</td>
                            <td>
                                <input type="text" id="cas231" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla105()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">B - Monto de Inafectas</td>
                            <td class="casilla-asistente">232</td>
                            <td>
                                <input type="text" id="cas232" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla105()">
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="modal-footer-asistente">
                <button class="btn-asistente-salir" onclick="cerrarModalCasilla105()">Salir</button>
                <button class="btn-asistente-aceptar" onclick="aceptarModalCasilla105()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Asistente Casilla 109 - Ventas no gravadas sin efecto en ratio -->
    <div id="modalCasilla109" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-asistente-171">
            <div class="modal-body-asistente">
                <table class="tabla-asistente-171">
                    <thead>
                        <tr>
                            <th colspan="3" style="background-color: #a8a8a8; color:#fff">
                                Asistente de la casilla 109
                            </th>
                        </tr>
                        <tr>
                            <th colspan="3"
                                style="background-color: #c41e3a; color:#fff; font-size: 11px; padding: 10px;">
                                "El monto sugerido en la casilla 233 deberá ser desagregado correctamente en las
                                casillas de este rubro"
                            </th>
                        </tr>
                        <tr>
                            <th>CONCEPTOS</th>
                            <th>CASILLA</th>
                            <th>IMPORTE</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="label-asistente">A1 - Exonerada exclusivamente por Apéndice I</td>
                            <td class="casilla-asistente">233</td>
                            <td>
                                <input type="text" id="cas233" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla109()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">A2 - Exonerada exclusivamente por Apéndice II</td>
                            <td class="casilla-asistente">234</td>
                            <td>
                                <input type="text" id="cas234" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla109()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">A3 - Exonerada de Emisores Electrónicos</td>
                            <td class="casilla-asistente">235</td>
                            <td>
                                <input type="text" id="cas235" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla109()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">A4 - Exonerada por otras Leyes Especiales (CETICOS, ZOFRATACNA,
                                AMAZONIA, otros)</td>
                            <td class="casilla-asistente">236</td>
                            <td>
                                <input type="text" id="cas236" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla109()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">B - Monto de Inafectas</td>
                            <td class="casilla-asistente">237</td>
                            <td>
                                <input type="text" id="cas237" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla109()">
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="modal-footer-asistente">
                <button class="btn-asistente-salir" onclick="cerrarModalCasilla109()">Salir</button>
                <button class="btn-asistente-aceptar" onclick="aceptarModalCasilla109()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Asistente Casilla 127 - Exportaciones embarcadas -->
    <div id="modalCasilla127" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-asistente-171">
            <div class="modal-body-asistente">
                <table class="tabla-asistente-171">
                    <thead>
                        <tr>
                            <th colspan="3" style="background-color: #a8a8a8; color:#fff">
                                Asistente de la casilla 127
                            </th>
                        </tr>
                        <tr>
                            <th>CONCEPTOS</th>
                            <th>CASILLA</th>
                            <th>IMPORTE</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="label-asistente">Exportaciones embarcadas de Bienes</td>
                            <td class="casilla-asistente">183</td>
                            <td>
                                <input type="text" id="cas183" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla127()">
                            </td>
                        </tr>
                        <tr>
                            <td class="label-asistente">Exportaciones facturadas de servicios</td>
                            <td class="casilla-asistente">186</td>
                            <td>
                                <input type="text" id="cas186" class="input-asistente" value=""
                                    onblur="formatearNumero(this); calcularCasilla127()">
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="modal-footer-asistente">
                <button class="btn-asistente-salir" onclick="cerrarModalCasilla127()">Salir</button>
                <button class="btn-asistente-aceptar" onclick="aceptarModalCasilla127()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Modal Asistente Coeficiente 173 -->
    <div id="modalCoeficiente173" class="modal-overlay" style="display: none;">
        <div class="modal-content modal-coeficiente-173">
            <div class="modal-header-asistente">
                <span>Asistente de la casilla 173 - Coeficiente IGV</span>
                <button class="modal-close-x" onclick="cerrarModalCoeficiente173()">&times;</button>
            </div>
            <div class="modal-body-coeficiente">
                <p class="instrucciones-coeficiente">
                    Ingrese los montos de los últimos 12 meses para calcular el coeficiente IGV.<br>
                    <strong>Coeficiente = Ventas Gravadas / (Ventas Gravadas + Ventas No Gravadas +
                        Exportaciones)</strong>
                </p>

                <table class="tabla-coeficiente-173">
                    <thead>
                        <tr>
                            <th>Período</th>
                            <th>Venta Nacionales<br>No Gravadas</th>
                            <th>Exportaciones</th>
                            <th>Ventas Gravadas</th>
                        </tr>
                    </thead>
                    <tbody id="tbodyCoeficiente173">
                        <!-- Se llena dinámicamente -->
                    </tbody>
                    <tfoot>
                        <tr class="total-row-coef">
                            <td><strong>Coeficiente</strong></td>
                            <td colspan="3">
                                <input type="text" id="coeficienteCalculado173" class="input-coeficiente-resultado"
                                    value="0.0000" readonly>
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
            <div class="modal-footer-asistente">
                <button class="btn-asistente-salir" onclick="cerrarModalCoeficiente173()">Cancelar</button>
                <button class="btn-asistente-aceptar" onclick="aceptarModalCoeficiente173()">Aceptar</button>
            </div>
        </div>
    </div>

    <!-- Footer Académico -->
    <footer
        style="background: #0e2b6d; color: #fff; padding: 15px 30px; text-align: center; font-size: 12px; position: relative; z-index: 100;">
        <p style="margin-bottom: 8px; font-weight: 600;">Simulador SUNAT - Uso Académico Exclusivo. El alumno es
            responsable por el uso de la plataforma.</p>
        <div style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
            <a href="terminos.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Términos y Condiciones</a>
            <a href="privacidad.php" style="color: #fff; text-decoration: none; opacity: 0.9;">Política de
                Privacidad</a>
        </div>
    </footer>

    <script src="js/app.js"></script>
</body>

</html>