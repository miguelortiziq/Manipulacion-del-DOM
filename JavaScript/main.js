// console.log(document); --> imprime el html en la consola

const mainTitle = document.getElementById("mainTitle");
const nameIpt = document.getElementById("nameIpt");
const emailIpt = document.getElementById("emailIpt");
const formBtn = document.getElementById("formBtn");
const greeting = document.getElementById("greeting");
const feedbackAlert = document.getElementById("feedbackAlert");
const clearBtn = document.getElementById("clearBtn");
const regex = new RegExp(/[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/);
const ageIpt = document.getElementById("ageIpt");

mainTitle.innerText = "Llena el siguiente formulario"
//mainTitle.innerHTML = "<span style='text-decoration:underline;'>Generador de saludos</span>";
//mainTitle.classList ="text-end";


//feedbackAlert.style.display = "block";
//feedbackAlert.classList = "alert alert-success";

//elemento.addEventListener("tipo de evento", "callback");

formBtn.addEventListener("click", (evento) => {
    evento.preventDefault();
    let j = 0;
    let a = 0;


    for (let i = 0; i < nameIpt.value.length; i++) {

        if (!isNaN(nameIpt.value[i])) {
            j++;
        }

    }



    if (j === 0 && nameIpt.value.length > 3) {

        if (regex.test(emailIpt.value) && ageIpt.value > 0) {

            greeting.innerText = `Hola, ${nameIpt.value}!!!`;
            feedbackAlert.style.display = "none";
        }
    }

    else {

        feedbackAlert.innerText = "Ingresa un nombre correcto"
        feedbackAlert.style.display = "block";
        greeting.innerText = null;
    }//evaluacion nombre

    if (regex.test(emailIpt.value)) {
        return this.email = email;
    } else {
        feedbackAlert.innerText = "Ingresa una direccion de correo valida"
        feedbackAlert.style.display = "block";

    }//evaluacion correo


    if (ageIpt.value < 0) {


        greeting.innerText = null;
    }//evaluacion edad


}
);

clearBtn.addEventListener("click", () => {

    greeting.innerText = null;
    nameIpt.value = null;
    emailIpt.value = null;
    ageIpt.value = null;
    feedbackAlert.style.display = "none";

})