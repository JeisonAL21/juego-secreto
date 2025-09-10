//El document es un puente me permite trabajar con muchos métodos
//push- agregar al final
//lista.length - pedir tamaño del array
//lista.pop eliminar el último elemento

let numeroSecreto = 0;  //Variable global
let intentos = 0;
//Arrays
let listaNumerosSorteados = [];
let numeroMaximo= 10;
//Declaración de función

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);  //Se define h1 como objeto, con sus métodos
    elementoHTML.innerHTML = texto; //Se cambia el texto mostrado en h1 de forma dinámica
    return;
}

function verificarIntento(){
    
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); //Extraer texto de la cajita del texto del HTML
    console.log(typeof(numeroDeUsuario)); //Para ver que tipo es numeroDeUsuario
    if(numeroSecreto === numeroDeUsuario){
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById("reiniciar").removeAttribute("disabled");

    } else{
        limpiarCaja('valorUsuario')
        if(numeroDeUsuario>numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor');
        } else{
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
    }

}

function reiniciarJuego(){
    
    //Limpiar la caja
    limpiarCaja('valorUsuario')
    //Reiniciar los mensajes
    condicionesIniciales();
    //Desactivar el botón de reiniciar juego
    document.getElementById("reiniciar").setAttribute("disabled", true);
    //Sacar un nuevo número secreto
    
}

function generarNumeroSecreto() {
    
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado)
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length===numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles')
    }else{
            //Si el número generado está dentro de la lista entonces
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();  //Recursividad
        } else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }


    }

}
function limpiarCaja(idDeCaja){
    //document.getElementById('valorUsuario');  // Opción 1
    document.querySelector('#'+ idDeCaja).value = ''; //Queryselector con ids
      
}
function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto= generarNumeroSecreto()
    //Reiniciar intentos a 1
    intentos=1;
}

   condicionesIniciales();

//Hoisting significa que sabe las funciones desde el inicio