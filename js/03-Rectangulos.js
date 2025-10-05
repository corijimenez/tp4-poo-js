/*3-Escribe una clase que permita crear distintos objetos “rectángulos”, con las propiedades de alto y ancho, 
mas los métodos necesarios para modificar y mostrar sus propiedades, calcular el perímetro y el área */

class Rectangulo {

    constructor(alto, ancho){
        this.alto = alto;
        this.ancho = ancho;
    }

    getAlto(){
        return this.alto;
    }

    getAncho(){
        return this.ancho;
    }

    setAlto(nuevoAlto){
        this.alto = nuevoAlto;
    }

    setAncho(nuevoAncho){
        this.ancho = nuevoAncho;
    }

    calcularPerimetro(ancho, alto){
        return ancho * 2 + alto * 2;
    }

    calcualarArea(ancho, alto){
        return alto * ancho;
    }
}

const alto = prompt("Ingrese el alto del rectangulo: ");
const ancho = prompt("Ingrese el ancho del rectangulo: ");

const rectangulo1 = new Rectangulo(alto, ancho);
console.log("Alto: " + rectangulo1.getAlto());
console.log("Ancho: " + rectangulo1.getAncho());
console.log("Perimetro: " + rectangulo1.calcularPerimetro(rectangulo1.getAncho(), rectangulo1.getAlto()));
console.log("Area: " + rectangulo1.calcualarArea(rectangulo1.getAncho(), rectangulo1.getAlto()));

document.writeln('<h3>Rectangulo 1: </h3>');
document.writeln("Alto: " + rectangulo1.getAlto());
document.writeln("<br>Ancho: " + rectangulo1.getAncho());
document.writeln("<br>Perimetro: " + rectangulo1.calcularPerimetro(rectangulo1.getAncho(), rectangulo1.getAlto()));
document.writeln("<br>Area: " + rectangulo1.calcualarArea(rectangulo1.getAncho(), rectangulo1.getAlto()));


