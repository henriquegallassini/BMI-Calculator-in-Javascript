🧮 Calculadora de IMC
Uma calculadora de Índice de Massa Corporal (IMC) feita com HTML, CSS e JavaScript puro (vanilla JS), sem frameworks ou bibliotecas externas. O usuário informa peso e altura, e a aplicação calcula o IMC e classifica o resultado de acordo com a tabela oficial de referência.

📷 Demonstração
(Adicione aqui um print ou GIF da calculadora funcionando — fica ótimo pro portfólio!)

✨ Funcionalidades
Cálculo do IMC a partir do peso (kg) e altura (m) informados pelo usuário
Classificação automática do resultado (Abaixo do peso, Peso normal, Sobrepeso, Obesidade Grau I/II/III)
Validação básica dos campos (impede o cálculo com peso ou altura inválidos/vazios)
Feedback visual diferente para resultado válido (verde) e erro (vermelho)
Tabela de referência do IMC sempre visível na página
Interface responsiva e simples, sem recarregar a página ao enviar o formulário
🛠️ Tecnologias utilizadas
HTML5 — estrutura da página e do formulário
CSS3 — estilização, variáveis de cor (:root), responsividade básica e efeitos de hover/focus
JavaScript (Vanilla JS) — captura de eventos, manipulação do DOM e lógica de cálculo
⚙️ Como funciona
O usuário preenche os campos Peso e Altura e clica em "Enter" (submit do formulário).
O JavaScript intercepta o evento submit com event.preventDefault(), evitando o recarregamento da página.
Os valores dos inputs são capturados e convertidos de string para Number.
É feita uma validação simples: se peso ou altura forem inválidos (vazios, 0 ou NaN), uma mensagem de erro é exibida.
Caso os valores sejam válidos, o IMC é calculado pela fórmula:
   IMC = peso / (altura²)
O resultado é classificado de acordo com a tabela abaixo e exibido dinamicamente na tela, criando um elemento <p> via JavaScript.
📊 Tabela de classificação do IMC
IMC	Classificação
Menor que 18,5	Abaixo do peso
18,5 – 24,9	Peso normal
25,0 – 29,9	Sobrepeso
30,0 – 34,9	Obesidade Grau I
35,0 – 39,9	Obesidade Grau II
40,0 ou mais	Obesidade Grau III (Mórbida)
📂 Estrutura do projeto
calculadora-imc/
├── index.html          # Estrutura da página e formulário
├── css/
│   └── style.css        # Estilização da calculadora
├── js/
│   └── script.js         # Lógica de cálculo e manipulação do DOM
└── README.md
🚀 Como executar o projeto
Não é necessário nenhum servidor ou instalação — é só HTML, CSS e JS puro:

Clone o repositório:
bash
   git clone https://github.com/seu-usuario/calculadora-imc.git
Entre na pasta do projeto:
bash
   cd calculadora-imc
Abra o arquivo index.html diretamente no navegador (ou use a extensão Live Server do VSCode).
🧠 O que eu aprendi/pratiquei com esse projeto
Manipulação do DOM (querySelector, createElement, appendChild)
Captura e tratamento de eventos (addEventListener, preventDefault)
Conversão e validação de tipos em JavaScript
Lógica condicional para classificação de faixas de valores
Organização de CSS com variáveis (:root) e boas práticas de estilização de formulários
👤 Autor
Desenvolvido por Henrique como parte dos estudos de lógica de programação e desenvolvimento front-end.

GitHub: seu-usuario
⭐ Se esse projeto te ajudou de alguma forma, deixe uma estrela no repositório!