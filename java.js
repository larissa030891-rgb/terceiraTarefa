function CalcularIMC (){
let altura = parseFloat(document.getElementById("altura").value);
let peso = parseFloat(document.getElementById("peso").value);

let alturaQuadrado = altura * altura;
let imc = peso / alturaQuadrado;

if (imc <= 18.5){
    alert("Você está abaixo do peso ideal! Procure auxilio médico")
} else if (imc > 18.6 && imc < 24.9){
    alert("Você está com o peso ideal!")
} else if (imc > 25 && imc < 29.9){
    alert("Você está com o sobrepeso! Procure auxilio médico")
} else if (imc >= 30) {
    alert("Você está com obesidade! Procure auxilio médico")
}

 document.getElementById("Resultado").textContent = "Seu IMC é: " + imc;

}