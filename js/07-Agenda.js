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

class Contacto{
    #numero
    #nombre

    constructor(numero, nombre){
        this.#numero=numero;
        this.#nombre=nombre;
    }

  esIgual(otroContacto) {
        return this.#nombre.toLowerCase() === otroContacto.nombre.toLowerCase();
    }

}

class Agenda {
    
    constructor(tamano) {
        this.contactos = [];
        this.tamano = 10;
    }

    existeContacto(c) {
        return this.contactos.some(contacto => contacto.esIgual(c));
    }

    agendaLlena() {
        return this.contactos.length >= this.tamanoMaximo;
    }

    aniadirContacto(c) {
        if (this.existeContacto(c)) {
            console.log(`❌ ERROR: El contacto con el nombre "${c.nombre}" ya existe en la agenda.`);
            alert(`❌ ERROR: El contacto con el nombre "${c.nombre}" ya existe en la agenda.`);
        } else if (this.agendaLlena()) {
            console.log("❌ ERROR: La agenda está llena. No se puede añadir más contactos.");
            alert("❌ ERROR: La agenda está llena. No se puede añadir más contactos.");
        } else {
            this.contactos.push(c);
            console.log(`✅ Contacto "${c.nombre}" añadido correctamente.`);
        }
    }

    listarContactos() {
        if (this.contactos.length === 0) {
            const mensaje = "ℹ️ La agenda está vacía.";
            console.log(mensaje);
            return;
        }

        console.log("Lista de contactos:");
        this.contactos.forEach(c => console.log(`Nombre: ${c.nombre}, Teléfono: ${c.telefono}`));
    }

     buscarContacto(nombre) {
        const contactoEncontrado = this.contactos.find(c => c.nombre.toLowerCase() === nombre.toLowerCase());
        if (contactoEncontrado) {
            const mensaje = `✅ Contacto encontrado: Nombre: ${contactoEncontrado.nombre}, Teléfono: ${contactoEncontrado.telefono}`;
            console.log(mensaje);
            
        } else {
            const mensaje = `❌ Contacto no encontrado: No existe un contacto con el nombre "${nombre}".`;
            console.log(mensaje);
        }
    }

}
