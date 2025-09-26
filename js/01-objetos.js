/*1- Crea un objeto llamado auto que tenga algunas características como el color, marca, modelo y
 si está encendido o apagado. Crea los métodos necesarios para permitir encender y apagar el auto.
Output:
objeto.encender();
objeto.apadar()
auto encendido
El auto se apagó

 */
const auto = {
    color : "bordo",
    marca : "Ford",
    modelo : "Fiesta",
    encendido : false,
    
    encender: function(){
        this.encendido = true;
        console.log("Auto encendido");
    },

    apagar: function(){
        this.encendido = false;
        console.log("El auto se apagó");
    }

}

console.log(auto);
auto.encender();
auto.apagar();
document.writeln("Auto:" + auto.marca + " " + auto.modelo + " color " + auto.color);
document.writeln("<br>Estado: " + (auto.encendido ? "Encendido" : "Apagado"));

