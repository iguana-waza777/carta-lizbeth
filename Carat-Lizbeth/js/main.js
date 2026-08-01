/*====================================================
                    MAIN.JS
====================================================*/


const envelope = document.getElementById("envelope");


let cartaAbierta = false;



/*====================================================
                CLICK EN CARTA
====================================================*/


envelope.addEventListener(

    "click",

    () => {


        if(cartaAbierta)
            return;



        cartaAbierta = true;



        abrirCarta();



    }

);




/*====================================================
            INICIAR ANIMACION
====================================================*/


function abrirCarta(){


    // Llama al controlador de carta

    iniciarAperturaCarta();



}