/*4- Escribe una clase Producto para crear objetos.
 Estos objetos, deben presentar las propiedades código, nombre y precio, además del método imprime datos,
el cual escribe por pantalla los valores de sus propiedades.
Posteriormente, cree tres instancias de este objeto y guárdalas en un array.
Por último, utilice el método imprime datos para mostrar por pantalla los valores de los tres objetos instanciados.
 */

class Producto{
    #codigo;
    #nombre;
    #precio;
    constructor(codigo, nombre, precio){
        this.#codigo = codigo;
        this.#nombre = nombre;
        this.#precio = precio;
    }

    getCodigo(){
        return this.#codigo;
    }
    getNombre(){
        return this.#nombre;
    }
    getPrecio(){
        return this.#precio;
    }

    imprimeDatos(){
        console.log("Codigo: " + this.getCodigo() + ", Nombre: " + this.getNombre() + ", Precio: " + this.getPrecio());
        document.writeln("<br>Codigo: " + this.getCodigo() + ", Nombre: " + this.getNombre() + ", Precio: " + this.getPrecio());
    }


    
}

const codigo1 = prompt("Ingrese el codigo del producto 1: ");
const nombre1 = prompt("Ingrese el nombre del producto 1: ");
const precio1 = parseFloat(prompt("Ingrese el precio del producto 1: "));
const producto1 = new Producto(codigo1, nombre1, precio1);

const codigo2 = prompt("Ingrese el codigo del producto 2: ");
const nombre2 = prompt("Ingrese el nombre del producto 2: ");
const precio2 = parseFloat(prompt("Ingrese el precio del producto 2: "));
const producto2 = new Producto(codigo2, nombre2, precio2);

const codigo3 = prompt("Ingrese el codigo del producto 3: ");
const nombre3 = prompt("Ingrese el nombre del producto 3: ");
const precio3 = parseFloat(prompt("Ingrese el precio del producto 3: "));
const producto3 = new Producto(codigo3, nombre3, precio3);

const productos = [producto1, producto2, producto3];
productos.forEach(producto => producto.imprimeDatos());
