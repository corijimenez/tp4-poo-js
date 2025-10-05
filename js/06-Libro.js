/*6- Crear una clase Libro que contenga al menos las siguientes propiedades:
ISBN
Título
Autor
Número de páginas

Crear sus respectivos métodos get y set correspondientes para cada propiedad. 
Crear el método mostrarLibro() para mostrar la información relativa al libro con el siguiente formato:

“El libro xxx con ISBN xxx creado por el autor xxx tiene páginas xxx”
Crear al menos 2 objetos libros y utilizar el método mostrarLibro();
Por último, indicar cuál de los 2 objetos “libros” tiene más páginas.

 */

class Libro {
  #ISBN;
  #titulo;
  #autor;

  constructor(ISBN, titulo, autor, nroPaginas) {
    this.#ISBN = ISBN;
    this.#titulo = titulo;
    this.#autor = autor;
    this.nroPaginas = nroPaginas;
  }

  getISBN() {
    return this.#ISBN;
  }
  getTitulo() {
    return this.#titulo;
  }
  getAutor() {
    return this.#autor;
  }
  getNroPaginas() {
    return this.nroPaginas;
  }

  setISBN(nuevoISBN) {
    this.#ISBN = nuevoISBN;
  }
  setISBN(nuevoTitulo) {
    this.#titulo = nuevoTitulo;
  }
  setISBN(nuevoAutor) {
    this.#autor = nuevoAutor;
  }
  setISBN(nuevoNroPag) {
    this.nroPaginas = nuevoNroPag;
  }

  mostrarLibro() {
    document.writeln(
      `<p> El libro ${this.#titulo} con ISBN ${
        this.#ISBN
      } creado por el autor ${this.#autor} tiene páginas ${this.nroPaginas}</p>`
    );
  }
}

const libro1 = new Libro(
  "12345",
  "Cronicas de una muerte anunciada",
  "Gabriel Garcia Márquez",
  "156"
);
const libro2 = new Libro(
  "12346",
  "La borra del Cafe",
  "Mario Benedetti",
  "200"
);
const libro3 = new Libro(
    "12347",
    "Mujercitas",
    "Louisa May Alcott",
    "800"
);

document.writeln("<h3>📚 Información de los libros</h3>");
libro1.mostrarLibro();
libro2.mostrarLibro();
libro3.mostrarLibro();

let libroMayor;

if (libro1.nroPaginas > libro2.nroPaginas && libro1.nroPaginas > libro3.nroPaginas) {
    libroMayor = libro1;
} else if (libro2.nroPaginas > libro1.nroPaginas && libro2.nroPaginas > libro3.nroPaginas) {
    libroMayor = libro2;
} else {
    libroMayor = libro3;
}

console.log(`El libro con más páginas es "${libroMayor.getTitulo()}" con ${libroMayor.nroPaginas} páginas.`);
document.writeln(`El libro con más páginas es "${libroMayor.getTitulo()}" con ${libroMayor.nroPaginas} páginas.`);