// ======== CARTAS DO JOGO ========
const cartas = [
    "🐶",
    "🐱",
    "🦊",
    "🐸",
    "🐼",
    "🐵"
];

// DUPLICA AS CARTAS PARA FORMAR OS PARES
// let -> cria uma variável.
let cartasJogo = [...cartas, ...cartas];

// EMBARALHA AS CARTAS
// Math.random() -> gera um número aleatório, podendo ser entre 0 e 1, sendo que o 0 pode aparecer, já o 1 nunca.
cartasJogo.sort(() => Math.random() - 0.5);

// SELECIONA O TABULEIRO
// document.getElementById -> é uma função do JS que serve para encontrar um elemento do HTML pelo seu id.
const tabuleiro = document.getElementById("tabuleiro");
const tentatiasTexto = document.getElementById("tentativas");
const tempoTexto = document.getElementById("tempo");
const botaoReiniciar = document.getElementById("reiniciar");
const vitoria = document.getElementById("vitoria");
const resultaadoFinal = document.getElementById("resultadoFinal");

// AS VARIÁVEIS DO JOGO
let primeiraCarta = null;
let segundaCarta = null;
let bloqueado = false;

let tentativas = 0;
let pares = 0;

let segundos = 0;
let cronometro;

function embaralhar() {

    cartasJogo.sort(() => Math.random() - 0.5);

}

// CRIA AS CARTAS NA TELA
// essa function serve pra criar todas as cartas do jogo. Mas só executa quando ela for chamada "criarTabuleiro()".
function criarTabuleiro() {

    tabuleiro.innerHTML = "";

    // forEach -> método que percorre todos os elementosde um vetor. 
    // Ele pega um vetor por vez e executa o código dentro das chaves. Por exemplo na primeira volta: emoji = 🐶 e indice = 0, já na segunda volta: emoji = 🐱 e indice = 1 e assim em diante.
    // Ou seja o emoji guarda o valor da carta e o indice guarda a posição da carta.
    // => é chamado de Arrow Function(função da seta.)
    cartasJogo.forEach((emoji,indice) => {

        // createElement() -> cria um elemeto HTML.
        const carta = document.createElement("div");

        // adiciona a classe CSS carta ao elemento.
        carta.classList.add("carta");

        // guardao emoji  carta (🐶, 🐱, etc) em um atributo dadta-valor.
        carta.dataset.valor = emoji;
        // guarda a posição da carta no vetor em um atributo data-indice.
        carta.dataset.indice = indice;

        // CARTA COMEÇA ESCONDIDA
        carta.textContent = "❓";

        // EVENTO DE CLIQUE
        carta.addEventListener("click", virarCarta);

        tabuleiro.appendChild(carta);
    });
}

// FUNÇÃO QUANDO CLICA EM UMA CARTA -> VIRAR CARTA
function virarCarta() {
    // se o jogo estiver bloqueado ignora o clique.
    if (bloqueado)return;

    if(this===primeiraCarta) return;

    // se a cata foi encontrada não faz nada.
    if (this.classList.contains("encontrada")) return;

    this.textContent=this.dataset.valor;

    // mostra o emjo da carta
    this.classList.add("virada");

    // se ainda não existe uma primeira carta, guarda a carta clicada.
    if (!primeiraCarta) {

        primeiraCarta = this;
        // espera o jogador escolher a segunda carta.
        return;
    }

    // guarda a segunda carta.
    segundaCarta = this;

    tentativas++;

    tentatiasTexto.textContent=tentativas;

    // verifica e as duas cartas formam um par.
    verificarPar();

}

// COMPARA AS DUAS CARTAS ESCOLHIDAS
function verificarPar() {

    // impede que novos cliques sejam feitos durante a comparação.
    bloqueado = true;

    // compara os emojis das duas cartas.
    if(primeiraCarta.dataset.valor===segundaCarta.dataset.valor){

        // ele marcas as cartas como encontradas.
        primeiraCarta.classList.add("encontrada");
        segundaCarta.classList.add("encontrada");

        pares++;

        // limpa as variáveis para a próxima jogada.
        reiniciarJogada();

        if(pares===6) {
            clearInterval(cronometro);

            vitoria.classList.remove("oculto");

            resultaadoFinal.textContent=
            `Tempo: ${tempoTexto.textContent} | Tentativas: ${tentativas}`;
        }

    } else {

        // espera 1 segundo antes de esconder de novo as artas.
        setTimeout(() => {

            // esconde os emojis.
            primeiraCarta.textContent = "❓";
            segundaCarta.textContent = "❓";

            // remove a classe "virada".
            primeiraCarta.classList.remove("virada");
            segundaCarta.classList.remove("virada");

            // libera uma jogada nova.
            reiniciarJogada();
        
        //aqui que é determinado 1 segundo (1000 milissegundos = 1 segundo).
        }, 1000);
    }
}

// PREPARA O JOGO PARA UMA NOVA TENTATIVA
function reiniciarJogada() {

    // remove a referência da primeira carta.
    primeiraCarta = null;

    // remove a referência da segunda carta.
    segundaCarta = null;

    // permite que o jogador perte novamente.
    bloqueado = false;
}

//CRONÔMETRO
function iniciarCronometro(){

    clearInterval(cronometro);

    segundos=0;

    tempoTexto.textContent="00:00";

    cronometro=setInterval(()=> {

        segundos++;

        let min=Math.floor(segundos/60);

        let seg=segundos%60;

        tempoTexto.textContent=
        `${String(min).padStart(2,"0")}:${String(seg).padStart(2,"0")}`;

    },1000);
}

// REINICIAR JOGO
function reiniciarJogo(){

    cartasJogo=[...cartas,...cartas];

    embaralhar();

    tentativas=0;
    pares=0;

    tentatiasTexto.textContent=0;

    vitoria.classList.add("oculto");

    primeiraCarta = null;
    segundaCarta = null;
    bloqueado = false;
    
    criarTabuleiro();

    iniciarCronometro();

}

botaoReiniciar.addEventListener("click",reiniciarJogo);

reiniciarJogo();