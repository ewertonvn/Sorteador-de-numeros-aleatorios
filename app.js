let quantidadeDeNumeros = 0;
let inicioIntervalo = 0;
let fimIntervalo = 0;
let numerosSorteados = [];
let btnReiniciar= document.getElementById("btn-reiniciar");
let containerQuantidadeDeNumeros= document.getElementById("quantidade");
let containerInicioIntervalo= document.getElementById("de");
let containerFimIntervalo= document.getElementById("ate");
let textoResultado= document.getElementById("resultado");
let textoResultadoPlural="";

function sortear() {
    quantidadeDeNumeros = parseInt(document.getElementById("quantidade").value);
    inicioIntervalo = parseInt(document.getElementById("de").value);
    fimIntervalo = parseInt(document.getElementById("ate").value);

    console.log(quantidadeDeNumeros, inicioIntervalo, fimIntervalo);

    if (fimIntervalo - inicioIntervalo + 1 < quantidadeDeNumeros) {
        alert("Intervalo insuficiente para a quantidade de números solicitada.");
        return;
    }
    if (quantidadeDeNumeros <= 0 || inicioIntervalo < 0 || fimIntervalo <= 0 || inicioIntervalo >= fimIntervalo || isNaN(quantidadeDeNumeros) || isNaN(inicioIntervalo) || isNaN(fimIntervalo)) {
        alert("Por favor, insira valores válidos.");
        return;
    }

     while (quantidadeDeNumeros > 0) {
       let numeroaleatorio = (parseInt(Math.random() * fimIntervalo + 1));
        if (numeroaleatorio < inicioIntervalo) {
            continue;
         }
        if (numerosSorteados.includes(numeroaleatorio)) {
                continue;
            }
       numerosSorteados.push(numeroaleatorio);
         quantidadeDeNumeros--;
    }
    btnReiniciar.classList.replace ("container__botao-desabilitado", "container__botao");
    textoResultadoPlural = numerosSorteados.length > 1 ? "Números sorteados: " : "Número sorteado: ";
    textoResultado.innerHTML = `<label class="texto__paragrafo">${textoResultadoPlural}  ${numerosSorteados.join(", ")}</label>`;
}

function reiniciar () {
    numerosSorteados = [];
    btnReiniciar.classList.replace ("container__botao", "container__botao-desabilitado");
    containerQuantidadeDeNumeros.value = "";
    containerInicioIntervalo.value = "";
    containerFimIntervalo.value = "";
    textoResultado.innerHTML = `<label class="texto__paragrafo"> </label>`;
}






