/*Nos piden realizar una agenda telefónica de contactos.

Un contacto está definido por un nombre y un teléfono. Se considera que un contacto es igual a otro cuando sus nombres son iguales.

Una agenda de contactos está formada por un conjunto de contactos.
 Se podrá crear de dos formas, indicando nosotros el tamaño o con un tamaño por defecto (10).

Los métodos de la agenda serán los siguientes:

aniadirContacto(Contacto): Añade un contacto a la agenda, sino la agenda no puede almacenar más contactos indicar por pantalla.
existeContacto(Contacto): indica si el contacto pasado existe o no.
listarContactos(): Lista toda la agenda
buscarContacto(nombre): busca un contacto por su nombre y muestra su teléfono.
eliminarContacto(Contacto c): elimina el contacto de la agenda, indica si se ha eliminado o no por pantalla
agendaLlena(): indica si la agenda está llena.
huecosLibres(): indica cuántos contactos más podemos ingresar.

Crea un menú con opciones que serán seleccionadas por el usuario usando un prompt, 
las salidas de las operaciones seleccionadas por el usuario se pueden mostrar en pantalla y  por consola.
*/

class Contacto {
  #nombre;
  #numero;

  constructor(nombre, numero) {
    this.#nombre = nombre;
    this.#numero = numero;
  }

  getNombre() {
    return this.#nombre;
  }
  getNumero() {
    return this.#numero;
  }

  esIgual(otroContacto) {
    return this.#nombre.toLowerCase() === otroContacto.#nombre.toLowerCase();
  }

  toString() {
    return `Nombre: ${this.#nombre}, Teléfono: ${this.#numero}`;
  }
}

class Agenda {
  constructor(tamano) {
    this.contactos = [];
    this.tamanoMaximo = (tamano > 0) ? tamano : 10;
        console.log(`Agenda creada con capacidad máxima de ${this.tamanoMaximo} contactos.`);
    
  }

  existeContacto(c) {
    return this.contactos.some((contacto) => contacto.esIgual(c));
  }

  agendaLlena() {
    return this.contactos.length >= this.tamanoMaximo;
  }

  aniadirContacto(c) {
    let mensaje;
    if (this.existeContacto(c)) {
      mensaje = 
        `❌ ERROR: El contacto con el nombre  ${c.toString()} ya existe en la agenda.`;
      //mostrar por pantalla y consola
        console.log(mensaje);
        alert(mensaje);

    } else if (this.agendaLlena()) {
      mensaje = `❌ ERROR: La agenda esta llena. No se puede añadir mas contactos.`;
      console.log(mensaje);
        alert(mensaje);
    } else {
      this.contactos.push(c);
      mensaje = `✅ Contacto  ${c.toString()} añadido correctamente.`;
      console.log(mensaje);
      alert(mensaje);
    }
  }

  listarContactos() {
    if (this.contactos.length === 0) {
      let mensaje = "ℹ️ La agenda esta vacia.";
      console.log(mensaje);
      alert(mensaje);
      return;
    }

    console.log("--- Lista de Contactos ---");
    let lista = "--- Lista de Contactos ---\n";
    this.contactos.forEach((c, index) => {
      const contactoStr = `${index + 1}. ${c.toString()}`;
      console.log(contactoStr);
      lista += contactoStr + "\n";
    });
    alert(lista);
  }

  buscarContacto(nombre) {
    let mensaje = ``;
    const contactoEncontrado = this.contactos.find(
            (c) => c.getNombre().toLowerCase() === nombre.toLowerCase()
        );
    if (contactoEncontrado) {
      mensaje = `✅ Contacto encontrado:  ${contactoEncontrado.toString()}}`;
      console.log(mensaje);
      alert(mensaje)
    } else {
      mensaje = `❌ Contacto no encontrado: No existe un contacto con el nombre "${nombre}".`
      console.log(mensaje);
      alert(mensaje);
    }
  }

  eliminarContacto(c) {
      let mensaje = ``;    
    const nombreBuscado = c.getNombre().toLowerCase();
    const indiceContacto = this.contactos.findIndex(
      (contacto) => contacto.getNombre().toLowerCase() === nombreBuscado
    );

    if (indiceContacto !== -1) {
      this.contactos.splice(indiceContacto, 1);
      mensaje=
        `Contacto eliminado: Nombre: ${c.getNombre()}, Teléfono: ${c.getNumero()}`;
      console.log(mensaje);
      alert(mensaje);
    } else {
      mensaje = `El contacto no existe en la agenda: Nombre: ${c.getNombre()}`;
      console.log(mensaje);
      alert(mensaje);
    }
  }

  huecosLibres() {
     return this.tamanoMaximo - this.contactos.length;
  }
}

function menu() {
  let tamanoInput = parseInt(
    prompt(
      "Introduce el tamaño mximo de la agenda (dejar vacio toma el valor por defecto: 10):"
    )
  );
let tamano = tamanoInput ? parseInt(tamanoInput) : 10;

  if (isNaN(tamano) || tamano <= 0) {
    tamano = 10;
    let mensaje =       "Tamaño invalido o no especificado. Usando tamaño por defecto: 10";
    console.log(mensaje);
    alert(mensaje);

  }

  const agenda = new Agenda(tamano);

  let opcion = "";
  while (opcion !== 6) {
    opcion = parseInt(
      prompt(
        `\n--- Agenda Telefónica ---
1. Añadir contacto
2. Listar contactos
3. Buscar contacto por nombre
4. Eliminar contacto
5. Ver huecos libres
6. Salir
\nIntroduce la opción (1-6):`
      )
    );
    if (opcion === null) {
      opcion = 6;
    }

    switch (opcion) {
      case 1:
        //agregar contacto
        const nombre = prompt(
          `CREAR NUEVO CONTACTO: \nIntroduce el nombre del nuevo contacto: `
        );
        const telefono = prompt(`Introduce su numero de telefono: `);

        if (nombre && telefono) {
          const nuevoContacto = new Contacto(nombre, telefono);
          agenda.aniadirContacto(nuevoContacto);
        } else {
          alert(
            "❌ Nombre y teléfono son obligatorios para añadir un contacto."
          );
          console.log(
            "❌ Nombre y teléfono son obligatorios para añadir un contacto."
          );
        }
        break;

      case 2:
        //listar contactos
        agenda.listarContactos();
        break;

      case 3:
        //buscar contacto
        const nombreBusqueda = prompt(
          `Introduce el nombre del contacto que deseas buscar: `
        );
        if (nombreBusqueda) {
          agenda.buscarContacto(nombreBusqueda);
        }
        break;

      case 4:
        // eliminar contacto
        const nombreEliminar = prompt(
          "Introduce el nombre del contacto a eliminar:"
        );
        if (nombreEliminar) {
          const contactoAEliminar = new Contacto(nombreEliminar, "");
          agenda.eliminarContacto(contactoAEliminar);
        }
        break;

      case 5:
        //  huecos libres
        const libres = agenda.huecosLibres();
        if (agenda.agendaLlena()) {
          const msgLlena =
            "✅ La agenda está completamente llena (0 huecos disponibles).";
          console.log(msgLlena);
alert(msgLlena);        } else {
          const msgLibres = `ℹ️ Quedan ${libres} huecos libres en la agenda.`;
          console.log(msgLibres);
          alert(msgLibres);
        }
        break;

      case 6:
        // salir
        alert("¡Gracias por usar la Agenda! 👋");
        console.log("Saliendo de la agenda telefónica...");
        break;

      default:
        alert("Opción no válida. Por favor, introduce un número del 1 al 6.");
        console.log(
          "Opción no válida. Por favor, introduce un número del 1 al 6."
        );
        break;
    }
  }
}

menu();
