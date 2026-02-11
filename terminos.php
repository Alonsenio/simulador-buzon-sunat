<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Términos y Condiciones | SUNAT SIMULADOR</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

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

        .header img {
            height: 40px;
        }

        .logo-separator {
            color: #ccc;
            font-size: 28px;
            font-weight: 300;
        }

        .simulador-badge .text-simulador {
            font-size: 18px;
            font-weight: 700;
            color: #1565c0;
        }

        .simulador-badge .text-subtitle {
            font-size: 10px;
            color: #666;
            display: block;
        }

        .blue-bar {
            background: #0063AE;
            height: 6px;
        }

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

        p {
            margin-bottom: 15px;
        }

        ul {
            margin: 10px 0 15px 25px;
        }

        li {
            margin-bottom: 8px;
        }

        .back-link {
            display: inline-block;
            color: #1565c0;
            text-decoration: none;
            margin-bottom: 20px;
            font-size: 13px;
        }

        .back-link:hover {
            text-decoration: underline;
        }

        .footer-academico {
            background: #0e2b6d;
            color: #fff;
            padding: 12px 20px;
            text-align: center;
            font-size: 11px;
        }

        .footer-academico .disclaimer {
            margin-bottom: 5px;
        }

        .footer-academico .links a {
            color: #fff;
            text-decoration: none;
            margin: 0 10px;
        }

        .footer-academico .links a:hover {
            text-decoration: underline;
        }
    </style>
</head>

<body>
    <header class="header">
        <img src="img/sunat.png" alt="Logo SUNAT"
            onerror="this.outerHTML='<span style=\'font-size:24px;font-weight:700;color:#d32f2f\'><i class=\'fas fa-landmark\'></i> SUNAT</span>'">
        <span class="logo-separator">|</span>
        <div class="simulador-badge">
            <span class="text-simulador">SIMULADOR</span>
            <span class="text-subtitle">Entorno de Pruebas</span>
        </div>
    </header>
    <div class="blue-bar"></div>

    <div class="content">
        <a href="sol.php" class="back-link">← Volver al inicio</a>

        <h1>Términos y Condiciones</h1>
        <p class="subtitle">Última actualización: Diciembre 2025</p>

        <h2>01. Naturaleza del Servicio</h2>
        <p>El presente software, denominado <strong>Simulador SUNAT</strong>, es una herramienta con fines estrictamente
            educativos y académicos. Su objetivo es facilitar el aprendizaje y la práctica sobre el llenado de
            formularios y declaraciones en un entorno que emula la plataforma de la SUNAT.</p>
        <ul>
            <li><strong>Sin Validez Legal:</strong> Los cálculos, reportes, constancias o archivos generados por el
                Simulador SUNAT no tienen validez legal ni tributaria ante la Superintendencia Nacional de Aduanas y de
                Administración Tributaria (SUNAT) u otros organismos públicos.</li>
            <li><strong>No Conectividad:</strong> Este sistema opera de manera aislada y no está conectado a las bases
                de datos reales ni a los servidores de la administración tributaria.</li>
        </ul>

        <h2>02. Responsabilidad del Usuario (Alumno)</h2>
        <p>El usuario reconoce y acepta que:</p>
        <ul>
            <li>Es el único responsable por la veracidad, coherencia y origen de los datos ingresados para sus
                ejercicios prácticos dentro del Simulador SUNAT.</li>
            <li>El uso de la herramienta debe ser exclusivamente para fines de formación y entrenamiento académico.</li>
        </ul>
        <p><strong>Exención de Responsabilidad:</strong> El desarrollador o la institución educativa no se hacen
            responsables por errores de interpretación, decisiones financieras, multas o intentos de presentación real
            basados en los resultados obtenidos en este simulador.</p>

        <h2>03. Propiedad Intelectual y Uso Exclusivo</h2>
        <p>El Simulador SUNAT ha sido diseñado para uso exclusivo en entornos de educación. Queda estrictamente
            prohibida su comercialización, alquiler, reproducción total o parcial, así como su uso por parte de estudios
            contables, empresas o terceros para fines de declaración real de impuestos o gestión tributaria comercial.
        </p>

        <h2>04. Limitación de Garantía</h2>
        <p>Aunque el Simulador SUNAT busca replicar fielmente la interfaz y estructura de los sistemas oficiales, no se
            garantiza que las tasas impositivas, coeficientes, cronogramas o normativas estén actualizadas en tiempo
            real. Dado que la normativa tributaria es cambiante, el alumno tiene el deber de contrastar los resultados
            con la legislación vigente (Ley del IGV, Impuesto a la Renta, Código Tributario, etc.).</p>

        <h2>05. Aceptación de los Términos</h2>
        <p>Al ingresar y utilizar el Simulador SUNAT, el usuario declara haber leído, entendido y aceptado estos
            términos en su totalidad, reconociendo el carácter académico y no oficial de la herramienta.</p>
    </div>

    <footer class="footer-academico">
        <div class="disclaimer">Simulador SUNAT - Uso Académico Exclusivo. El alumno es responsable por el uso de la
            plataforma.</div>
        <div class="links">
            <a href="terminos.php">Términos y Condiciones</a> |
            <a href="privacidad.php">Política de Privacidad</a>
        </div>
    </footer>
</body>

</html>
