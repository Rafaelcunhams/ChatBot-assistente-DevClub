let imagem = document.querySelector(".imagem-copo");
let fundo = document.querySelector(".circulo");

function trocaImagem(endereco) {
    imagem.src = endereco;
}

function trocaAcor(cor) {
    fundo.style.background = cor;
}