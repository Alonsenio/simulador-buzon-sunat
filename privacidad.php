<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Política de Privacidad | SUNAT SIMULADOR</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Open Sans', Arial, sans-serif;
            font-size: 14px;
            color: #333;
            line-height: 1.7;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }
        .header {
            background: #fff;
            padding: 15px 30px;
            border-bottom: 1px solid #e0e0e0;
            display: flex;
            align-items: center;
            gap: 12px;
        }
        .header img { height: 40px; }
        .logo-separator { color: #ccc; font-size: 28px; font-weight: 300; }
        .simulador-badge .text-simulador { font-size: 18px; font-weight: 700; color: #1565c0; }
        .simulador-badge .text-subtitle { font-size: 10px; color: #666; display: block; }
        .blue-bar { background: #0063AE; height: 6px; }
        .content {
            flex: 1;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        h1 {
            font-size: 24px;
            color: #1565c0;
            margin-bottom: 10px;
        }
        .subtitle {
            color: #666;
            font-size: 13px;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 1px solid #eee;
        }
        h2 {
            font-size: 16px;
            color: #333;
            margin: 25px 0 10px;
        }
        p { margin-bottom: 15px; }
        ul { margin: 10px 0 15px 25px; }
        li { margin-bottom: 8px; }
        .back-link {
            display: inline-block;
            color: #1565c0;
            text-decoration: none;
            margin-bottom: 20px;
            font-size: 13px;
        }
        .back-link:hover { text-decoration: underline; }
        .footer-academico {
            background: #0e2b6d;
            color: #fff;
            padding: 12px 20px;
            text-align: center;
            font-size: 11px;
        }
        .footer-academico .disclaimer { margin-bottom: 5px; }
        .footer-academico .links a {
            color: #fff;
            text-decoration: none;
            margin: 0 10px;
        }
        .footer-academico .links a:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <header class="header">
        <img src="img/sunat.png" alt="Logo SUNAT" onerror="this.outerHTML='<span style=\'font-size:24px;font-weight:700;color:#d32f2f\'><i class=\'fas fa-landmark\'></i> SUNAT</span>'">
        <span class="logo-separator">|</span>
        <div class="simulador-badge">
            <span class="text-simulador">SIMULADOR</span>
            <span class="text-subtitle">Entorno de Pruebas</span>
        </div>
    </header>
    <div class="blue-bar"></div>

    <div class="content">
        <a href="sol.php" class="back-link">← Volver al inicio</a>
        
        <h1>Política de Privacidad</h1>
        <p class="subtitle">Protección de Datos Personales - Última actualización: Diciembre 2025</p>

        <p>De conformidad con la normativa vigente, se informa al usuario sobre el tratamiento de sus datos:</p>

        <h2>Finalidad</h2>
        <p>Los datos ingresados (nombres, correos o datos simulados de empresas) serán utilizados exclusivamente para la gestión académica, evaluación del ejercicio y fines estadísticos internos de la institución.</p>

        <h2>Confidencialidad</h2>
        <p>El administrador del simulador se compromete a no compartir, vender ni difundir la información ingresada por los alumnos con terceros ajenos al proceso educativo.</p>

        <h2>Datos Sensibles</h2>
        <p>Se recomienda al alumno <strong>NO ingresar información real</strong> (como claves SOL, RUCs vigentes de empresas reales o datos bancarios auténticos) dentro del simulador. El uso de datos ficticios es preferible para garantizar la seguridad de la información.</p>

        <h2>Derechos ARCO</h2>
        <p>El usuario podrá ejercer sus derechos de Acceso, Rectificación, Cancelación y Oposición sobre sus datos personales mediante los canales de comunicación establecidos por la institución.</p>
        <ul>
            <li><strong>Acceso:</strong> Conocer qué datos tenemos sobre usted.</li>
            <li><strong>Rectificación:</strong> Corregir datos inexactos o incompletos.</li>
            <li><strong>Cancelación:</strong> Solicitar la eliminación de sus datos.</li>
            <li><strong>Oposición:</strong> Limitar el tratamiento de sus datos.</li>
        </ul>
    </div>

   

    <footer class="footer-academico">
        <div class="disclaimer">Simulador SUNAT - Uso Académico Exclusivo. El alumno es responsable por el uso de la plataforma.</div>
        <div class="links">
            <a href="terminos.php">Términos y Condiciones</a> |
            <a href="privacidad.php">Política de Privacidad</a>
        </div>
    </footer>
</body>

</html>

