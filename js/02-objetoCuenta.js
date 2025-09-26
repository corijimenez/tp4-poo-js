/*2-Escribe un programa que cree un objeto "cuenta" con las siguientes propiedades:
Una propiedad titular con el valor "Alex".
Una propiedad saldo, teniendo como valor inicial 0.
Un método ingresar() que permita añadir dinero a la cuenta, pasando la cantidad como parámetro
Un método extraer() que permita retirar la cantidad pasada como parámetro.
Un método informar() que retorne la información del estado de la cuenta. 

Utiliza este objeto para mostrar la descripción, ingresar y extraer dinero y volver a mostrar la
 descripción del estado de la cuenta.
 */

const cuenta = {
    titular : "Alex",
    saldo : 0,

    ingresar : function(cantidad){
        if(cantidad>0){
            this.saldo += cantidad;
            console.log("Se ingreso: " +cantidad);
            document.writeln("<br>Se ingreso: " +cantidad);
        }
    },

    extraer : function(cantidad){
        if(cantidad>0 && cantidad <= this.saldo){
            this.saldo -= cantidad;
            console.log("Se extrajo: " +cantidad);
            document.writeln("<br>Se extrajo: " +cantidad);
        }
    },
    informar : function(){
        console.log("Titular: " + this.titular + ", Saldo: " + this.saldo);
        document.writeln("<br>Titular: " + this.titular + ", Saldo: " + this.saldo);
    }
}

cuenta.informar();
cuenta.ingresar(500);
cuenta.extraer(200);
cuenta.informar();

/*
let continuar = prompt("Desea operar en la cuenta? (si/no)");
while(continuar.toLowerCase() === "si"){
    switch(prompt("Que operacion desea realizar? (ingresar/extraer/informar)")){
        case "ingresar":
            let montoIngreso = parseFloat(prompt("Ingrese el monto a ingresar:")); 
            cuenta.ingresar(montoIngreso);
            break;
        case "extraer":
            let montoExtraccion = parseFloat(prompt("Ingrese el monto a extraer:")); 
            cuenta.extraer(montoExtraccion);
            break;
        case "informar":
            cuenta.informar();
            break;
        default:
            console.log("Operacion no valida");
    }
    continuar = prompt("Desea realizar otra operacion? (si/no)");
}
 */