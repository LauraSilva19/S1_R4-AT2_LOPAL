let valor = Number(prompt("Digite o valor da sua compra"));;
let cachBack;
let desconto;
let valorNovo;

if(isNaN(valor)) {
    alert("Voce nao digitou um numero")
} 
else {
    if (valor >= 150) {
    desconto = valor * 0.02;
    valorNovo = valor - desconto;
    alert(`O desconto será de ${desconto.toFixed(2) } reais, o valor total será de ${valorNovo.toFixed(2)} reais.`)
    }
    else {
        cashBack = valor * 0.02;
        alert(`O cashback será de ${cashBack.toFixed(2)} reais, e o valor total será de ${valor.toFixed(2)} reais.`)
    }
}