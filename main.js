// Clase que modela los objetos de tipo Destino
class Destino {
  constructor(destino, precio, tipo, dias) {
    this.nombreDestino = destino;
    this.precio = precio;
    this.tipo = tipo;
    this.días = dias;
  }
  mostrar_busqueda_completa() {
    return (
      this.nombreDestino + " " + this.precio + " " + this.tipo + " " + this.días
    );
  }
}

// Base de datos
let descrip_destinos_españa = [
  new Destino("España", 1400, "Cultural", 3),
  new Destino("España", 1700, "Cultural", 5),
  new Destino("España", 2000, "Cultural", 7),
  new Destino("España", 2500, "Cultural", 10),
  new Destino("España", 800, "Aventura", 3),
  new Destino("España", 1100, "Aventura", 5),
  new Destino("España", 1400, "Aventura", 7),
  new Destino("España", 1900, "Aventura", 10),
  new Destino("España", 1000, "Relax", 3),
  new Destino("España", 1350, "Relax", 5),
  new Destino("España", 1730, "Relax", 7),
  new Destino("España", 2000, "Relax", 10),
];

let descrip_destinos_italia = [
  new Destino("Italia", 1400, "Cultural", 3),
  new Destino("Italia", 1700, "Cultural", 5),
  new Destino("Italia", 2000, "Cultural", 7),
  new Destino("Italia", 2500, "Cultural", 10),
  new Destino("Italia", 1500, "Aventura", 3),
  new Destino("Italia", 1800, "Aventura", 5),
  new Destino("Italia", 2100, "Aventura", 7),
  new Destino("Italia", 2600, "Aventura", 10),
  new Destino("Italia", 1600, "Relax", 3),
  new Destino("Italia", 1950, "Relax", 5),
  new Destino("Italia", 2330, "Relax", 7),
  new Destino("Italia", 2700, "Relax", 10),
];

let descrip_destinos_francia = [
  new Destino("Francia", 1200, "Cultural", 3),
  new Destino("Francia", 1500, "Cultural", 5),
  new Destino("Francia", 1800, "Cultural", 7),
  new Destino("Francia", 2200, "Cultural", 10),
  new Destino("Francia", 1300, "Aventura", 3),
  new Destino("Francia", 1600, "Aventura", 5),
  new Destino("Francia", 1900, "Aventura", 7),
  new Destino("Francia", 2400, "Aventura", 10),
  new Destino("Francia", 1400, "Relax", 3),
  new Destino("Francia", 1750, "Relax", 5),
  new Destino("Francia", 2130, "Relax", 7),
  new Destino("Francia", 2500, "Relax", 10),
];

let descrip_destinos_inglaterra = [
  new Destino("Inglaterra", 1800, "Cultural", 3),
  new Destino("Inglaterra", 2100, "Cultural", 5),
  new Destino("Inglaterra", 2400, "Cultural", 7),
  new Destino("Inglaterra", 2900, "Cultural", 10),
  new Destino("Inglaterra", 1900, "Aventura", 3),
  new Destino("Inglaterra", 2200, "Aventura", 5),
  new Destino("Inglaterra", 2500, "Aventura", 7),
  new Destino("Inglaterra", 3000, "Aventura", 10),
  new Destino("Inglaterra", 2000, "Relax", 3),
  new Destino("Inglaterra", 2350, "Relax", 5),
  new Destino("Inglaterra", 2730, "Relax", 7),
  new Destino("Inglaterra", 3100, "Relax", 10),
];

// Menú principal
let respuesta = true;

while (respuesta != "5" && respuesta) {
  respuesta = mostrarMenu();
}

function mostrarMenu() {
  let opcionesDestinos = {
    1: "España",
    2: "Italia",
    3: "Francia",
    4: "Inglaterra",
    5: "Salir",
  };

  let destinoElegido = Number(
    prompt(
      "¿A qué destino querés viajar?\n1) España\n2) Italia\n3) Francia\n4) Inglaterra\n5) Salir"
    )
  );

  if (destinoElegido === 5) {
    alert("¡Gracias por visitarnos!");
    console.log("El usuario salió del menú.");
    return false;
  } else if (destinoElegido < 1 || destinoElegido > 5) {
    alert("Opción inválida. Volvé a intentarlo.");
    return true;
  } else {
    console.log(
      "El usuario eligió la opción " + opcionesDestinos[destinoElegido] + "."
    );
  }

  let opcionesDias = {
    1: 3,
    2: 5,
    3: 7,
    4: 10,
  };

  let diasElegidos = Number(
    prompt("¿Cuántos días querés quedarte?\n1) 3\n2) 5\n3) 7\n4) 10")
  );

  if (diasElegidos < 1 || diasElegidos > 4) {
    alert("Cantidad de días inválida.");
    return true;
  } else {
    console.log(
      "El usuario eligió la opción " + opcionesDias[diasElegidos] + " días."
    );
  }

  let opcionesTipo = {
    1: "Aventura",
    2: "Relax",
    3: "Cultural",
  };

  let tipoElegido = Number(
    prompt("¿Qué tipo de viaje querés?\n1) Aventura\n2) Relax\n3) Cultural")
  );

  if (tipoElegido < 1 || tipoElegido > 3) {
    alert("Tipo de viaje inválido.");
    return true;
  } else {
    console.log(
      "El usuario eligió la opción " + opcionesTipo[tipoElegido] + "."
    );
  }

  let nombreDestino = "";
  if (destinoElegido === 1) nombreDestino = "España";
  else if (destinoElegido === 2) nombreDestino = "Italia";
  else if (destinoElegido === 3) nombreDestino = "Francia";
  else if (destinoElegido === 4) nombreDestino = "Inglaterra";

  let dias;
  if (diasElegidos === 1) {
    dias = 3;
  } else if (diasElegidos === 2) {
    dias = 5;
  } else if (diasElegidos === 3) {
    dias = 7;
  } else if (diasElegidos === 4) {
    dias = 10;
  }

  let tipo;
  if (tipoElegido === 1) {
    tipo = "Aventura";
  } else if (tipoElegido === 2) {
    tipo = "Relax";
  } else if (tipoElegido === 3) {
    tipo = "Cultural";
  }

  mostrar_busqueda_completa(nombreDestino, dias, tipo);
  return true;
}

function mostrar_busqueda_completa(destino, dias, tipo) {
  let destinoBuscado = [];

  if (destino === "España") destinoBuscado = descrip_destinos_españa;
  else if (destino === "Italia") destinoBuscado = descrip_destinos_italia;
  else if (destino === "Francia") destinoBuscado = descrip_destinos_francia;
  else if (destino === "Inglaterra")
    destinoBuscado = descrip_destinos_inglaterra;

  let mensaje = "Opciones encontradas:\n";

  for (let paquete of destinoBuscado) {
    if (paquete.tipo === tipo && paquete.días === dias) {
      mensaje += `- ${paquete.nombreDestino} | ${paquete.tipo} | ${paquete.días} días | $${paquete.precio}\n`;
    }
  }
  console.log(mensaje);

  if (mensaje === "Opciones encontradas:\n") {
    alert("No hay paquetes disponibles con esas características.");
  } else {
    alert(mensaje);
  }
}
