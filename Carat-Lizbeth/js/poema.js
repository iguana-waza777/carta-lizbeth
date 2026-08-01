/*====================================================
                    POEMA.JS

Escritura automática del poema

====================================================*/


const poema = document.getElementById("poem");



const textoPoema = `

Querida Lizbeth Brithany...

Hay personas que llegan a nuestra vida
y sin darse cuenta dejan una huella imposible de borrar.

Tú eres una de esas personas.

Admiro la hermosa persona que eres,
tu forma de ser,
tu manera de sonreír,
y ese corazón tan especial que tienes.

Quizá no existan palabras suficientes
para describir todo lo bueno que veo en ti.

Pero quiero que recuerdes algo...

Para mí siempre serás perfecta.

No porque no tengas errores,
sino porque cada pequeño detalle que forma parte de ti
es justamente lo que te hace única.

Nunca olvides lo mucho que vales.

Sigue brillando,
sigue sonriendo,
y nunca cambies esa hermosa persona que eres.

Con mucho cariño ❤️

`;



let posicion = 0;



function escribirPoema(){


    if(posicion >= textoPoema.length)
        return;



    poema.innerHTML += textoPoema[posicion];


    posicion++;



    setTimeout(

        escribirPoema,

        45

    );

}





document.addEventListener(

    "paperShown",

    ()=>{


        escribirPoema();


    }

);
