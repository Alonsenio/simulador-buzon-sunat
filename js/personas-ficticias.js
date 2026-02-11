// Base de datos ficticia de personas para simulación de búsqueda SUNAT
const personasFicticias = [
    {
        tipoDoc: "DNI",
        numeroDoc: "72548391",
        nombres: "JUAN CARLOS",
        apPaterno: "RODRIGUEZ",
        apMaterno: "MENDOZA",
        fechaNac: "15/03/1990",
        sexo: "MASCULINO",
        estadoCivil: "SOLTERO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "AV. LOS HEROES 456 - LIMA - LIMA - SAN MIGUEL",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "48362420",
        nombres: "MARIA PATRICIA",
        apPaterno: "MORALES",
        apMaterno: "PATRICIA GRACIELA",
        fechaNac: "08/03/1991",
        sexo: "FEMENINO",
        estadoCivil: "SOLTERO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "JR. LAS FLORES 234 - LIMA - LIMA - LINCE",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "65432198",
        nombres: "CARLOS ALBERTO",
        apPaterno: "SANCHEZ",
        apMaterno: "TORRES",
        fechaNac: "22/07/1985",
        sexo: "MASCULINO",
        estadoCivil: "CASADO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "AV. AREQUIPA 1234 - LIMA - LIMA - MIRAFLORES",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "71234567",
        nombres: "ANA LUCIA",
        apPaterno: "GOMEZ",
        apMaterno: "RAMIREZ",
        fechaNac: "12/11/1992",
        sexo: "FEMENINO",
        estadoCivil: "SOLTERO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "CA. LOS PINOS 567 - LIMA - LIMA - SURCO",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "80123456",
        nombres: "JOSE MIGUEL",
        apPaterno: "FERNANDEZ",
        apMaterno: "CASTRO",
        fechaNac: "05/09/1988",
        sexo: "MASCULINO",
        estadoCivil: "CASADO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "AV. UNIVERSITARIA 890 - LIMA - LIMA - LOS OLIVOS",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "62345678",
        nombres: "ROSA ELENA",
        apPaterno: "GARCIA",
        apMaterno: "LOPEZ",
        fechaNac: "30/04/1987",
        sexo: "FEMENINO",
        estadoCivil: "DIVORCIADO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "JR. TACNA 345 - LIMA - LIMA - CERCADO DE LIMA",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "73456789",
        nombres: "PEDRO LUIS",
        apPaterno: "MARTINEZ",
        apMaterno: "DIAZ",
        fechaNac: "18/01/1995",
        sexo: "MASCULINO",
        estadoCivil: "SOLTERO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "AV. JAVIER PRADO 2345 - LIMA - LIMA - SAN ISIDRO",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "54321098",
        nombres: "CARMEN ROSA",
        apPaterno: "PEREZ",
        apMaterno: "VARGAS",
        fechaNac: "25/06/1990",
        sexo: "FEMENINO",
        estadoCivil: "CASADO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "CA. LAS BEGONIAS 678 - LIMA - LIMA - SAN BORJA",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "69876543",
        nombres: "RICARDO JAVIER",
        apPaterno: "ROJAS",
        apMaterno: "SILVA",
        fechaNac: "14/02/1993",
        sexo: "MASCULINO",
        estadoCivil: "SOLTERO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "AV. LA MARINA 456 - LIMA - LIMA - PUEBLO LIBRE",
        direccion2: ""
    },
    {
        tipoDoc: "DNI",
        numeroDoc: "75432109",
        nombres: "LUISA FERNANDA",
        apPaterno: "ORTIZ",
        apMaterno: "GUTIERREZ",
        fechaNac: "07/12/1989",
        sexo: "FEMENINO",
        estadoCivil: "SOLTERO",
        nacionalidad: "PERU",
        paisEmisor: "PERU",
        direccion1: "JR. LIMA 123 - LIMA - LIMA - BARRANCO",
        direccion2: ""
    }
];

// Función para buscar persona por DNI y fecha de nacimiento
function buscarPersonaFicticia(dni, fechaNac) {
    // Normalizar la fecha de entrada (puede venir en diferentes formatos)
    const fechaNormalizada = normalizarFecha(fechaNac);
    
    const persona = personasFicticias.find(p => 
        p.numeroDoc === dni && p.fechaNac === fechaNormalizada
    );
    
    return persona || null;
}

// Función auxiliar para normalizar fecha
function normalizarFecha(fecha) {
    // Si la fecha ya está en formato DD/MM/YYYY, devolverla tal cual
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(fecha)) {
        return fecha;
    }
    
    // Si está en formato YYYY-MM-DD (de input type="date")
    if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        const partes = fecha.split('-');
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
    
    return fecha;
}

// Función para obtener todas las personas (para testing)
function obtenerTodasLasPersonas() {
    return personasFicticias;
}
