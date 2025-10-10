/*Ejercicios adicionales

8- Crea una clase llamada "Persona" que tenga las propiedades "nombre", "edad" y "profesión", y 
los métodos "saludar" y "despedirse". Luego, crea dos objetos de la clase "Persona" con diferentes 
valores para sus propiedades y llama a sus métodos "saludar" y "despedirse".
 */

class Persona {
  #nombre;
  #edadd;
  #profesion;

  constructor(nombre, edadd, profesion) {
    this.#nombre = nombre;
    this.#edadd = edadd;
    this.#profesion = profesion;
  }

  getNombre() {
    return this.#nombre;
  }
  getEdad() {
    return this.#edadd;
  }
  getProfesion() {
    return this.#profesion;
  }

  saludar() {
    let mensaje = `<p>Hola, mi nombre es ${this.#nombre}, tengo ${
      this.#edadd
    } años y soy ${this.#profesion}. </p>`;
    document.writeln(mensaje);
    console.log(mensaje);
  }

  despedirse() {
    let mensaje = `<p>Adiós, fue un gusto. ¡Hasta luego! </p>`;
    document.writeln(mensaje);
    console.log(mensaje);
  }
}

const persona1 = new Persona("Pablo", "35", "Médico");
const persona2 = new Persona("Julieta", "26", "Arquitecta");

persona1.saludar();
persona2.saludar();

persona1.despedirse();
persona2.despedirse();
