const Rango = document.getElementById("rango")
const parrafo = document.getElementById("valor")

function actulizarRango(){
    parrafo.textContent = Rango.value

    if(Rango.value < 51){
        parrafo.textContent = "Frio"
        document.body.style.backgroundColor = "blue"
    }else if(Rango.value > "50"){
        parrafo.textContent = "Normal"
        document.body.style.backgroundColor = "yellow"
    }else if (Rango.value == 100){
        parrafo.textContent = "Caliente"
        document.body.style.backgroundColor = "Red"
    }
}


actulizarRango()
Rango.addEventListener("input", actulizarRango)