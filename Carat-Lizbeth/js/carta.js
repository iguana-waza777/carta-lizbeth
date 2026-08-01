/*====================================================
                    CARTA.JS

Control de apertura del sobre

====================================================*/


const envelopeCarta =
document.getElementById("envelope");


const flap =
document.getElementById("flap");


const paper =
document.getElementById("paper");



/*====================================================
                APERTURA
====================================================*/


function iniciarAperturaCarta(){



    /*
        PASO 1

        Abrir tapa
    */


    envelopeCarta.classList.add("open");





    /*
        PASO 2

        Esperar que la tapa abra

    */


    setTimeout(()=>{



        sacarPapel();



    },1200);





}







/*====================================================
                SACAR PAPEL
====================================================*/


function sacarPapel(){



    paper.style.opacity="1";


    paper.style.transform=

    "translateY(-100px)";




    /*
        Avisar que la carta salió

        Esto será usado después
        por poema.js y flores.js

    */


    setTimeout(()=>{


        document.dispatchEvent(

            new Event("paperShown")

        );



    },1500);



}