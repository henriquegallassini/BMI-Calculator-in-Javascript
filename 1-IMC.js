//1# Capturar o evento de submit

const form = document.querySelector('.form');

form.addEventListener('submit', function (event) { // Captura o os dados após o usuario clicar em enter
    event.preventDefault(); //essencial pra evitar o reload da página 
    
    //#2 Pegando os valores dos inputs
    const inputPeso = event.target.querySelector('#peso_teste'); //Pega o valor do peso pelo id
    const inputAltura = event.target.querySelector('#altura_teste'); //Pega o valor da altura pelo id

    const peso = Number(inputPeso.value); // o .value sempre retorna string então o Number converte para número
    const altura = Number(inputAltura.value);

    console.log(peso, altura);

    //#3 Validação Básica
    if (!peso) {
        setResultado('Peso Inválido', false);
        return;
    } 

    if (!altura) {
        setResultado('Altura Inválida', false);
        return;
    }

    const imc = getImc(peso, altura);
    const NumImc = getNumImc(imc);

    const msg = `Seu IMC é ${imc} (${NumImc}).`;
    setResultado(msg, true);
});

//#4 Calculando o IMC
function getImc(peso, altura) {
    const imc = peso / Math.pow(altura, 2);
    return imc.toFixed(2); // retorna o resultado com 2 casas após a vírgula
}

//#5 Classificando o resultado
function getNumImc(imc) {
    const Value_peso = ['Abaixo do peso', 'Peso normal', 'Sobrepeso',
        'Obesidade Grau I', 'Obesidade Grau II', 'Obesidade Grau III (Mórbida)'];

    if (imc >= 39.9) return Value_peso[5];
    if (imc >= 34.9) return Value_peso[4];
    if (imc >= 29.9) return Value_peso[3];
    if (imc >= 24.9) return Value_peso[2];
    if (imc >= 18.5) return Value_peso[1];
    if (imc < 18.5) return Value_peso[0];
}

//# 6 Montando e Exibindo o resultado
function criaP() { // Cria o p
    const p = document.createElement('p');
    return p;
}

function setResultado(msg, isValid) {
    const resultado = document.querySelector('.result');
    resultado.innerHTML = '';
    
    const p = criaP();

    if (isValid) {
        p.classList.add('paragrafo-resultado');
    } else {
        p.classList.add('bad-error');
    }

    p.innerHTML = msg;
    resultado.appendChild(p);
}