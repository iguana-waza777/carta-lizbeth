/*====================================================
                    MUSICA.JS

Control del audio

====================================================*/


const audio = document.getElementById("music");



document.addEventListener(

    "paperShown",

    ()=>{


        if(audio){


            audio.volume = 0.35;


            audio.play()

            .then(()=>{

                console.log(
                    "Música iniciada"
                );

            })


            .catch(()=>{


                console.log(
                    "El navegador bloqueó el autoplay"
                );


            });


        }


    }

);