const { createElement } = require("react")

function escalarJogador() { 
    const jogadorSection = document.getElementById('jogador-escala') 
    const h3 = document.createElement('h3') 
    h3.innerText = "Dados do Jogador" 
    
    const p = document.createElement('p') 
    p.innerText = `Posição: ${document.getElementById('posicao-jogador').value}, Nome: ${document.getElementById('nome-jogador').value}, Número: ${document.getElementById('numero-jogador').value}`

    jogadorSection.appendChild(h3)
    jogadorSection.appendChild(p)
}

function removerJogador() {
    const jogadorSection = document.getElementById('jogador-escala')
    
    const camisaNumero = prompt("Digite o número da camisa do jogador que deseja remover:");
    jogadorSection.removeChild(camisaNumero[camisaNumero.length - 1]);
}

