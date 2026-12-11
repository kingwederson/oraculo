
const tabelaRR = JSON.parse(JSON.stringify(tabelaRRinicial))
const cabecalho = document.querySelector('#tabela-confrontos thead')
const corpo = document.querySelector('#tabela-confrontos tbody')
const linhaCabecalho = document.createElement('tr')
const tituloMandante = document.createElement('th')

document.getElementById('titulo-liga').textContent = equipe[0][0]
tituloMandante.scope = 'col'
tituloMandante.textContent = 'Mandante / Visitante'
linhaCabecalho.appendChild(tituloMandante)

for (let visitante = 1; visitante < equipe.length; visitante++) {
    const celula = document.createElement('th')
    const escudo = document.createElement('img')

    celula.scope = 'col'
    celula.title = equipe[visitante][0]
    escudo.src = equipe[visitante][1]
    escudo.alt = `Escudo de ${equipe[visitante][0]}`
    celula.appendChild(escudo)
    linhaCabecalho.appendChild(celula)
}
cabecalho.appendChild(linhaCabecalho)

for (let mandante = 1; mandante < equipe.length; mandante++) {
    const linha = document.createElement('tr')
    const nomeMandante = document.createElement('th')

    nomeMandante.scope = 'row'
    nomeMandante.textContent = equipe[mandante][0]
    linha.appendChild(nomeMandante)

    for (let visitante = 1; visitante < equipe.length; visitante++) {
        const celula = document.createElement('td')
        const resultado = tabelaRR[mandante][visitante]

        if (mandante === visitante) {
            celula.classList.add('mesma-equipe')
            celula.textContent = '-'
        } else if (Array.isArray(resultado) &&
            Number.isFinite(resultado[0]) && Number.isFinite(resultado[1])) {
            celula.textContent = `${resultado[0]}-${resultado[1]}`
            if (resultado[0] > resultado[1]) {
                celula.classList.add('mandante-vence')
            } else if (resultado[0] < resultado[1]) {
                celula.classList.add('visitante-vence')
            } else {
                celula.classList.add('empate')
            }
        } else {
            celula.classList.add('sem-placar')
            celula.textContent = '-'
        }

        linha.appendChild(celula)
    }
    corpo.appendChild(linha)
}

const tabela = document.querySelector('#tabela-confrontos')
let celulaDestacada = null

function limparDestaques() {
    for (const celula of tabela.querySelectorAll('.destaque-linha, .destaque-coluna, .destaque-intersecao')) {
        celula.classList.remove('destaque-linha', 'destaque-coluna', 'destaque-intersecao')
    }
    celulaDestacada = null
}

tabela.addEventListener('pointerover', event => {
    const celula = event.target.closest('th, td')
    if (!celula || celulaDestacada === celula) return

    limparDestaques()
    for (const celulaDaLinha of celula.parentElement.cells) {
        celulaDaLinha.classList.add('destaque-linha')
    }
    for (const linha of tabela.rows) {
        linha.cells[celula.cellIndex]?.classList.add('destaque-coluna')
    }
    celula.classList.add('destaque-intersecao')
    celulaDestacada = celula
})

tabela.addEventListener('pointerleave', limparDestaques)