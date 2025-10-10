/*10- crear una clase aeropuerto con las propiedades nombreAeropuerto y lista de aviones, 
esta clase deberá contener el método agregarAvion, el cual recibirá un objeto de tipo Avión, 
además de un método buscarAvion el cual recibirá el nombre de un avión y devolverá información 
en caso de encontrarlo, si no lo encontró indicar con un mensaje.
Por su parte los aviones tendrán las propiedades: nombre, capacidad, destino, lista de pasajeros. 
Los aviones tienen el método abordar el cual permite que un pasajero suba al avión solo si hay capacidad 
disponible en el mismo, caso contrario mostrar un mensaje que indique que el avión está lleno.

Crear un objeto de tipo aeropuerto llamado "Aeropuerto Internacional", crear 3 objetos aviones con diferentes destinos. Agregar los 3 aviones al aeropuerto, buscar un avión y usar el método abordar.
 */

class Aeropuerto {
  constructor(nombreAeropuerto) {
    this.nombreAeropuerto = nombreAeropuerto;
    this.listaAviones = [];
  }

  agregarAvion(avion) {
    this.listaAviones.push(avion);
    let mensaje = `
    <p>Avion ${avion.nombre} agregado al aeropuerto ${this.nombreAeropuerto}. </p>
    <hr>
    `;
    console.log(mensaje);
    document.writeln(mensaje);
  }

  buscarAvion(nombreAvion) {
    const avionEncontrado = this.listaAviones.find(
      (a) => a.nombre === nombreAvion
    );
    if (avionEncontrado) {
      let mensaje1 = ` <p>Avion encontrado: ${avionEncontrado.nombre} -->  Destino: ${avionEncontrado.destino} </p>
    <hr> `;
      console.log(mensaje1);
      document.writeln(mensaje1);
      return avionEncontrado;
    } else {
      let mensaje2 = `<p>No se encontró ningún avión con el nombre "${nombreAvion}". </p>
    <hr>`;
      console.log(mensaje2);
      document.writeln(mensaje2);
      return null;
    }
  }
}

class Avion {
  constructor(nombre, capacidad, destino) {
    this.nombre = nombre;
    this.capacidad = capacidad;
    this.destino = destino;
    this.listaPasajeros = [];
  }

  abordar(pasajero) {
    if (this.listaPasajeros.length < this.capacidad) {
      this.listaPasajeros.push(pasajero);
      console.log(
        `<p>${pasajero} ha abordado el avión ${this.nombre} con destino a ${this.destino}.</p>  <hr>`
      );
      document.writeln(
        `<p>${pasajero} ha abordado el avión ${this.nombre} con destino a ${this.destino}.</p>
  <hr>`
      );
    } else {
      console.log(
        `<p>❌ El avión ${this.nombre} está lleno. No se pueden abordar más pasajeros.</p>
  <hr>`
      );
      document.writeln(
        `<p>❌ El avión ${this.nombre} está lleno. No se pueden abordar más pasajeros.</p>
  <hr>`
      );
    }
  }
}

const aeropuerto = new Aeropuerto("Aeropuerto Internacional");

const avion1 = new Avion("Condor", "2", "Madrid");
const avion2 = new Avion("Interestelar", "3", "Londres");
const avion3 = new Avion("FlyBondi", "1", "Roma");

aeropuerto.agregarAvion(avion1);
aeropuerto.agregarAvion(avion2);
aeropuerto.agregarAvion(avion3);

const avionBuscado = aeropuerto.buscarAvion("Condor");

if (avionBuscado) {
  avionBuscado.abordar("Lucía");
  avionBuscado.abordar("Carlos");
  avionBuscado.abordar("Marta");
  avionBuscado.abordar("Pablo");
}
