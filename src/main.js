const pacientes = [
  { id: 1, nombre: "John",    apellidos: "Doe",  sexo: "Male",   temperatura: 36.8, frecuenciaCardiaca: 80,  especialidad: "Medico de familia", edad: 44 },
  { id: 2, nombre: "Jane",    apellidos: "Doe",  sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 70,  especialidad: "Medico de familia", edad: 43 },
  { id: 3, nombre: "Junior",  apellidos: "Doe",  sexo: "Male",   temperatura: 36.8, frecuenciaCardiaca: 90,  especialidad: "Pediatra",          edad: 8  },
  { id: 4, nombre: "Mary",    apellidos: "Wien", sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 120, especialidad: "Medico de familia", edad: 20 },
  { id: 5, nombre: "Scarlett",apellidos: "Somez",sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 110, especialidad: "Cardiólogo",        edad: 30 },
  { id: 6, nombre: "Brian",   apellidos: "Kid",  sexo: "Male",   temperatura: 39.8, frecuenciaCardiaca: 80,  especialidad: "Pediatra",          edad: 11 },
];

const obtenPacientesAsignadosAPediatria = (pacientes) =>
  pacientes.filter((p) => p.especialidad === "Pediatra");

const obtenPacientesAsignadosAPediatriaYMenorDeDiezAnios = (pacientes) =>
  pacientes.filter((p) => p.especialidad === "Pediatra" && p.edad < 10);

const activarProtocoloUrgencia = (pacientes) => {
  let activarProctolo = pacientes.some(
    (p) => p.frecuenciaCardiaca > 100 && p.temperatura > 39
  );
  return activarProctolo; // dejamos el nombre tal cual el enunciado
};

const reasignaPacientesAMedicoFamilia = (pacientes) =>
  pacientes.map((p) =>
    p.especialidad === "Pediatra"
      ? { ...p, especialidad: "Medico de familia" }
      : p
  );

const HayPacientesDePediatria = (pacientes) =>
  pacientes.some((p) => p.especialidad === "Pediatra");

const cuentaPacientesPorEspecialidad = (pacientes) =>
  pacientes.reduce(
    (acc, p) => {
      if (p.especialidad === "Medico de familia") acc.medicoDeFamilia++;
      else if (p.especialidad === "Pediatra") acc.pediatria++;
      else if (p.especialidad === "Cardiólogo") acc.cardiologia++;
      return acc;
    },
    { medicoDeFamilia: 0, pediatria: 0, cardiologia: 0 }
  );

console.log("1.a ->", obtenPacientesAsignadosAPediatria(pacientes));
console.log("1.b ->", obtenPacientesAsignadosAPediatriaYMenorDeDiezAnios(pacientes));
console.log("2   -> activar protocolo:", activarProtocoloUrgencia(pacientes));
console.log("4   -> hay pediatría:", HayPacientesDePediatria(pacientes));
console.log("5   -> conteo:", cuentaPacientesPorEspecialidad(pacientes));

const trasReasignar = reasignaPacientesAMedicoFamilia(pacientes);
console.log("3   -> tras reasignar, hay pediatría:", HayPacientesDePediatria(trasReasignar));
