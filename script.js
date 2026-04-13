let numero;
numero= Number(prompt("Digite um numero inteiro:"));

if (isNaN(numero)) {
alert("você digitou errado");

} else {
    if(numero % 2 == 0) {
        alert("o numero é par");
    } 

    else {
        alert("o numero é impar");
    }
}