/**
 * REGISTRO DEL EMPLEADOR - JavaScript v9
 * Corrección: El registro del empleador lo realiza automáticamente SUNAT al inscribirse en RUC
 * Por lo tanto, el botón ALTA está deshabilitado - Solo se permite MODIFICAR
 */

// ========== DATOS PRE-REGISTRADOS POR SUNAT ==========
// IMPORTANTE: Cuando una empresa se inscribe en el RUC, SUNAT genera automáticamente
// su registro como empleador en T-Registro. Por eso NO existe opción de "Alta".
let empleadorRegistrado = {
    tipoEmpleador: 'SECTOR_PRIVADO',
    codCiudad: '1',
    numTelefono: '4521890',
    correoElectronico: 'contacto@empresademo.com.pe',
    senati: 'NO',
    remype: 'NO',
    tipoRemype: '',
    discapacidad: 'NO',
    sinPension: 'NO',
    agencia: 'NO',
    desplaza: 'NO',
    sctr: 'NO',
    terceros: 'NO',
    aportaSctr: 'NO',
    agrario: 'NO',
    dedicacionEmpresa: 'NINGUNA',
    supervisorSST: 'NO_TIENE',
    fechaVigenciaSST: '01/10/2024',
    fechaRegistro: '15/03/2024',
    estado: 'ACTIVO',
    establecimientosSCTR: [],
    empleadoresDestaco: [],
    empleadoresTerceros: [],
    historicoSST: [
        { indicador: 'NO TIENE', fechaVigencia: '01/10/2024' }
    ]
};
let modoEdicion = false;
let establecimientosSCTR = [];
let empleadoresDestaco = [];
let empleadoresTerceros = [];
let serviciosPrestados = [];
let serviciosRecibidos = [];
let establecimientosDestaco = [];
let indexEditandoDestaco = -1;
let indexEditandoTercero = -1;
let historicoSST = [
    { indicador: 'NO TIENE', fechaVigencia: '01/10/2024' }
];

// ========== BASE DE DATOS FICTICIAS ==========
const EMPRESAS_FICTICIAS = [
    { ruc: '20512345678', razonSocial: 'TRANSPORTES LUNA AZUL S.A.C.', direccion: 'AV. ARGENTINA NRO. 1520 LIMA - CERCADO', estado: 'ACTIVO', tipo: 'SOCIEDAD ANONIMA CERRADA' },
    { ruc: '20523456789', razonSocial: 'CONSTRUCTORA DEL NORTE E.I.R.L.', direccion: 'JR. INDEPENDENCIA NRO. 890 LA LIBERTAD - TRUJILLO', estado: 'ACTIVO', tipo: 'EMPRESA INDIVIDUAL DE RESP. LTDA' },
    { ruc: '20534567890', razonSocial: 'INDUSTRIAS METALICAS PERU S.A.', direccion: 'CALLE LOS OLIVOS NRO. 234 CALLAO', estado: 'ACTIVO', tipo: 'SOCIEDAD ANONIMA' },
    { ruc: '20545678901', razonSocial: 'COMERCIALIZADORA ANDINA S.R.L.', direccion: 'AV. EJERCITO NRO. 456 AREQUIPA', estado: 'ACTIVO', tipo: 'SOC. COMERCIAL DE RESP. LTDA' },
    { ruc: '10234567891', razonSocial: 'GARCIA MENDOZA JUAN CARLOS', direccion: 'JR. HUALLAGA NRO. 567 LIMA - RIMAC', estado: 'ACTIVO', tipo: 'PERSONA NATURAL CON NEGOCIO' },
    { ruc: '10345678902', razonSocial: 'LOPEZ QUISPE MARIA ELENA', direccion: 'AV. TUPAC AMARU NRO. 890 LIMA - COMAS', estado: 'ACTIVO', tipo: 'PERSONA NATURAL CON NEGOCIO' }
];

const ESTABLECIMIENTOS_FICTICIOS = [
    { codigo: '0000', direccion: 'AV. ARGENTINA NRO. 1520 LIMA - LIMA - CERCADO DE LIMA' },
    { codigo: '0001', direccion: 'JR. INDEPENDENCIA NRO. 456 LIMA - LIMA - BREÑA' },
    { codigo: '0002', direccion: 'CALLE LOS PINOS NRO. 789 LIMA - LIMA - SAN MIGUEL' },
    { codigo: '0003', direccion: 'AV. UNIVERSITARIA NRO. 1234 LIMA - LIMA - LOS OLIVOS' }
];

const CATALOGO_SERVICIOS = [
    { codigo: '1110', descripcion: 'CULTIVOS DE CEREALES.' },
    { codigo: '1123', descripcion: 'CULTIVO DE HORTALIZAS Y LEGUMBRES.' },
    { codigo: '1136', descripcion: 'CULTIVO DE FRUTAS.' },
    { codigo: '1211', descripcion: 'CRIA DE GANADO.' },
    { codigo: '1224', descripcion: 'CRIA DE ANIMALES DOMESTICOS.' },
    { codigo: '1300', descripcion: 'EXPLOTACION MIXTA.' },
    { codigo: '1400', descripcion: 'SERVICIOS AGRICOLAS, GANADERAS.' },
    { codigo: '1501', descripcion: 'CAZA ORDINARIA Y SERVICIOS CONEXOS.' },
    { codigo: '2003', descripcion: 'SILVICULTURA Y EXT. DE MADERA.' },
    { codigo: '5002', descripcion: 'PESCA, EXPLOT. CRIADEROS DE PECES.' },
    { codigo: '10100', descripcion: 'EXTRAC. Y AGLOMERAC. CARBON DE PIEDRA.' },
    { codigo: '10200', descripcion: 'EXTRAC. Y AGLOMERAC. LIGNITO.' },
    { codigo: '10301', descripcion: 'EXTRAC. Y AGLOMERAC. DE TURBA.' },
    { codigo: '11106', descripcion: 'EXT. PETROLEO CRUDO Y GAS NATURAL.' },
    { codigo: '11207', descripcion: 'SERV. PETROLEROS Y DE GAS.' },
    { codigo: '12001', descripcion: 'EXT. DE MIN. URANIO Y TORIO' },
    { codigo: '13109', descripcion: 'EXT. DE MIN. DE HIERRO' },
    { codigo: '13200', descripcion: 'EXT. DE MIN. METALIFEROS NO FERROSOS.' },
    { codigo: '14105', descripcion: 'EXT. DE PIEDRA, ARENA Y ARCILLA.' },
    { codigo: '14219', descripcion: 'EXT. MIN FABRIC. ABONO Y PROD. QUIMIC.' },
    { codigo: '14221', descripcion: 'EXTRACCION DE SAL.' },
    { codigo: '14290', descripcion: 'EXP. OTRAS MINAS Y CANTERAS NIA.' },
    { codigo: '15114', descripcion: 'PRODUC. CARNE Y PROD. CARNICOS.' },
    { codigo: '15127', descripcion: 'ELAB. Y CONS DE PESCADO.' },
    { codigo: '15130', descripcion: 'ELAB. FRUTAS, LEG. Y HORTALIZAS.' },
    { codigo: '15142', descripcion: 'ELAB. DE ACEITE Y GRASAS.' },
    { codigo: '15202', descripcion: 'ELAB DE PRODUCTOS LACTEOS.' },
    { codigo: '15316', descripcion: 'ELAB. DE PRODUCTOS DE MOLINERIA.' },
    { codigo: '15329', descripcion: 'ELAB DE ALMIDONES Y DERIVADOS.' },
    { codigo: '15331', descripcion: 'ELAB. DE PIENSOS PREPARADOS.' },
    { codigo: '15417', descripcion: 'ELAB. PROD. DE PANADERIA.' },
    { codigo: '15420', descripcion: 'ELAB. DE AZUCAR.' },
    { codigo: '15432', descripcion: 'ELAB. CACAO, CHOCOLATE Y CONFIT.' },
    { codigo: '15445', descripcion: 'ELAB. MACARRONES, FIDEOS Y OTROS.' },
    { codigo: '15499', descripcion: 'ELAB DE OTROS PROD. ALIMENTICIOS.' },
    { codigo: '15518', descripcion: 'MEZCLA DE BEBIDAS ALCOHOLICAS.' },
    { codigo: '15520', descripcion: 'ELAB. DE VINOS.' },
    { codigo: '15533', descripcion: 'ELAB. DE BEBIDAS MALTEADAS.' },
    { codigo: '15546', descripcion: 'ELAB. DE BEBIDAS NO ALCOHOLICAS.' },
    { codigo: '16007', descripcion: 'ELAB. DE PRODUCTOS DE TABACO.' },
    { codigo: '17117', descripcion: 'PREP Y TEJ DE FIBRAS TEXTILES.' },
    { codigo: '17120', descripcion: 'ACABADO DE PROD. TEXTILES.' },
    { codigo: '17218', descripcion: 'FAB. ART. CONFECCIONADOS.' },
    { codigo: '17220', descripcion: 'FAB. DE TAPICES Y ALFOMBRAS.' },
    { codigo: '17233', descripcion: 'FAB. CUERDAS, CORDELES Y REDES.' },
    { codigo: '17290', descripcion: 'FAB. OTROS PROD. TEXTILES NEOP.' },
    { codigo: '17306', descripcion: 'FAB. TEJIDOS Y ART DE PUNTO.' },
    { codigo: '18100', descripcion: 'FAB. DE PRENDAS DE VESTIR.' },
    { codigo: '18201', descripcion: 'FAB. DE ARTICULOS DE PIEL.' },
    { codigo: '19110', descripcion: 'CURTIDO Y ADOBO DE CUEROS.' },
    { codigo: '19122', descripcion: 'FAB. DE MALETAS Y OTROS.' },
    { codigo: '19208', descripcion: 'FAB. DE CALZADO.' },
    { codigo: '20108', descripcion: 'ASERRADO Y ACEPILLADURA MADERA.' },
    { codigo: '20211', descripcion: 'FAB. DE HOJAS DE MADERA.' },
    { codigo: '20224', descripcion: 'FAB. PARTES Y PIEZAS CARPINTERIA.' },
    { codigo: '20237', descripcion: 'FAB. RECIPIENTES DE MADERA.' },
    { codigo: '20293', descripcion: 'FAB. OTROS PRODUCTOS DE MADERA.' },
    { codigo: '21016', descripcion: 'FAB. DE PAPEL Y CARTON.' },
    { codigo: '21029', descripcion: 'FAB. ENVASES DE PAPEL Y CARTON.' },
    { codigo: '21098', descripcion: 'FAB. DE OTROS ARTICULOS.' },
    { codigo: '22113', descripcion: 'ED. LIBROS, FOLLETOS Y OTROS.' },
    { codigo: '22126', descripcion: 'ED. DE PERIODICOS Y REVISTAS.' },
    { codigo: '22139', descripcion: 'ED. DE MATERIALES GRABADOS.' },
    { codigo: '22195', descripcion: 'OTROS TRABAJOS DE EDICION.' },
    { codigo: '22214', descripcion: 'ACTIVIDADES DE IMPRESION.' },
    { codigo: '22227', descripcion: 'SERVICIOS RDOS CON IMPRESION.' },
    { codigo: '22302', descripcion: 'REPRODUCCION MATERIALES GRAB.' },
    { codigo: '23107', descripcion: 'FAB. PROD. DE HORNOS DE COQUE.' },
    { codigo: '23208', descripcion: 'FAB. PROD. REFINACION DEL PETROLEO.' },
    { codigo: '23309', descripcion: 'ELAB. DE COMBUSTIBLES NUCLEAR.' },
    { codigo: '24116', descripcion: 'FAB. DE SUSTANCIAS QUIMICAS BASICAS.' },
    { codigo: '24129', descripcion: 'FAB. ABONO Y COMP. DE NITROGENO.' },
    { codigo: '24131', descripcion: 'FAB. DE PLASTICOS Y DE CAUCHO.' },
    { codigo: '24217', descripcion: 'FAB. DE PLAGUICIDAS Y OTROS PROD. QUIM.' },
    { codigo: '24220', descripcion: 'FAB. DE PINTURAS Y BARNICES.' },
    { codigo: '24232', descripcion: 'FAB. DE PROD. FARMACEUTICOS.' },
    { codigo: '24245', descripcion: 'FAB. JABONES Y DETERGENTES.' },
    { codigo: '24299', descripcion: 'FAB. DE OTROS PROD. QUIMICOS NEOP.' },
    { codigo: '24305', descripcion: 'FAB. DE FIBRAS SINTETICAS O ARTIFIC.' },
    { codigo: '25112', descripcion: 'FAB. DE CUBIERTOS DE CAUCHO.' },
    { codigo: '25194', descripcion: 'FAB. OTROS PRODUCTOS DE CAUCHO.' },
    { codigo: '25200', descripcion: 'FAB. DE PRODUCTOS DE PLASTICOS.' },
    { codigo: '26106', descripcion: 'FAB. VIDRIO Y PROD. DE VIDRIO' },
    { codigo: '26916', descripcion: 'FAB. PROD. CERAMICA NO REFRACT. N. EST.' },
    { codigo: '26929', descripcion: 'FAB. PROD. CERAMICA REFACTARIA.' },
    { codigo: '26931', descripcion: 'FAB. PROD. CERAMICA NO REFRACT. EST.' },
    { codigo: '26944', descripcion: 'FAB. DE CEMENTO, CAL Y YESO.' },
    { codigo: '26957', descripcion: 'FAB. ART. DE HORMIGON, CEMENTO Y YESO.' },
    { codigo: '26960', descripcion: 'CORTE, TALLADO Y ACABADO DE PIEDRA.' },
    { codigo: '26998', descripcion: 'FAB. OTROS PROD. MIN. NO METALIC. NCP.' },
    { codigo: '27102', descripcion: 'FAB. PRODUCTOS DE HIERRO Y ACERO.' },
    { codigo: '27203', descripcion: 'FAB. PRODUCTOS DE MET. PRECIOSOS.' },
    { codigo: '27317', descripcion: 'FUNDICION DE HIERRO Y DE ACERO.' },
    { codigo: '27320', descripcion: 'FUNDICION DE METALES NO FERROSOS.' },
    { codigo: '28111', descripcion: 'FAB. PROD. METAL. USO ESTRUCTURAL.' },
    { codigo: '28124', descripcion: 'FAB. TANQUES, DEPOSITOS Y RECIP. METAL.' },
    { codigo: '28137', descripcion: 'FAB. DE GENERADORES DE VAPOR.' },
    { codigo: '28919', descripcion: 'FAB. PROD. MET. ACABADOS O SEMIACABAD.' },
    { codigo: '28921', descripcion: 'OBRAS DE INGENIERIA MECANICA.' },
    { codigo: '28934', descripcion: 'FAB. ART. CUCHILLERIA, FERRETERIA.' },
    { codigo: '28990', descripcion: 'FAB. OTROS PROD. DE METAL NCP.' },
    { codigo: '29118', descripcion: 'FAB. DE MOTORES Y TURBINAS.' },
    { codigo: '29120', descripcion: 'FAB. DE BOMBAS, COMPRESORAS, GRIFOS.' },
    { codigo: '29133', descripcion: 'FAB. COJINETES Y ENGRANAJES.' },
    { codigo: '29146', descripcion: 'FAB. HORNOS, HOGUERAS, QUEMADORES.' },
    { codigo: '29159', descripcion: 'FAB. EQUIP. ELEVACION Y MANIPULACION.' },
    { codigo: '29190', descripcion: 'FAB. OTRO TIPO MAQUINARIA USO GRAL.' },
    { codigo: '29219', descripcion: 'FAB. DE MAQUINARIA AGROPECUARIA.' },
    { codigo: '29221', descripcion: 'FAB. DE MAQUINAS HERRAMIENTA.' },
    { codigo: '29234', descripcion: 'FAB. DE MAQUINARIA METALURGICA.' },
    { codigo: '29247', descripcion: 'FAB. MAQUIN MINERA Y OBRAS DE CONST.' },
    { codigo: '29250', descripcion: 'FAB. MAQUIN. ELAB. ALIMENTOS, BEBIDAS.' },
    { codigo: '29262', descripcion: 'FAB. MAQUINARIA ELAB. TEXTILES.' },
    { codigo: '29275', descripcion: 'FAB. DE ARMAS Y MUNICIONES.' },
    { codigo: '29290', descripcion: 'FAB. OTRO TIPO MAQUIN. USO ESPECIAL.' },
    { codigo: '29307', descripcion: 'FAB. APARATOS DE USO DOMESTICO NCP.' },
    { codigo: '30005', descripcion: 'FAB. MAQUINARIA DE OFICINA.' },
    { codigo: '31102', descripcion: 'FAB. MOTORES, GENERADORES ELECTRICOS.' },
    { codigo: '31203', descripcion: 'FAB. DE APARATOS DE DISTRIBUCION.' },
    { codigo: '31304', descripcion: 'FAB. DE HILOS Y CABLES AISLADOS.' },
    { codigo: '31405', descripcion: 'FAB. DE ACUMULADORES Y BATERIAS.' },
    { codigo: '31506', descripcion: 'FAB. DE LAMPARAS ELECTRICAS.' },
    { codigo: '31900', descripcion: 'FAB. OTRO TIPO EQUIPO ELECTRICO NCP.' },
    { codigo: '32109', descripcion: 'FAB. TUBOS Y VALVULAS ELECTRONICOS.' },
    { codigo: '32200', descripcion: 'FAB. TRANSMISORES DE RADIO Y TV.' },
    { codigo: '32300', descripcion: 'FAB. RECEPTORES DE RADIO Y TV.' },
    { codigo: '33118', descripcion: 'FAB. EQUIPO MEDICO Y QUIRURGICO.' },
    { codigo: '33120', descripcion: 'FAB. INSTRUMENTOS DE MEDICION.' },
    { codigo: '33133', descripcion: 'FAB. EQUIPO CONTROL DE PROCESOS IND.' },
    { codigo: '33206', descripcion: 'FAB. INSTRUMENTOS OPTICOS.' },
    { codigo: '33307', descripcion: 'FAB. DE RELOJES.' },
    { codigo: '34101', descripcion: 'FAB. VEHICULOS AUTOMOTORES.' },
    { codigo: '34202', descripcion: 'FAB. CARROCERIAS PARA VEHICULOS.' },
    { codigo: '34303', descripcion: 'FAB. PARTES, PIEZAS Y ACCESORIOS.' },
    { codigo: '35110', descripcion: 'CONSTRUCCION Y REPARACION DE BUQUES.' },
    { codigo: '35123', descripcion: 'CONSTRUC. Y REPARAC. DE EMBARCACIONES.' },
    { codigo: '35209', descripcion: 'FAB. LOCOMOTORAS Y MATERIAL RODANTE.' },
    { codigo: '35300', descripcion: 'FAB. AERONAVES Y NAVES ESPACIALES.' },
    { codigo: '35918', descripcion: 'FAB. DE MOTOCICLETAS.' },
    { codigo: '35920', descripcion: 'FAB. BICICLETAS Y SILLONES DE RUEDAS.' },
    { codigo: '35990', descripcion: 'FAB. OTROS EQUIPOS DE TRANSPORTE NCP.' },
    { codigo: '36104', descripcion: 'FAB. DE MUEBLES.' },
    { codigo: '36914', descripcion: 'FAB. JOYAS Y ARTICULOS CONEXOS.' },
    { codigo: '36927', descripcion: 'FAB. INSTRUMENTOS MUSICALES.' },
    { codigo: '36930', descripcion: 'FAB. ARTICULOS DEPORTIVOS.' },
    { codigo: '36942', descripcion: 'FAB. DE JUEGOS Y JUGUETES.' },
    { codigo: '36996', descripcion: 'OTRAS INDUSTRIAS MANUFACTURERAS NCP.' },
    { codigo: '37100', descripcion: 'RECICLAMIENTO DESPERDICIOS METALIC.' },
    { codigo: '37201', descripcion: 'RECICLAMIENTO DESPERDICIOS NO METAL.' },
    { codigo: '40104', descripcion: 'GENERACION Y DIST. ENERGIA ELECTRICA.' },
    { codigo: '40205', descripcion: 'FAB. DE GAS, DISTRIBUCION COMBUSTIBLE.' },
    { codigo: '40306', descripcion: 'SUMINISTRO DE VAPOR Y AGUA CALIENTE.' },
    { codigo: '41000', descripcion: 'CAPTACION, DEPURACION Y DIST. DE AGUA' },
    { codigo: '45106', descripcion: 'PREPARACION DEL TERRENO.' },
    { codigo: '45207', descripcion: 'CONSTRUCCION EDIFICIOS COMPLETOS.' },
    { codigo: '45308', descripcion: 'ACONDICIONAMINTO DE EDIFICIOS.' },
    { codigo: '45409', descripcion: 'TERMINACION DE EDIFICIOS.' },
    { codigo: '45500', descripcion: 'ALQUILER DE CONSTRUCCION.' },
    { codigo: '50102', descripcion: 'VENTA DE VEHICULOS AUTOMOTORES.' },
    { codigo: '50203', descripcion: 'MANTENIMIENTO Y REPARAC. VEHICULOS.' },
    { codigo: '50304', descripcion: 'VENTA PARTES, PIEZAS, ACCESORIOS.' },
    { codigo: '50405', descripcion: 'VENTA, MANTEN. Y REPARAC. MOTOCICLETAS.' },
    { codigo: '50506', descripcion: 'VENTA AL POR MENOR COMBUSTIBLES.' },
    { codigo: '51109', descripcion: 'VTA. MAY. A CAMBIO DE UNA RETRIBUCION.' },
    { codigo: '51212', descripcion: 'VTA. MAY. DE MATERIAS PRIMAS AGROPEC.' },
    { codigo: '51225', descripcion: 'VTA. MAY. ALIMENTOS, BEBIDAS Y TABACO.' },
    { codigo: '51313', descripcion: 'VTA. MAY. PRODUCTOS TEXTILES.' },
    { codigo: '51395', descripcion: 'VTA. MAY. OTROS ENSERES DOMESTICOS.' },
    { codigo: '51414', descripcion: 'VTA. AL POR MAYOR DE COMBUSTIBLES.' },
    { codigo: '51427', descripcion: 'VTA. MAY. DE METALES Y MINERALES MET.' },
    { codigo: '51430', descripcion: 'VTA. MAY. MATERIALES DE CONSTRUCCION.' },
    { codigo: '51496', descripcion: 'VTA. MAY. OTROS PRODUCTOS INTERMEDIOS.' },
    { codigo: '51502', descripcion: 'VTA. MAY. MAQUINARIA, EQUIPO Y MATER.' },
    { codigo: '51906', descripcion: 'VTA. MAY. DE OTROS PRODUCTOS.' },
    { codigo: '52118', descripcion: 'VTA. MIN. EN ALMACENES NO ESPECIALIZ.' },
    { codigo: '52190', descripcion: 'VTA. MIN. OTROS PRODUCTOS EN ALMACEN.' },
    { codigo: '52206', descripcion: 'VTA. MIN. ALIMENTOS, BEBIDAS, TABACO.' },
    { codigo: '52310', descripcion: 'VTA. MIN. PROD. FARMAC. Y ART. TOCADOR.' },
    { codigo: '52322', descripcion: 'VTA. MIN. PRODUCTOS TEXTILES, CALZADO.' },
    { codigo: '52335', descripcion: 'VTA. MIN. EQUIPO DE USO DOMESTICO.' },
    { codigo: '52348', descripcion: 'VTA. MIN. ARTICULOS DE FERRETERIA.' },
    { codigo: '52391', descripcion: 'OTROS TIPOS DE VENTA AL POR MENOR.' },
    { codigo: '52408', descripcion: 'VTA. MIN. DE ALMACENES DE ART. USADOS.' },
    { codigo: '52511', descripcion: 'VTA. MIN. DE CASAS DE VENTA POR CORREO.' },
    { codigo: '52524', descripcion: 'VTA. MIN. EN PUESTOS DE VENTA.' },
    { codigo: '52593', descripcion: 'OTROS TIPOS DE VENTA POR MENOR.' },
    { codigo: '52600', descripcion: 'REPARACION DE EFECTOS PERSONALES.' },
    { codigo: '55104', descripcion: 'HOTELES, CAMPAMENTOS Y OTROS.' },
    { codigo: '55205', descripcion: 'RESTAURANTES, BARES Y CANTINAS.' },
    { codigo: '60100', descripcion: 'TRANSPORTE POR VIA FERREA.' },
    { codigo: '60214', descripcion: 'OTROS TIPOS TRANSPORTE REG. VIA TER.' },
    { codigo: '60227', descripcion: 'OTROS TIPOS TRANSPORTE NO REG. VIA TER.' },
    { codigo: '60230', descripcion: 'TRANSPORTE DE CARGA POR CARRETERA.' },
    { codigo: '60302', descripcion: 'TRANSPORTE POR TUBERIAS.' },
    { codigo: '61107', descripcion: 'TRANSPORTE MARITIMO Y DE CABOTAJE.' },
    { codigo: '61208', descripcion: 'TRANSPORTE VIAS NAVEGACION INTERIOR.' },
    { codigo: '62103', descripcion: 'TRANSPORTE REGULAR VIA AEREA.' },
    { codigo: '62204', descripcion: 'TRANSPORTE NO REGULAR POR VIA AEREA.' },
    { codigo: '63011', descripcion: 'MANIPULACION DE LA CARGA' },
    { codigo: '63024', descripcion: 'ALMACENAMIENTO Y DEPOSITO' },
    { codigo: '63037', descripcion: 'OTRAS ACTIVIDADES DE TRANSPORTES.' },
    { codigo: '63040', descripcion: 'AGENCIAS DE VIAJES Y GUIAS TURISTIC.' },
    { codigo: '63093', descripcion: 'ORGANIZACION DEL TRANSPORTE' },
    { codigo: '64119', descripcion: 'ACTIVIDADES POSTALES NACIONALES' },
    { codigo: '64121', descripcion: 'ACTIVIDADES DE CORREO DISTINTAS' },
    { codigo: '64207', descripcion: 'TELECOMUNICACIONES' },
    { codigo: '65115', descripcion: 'BANCA CENTRAL' },
    { codigo: '65197', descripcion: 'OTROS TIPOS INTERMEDIACION MONETARIA.' },
    { codigo: '65912', descripcion: 'ARRENDAMIENTO CON OPCION DE COMPRA' },
    { codigo: '65925', descripcion: 'OTROS TIPOS DE CREDITO' },
    { codigo: '65994', descripcion: 'OTROS TIPOS DE INTERMEDIACION FINANC.' },
    { codigo: '66010', descripcion: 'PLANES DE SEGUROS DE VIDA' },
    { codigo: '66023', descripcion: 'PLANES DE PENSIONES' },
    { codigo: '66036', descripcion: 'PLANES DE SEGUROS GENERALES' },
    { codigo: '67118', descripcion: 'ADMINISTRACION MERCADOS FINANCIEROS.' },
    { codigo: '67120', descripcion: 'ACTIVIDADES BURSATILES' },
    { codigo: '67190', descripcion: 'ACTIV. AUXILIARES DE INTERM. FINANC.' },
    { codigo: '67206', descripcion: 'ACTIV. FINANC. PLANES SEGUROS Y PENS.' },
    { codigo: '70109', descripcion: 'ACTIVIDADES INMOBILIARIAS' },
    { codigo: '70200', descripcion: 'ACTIV. INMOBILIARIAS POR RETRIBUCION.' },
    { codigo: '71118', descripcion: 'ALQUILER EQUIPO TRANSPORTE V. TERRES.' },
    { codigo: '71120', descripcion: 'ALQUILER EQUIPO TRANSPORTE V.ACUAT.' },
    { codigo: '71133', descripcion: 'ALQUILER EQUIPO TRANSPORTE V.AEREA.' },
    { codigo: '71219', descripcion: 'ALQUILER MAQUI. Y EQUIP.AGROPECUARIO.' },
    { codigo: '71221', descripcion: 'ALQUILER MAQUI. Y EQUIP.CONSTRUCCION.' },
    { codigo: '71234', descripcion: 'ALQUILER MAQUI.Y EQUIP.DE OFICINA.' },
    { codigo: '71290', descripcion: 'ALQUILER OTROS TIPOS MAQ.Y EQUI. NCP.' },
    { codigo: '71307', descripcion: 'ALQUILER ENSERES DOMESTICOS NCP.' },
    { codigo: '72101', descripcion: 'CONSULTORES EN EQUIPO INFORMATICA.' },
    { codigo: '72202', descripcion: 'CONSULTORES PROG. Y SUMIN. INFORMATIC.' },
    { codigo: '72303', descripcion: 'PROCESAMIENTO DE DATOS.' },
    { codigo: '72404', descripcion: 'ACTIV.RELACIONADAS.CON BASE DE DATO.' },
    { codigo: '72505', descripcion: 'MANTEN.Y REPAR.MAQUIN. DE OFICINA.' },
    { codigo: '72909', descripcion: 'OTRAS ACTIVIDADES DE INFORMATICA.' },
    { codigo: '73108', descripcion: 'INVESTIGACION DE CIENCIAS NATURALES.' },
    { codigo: '73209', descripcion: 'INVESTIGACION DE CIENCIAS SOCIALES.' },
    { codigo: '74117', descripcion: 'ACTIVIDADES JURIDICAS' },
    { codigo: '74120', descripcion: 'ACTIVIDADES DE CONTABILIDAD' },
    { codigo: '74132', descripcion: 'INVESTIGACION DE MERCADOS' },
    { codigo: '74145', descripcion: 'ACTIV.DE ASESORAMIENTO EMPRESARIAL' },
    { codigo: '74218', descripcion: 'ACTIV.DE ARQUITECTURA E INGENIERIA' },
    { codigo: '74220', descripcion: 'ENSAYOS Y ANALISIS TECNICOS' },
    { codigo: '74306', descripcion: 'PUBLICIDAD' },
    { codigo: '74914', descripcion: 'OBTENCION Y DOTACION PERSONAL' },
    { codigo: '74927', descripcion: 'ACTIV. DE INVESTIGACION Y SEGURIDAD.' },
    { codigo: '74930', descripcion: 'ACTIVIDADES LIMPIEZA DE EDIFICIOS' },
    { codigo: '74942', descripcion: 'ACTIVIDADES DE FOTOGRAFIA' },
    { codigo: '74955', descripcion: 'ACTIVIDADES DE ENVASE Y EMPAQUE' },
    { codigo: '74996', descripcion: 'OTRAS ACTIVIDADES EMPRESARIALES NCP.' },
    { codigo: '75113', descripcion: 'ACTIV. ADMINIST. PUBLICA EN GENERAL' },
    { codigo: '75126', descripcion: 'REGULACION DE ACTIVID.ORGANISMOS' },
    { codigo: '75139', descripcion: 'REGULAC. Y FACILITAC. ACTIV.ECONOMIC.' },
    { codigo: '75141', descripcion: 'SERVIC. AUXIL.PARA ADMINIST.PUBLICA.' },
    { codigo: '75214', descripcion: 'RELACIONES EXTERIORES' },
    { codigo: '75227', descripcion: 'ACTIVIDADES DE DEFENSA' },
    { codigo: '75230', descripcion: 'MANTENIMIENTO DEL ORDEN PUBLICO' },
    { codigo: '75302', descripcion: 'SERVICIOS PUBLICOS SEGURIDAD SOCIAL' },
    { codigo: '80107', descripcion: 'ENSEÑANZA PRIMARIA' },
    { codigo: '80210', descripcion: 'ENSEÑANZA SECUNDARIA FORMACION GRAL.' },
    { codigo: '80223', descripcion: 'ENSEÑANZA SECUNDARIA FORMAC. TECNICA.' },
    { codigo: '80309', descripcion: 'ENSEÑANZA SUPERIOR' },
    { codigo: '80904', descripcion: 'EDUCACION DE ADULTOS Y OTROS' },
    { codigo: '85111', descripcion: 'ACTIVIDADES DE HOSPITALES' },
    { codigo: '85124', descripcion: 'ACTIVIDADES DE MEDICOS Y ODONTOLOGO' },
    { codigo: '85193', descripcion: 'OTRAS ACTIV.RELAC. CON SALUD HUMANA' },
    { codigo: '85200', descripcion: 'ACTIVIDADES VETERINARIAS' },
    { codigo: '85313', descripcion: 'SERVICIOS SOCIALES CON ALOJAMIENTO' },
    { codigo: '85326', descripcion: 'SERVICIOS SOCIALES SIN ALOJAMIENTO' },
    { codigo: '90004', descripcion: 'ELIMINACION DE DESPERDICIOS' },
    { codigo: '91114', descripcion: 'ACTIV.ORGANIZACIONES EMPRESARIALES' },
    { codigo: '91127', descripcion: 'ACTIV.ORGANIZACIONES PROFESIONALES.' },
    { codigo: '91202', descripcion: 'ACTIVIDADES DE SINDICATOS' },
    { codigo: '91911', descripcion: 'ACTIV.ORGANIZACIONES RELIGIOSAS' },
    { codigo: '91924', descripcion: 'ACTIV.ORGANIZACIONES POLITICAS' },
    { codigo: '91993', descripcion: 'ACTIVIDADES OTRAS ASOCIACIONES NCP.' },
    { codigo: '92110', descripcion: 'PRODUCCION Y DIST.FILMES Y VIDEOS' },
    { codigo: '92123', descripcion: 'EXHIBICION FILMES Y VIDEOS' },
    { codigo: '92136', descripcion: 'ACTIVIDADES DE RADIO Y TELEVISION.' },
    { codigo: '92149', descripcion: 'ACTIV.TEATRALES, MUSICALES Y OTRAS.' },
    { codigo: '92192', descripcion: 'OTRAS ACTIVID.ENTRETENIMIENTO NCP.' },
    { codigo: '92209', descripcion: 'ACTIVIDADES DE AGENCIAS DE NOTICIAS' },
    { codigo: '92312', descripcion: 'ACTIVIDADES BIBLIOTECAS Y ARCHIVOS' },
    { codigo: '92325', descripcion: 'ACTIV.MUSEOS Y LUGARES HISTORICOS.' },
    { codigo: '92338', descripcion: 'ACTIV.JARDINES BOTANICOS Y ZOOLOGIC.' },
    { codigo: '92413', descripcion: 'ACTIVIDADES DEPORTIVAS' },
    { codigo: '92495', descripcion: 'OTRAS ACTIVIDADES DE ESPARCIMIENTO' },
    { codigo: '93016', descripcion: 'LAVADO, LIMPIEZA Y TEÑIDO TELA' },
    { codigo: '93029', descripcion: 'PELUQUERIA Y OTROS' },
    { codigo: '93031', descripcion: 'POMPAS FUNEBRES Y ACTIVID.CONEXAS' },
    { codigo: '93098', descripcion: 'OTRAS ACTIVID.DE TIPO SERVICIO NCP' },
    { codigo: '95006', descripcion: 'HOGARES PRIVADOS C. SERV.DOMESTICO' },
    { codigo: '99001', descripcion: 'ORGANIZACIONES INTERNACIONALES' }
];

// ========== AUTO-FORMATO FECHA dd/mm/aaaa ==========
function formatearFechaInput(e) {
    let input = e.target;
    let valor = input.value.replace(/\D/g, ''); // Solo números
    let resultado = '';

    if (valor.length >= 1) {
        resultado = valor.substring(0, 2);
    }
    if (valor.length >= 3) {
        resultado += '/' + valor.substring(2, 4);
    }
    if (valor.length >= 5) {
        resultado += '/' + valor.substring(4, 8);
    }

    input.value = resultado;
} function toggleSubmenuTR(element) {
    const icon = element.querySelector('i');
    const submenu = element.nextElementSibling;

    if (icon.classList.contains('fa-caret-right')) {
        icon.classList.remove('fa-caret-right');
        icon.classList.add('fa-caret-down');
        element.classList.remove('collapsed');
        if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
            submenu.style.display = 'block';
        }
    } else if (icon.classList.contains('fa-caret-down')) {
        icon.classList.remove('fa-caret-down');
        icon.classList.add('fa-caret-right');
        element.classList.add('collapsed');
        if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
            submenu.style.display = 'none';
        }
    }
}// ========== VISTAS ==========
function mostrarVistaRegistro(event) {
    if (event) event.preventDefault();
    document.getElementById('vistaListaTrabajadores').style.display = 'block';
    document.getElementById('vistaFormularioRegistro').style.display = 'none';
    actualizarMenuActivo('Registro individual');
    cargarTablaTrabajadores();
}

function mostrarVistaLista() {
    document.getElementById('vistaListaTrabajadores').style.display = 'block';
    document.getElementById('vistaFormularioRegistro').style.display = 'none';
    cargarTablaTrabajadores();
}

function mostrarVistaCargaMasiva(event) {
    if (event) event.preventDefault();
    mostrarNotificacion('Módulo de Carga Masiva en desarrollo', 'info');
}

function mostrarVistaConsultas(event) {
    if (event) event.preventDefault();
    mostrarNotificacion('Módulo de Consultas y Reportes en desarrollo', 'info');
}

function actualizarMenuActivo(opcion) {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
        if (item.textContent.trim().includes(opcion)) {
            item.classList.add('active');
        }
    });
}


function inicializarCamposFecha() {
    document.querySelectorAll('.campo-fecha-emp, .campo-fecha-tabla').forEach(input => {
        // Remover listener anterior si existe
        input.removeEventListener('input', formatearFechaInput);
        // Agregar nuevo listener
        input.addEventListener('input', formatearFechaInput);
        input.setAttribute('maxlength', '10');
        input.setAttribute('placeholder', 'dd/mm/aaaa');
    });
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function () {
    cargarDatosUsuario();
    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);
    // No cargamos del storage porque siempre hay datos preestablecidos por SUNAT
    verificarEstadoRegistro();
    inicializarCamposFecha();
});

function cargarDatosUsuario() {
    const usuarioData = JSON.parse(sessionStorage.getItem('sunat_usuario') || '{}');
    const nombreUsuario = document.getElementById('nombreUsuario');
    if (nombreUsuario) nombreUsuario.textContent = usuarioData.razonSocial || 'USUARIO';
    if (usuarioData.razonSocial) document.getElementById('infoRazonSocial').textContent = usuarioData.razonSocial;
    if (usuarioData.tipoContribuyente) document.getElementById('infoTipoContrib').textContent = usuarioData.tipoContribuyente;
    if (usuarioData.fechaInicioActividades) document.getElementById('infoFechaInicio').textContent = usuarioData.fechaInicioActividades;
    if (usuarioData.dependenciaSunat) document.getElementById('infoDependencia').textContent = usuarioData.dependenciaSunat;
}

function actualizarFechaHora() {
    const fechaHora = document.getElementById('fechaHora');
    if (fechaHora) {
        const now = new Date();
        fechaHora.textContent = now.toLocaleDateString('es-PE') + ' ' + now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
    }
}

function cerrarSesion() {
    mostrarModalConfirmar('¿Está seguro que desea cerrar sesión?', function () {
        sessionStorage.clear();
        window.location.href = 'index.php';
    });
}

function volverMenuSOL() { window.location.href = 'menu-sol.php'; }

function toggleSubmenuEmp(element) {
    const icon = element.querySelector('i');
    const submenu = element.nextElementSibling;
    if (submenu && (submenu.classList.contains('submenu-items') || submenu.classList.contains('submenu-items-inner'))) {
        submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
        icon.classList.toggle('fa-caret-right');
        icon.classList.toggle('fa-caret-down');
    }
}

// ========== MODALES (REEMPLAZAN ALERTS) ==========
function mostrarModal(texto) {
    document.getElementById('modalTexto').textContent = texto;
    document.getElementById('modalMensaje').style.display = 'flex';
}

function cerrarModal() {
    document.getElementById('modalMensaje').style.display = 'none';
}

let callbackConfirmar = null;
function mostrarModalConfirmar(texto, callback) {
    document.getElementById('modalConfirmarTexto').textContent = texto;
    document.getElementById('modalConfirmar').style.display = 'flex';
    callbackConfirmar = callback;
}

function confirmarAccion() {
    document.getElementById('modalConfirmar').style.display = 'none';
    if (callbackConfirmar) callbackConfirmar();
    callbackConfirmar = null;
}

function cerrarModalConfirmar() {
    document.getElementById('modalConfirmar').style.display = 'none';
    callbackConfirmar = null;
}

function mostrarModalExito(texto) {
    document.getElementById('modalExitoTexto').textContent = texto;
    document.getElementById('modalExito').style.display = 'flex';
}

function cerrarModalExito() {
    document.getElementById('modalExito').style.display = 'none';
}

function mostrarModalError(texto) {
    document.getElementById('modalErrorTexto').textContent = texto;
    document.getElementById('modalError').style.display = 'flex';
}

function cerrarModalError() {
    document.getElementById('modalError').style.display = 'none';
}

// ========== NAVEGACIÓN DE VISTAS ==========
function ocultarTodasVistas() {
    ['vistaInfoGeneral', 'vistaFormulario', 'vistaDetalleSCTR', 'vistaListaDestaco', 'vistaDetalleDestaco', 'vistaListaTerceros', 'vistaDetalleTercero'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

function mostrarVistaInicial(event) {
    if (event) event.preventDefault();
    ocultarTodasVistas();
    verificarEstadoRegistro();
    document.getElementById('vistaInfoGeneral').style.display = 'block';
}

function retornarVistaInicial() {
    ocultarTodasVistas();
    verificarEstadoRegistro();
    document.getElementById('vistaInfoGeneral').style.display = 'block';
}

function retornarAlFormulario() {
    ocultarTodasVistas();
    document.getElementById('vistaFormulario').style.display = 'block';
    inicializarCamposFecha();
}

// ========== VERIFICAR ESTADO ==========
// IMPORTANTE: El registro del empleador lo realiza SUNAT automáticamente
// Por lo tanto: Alta SIEMPRE deshabilitado, solo Modificación habilitado
function verificarEstadoRegistro() {
    const estadoEl = document.getElementById('estadoTRegistro');
    const btnAlta = document.getElementById('btnAlta');
    const btnModificacion = document.getElementById('btnModificacion');
    const btnBaja = document.getElementById('btnBaja');
    const btnConsulta = document.getElementById('btnConsulta');

    // El empleador SIEMPRE está registrado (lo hace SUNAT al inscribirse en RUC)
    estadoEl.textContent = 'ACTIVO';
    
    // Alta SIEMPRE deshabilitado - SUNAT ya registró al empleador
    btnAlta.disabled = true;
    btnAlta.title = 'El registro del empleador lo realiza SUNAT automáticamente al inscribirse en el RUC';
    
    // Solo Modificación habilitado
    btnModificacion.disabled = false;
    
    // Baja y Consulta deshabilitados (según indicación del docente)
    btnBaja.disabled = true;
    btnBaja.title = 'No disponible - El registro del empleador es permanente';
    btnConsulta.disabled = true;
    btnConsulta.title = 'No disponible en este módulo';
}

// ========== FORMULARIO ==========
function mostrarFormularioAlta() {
    // El Alta no está disponible - SUNAT registra automáticamente al empleador
    mostrarModalError('El registro del empleador lo realiza SUNAT automáticamente al inscribirse en el RUC. Solo puede modificar los datos existentes.');
    return;
}

function mostrarFormularioModificacion() {
    if (!empleadorRegistrado) { mostrarModalError('No existe registro del empleador'); return; }
    modoEdicion = true;
    ocultarTodasVistas();
    cargarDatosFormulario();
    document.getElementById('vistaFormulario').style.display = 'block';
    inicializarCamposFecha();
}

// ========== LINKS DETALLE ==========
function mostrarLinkSCTR() { document.getElementById('linkDetalleSCTR').style.display = 'inline'; }
function ocultarLinkSCTR() { document.getElementById('linkDetalleSCTR').style.display = 'none'; establecimientosSCTR = []; }
function mostrarLinkDesplaza() { document.getElementById('linkDetalleDesplaza').style.display = 'inline'; }
function ocultarLinkDesplaza() { document.getElementById('linkDetalleDesplaza').style.display = 'none'; empleadoresDestaco = []; }
function mostrarLinkTerceros() { document.getElementById('linkDetalleTerceros').style.display = 'inline'; }
function ocultarLinkTerceros() { document.getElementById('linkDetalleTerceros').style.display = 'none'; empleadoresTerceros = []; }

// ========== VISTA SCTR ==========
function abrirVistaDetalleSCTR(event) {
    event.preventDefault();
    ocultarTodasVistas();
    document.getElementById('vistaDetalleSCTR').style.display = 'block';
    renderizarEstablecimientosSCTR();
}

function renderizarEstablecimientosSCTR() {
    const tbody = document.getElementById('tbodyEstablecimientosSCTR');
    tbody.innerHTML = '';
    ESTABLECIMIENTOS_FICTICIOS.forEach((est) => {
        const existente = establecimientosSCTR.find(e => e.codigo === est.codigo);
        const esRiesgo = existente ? existente.esRiesgo : false;
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${est.codigo}</td><td>${est.direccion}</td><td>
            <label class="radio-label"><input type="radio" name="riesgo_${est.codigo}" value="SI" ${esRiesgo ? 'checked' : ''} onchange="actualizarRiesgoEstablecimiento('${est.codigo}', true)"> Sí</label>
            <label class="radio-label"><input type="radio" name="riesgo_${est.codigo}" value="NO" ${!esRiesgo ? 'checked' : ''} onchange="actualizarRiesgoEstablecimiento('${est.codigo}', false)"> No</label></td>`;
        tbody.appendChild(tr);
    });
}

function actualizarRiesgoEstablecimiento(codigo, esRiesgo) {
    const index = establecimientosSCTR.findIndex(e => e.codigo === codigo);
    if (index >= 0) establecimientosSCTR[index].esRiesgo = esRiesgo;
    else {
        const est = ESTABLECIMIENTOS_FICTICIOS.find(e => e.codigo === codigo);
        if (est) establecimientosSCTR.push({ codigo: est.codigo, direccion: est.direccion, esRiesgo });
    }
}

function buscarEstablecimientoSCTR() {
    const codigo = document.getElementById('codigoEstablecimientoSCTR').value;
    if (!codigo) { mostrarModalError('Ingrese un código de establecimiento'); return; }
    const encontrado = ESTABLECIMIENTOS_FICTICIOS.find(e => e.codigo === codigo);
    if (encontrado) mostrarModalExito('Establecimiento encontrado: ' + encontrado.direccion);
    else mostrarModalError('No se encontró establecimiento con código: ' + codigo);
}

function importarEstablecimientosSCTR() {
    establecimientosSCTR = ESTABLECIMIENTOS_FICTICIOS.map(e => ({ ...e, esRiesgo: false }));
    renderizarEstablecimientosSCTR();
    mostrarModalExito('Establecimientos importados correctamente');
}

function grabarDetalleSCTR() {
    mostrarModalExito('Datos SCTR guardados');
    setTimeout(() => { cerrarModalExito(); retornarAlFormulario(); }, 1200);
}

// ========== VISTA LISTA DESTACO ==========
function abrirVistaListaDestaco(event) {
    event.preventDefault();
    ocultarTodasVistas();
    document.getElementById('vistaListaDestaco').style.display = 'block';
    renderizarListaDestaco();
}

function renderizarListaDestaco() {
    const tbody = document.getElementById('tbodyListaDestaco');
    tbody.innerHTML = '';
    if (empleadoresDestaco.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="sin-datos"></td></tr>';
        return;
    }
    empleadoresDestaco.forEach((emp, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${emp.ruc}</td><td>${emp.razonSocial}</td><td><button class="btn-accion-emp btn-pequeno" onclick="editarEmpleadorDestaco(${index})">Modificar</button></td>`;
        tbody.appendChild(tr);
    });
}

function nuevoEmpleadorDestaco() {
    indexEditandoDestaco = -1;
    ocultarTodasVistas();
    document.getElementById('vistaDetalleDestaco').style.display = 'block';
    document.getElementById('rucEmpleadorDestaco').value = '';
    document.getElementById('razonSocialDestaco').textContent = '';
    serviciosPrestados = [];
    establecimientosDestaco = [];
    renderizarServiciosPrestados();
    renderizarEstablecimientosDestaco();
    setTimeout(inicializarCamposFecha, 100);
}

function editarEmpleadorDestaco(index) {
    indexEditandoDestaco = index;
    const emp = empleadoresDestaco[index];
    ocultarTodasVistas();
    document.getElementById('vistaDetalleDestaco').style.display = 'block';
    document.getElementById('rucEmpleadorDestaco').value = emp.ruc;
    document.getElementById('razonSocialDestaco').textContent = emp.razonSocial;
    serviciosPrestados = emp.serviciosPrestados ? [...emp.serviciosPrestados] : [];
    establecimientosDestaco = emp.establecimientos ? [...emp.establecimientos] : [];
    renderizarServiciosPrestados();
    renderizarEstablecimientosDestaco();
    setTimeout(inicializarCamposFecha, 100);
}

function retornarAListaDestaco() {
    ocultarTodasVistas();
    document.getElementById('vistaListaDestaco').style.display = 'block';
    renderizarListaDestaco();
}

function importarEmpleadoresDestaco() { mostrarModal('Función de importación disponible próximamente'); }

// ========== VALIDAR RUC (SIN MODAL - SETEA DIRECTO) ==========
function validarRucDestaco() {
    const ruc = document.getElementById('rucEmpleadorDestaco').value;
    if (!ruc || ruc.length !== 11) { mostrarModalError('Ingrese un RUC válido de 11 dígitos'); return; }
    const empresa = EMPRESAS_FICTICIAS.find(e => e.ruc === ruc);
    if (empresa) {
        // Setear datos directamente sin modal
        document.getElementById('razonSocialDestaco').textContent = empresa.razonSocial;
    } else {
        mostrarModalError('RUC no encontrado. Copie un RUC de la nota de ejemplo.');
    }
}

function validarRucTercero() {
    const ruc = document.getElementById('rucEmpleadorTercero').value;
    if (!ruc || ruc.length !== 11) { mostrarModalError('Ingrese un RUC válido de 11 dígitos'); return; }
    const empresa = EMPRESAS_FICTICIAS.find(e => e.ruc === ruc);
    if (empresa) {
        // Setear datos directamente sin modal
        document.getElementById('razonSocialTercero').textContent = empresa.razonSocial;
    } else {
        mostrarModalError('RUC no encontrado. Copie un RUC de la nota de ejemplo.');
    }
}

// ========== SERVICIOS PRESTADOS ==========
function renderizarServiciosPrestados() {
    const tbody = document.getElementById('tbodyServiciosPrestados');
    tbody.innerHTML = '';
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><input type="text" class="campo-input-tabla" id="nuevoCodServPrestado"></td>
        <td><select class="campo-select-tabla" onchange="document.getElementById('nuevoCodServPrestado').value=this.value">
            <option value="">-</option>${CATALOGO_SERVICIOS.map(s => `<option value="${s.codigo}">${s.descripcion}</option>`).join('')}</select></td>
        <td><input type="text" class="campo-fecha-tabla"></td>
        <td><input type="text" class="campo-fecha-tabla"></td>`;
    tbody.appendChild(tr);

    serviciosPrestados.forEach((serv, i) => {
        const tr2 = document.createElement('tr');
        tr2.innerHTML = `<td><input type="text" class="campo-input-tabla" value="${serv.codigo || ''}"></td>
            <td><select class="campo-select-tabla"><option value="">-</option>${CATALOGO_SERVICIOS.map(s => `<option value="${s.codigo}" ${serv.codigo === s.codigo ? 'selected' : ''}>${s.descripcion}</option>`).join('')}</select></td>
            <td><input type="text" class="campo-fecha-tabla" value="${serv.fechaInicio || ''}"></td>
            <td><input type="text" class="campo-fecha-tabla" value="${serv.fechaFin || ''}"></td>`;
        tbody.appendChild(tr2);
    });
    setTimeout(inicializarCamposFecha, 50);
}

function agregarServicioPrestado() {
    serviciosPrestados.push({ codigo: '', descripcion: '', fechaInicio: '', fechaFin: '' });
    renderizarServiciosPrestados();
}

// ========== ESTABLECIMIENTOS DESTACO ==========
function renderizarEstablecimientosDestaco() {
    const tbody = document.getElementById('tbodyEstablecimientosDestaco');
    tbody.innerHTML = '';
    if (establecimientosDestaco.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="sin-datos"></td></tr>';
        return;
    }
    establecimientosDestaco.forEach((est, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${est.codigo}</td><td><select class="campo-select-tabla">${ESTABLECIMIENTOS_FICTICIOS.map(e => `<option value="${e.codigo}" ${est.codigo === e.codigo ? 'selected' : ''}>${e.direccion}</option>`).join('')}</select></td>
            <td><label class="radio-label"><input type="radio" name="riesgoD_${i}" value="SI" ${est.esRiesgo ? 'checked' : ''}> Sí</label><label class="radio-label"><input type="radio" name="riesgoD_${i}" value="NO" ${!est.esRiesgo ? 'checked' : ''}> No</label></td>
            <td><button class="btn-quitar" onclick="quitarEstablecimientoDestaco(${i})">🗑️</button></td>`;
        tbody.appendChild(tr);
    });
}

function agregarEstablecimientoDestaco() { mostrarModalEstablecimientos('destaco'); }

function mostrarModalEstablecimientos(tipo) {
    const lista = document.getElementById('listaEstablecimientosModal');
    lista.innerHTML = '';
    ESTABLECIMIENTOS_FICTICIOS.forEach(est => {
        const div = document.createElement('div');
        div.className = 'item-establecimiento';
        div.innerHTML = `<strong>${est.codigo}</strong> - ${est.direccion}`;
        div.onclick = () => {
            if (tipo === 'destaco') { establecimientosDestaco.push({ codigo: est.codigo, direccion: est.direccion, esRiesgo: false }); renderizarEstablecimientosDestaco(); }
            cerrarModalEstablecimientos();
        };
        lista.appendChild(div);
    });
    document.getElementById('modalEstablecimientos').style.display = 'flex';
}

function cerrarModalEstablecimientos() { document.getElementById('modalEstablecimientos').style.display = 'none'; }
function quitarEstablecimientoDestaco(index) { establecimientosDestaco.splice(index, 1); renderizarEstablecimientosDestaco(); }

function grabarEmpleadorDestaco() {
    const ruc = document.getElementById('rucEmpleadorDestaco').value;
    const razonSocial = document.getElementById('razonSocialDestaco').textContent;
    if (!ruc || ruc.length !== 11) { mostrarModalError('Ingrese un RUC válido'); return; }
    if (!razonSocial) { mostrarModalError('Debe validar el RUC primero'); return; }

    const empleador = { ruc, razonSocial, serviciosPrestados: [...serviciosPrestados], establecimientos: [...establecimientosDestaco] };
    if (indexEditandoDestaco >= 0) empleadoresDestaco[indexEditandoDestaco] = empleador;
    else {
        const existe = empleadoresDestaco.findIndex(e => e.ruc === ruc);
        if (existe >= 0) empleadoresDestaco[existe] = empleador;
        else empleadoresDestaco.push(empleador);
    }
    mostrarModalExito('Empleador grabado correctamente');
    setTimeout(() => { cerrarModalExito(); retornarAListaDestaco(); }, 1200);
}

// ========== VISTA LISTA TERCEROS ==========
function abrirVistaListaTerceros(event) {
    event.preventDefault();
    ocultarTodasVistas();
    document.getElementById('vistaListaTerceros').style.display = 'block';
    renderizarListaTerceros();
}

function renderizarListaTerceros() {
    const tbody = document.getElementById('tbodyListaTerceros');
    tbody.innerHTML = '';
    if (empleadoresTerceros.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="sin-datos"></td></tr>';
        return;
    }
    empleadoresTerceros.forEach((emp, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${emp.ruc}</td><td>${emp.razonSocial}</td><td><button class="btn-accion-emp btn-pequeno" onclick="editarEmpleadorTercero(${index})">Modificar</button></td>`;
        tbody.appendChild(tr);
    });
}

function nuevoEmpleadorTercero() {
    indexEditandoTercero = -1;
    ocultarTodasVistas();
    document.getElementById('vistaDetalleTercero').style.display = 'block';
    document.getElementById('rucEmpleadorTercero').value = '';
    document.getElementById('razonSocialTercero').textContent = '';
    serviciosRecibidos = [];
    renderizarServiciosRecibidos();
    setTimeout(inicializarCamposFecha, 100);
}

function editarEmpleadorTercero(index) {
    indexEditandoTercero = index;
    const emp = empleadoresTerceros[index];
    ocultarTodasVistas();
    document.getElementById('vistaDetalleTercero').style.display = 'block';
    document.getElementById('rucEmpleadorTercero').value = emp.ruc;
    document.getElementById('razonSocialTercero').textContent = emp.razonSocial;
    serviciosRecibidos = emp.serviciosRecibidos ? [...emp.serviciosRecibidos] : [];
    renderizarServiciosRecibidos();
    setTimeout(inicializarCamposFecha, 100);
}

function retornarAListaTerceros() {
    ocultarTodasVistas();
    document.getElementById('vistaListaTerceros').style.display = 'block';
    renderizarListaTerceros();
}

function importarEmpleadoresTerceros() { mostrarModal('Función de importación disponible próximamente'); }

// ========== SERVICIOS RECIBIDOS ==========
function renderizarServiciosRecibidos() {
    const tbody = document.getElementById('tbodyServiciosRecibidos');
    tbody.innerHTML = '';
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><input type="text" class="campo-input-tabla" id="nuevoCodServRecibido"></td>
        <td><select class="campo-select-tabla" onchange="document.getElementById('nuevoCodServRecibido').value=this.value">
            <option value="">-</option>${CATALOGO_SERVICIOS.map(s => `<option value="${s.codigo}">${s.descripcion}</option>`).join('')}</select></td>
        <td><input type="text" class="campo-fecha-tabla"></td>
        <td><input type="text" class="campo-fecha-tabla"></td>`;
    tbody.appendChild(tr);

    serviciosRecibidos.forEach((serv, i) => {
        const tr2 = document.createElement('tr');
        tr2.innerHTML = `<td><input type="text" class="campo-input-tabla" value="${serv.codigo || ''}"></td>
            <td><select class="campo-select-tabla"><option value="">-</option>${CATALOGO_SERVICIOS.map(s => `<option value="${s.codigo}" ${serv.codigo === s.codigo ? 'selected' : ''}>${s.descripcion}</option>`).join('')}</select></td>
            <td><input type="text" class="campo-fecha-tabla" value="${serv.fechaInicio || ''}"></td>
            <td><input type="text" class="campo-fecha-tabla" value="${serv.fechaFin || ''}"></td>`;
        tbody.appendChild(tr2);
    });
    setTimeout(inicializarCamposFecha, 50);
}

function agregarServicioRecibido() {
    serviciosRecibidos.push({ codigo: '', descripcion: '', fechaInicio: '', fechaFin: '' });
    renderizarServiciosRecibidos();
}

function grabarEmpleadorTercero() {
    const ruc = document.getElementById('rucEmpleadorTercero').value;
    const razonSocial = document.getElementById('razonSocialTercero').textContent;
    if (!ruc || ruc.length !== 11) { mostrarModalError('Ingrese un RUC válido'); return; }
    if (!razonSocial) { mostrarModalError('Debe validar el RUC primero'); return; }

    const empleador = { ruc, razonSocial, serviciosRecibidos: [...serviciosRecibidos] };
    if (indexEditandoTercero >= 0) empleadoresTerceros[indexEditandoTercero] = empleador;
    else {
        const existe = empleadoresTerceros.findIndex(e => e.ruc === ruc);
        if (existe >= 0) empleadoresTerceros[existe] = empleador;
        else empleadoresTerceros.push(empleador);
    }
    mostrarModalExito('Empleador grabado correctamente');
    setTimeout(() => { cerrarModalExito(); retornarAListaTerceros(); }, 1200);
}

// ========== AGRARIO / REMYPE ==========
function mostrarSeccionAgrario() { document.getElementById('seccionAgrario').style.display = 'block'; }
function ocultarSeccionAgrario() { document.getElementById('seccionAgrario').style.display = 'none'; }
function mostrarTipoRemype() { document.getElementById('filaRemypeDetalle').style.display = 'table-row'; }
function ocultarTipoRemype() { document.getElementById('filaRemypeDetalle').style.display = 'none'; }

// ========== GRABAR EMPLEADOR ==========
function grabarEmpleador() {
    const supervisorSSTValue = document.getElementById('supervisorSST').value;
    const fechaVigenciaSSTValue = document.getElementById('fechaVigenciaSST').value;
    
    // Convertir valor del select a texto legible para el histórico
    const indicadorSSTTexto = {
        '': '-',
        'NO_TIENE': 'NO TIENE',
        'COMITE': 'COMITE',
        'SUPERVISOR': 'SUPERVISOR'
    };
    
    // Si hay datos de SST válidos, agregar al histórico
    // Solo agregar si es diferente al último registro (evitar duplicados exactos consecutivos)
    if (supervisorSSTValue && fechaVigenciaSSTValue) {
        const nuevoIndicador = indicadorSSTTexto[supervisorSSTValue] || supervisorSSTValue;
        const ultimoRegistro = historicoSST.length > 0 ? historicoSST[historicoSST.length - 1] : null;
        
        // Agregar si no hay registros previos O si es diferente al último
        const esNuevoRegistro = !ultimoRegistro || 
            ultimoRegistro.indicador !== nuevoIndicador || 
            ultimoRegistro.fechaVigencia !== fechaVigenciaSSTValue;
        
        if (esNuevoRegistro) {
            historicoSST.push({
                indicador: nuevoIndicador,
                fechaVigencia: fechaVigenciaSSTValue
            });
        }
    }
    
    const datos = {
        tipoEmpleador: document.getElementById('tipoEmpleador').value,
        codCiudad: document.getElementById('codCiudad').value,
        numTelefono: document.getElementById('numTelefono').value,
        correoElectronico: document.getElementById('correoElectronico').value,
        senati: getRadioValue('senati'),
        remype: getRadioValue('remype'),
        tipoRemype: getRadioValue('tipoRemype'),
        discapacidad: getRadioValue('discapacidad'),
        sinPension: getRadioValue('sinPension'),
        agencia: getRadioValue('agencia'),
        desplaza: getRadioValue('desplaza'),
        sctr: getRadioValue('sctr'),
        terceros: getRadioValue('terceros'),
        aportaSctr: getRadioValue('aportaSctr'),
        agrario: getRadioValue('agrario'),
        dedicacionEmpresa: document.getElementById('dedicacionEmpresa').value,
        supervisorSST: supervisorSSTValue,
        fechaVigenciaSST: fechaVigenciaSSTValue,
        fechaRegistro: new Date().toLocaleDateString('es-PE'),
        estado: 'ACTIVO',
        establecimientosSCTR, empleadoresDestaco, empleadoresTerceros,
        historicoSST: [...historicoSST]
    };

    empleadorRegistrado = datos;
    guardarEmpleadorStorage();
    mostrarModalExito(modoEdicion ? 'Registro actualizado correctamente.' : 'Registro grabado correctamente.');
    setTimeout(() => { cerrarModalExito(); retornarVistaInicial(); }, 1200);
}

function mostrarFormularioBaja() {
    // La Baja no está disponible - El registro del empleador es permanente
    mostrarModalError('No es posible dar de baja el registro del empleador. Este registro es generado y mantenido por SUNAT.');
    return;
}

function mostrarConsulta() {
    // Consulta no disponible en este módulo según indicación del docente
    mostrarModalError('La opción de Consulta no está disponible en este módulo.');
    return;
}

function limpiarFormulario() {
    document.getElementById('tipoEmpleador').value = 'SECTOR_PRIVADO';
    document.getElementById('codCiudad').value = '';
    document.getElementById('numTelefono').value = '';
    document.getElementById('correoElectronico').value = '';
    ['senati', 'remype', 'discapacidad', 'sinPension', 'agencia', 'desplaza', 'sctr', 'terceros', 'aportaSctr', 'agrario'].forEach(n => setRadioValue(n, 'NO'));
    ocultarTipoRemype();
    document.getElementById('linkDetalleSCTR').style.display = 'none';
    document.getElementById('linkDetalleDesplaza').style.display = 'none';
    document.getElementById('linkDetalleTerceros').style.display = 'none';
    document.getElementById('seccionAgrario').style.display = 'none';
    establecimientosSCTR = []; empleadoresDestaco = []; empleadoresTerceros = [];
    document.getElementById('dedicacionEmpresa').value = 'NINGUNA';
    document.getElementById('supervisorSST').value = '';
    document.getElementById('fechaVigenciaSST').value = '';
}

function cargarDatosFormulario() {
    if (!empleadorRegistrado) return;
    document.getElementById('tipoEmpleador').value = empleadorRegistrado.tipoEmpleador || 'SECTOR_PRIVADO';
    document.getElementById('codCiudad').value = empleadorRegistrado.codCiudad || '';
    document.getElementById('numTelefono').value = empleadorRegistrado.numTelefono || '';
    document.getElementById('correoElectronico').value = empleadorRegistrado.correoElectronico || '';

    ['senati', 'remype', 'discapacidad', 'sinPension', 'agencia', 'desplaza', 'sctr', 'terceros', 'aportaSctr', 'agrario'].forEach(n => {
        setRadioValue(n, empleadorRegistrado[n] || 'NO');
    });

    if (empleadorRegistrado.remype === 'SI') { mostrarTipoRemype(); setRadioValue('tipoRemype', empleadorRegistrado.tipoRemype || 'MICRO'); }
    if (empleadorRegistrado.sctr === 'SI') { mostrarLinkSCTR(); establecimientosSCTR = empleadorRegistrado.establecimientosSCTR || []; }
    if (empleadorRegistrado.desplaza === 'SI') { mostrarLinkDesplaza(); empleadoresDestaco = empleadorRegistrado.empleadoresDestaco || []; }
    if (empleadorRegistrado.terceros === 'SI') { mostrarLinkTerceros(); empleadoresTerceros = empleadorRegistrado.empleadoresTerceros || []; }
    if (empleadorRegistrado.agrario === 'SI') mostrarSeccionAgrario();

    document.getElementById('dedicacionEmpresa').value = empleadorRegistrado.dedicacionEmpresa || 'NINGUNA';
    document.getElementById('supervisorSST').value = empleadorRegistrado.supervisorSST || '';
    document.getElementById('fechaVigenciaSST').value = empleadorRegistrado.fechaVigenciaSST || '';
    
    // Cargar histórico SST
    if (empleadorRegistrado.historicoSST) {
        historicoSST = [...empleadorRegistrado.historicoSST];
    }
}

function setRadioValue(name, value) {
    const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
    if (radio) radio.checked = true;
}

function getRadioValue(name) {
    const radio = document.querySelector(`input[name="${name}"]:checked`);
    return radio ? radio.value : null;
}

// ========== STORAGE ==========
function guardarEmpleadorStorage() {
    if (empleadorRegistrado) sessionStorage.setItem('empleador_registro', JSON.stringify(empleadorRegistrado));
    else sessionStorage.removeItem('empleador_registro');
}

function cargarEmpleadorStorage() {
    const data = sessionStorage.getItem('empleador_registro');
    if (data) {
        empleadorRegistrado = JSON.parse(data);
        // Cargar histórico SST si existe
        if (empleadorRegistrado.historicoSST) {
            historicoSST = empleadorRegistrado.historicoSST;
        }
    }
}

// ========== HISTÓRICO SST ==========
let indexEditandoSST = -1; // Para rastrear si estamos editando un registro

function mostrarHistoricoSST() {
    renderizarTablaHistoricoSST();
    document.getElementById('modalHistoricoSST').style.display = 'flex';
}

function cerrarModalHistoricoSST() {
    document.getElementById('modalHistoricoSST').style.display = 'none';
}

function aceptarHistoricoSST() {
    cerrarModalHistoricoSST();
}

function renderizarTablaHistoricoSST() {
    const tbody = document.getElementById('tbodyHistoricoSST');
    tbody.innerHTML = '';
    
    if (historicoSST.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="sin-datos">No hay registros en el histórico</td></tr>';
        return;
    }
    
    // Mostrar registros del más reciente al más antiguo (orden inverso)
    const registrosOrdenados = [...historicoSST].reverse();
    
    registrosOrdenados.forEach((registro, idx) => {
        const indexReal = historicoSST.length - 1 - idx; // Índice real en el array original
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${registro.indicador}</td>
            <td>${registro.fechaVigencia}</td>
            <td style="text-align: center;">
                <button type="button" class="btn-accion-emp btn-pequeno" onclick="editarRegistroSST(${indexReal})" title="Editar">
                    <i class="fas fa-edit" style="color: #0066cc;"></i>
                </button>
                <button type="button" class="btn-accion-emp btn-pequeno" onclick="eliminarRegistroSST(${indexReal})" title="Eliminar" style="margin-left: 5px;">
                    <i class="fas fa-minus-circle" style="color: #cc0000;"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function editarRegistroSST(index) {
    const registro = historicoSST[index];
    if (!registro) return;
    
    // Mapeo inverso para el select
    const indicadorToValue = {
        'NO TIENE': 'NO_TIENE',
        'COMITE': 'COMITE',
        'SUPERVISOR': 'SUPERVISOR'
    };
    
    // Guardar el índice que estamos editando
    indexEditandoSST = index;
    
    // Cerrar modal y cargar datos en el formulario
    cerrarModalHistoricoSST();
    document.getElementById('supervisorSST').value = indicadorToValue[registro.indicador] || '';
    document.getElementById('fechaVigenciaSST').value = registro.fechaVigencia || '';
    
    // Eliminar el registro del histórico para editarlo
    historicoSST.splice(index, 1);
    
    mostrarModalExito('Periodo cargado para edición. Modifique los datos y presione Grabar para actualizar.');
    setTimeout(cerrarModalExito, 2500);
}

function eliminarRegistroSST(index) {
    // Cerrar el modal del histórico primero para que se vea el de confirmación
    cerrarModalHistoricoSST();
    
    setTimeout(function() {
        mostrarModalConfirmar('¿Está seguro que desea eliminar este periodo del histórico SST?', function() {
            historicoSST.splice(index, 1);
            
            // Actualizar también en empleadorRegistrado
            if (empleadorRegistrado) {
                empleadorRegistrado.historicoSST = [...historicoSST];
                guardarEmpleadorStorage();
            }
            
            mostrarModalExito('Periodo eliminado correctamente.');
            setTimeout(function() {
                cerrarModalExito();
                // Volver a mostrar el modal del histórico actualizado
                mostrarHistoricoSST();
            }, 1200);
        });
    }, 100);
}

// Función para agregar nuevo periodo desde el modal (opcional)
function agregarNuevoPeriodoSST() {
    cerrarModalHistoricoSST();
    // Limpiar campos de SST para nuevo registro
    document.getElementById('supervisorSST').value = '';
    document.getElementById('fechaVigenciaSST').value = '';
    mostrarModal('Seleccione el indicador SST y la fecha de vigencia, luego presione Grabar.');
}

console.log('✅ Registro Empleador v11 - Histórico SST con periodos acumulativos');


// ========== MENÚ DESPLEGABLE DE EMPRESA ==========
/**
 * Toggle del menú desplegable de empresa
 */
function toggleMenuEmpresa(event) {
    event.stopPropagation();
    var menu = document.getElementById('menuEmpresa');
    var link = document.querySelector('.empresa-link');
    
    if (menu.classList.contains('show')) {
        menu.classList.remove('show');
        if (link) link.classList.remove('active');
    } else {
        menu.classList.add('show');
        if (link) link.classList.add('active');
        // Actualizar datos del dropdown con la información de sesión
        actualizarDatosDropdown();
    }
}

/**
 * Actualizar datos del dropdown con información de la empresa
 */
function actualizarDatosDropdown() {
    var nombreEl = document.getElementById('dropdownEmpresaNombre');
    var rucEl = document.getElementById('dropdownEmpresaRuc');
    var usuarioEl = document.getElementById('dropdownUsuario');
    
    // Intentar obtener de empresaActual primero
    var empresaData = sessionStorage.getItem('empresaActual');
    if (empresaData) {
        try {
            var empresa = JSON.parse(empresaData);
            if (nombreEl && empresa.razonSocial) nombreEl.textContent = empresa.razonSocial;
            if (rucEl && empresa.ruc) rucEl.textContent = empresa.ruc;
            if (usuarioEl && empresa.usuario) usuarioEl.textContent = empresa.usuario;
            return;
        } catch(e) {
            console.log('Error parsing empresaActual:', e);
        }
    }
    
    // Si no hay empresaActual, intentar con sunat_usuario
    var usuarioData = sessionStorage.getItem('sunat_usuario');
    if (usuarioData) {
        try {
            var usuario = JSON.parse(usuarioData);
            if (nombreEl && usuario.razonSocial) nombreEl.textContent = usuario.razonSocial;
            if (rucEl && usuario.ruc) rucEl.textContent = usuario.ruc;
            if (usuarioEl && usuario.usuario) usuarioEl.textContent = usuario.usuario;
            return;
        } catch(e) {
            console.log('Error parsing sunat_usuario:', e);
        }
    }
    
    // Si no hay datos de sesión, mostrar que no hay sesión
    if (nombreEl) nombreEl.textContent = 'Sin sesión activa';
    if (rucEl) rucEl.textContent = '---';
    if (usuarioEl) usuarioEl.textContent = '---';
}

/**
 * Cerrar menú al hacer clic fuera
 */
document.addEventListener('click', function(e) {
    var menu = document.getElementById('menuEmpresa');
    var container = document.querySelector('.empresa-dropdown-container');
    var link = document.querySelector('.empresa-link');
    
    if (menu && container && !container.contains(e.target)) {
        menu.classList.remove('show');
        if (link) link.classList.remove('active');
    }
});

/**
 * Funciones de operaciones del menú
 */
function verFichaRuc() {
    mostrarNotificacion('Abriendo Ficha RUC...', 'info');
    // Aquí se abriría la ficha RUC en una nueva ventana o modal
    toggleMenuEmpresa(event);
}

function actualizarDatosRuc() {
    mostrarNotificacion('Función de actualizar datos del RUC', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function adminUsuariosSecundarios() {
    mostrarNotificacion('Administración de usuarios secundarios', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function cambiarClave() {
    mostrarNotificacion('Función de cambiar clave', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}

function modificarPreguntaSegura() {
    mostrarNotificacion('Función de modificar pregunta segura', 'info');
    var menu = document.getElementById('menuEmpresa');
    if (menu) menu.classList.remove('show');
}