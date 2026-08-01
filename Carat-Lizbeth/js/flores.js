/*====================================================
                    FLORES.JS

Creación de pétalos

====================================================*/


const contenedorFlores =
document.getElementById("flowers");



function crearPetalos(){


    for(let i=0;i<25;i++){


        let petalo =
        document.createElement("div");



        petalo.className="petalo";



        petalo.style.left =
        Math.random()*100+"%";



        petalo.style.animationDuration =
        (4+Math.random()*5)+"s";



        petalo.style.animationDelay =
        Math.random()*5+"s";



        contenedorFlores.appendChild(petalo);


    }


}




document.addEventListener(

    "paperShown",

    ()=>{


        crearPetalos();


    }

);