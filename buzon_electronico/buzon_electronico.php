<?php
// Simulación de Buzón Electrónico SUNAT
session_start();

if (!isset($_SESSION['datos_pago'])) {
    function generarRucAleatorio(): string {
        $prefijos = ['10', '20'];
        $prefijo = $prefijos[array_rand($prefijos)];
        $cuerpo = str_pad((string) random_int(0, 999999999), 9, '0', STR_PAD_LEFT);
        return $prefijo . $cuerpo;
    }
    
    $_SESSION['datos_pago'] = [
        'ruc' => generarRucAleatorio(),
        'nombre' => 'GLADIS',
        'numeroValor' => '0230022147751',
        'periodoTributario' => '202102',
        'codigoTributo' => '6041',
        'tributo' => 'OMISO - PRESENTAC.DECLARAC.PAGO',
        'tipo' => 'Resolución de Multa',
        'etapa' => 'Notificado',
        'saldo' => '449',
        'montoPagar' => '300',
        'numeroOrden' => str_pad((string) random_int(100000000, 999999999), 9, '0', STR_PAD_LEFT),
        'numeroFormulario' => str_pad((string) random_int(1000, 9999), 4, '0', STR_PAD_LEFT),
        'fechaPresentacion' => date('d/m/Y H:i:s'),
        'numeroDocumento' => '0230022147751'
    ];
}

$datos = $_SESSION['datos_pago'];
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SUNAT - Buzón Electrónico</title>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../css/styles.css">
    
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Roboto', Arial, sans-serif;
            background: #e8eaf0;
            color: #333;
        }

        /* ===== HEADER SUNAT ===== */
        .sunat-header {
            background: #005cb9;
            padding: 10px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: white;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .sunat-logo {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .sunat-logo-text {
            font-size: 20px;
            font-weight: 700;
        }

        .sunat-simulador {
            font-size: 12px;
            border-left: 1px solid rgba(255,255,255,0.3);
            padding-left: 15px;
        }

        .sunat-simulador-title {
            font-weight: 700;
            margin-bottom: 2px;
        }

        .sunat-header-right {
            display: flex;
            align-items: center;
            gap: 20px;
            font-size: 13px;
        }

        .sunat-header-link {
            color: white;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        /* ===== SUBHEADER ===== */
        .sunat-subheader {
            background: #003d7a;
            padding: 8px 20px;
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 12px;
        }

        /* ===== LAYOUT ===== */
        .buzon-container {
            display: flex;
            height: calc(100vh - 90px);
            background: white;
        }

        /* ===== SIDEBAR ===== */
        .buzon-sidebar {
            width: 260px;
            background: #1a2942;
            color: #e8f1f8;
            overflow-y: auto;
        }

        .sidebar-title {
            padding: 15px;
            font-size: 16px;
            font-weight: 500;
            border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .sidebar-item {
            padding: 12px 15px;
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            transition: background 0.2s;
            font-size: 13px;
            color: #d0e3f5;
        }

        .sidebar-item:hover {
            background: rgba(255,255,255,0.05);
        }

        .sidebar-item.active {
            background: rgba(255,255,255,0.1);
            border-left: 3px solid #4a9fd8;
        }

        .sidebar-section-title {
            padding: 15px 15px 8px;
            font-size: 11px;
            text-transform: uppercase;
            color: #8ba7c4;
            font-weight: 600;
            letter-spacing: 0.5px;
        }

        .sidebar-tag {
            padding: 10px 15px;
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            font-size: 12px;
            color: #d0e3f5;
        }

        .sidebar-tag:hover {
            background: rgba(255,255,255,0.05);
        }

        .tag-color {
            width: 12px;
            height: 12px;
            border-radius: 2px;
        }

        /* ===== LISTA MENSAJES ===== */
        .buzon-list {
            width: 420px;
            background: white;
            border-right: 1px solid #ddd;
            display: flex;
            flex-direction: column;
        }

        .list-toolbar {
            padding: 10px;
            border-bottom: 1px solid #e0e0e0;
            display: flex;
            align-items: center;
            gap: 8px;
            background: #fafafa;
        }

        .toolbar-icon {
            width: 32px;
            height: 32px;
            border: 1px solid #ccc;
            background: white;
            border-radius: 3px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 14px;
            color: #555;
        }

        .toolbar-icon:hover {
            background: #f5f5f5;
        }

        .toolbar-search {
            flex: 1;
            position: relative;
        }

        .toolbar-search input {
            width: 100%;
            padding: 6px 35px 6px 10px;
            border: 1px solid #ccc;
            border-radius: 3px;
            font-size: 13px;
        }

        .toolbar-search button {
            position: absolute;
            right: 0;
            top: 0;
            height: 100%;
            width: 35px;
            border: none;
            background: transparent;
            cursor: pointer;
        }

        .list-messages {
            overflow-y: auto;
            flex: 1;
        }

        .message-item {
            padding: 12px;
            border-bottom: 1px solid #f0f0f0;
            cursor: pointer;
            background: white;
            transition: background 0.2s;
        }

        .message-item:hover {
            background: #f9fbfd;
        }

        .message-item.selected {
            background: #e3f2fd;
            border-left: 3px solid #1976d2;
        }

        .message-header {
            display: flex;
            align-items: flex-start;
            gap: 8px;
            margin-bottom: 8px;
        }

        .message-checkbox {
            width: 16px;
            height: 16px;
            margin-top: 2px;
        }

        .message-subject {
            font-size: 13px;
            color: #333;
            font-weight: 500;
            line-height: 1.3;
            flex: 1;
        }

        .message-date {
            font-size: 11px;
            color: #777;
            margin-top: 5px;
        }

        .message-tag {
            display: inline-block;
            background: #c62828;
            color: white;
            padding: 2px 8px;
            border-radius: 2px;
            font-size: 10px;
            font-weight: 600;
            margin-top: 6px;
        }

        .message-tag.green {
            background: #2e7d32;
        }

        /* ===== VISOR ===== */
        .buzon-viewer {
            flex: 1;
            background: #f5f5f5;
            overflow-y: auto;
        }

        .viewer-header {
            background: white;
            padding: 15px 20px;
            border-bottom: 1px solid #e0e0e0;
        }

        .viewer-subject {
            font-size: 15px;
            color: #333;
            font-weight: 500;
            margin-bottom: 5px;
        }

        .viewer-date {
            font-size: 12px;
            color: #777;
        }

        .viewer-tag {
            display: inline-block;
            background: #c62828;
            color: white;
            padding: 3px 10px;
            border-radius: 2px;
            font-size: 11px;
            font-weight: 600;
            margin-top: 8px;
        }

        .viewer-content {
            padding: 20px;
        }

        /* ===== DOCUMENTO ===== */
        .documento-box {
            background: white;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 20px;
            margin-bottom: 15px;
        }

        .documento-header {
            background: #1976d2;
            color: white;
            padding: 12px 15px;
            margin: -20px -20px 20px;
            border-radius: 4px 4px 0 0;
        }

        .documento-info {
            margin-bottom: 15px;
            line-height: 1.8;
        }

        .documento-info strong {
            color: #333;
            display: inline-block;
            min-width: 100px;
        }

        .btn-pague {
            background: #1976d2;
            color: white;
            border: none;
            padding: 10px 24px;
            border-radius: 3px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }

        .btn-pague:hover {
            background: #1565c0;
        }

        /* ===== PASARELA ===== */
        .pasarela-close {
            background: #b71c1c;
            color: white;
            padding: 12px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: pointer;
            margin-bottom: 20px;
        }

        .pasarela-close-btn {
            background: transparent;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
        }

        .pasarela-title {
            font-size: 18px;
            color: #666;
            margin-bottom: 20px;
            font-weight: 400;
        }

        .form-group {
            margin-bottom: 15px;
        }

        .form-label {
            display: block;
            font-size: 13px;
            color: #555;
            margin-bottom: 5px;
            font-weight: 500;
        }

        .form-input {
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #ccc;
            border-radius: 3px;
            font-size: 14px;
            background: #e8e8e8;
            color: #666;
        }

        .form-input.white {
            background: white;
            color: #1976d2;
            font-weight: 600;
        }

        /* ===== PASARELA PAGO ===== */
        .total-box {
            background: #f5f5f5;
            border: 1px solid #ddd;
            padding: 20px;
            text-align: center;
            margin-bottom: 20px;
        }

        .total-label {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            font-size: 14px;
            color: #666;
            margin-bottom: 15px;
        }

        .total-amount {
            font-size: 42px;
            font-weight: 700;
            color: #1976d2;
            margin-bottom: 20px;
        }

        .btn-presentar {
            width: 100%;
            background: linear-gradient(to bottom, #64b5f6 0%, #42a5f5 100%);
            border: 1px solid #1e88e5;
            color: white;
            padding: 12px;
            border-radius: 3px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
        }

        .btn-presentar:hover {
            background: linear-gradient(to bottom, #42a5f5 0%, #1e88e5 100%);
        }

        .nota-box {
            background: #fffef0;
            border-left: 3px solid #ffc107;
            padding: 12px 15px;
            margin: 20px 0;
            font-size: 12px;
            line-height: 1.5;
            color: #666;
        }

        .seccion-title {
            color: #1976d2;
            font-size: 15px;
            font-weight: 500;
            margin: 25px 0 15px;
            padding-bottom: 8px;
            border-bottom: 1px solid #e0e0e0;
        }

        /* ===== BANCOS GRID ===== */
        .bancos-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            margin-bottom: 20px;
        }

        .banco-item {
            border: 2px solid #ccc;
            padding: 12px;
            text-align: center;
            cursor: pointer;
            background: white;
            border-radius: 3px;
            transition: all 0.2s;
            min-height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .banco-item:hover {
            border-color: #1976d2;
            box-shadow: 0 2px 8px rgba(25,118,210,0.2);
        }

        .banco-item.selected {
            border-color: #1976d2;
            background: #e3f2fd;
        }

        .banco-item input[type="radio"] {
            display: none;
        }

        .banco-img {
            max-width: 100%;
            max-height: 35px;
            object-fit: contain;
        }

        /* Banco de la Nación - centrado */
        .banco-nacion-container {
            display: flex;
            justify-content: center;
            margin-bottom: 15px;
        }

        .banco-nacion {
            border: 2px solid #ccc;
            padding: 15px 40px;
            text-align: center;
            cursor: pointer;
            background: white;
            border-radius: 3px;
            transition: all 0.2s;
        }

        .banco-nacion:hover {
            border-color: #1976d2;
            box-shadow: 0 2px 8px rgba(25,118,210,0.2);
        }

        .banco-nacion.selected {
            border-color: #1976d2;
            background: #e3f2fd;
        }

        .horario-text {
            text-align: center;
            font-size: 12px;
            color: #666;
            margin-bottom: 20px;
        }

        /* ===== TARJETAS GRID ===== */
        .tarjetas-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
            margin-bottom: 20px;
        }

        .tarjeta-img {
            max-height: 28px;
            object-fit: contain;
        }

        .tarjeta-note {
            font-size: 12px;
            color: #666;
            margin-bottom: 15px;
        }

        /* ===== NPS CONTAINER ===== */
        .nps-container {
            display: flex;
            justify-content: center;
            margin-bottom: 15px;
        }

        .nps-note {
            background: #e3f2fd;
            border-left: 3px solid #1976d2;
            padding: 12px 15px;
            margin-top: 15px;
            font-size: 12px;
            color: #666;
        }

        /* ===== BOTONES ===== */
        .buttons-row {
            display: flex;
            gap: 10px;
            margin-top: 25px;
        }

        .btn-anterior {
            flex: 1;
            background: #d32f2f;
            border: none;
            color: white;
            padding: 12px;
            border-radius: 3px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
        }

        .btn-anterior:hover {
            background: #c62828;
        }

        .btn-siguiente {
            flex: 2;
            background: linear-gradient(to bottom, #64b5f6 0%, #42a5f5 100%);
            border: 1px solid #1e88e5;
            color: white;
            padding: 12px;
            border-radius: 3px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
        }

        .btn-siguiente:hover {
            background: linear-gradient(to bottom, #42a5f5 0%, #1e88e5 100%);
        }

        /* ===== MODAL ===== */
        .modal-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            z-index: 1000;
            align-items: center;
            justify-content: center;
        }

        .modal-overlay.active {
            display: flex;
        }

        .modal-box {
            background: white;
            border-radius: 4px;
            padding: 25px;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }

        .modal-title {
            font-size: 17px;
            font-weight: 500;
            color: #666;
            margin-bottom: 20px;
        }

        .modal-message {
            font-size: 14px;
            color: #333;
            line-height: 1.6;
            margin-bottom: 25px;
        }

        .modal-buttons {
            display: flex;
            gap: 10px;
            justify-content: flex-end;
        }

        .btn-modal {
            padding: 10px 24px;
            border: none;
            border-radius: 3px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
        }

        .btn-modal-aceptar {
            background: linear-gradient(to bottom, #64b5f6 0%, #42a5f5 100%);
            border: 1px solid #1e88e5;
            color: white;
        }

        .btn-modal-cancelar {
            background: #e0e0e0;
            color: #333;
        }

        /* ===== CONSTANCIA ===== */
        .constancia-header {
            font-size: 20px;
            color: #666;
            margin-bottom: 25px;
            font-weight: 400;
        }

        .btn-email {
            width: 100%;
            background: linear-gradient(to bottom, #64b5f6 0%, #42a5f5 100%);
            border: 1px solid #1e88e5;
            color: white;
            padding: 12px;
            border-radius: 3px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            margin-bottom: 25px;
        }

        .info-section {
            background: #f9f9f9;
            border: 1px solid #ddd;
            border-radius: 3px;
            padding: 20px;
            margin-bottom: 15px;
        }

        .info-section-title {
            color: #1976d2;
            font-size: 14px;
            font-weight: 500;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 1px solid #ccc;
        }

        .info-row {
            display: flex;
            margin-bottom: 10px;
            font-size: 13px;
        }

        .info-label {
            font-weight: 600;
            color: #333;
            min-width: 200px;
        }

        .info-value {
            color: #555;
        }

        .success-box {
            background: #e8f5e9;
            border: 1px solid #4caf50;
            border-radius: 3px;
            padding: 20px;
            text-align: center;
            margin-top: 25px;
        }

        .success-icon {
            color: #4caf50;
            font-size: 48px;
            margin-bottom: 10px;
        }

        .success-text {
            font-size: 16px;
            color: #2e7d32;
            font-weight: 600;
            margin-bottom: 8px;
        }

        .success-subtext {
            font-size: 13px;
            color: #666;
        }
    </style>
</head>
<body>
    <!-- HEADER SUNAT -->
    <header class="main-header">
        <div class="logo-sunat" style="display: flex; align-items: center; gap: 12px;">
            <img src="../img/sunat.png" alt="Logo SUNAT">
            <span style="color: #ccc; font-size: 24px; font-weight: 300;">|</span>
            <div style="display: flex; flex-direction: column;">
                <span style="font-size: 16px; font-weight: 700; color: #1565c0;">SIMULADOR</span>
                <span style="font-size: 9px; color: #666;">Entorno de Pruebas</span>
            </div>
        </div>
        <div class="header-buttons">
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
            <span id="fechaActual">11/02/2025 04:43 p. m.</span>
        </div>
        <div class="welcome-text">
            <span>Bienvenido, <strong id="nombreUsuario">EMPRESA DEMO MYPE S.A.C.</strong></span>
        </div>
        <div class="user-bar-right">
            <span class="domicilio">Domicilio: <span id="estadoDomicilio">HABIDO</span></span>
            <button class="btn-salir" onclick="alert('Salir')">Salir</button>
        </div>
    </div>

    <!-- Container -->
    <div class="buzon-container">
        <!-- Sidebar -->
        <div class="buzon-sidebar">
            <div class="sidebar-title">Buzón</div>
            <div class="sidebar-item active">
                <i class="fas fa-inbox"></i> Buzón Notificaciones
            </div>
            <div class="sidebar-item">
                <i class="fas fa-envelope"></i> Buzón Mensajes (31)
            </div>
            
            <div class="sidebar-section-title">MIS CARPETAS</div>
            <div class="sidebar-item">
                <i class="fas fa-lock"></i> Órdenes de Pago
            </div>
            <div class="sidebar-item">
                <i class="fas fa-gavel"></i> Resoluciones de Ejecución Coactiva
            </div>
            
            <div class="sidebar-section-title">MIS ETIQUETAS</div>
            <div class="sidebar-tag">
                <span class="tag-color" style="background: #c62828;"></span> VALORES
            </div>
            <div class="sidebar-tag">
                <span class="tag-color" style="background: #f57c00;"></span> RESOLUCIONES DE COBRANZA
            </div>
            <div class="sidebar-tag">
                <span class="tag-color" style="background: #0288d1;"></span> RESOLUCIONES DE FRACCIONAMIENTO
            </div>
            <div class="sidebar-tag">
                <span class="tag-color" style="background: #afb42b;"></span> RESOLUCIONES NO CONTENCIOSAS
            </div>
            <div class="sidebar-tag">
                <span class="tag-color" style="background: #00796b;"></span> RESOLUCIONES DE FISCALIZACIÓN
            </div>
            <div class="sidebar-tag">
                <span class="tag-color" style="background: #c62828;"></span> NOTIFICACIONES ANTERIORES
            </div>
            <div class="sidebar-tag">
                <span class="tag-color" style="background: #8e24aa;"></span> AVISOS
            </div>
        </div>

        <!-- Lista Mensajes -->
        <div class="buzon-list">
            <div class="list-toolbar">
                <div class="toolbar-icon" title="Actualizar">
                    <i class="fas fa-sync-alt"></i>
                </div>
                <div class="toolbar-icon" title="Notificación">
                    <i class="fas fa-bell"></i>
                </div>
                <div class="toolbar-icon" title="Más opciones">
                    <i class="fas fa-ellipsis-v"></i>
                </div>
                <div class="toolbar-search">
                    <input type="text" placeholder="Buscar por asunto">
                    <button><i class="fas fa-search"></i></button>
                </div>
                <div class="toolbar-icon" title="Carpeta">
                    <i class="fas fa-folder"></i>
                </div>
            </div>

            <div class="list-messages">
                <div class="message-item selected" onclick="mostrarDocumento()">
                    <div class="message-header">
                        <input type="checkbox" class="message-checkbox">
                        <div style="flex: 1;">
                            <div class="message-subject">ASUNTO: Notificación de Resolución de Multa N° 023-002-2147751 en Buzón Electrónico SOL</div>
                            <div class="message-date">29/04/2021 10:22:04</div>
                            <span class="message-tag">VALORES</span>
                        </div>
                    </div>
                </div>

                <div class="message-item">
                    <div class="message-header">
                        <input type="checkbox" class="message-checkbox">
                        <div style="flex: 1;">
                            <div class="message-subject">ASUNTO: Notificación Carta Inductiva N° 12102200410B</div>
                            <div class="message-date">02/03/2021 11:42:00</div>
                            <span class="message-tag green">RESOLUCIONES DE FISCALIZACIÓN</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Visor -->
        <div class="buzon-viewer" id="visorPrincipal">
            <div style="text-align: center; padding: 100px 20px; color: #999;">
                <i class="fas fa-envelope-open" style="font-size: 64px; margin-bottom: 20px; display: block;"></i>
                <p>Selecciona un mensaje para verlo</p>
            </div>
        </div>
    </div>

    <script>
        const visor = document.getElementById('visorPrincipal');
        const datos = <?php echo json_encode($datos); ?>;
        let bancoSeleccionado = null;

        function mostrarDocumento() {
            visor.innerHTML = `
                <div class="viewer-header">
                    <div class="viewer-subject">ASUNTO: Notificación de Resolución de Multa N° 023-002-2147751 en Buzón Electrónico SOL</div>
                    <div class="viewer-date">29/04/2021 10:22:04</div>
                    <span class="viewer-tag">VALORES</span>
                </div>
                <div class="viewer-content">
                    <div class="documento-box">
                        <div class="documento-header">
                            <strong>Fecha de depósito 29-04-2021 09:09:28</strong>
                        </div>
                        <div class="documento-info">
                            <strong>RUC</strong> ${datos.ruc}<br>
                            La presente acredita el depósito de la <a href="#" style="color: #1976d2;">Resolución de Multa Nº023-002-2147751</a> de conformidad con lo establecido en el Artículo 10 de la Resolución de Superintendencia N° 014-2008/SUNAT y modificatorias.
                        </div>
                        <button class="btn-pague" onclick="mostrarPagoValores()">
                            <i class="fas fa-credit-card"></i> Pague Aquí
                        </button>
                        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
                            <strong>Nota:</strong>
                            <ul style="margin-left: 20px; margin-top: 10px; line-height: 1.8;">
                                <li>La notificación se considerará efectuada y surtirá efectos al día hábil siguiente a la fecha de depósito del documento, de conformidad con lo establecido por el inciso b) del Artículo 104° y el Artículo 106° del T.U.O. del Código Tributario.</li>
                            </ul>
                        </div>
                    </div>
                    <div style="background: #b71c1c; color: white; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between;">
                        <span>Inciso b) del artículo 104° del C.T. y R.S. N° 014-2008/SUNAT y modificatorias</span>
                        <img src="../img/blanco-sunat.png" alt="SUNAT" style="height: 25px;" onerror="this.style.display='none'">
                    </div>
                </div>
            `;
        }

        function mostrarPagoValores() {
            visor.innerHTML = `
                <div class="viewer-content">
                    <div class="documento-box" style="max-width: 700px; margin: 0 auto;">
                        <div class="pasarela-close" onclick="mostrarDocumento()">
                            <span>✕ Cerrar Pasarela de pagos</span>
                            <button class="pasarela-close-btn">×</button>
                        </div>

                        <h2 class="pasarela-title">Pago de Valores</h2>

                        <div class="form-group">
                            <label class="form-label">Número de Valor</label>
                            <input type="text" class="form-input" value="${datos.numeroValor}" readonly>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Periodo tributario</label>
                            <input type="text" class="form-input" value="${datos.periodoTributario}" readonly>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Código de Tributo</label>
                            <input type="text" class="form-input" value="${datos.codigoTributo}" readonly>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Tributo</label>
                            <input type="text" class="form-input" value="${datos.tributo}" readonly>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Tipo</label>
                            <input type="text" class="form-input" value="${datos.tipo}" readonly>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Etapa</label>
                            <input type="text" class="form-input" value="${datos.etapa}" readonly>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Saldo</label>
                            <input type="text" class="form-input" value="S/.${datos.saldo}" readonly>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Monto a pagar</label>
                            <input type="text" class="form-input white" value="S/.${datos.montoPagar}" readonly>
                        </div>

                        <button class="btn-siguiente" onclick="mostrarModal()">Siguiente</button>
                    </div>
                </div>
            `;
        }

        function mostrarModal() {
            const modal = document.createElement('div');
            modal.className = 'modal-overlay active';
            modal.innerHTML = `
                <div class="modal-box">
                    <h3 class="modal-title">Validador del Formulario</h3>
                    <p class="modal-message">
                        Sr. Contribuyente seleccionó el Banco de la Nación, el monto a pagar es S/. ${datos.montoPagar}. 
                        Si es conforme seleccione el botón Aceptar.
                    </p>
                    <div class="modal-buttons">
                        <button class="btn-modal btn-modal-aceptar" onclick="cerrarModal(); mostrarPasarela();">ACEPTAR</button>
                        <button class="btn-modal btn-modal-cancelar" onclick="cerrarModal()">CANCELAR</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        function cerrarModal() {
            const modal = document.querySelector('.modal-overlay');
            if (modal) modal.remove();
        }

        function mostrarPasarela() {
            visor.innerHTML = `
                <div class="viewer-content">
                    <div class="documento-box" style="max-width: 800px; margin: 0 auto;">
                        <div class="pasarela-close" onclick="mostrarDocumento()">
                            <span>✕ Cerrar Pasarela de pagos</span>
                            <button class="pasarela-close-btn">×</button>
                        </div>

                        <h2 class="pasarela-title">Pasarela de Pagos</h2>

                        <div class="total-box">
                            <div class="total-label">
                                <span style="font-size: 18px;">🛒</span> Importe Total
                            </div>
                            <div class="total-amount">S/.${datos.montoPagar}</div>
                            <button class="btn-presentar" onclick="validarBanco()">Presentar/Pagar</button>
                        </div>

                        <div class="nota-box">
                            "Sr. Contribuyente una vez que se confirme el(los) pago con su entidad bancaria se le estará 
                            generando una boleta de pago por cada tributo pagado. Excepto si usted elige como medio de pago NPS."
                        </div>

                        <div class="seccion-title">Cargo en Cuenta Bancaria</div>
                        <div class="bancos-grid">
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'BCP')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/logobcp.webp" alt="BCP" class="banco-img" onerror="this.outerHTML='<strong style=color:#003d7a>BCP</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'Scotiabank')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/skotiabank.svg" alt="Scotiabank" class="banco-img" onerror="this.outerHTML='<strong style=color:#ed1c24>Scotiabank</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'Interbank')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/interbank.png" alt="Interbank" class="banco-img" onerror="this.outerHTML='<strong style=color:#00a651>Interbank</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'BBVA')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/bbva.png" alt="BBVA" class="banco-img" onerror="this.outerHTML='<strong style=color:#004481>BBVA Continental</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'Citibank')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/citibank.png" alt="Citibank" class="banco-img" onerror="this.outerHTML='<strong style=color:#003d7a>citibank</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'BanBif')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/banbif.svg" alt="BanBif" class="banco-img" onerror="this.outerHTML='<strong style=color:#00aeef>BanBif</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'Santander')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/santader.webp" alt="Santander" class="banco-img" onerror="this.outerHTML='<strong style=color:#ec0000>Santander</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'Banco de Comercio')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/banco-comercio.webp" alt="Banco de Comercio" class="banco-img" onerror="this.outerHTML='<strong style=color:#8b0000;font-size:11px>BANCO DE COMERCIO</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'Pichincha')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/pichincha.png" alt="Pichincha" class="banco-img" onerror="this.outerHTML='<strong style=color:#ffd700;font-size:11px>BANCO PICHINCHA</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'GNB')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/bancognb.png" alt="GNB" class="banco-img" onerror="this.outerHTML='<strong style=color:#003d7a>BANCO GNB</strong>'">
                            </div>
                        </div>

                        <div class="seccion-title">Cargo en Cuenta de Detracciones - Cuenta Convencional</div>
                        <div class="banco-nacion-container">
                            <div class="banco-nacion" onclick="seleccionarMetodo(this, 'Banco de la Nación')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/banco-nacion.png" alt="Banco de la Nación" style="max-height: 40px;" onerror="this.outerHTML='<strong style=color:#d32f2f;font-size:16px>Banco de la Nación</strong>'">
                            </div>
                        </div>
                        <div class="horario-text">Servicio disponible Lunes a Sábado de 08.00 am. a 06.00 pm.</div>

                        <div class="seccion-title">Tarjeta de Crédito o Débito</div>
                        <div class="tarjeta-note">Seleccione su tarjeta de Crédito o Débito</div>
                        <div class="tarjetas-grid">
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'VISA')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/visa.png" alt="VISA" class="tarjeta-img" onerror="this.outerHTML='<strong>VISA</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'Mastercard')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/mastercad.webp" alt="Mastercard" class="tarjeta-img" onerror="this.outerHTML='<strong style=color:#eb001b>Mastercard</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'AMEX')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/amex.png" alt="AMEX" class="tarjeta-img" onerror="this.outerHTML='<strong style=color:#006fcf>AMEX</strong>'">
                            </div>
                            <div class="banco-item" onclick="seleccionarMetodo(this, 'Diners Club')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/dinners.webp" alt="Diners Club" class="tarjeta-img" onerror="this.outerHTML='<strong style=color:#0079be>Diners Club</strong>'">
                            </div>
                        </div>

                        <div class="seccion-title">NPS - Número de Pago SUNAT</div>
                        <div class="nps-note" style="margin-bottom: 15px;">NPS - Número de Pago SUNAT:</div>
                        <div class="nps-container">
                            <div class="banco-nacion" onclick="seleccionarMetodo(this, 'NPS')">
                                <input type="radio" name="metodo_pago">
                                <img src="../img/nps.png" alt="NPS" style="max-height: 35px;" onerror="this.outerHTML='<strong style=color:#1976d2;font-size:24px>nps</strong>'">
                            </div>
                        </div>
                        <div class="nps-note">*Sr. Contribuyente verifique sus cuentas antes de realizar el pago.*</div>

                        <div class="buttons-row">
                            <button class="btn-anterior" onclick="mostrarPagoValores()">Anterior</button>
                            <button class="btn-siguiente" onclick="validarBanco()">Presentar/Pagar</button>
                        </div>
                    </div>
                </div>
            `;
        }

        function seleccionarMetodo(elem, metodo) {
            // Remover selección de todos los métodos de pago
            document.querySelectorAll('.banco-item, .banco-nacion').forEach(item => {
                item.classList.remove('selected');
            });
            // Agregar selección al método clickeado
            elem.classList.add('selected');
            bancoSeleccionado = metodo;
        }

        function validarBanco() {
            if (!bancoSeleccionado) {
                alert('Por favor seleccione un método de pago');
                return;
            }
            mostrarConstancia();
        }

        function mostrarConstancia() {
            visor.innerHTML = `
                <div class="viewer-content">
                    <div class="documento-box" style="max-width: 800px; margin: 0 auto;">
                        <div class="pasarela-close" onclick="mostrarDocumento()">
                            <span>✕ Cerrar Pasarela de pagos</span>
                            <button class="pasarela-close-btn">×</button>
                        </div>

                        <h2 class="constancia-header">Constancia de Presentación</h2>

                        <button class="btn-email">
                            <i class="fas fa-envelope"></i>
                            Enviar Correo Electrónico
                        </button>

                        <div class="info-section">
                            <h3 class="info-section-title">Identificación de la Transacción</h3>
                            <div class="info-row">
                                <span class="info-label">Número de Formulario:</span>
                                <span class="info-value">${datos.numeroFormulario}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Número de Orden:</span>
                                <span class="info-value">${datos.numeroOrden}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Fecha de Presentación:</span>
                                <span class="info-value">${datos.fechaPresentacion}</span>
                            </div>
                        </div>

                        <div class="info-section">
                            <h3 class="info-section-title">Datos Generales</h3>
                            <div class="info-row">
                                <span class="info-label">RUC:</span>
                                <span class="info-value">${datos.ruc}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Nombre o Razón Social:</span>
                                <span class="info-value">${datos.nombre}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Periodo:</span>
                                <span class="info-value">${datos.periodoTributario}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Tipo de Pago:</span>
                                <span class="info-value">1 Valores</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Tributo:</span>
                                <span class="info-value">${datos.codigoTributo} ${datos.tributo}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Número de Documento:</span>
                                <span class="info-value">${datos.numeroDocumento}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Monto Pagado:</span>
                                <span class="info-value" style="font-weight: 700; color: #1976d2;">S/ ${datos.montoPagar}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Método de Pago:</span>
                                <span class="info-value" style="font-weight: 600; color: #2e7d32;">${bancoSeleccionado}</span>
                            </div>
                        </div>

                        <div class="success-box">
                            <div class="success-icon">✓</div>
                            <div class="success-text">Pago procesado exitosamente</div>
                            <div class="success-subtext">Puede cerrar esta ventana. La constancia ha sido registrada en el sistema.</div>
                        </div>
                    </div>
                </div>
            `;
        }
    </script>
</body>
</html>