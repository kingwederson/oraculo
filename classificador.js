//tabelaRR[12][13] = [,]

var listagem0 = [null]

// Preenchendo o array com base na lógica
for (let i = 1; i < equipe.length; i++) {
    listagem0.push({
        clubeid: {
            posicao: i,
            escudo: equipe[i][1],
            nome: equipe[i][0]
        },
        geral: {
            pontos: 0,
            saldo: 0,
            golspro: 0,
            golscontra: 0,
            vitorias: 0,
            empates: 0,
            derrotas: 0,
            jogos: 0
        },
        casa: {
            pontos: 0,
            saldo: 0,
            golspro: 0,
            golscontra: 0,
            vitorias: 0,
            empates: 0,
            derrotas: 0,
            jogos: 0
        },
        fora: {
            pontos: 0,
            saldo: 0,
            golspro: 0,
            golscontra: 0,
            vitorias: 0,
            empates: 0,
            derrotas: 0,
            jogos: 0
        },
        indice: i
    });
}

function lerlistagem(){
    for (let i = 1; i < equipe.length; i++) {
        for (let j = 1; j < equipe.length; j++) {
            const resultado = tabelaRR[i][j]
            if (j === i || !Array.isArray(resultado) ||
                !Number.isFinite(resultado[0]) || !Number.isFinite(resultado[1])) {
                continue
            }

            listagem[i].geral.golspro += resultado[0]
            listagem[i].geral.golscontra += resultado[1]
            listagem[i].geral.saldo += resultado[0] - resultado[1]
            listagem[i].geral.jogos++

            listagem[i].casa.golspro += resultado[0]
            listagem[i].casa.golscontra += resultado[1]
            listagem[i].casa.saldo = listagem[i].casa.golspro - listagem[i].casa.golscontra
            listagem[i].casa.jogos++

            listagem[j].geral.golspro += resultado[1]
            listagem[j].geral.golscontra += resultado[0]
            listagem[j].geral.saldo += resultado[1] - resultado[0]
            listagem[j].geral.jogos++

            listagem[j].fora.golspro += resultado[1]
            listagem[j].fora.golscontra += resultado[0]
            listagem[j].fora.saldo = listagem[j].fora.golspro - listagem[j].fora.golscontra
            listagem[j].fora.jogos++

            if (resultado[0] > resultado[1]) {
                listagem[i].geral.vitorias++
                listagem[j].geral.derrotas++
                listagem[i].geral.pontos += 3

                listagem[i].casa.vitorias++
                listagem[j].fora.derrotas++
                listagem[i].casa.pontos += 3
            } else if (resultado[0] < resultado[1]) {
                listagem[j].geral.vitorias++
                listagem[i].geral.derrotas++
                listagem[j].geral.pontos += 3

                listagem[j].fora.vitorias++
                listagem[i].casa.derrotas++
                listagem[j].fora.pontos += 3
            } else {
                listagem[i].geral.empates++
                listagem[j].geral.empates++
                listagem[i].geral.pontos++
                listagem[j].geral.pontos++

                listagem[i].casa.empates++
                listagem[j].fora.empates++
                listagem[i].casa.pontos++
                listagem[j].fora.pontos++
            }
        }
    }
}
function arrumaposicao(){
    for(let h=1;h<equipe.length;h++){
        listagem[h].clubeid.posicao = h
    }
}
function alfabetica(alfa, omega){
    if (!alfa) return omega ? -1 : 0
    if (!omega) return 1
    return alfa.clubeid.nome.localeCompare(omega.clubeid.nome, 'pt')
}
function inserirdados(){
    for(let k=1;k<equipe.length;k++){
        document.getElementsByClassName('pos')[k].innerText = listagem[k].clubeid.posicao
        document.getElementsByClassName('crest')[k].src = `${listagem[k].clubeid.escudo}`
        document.getElementsByClassName('timenome')[k].innerHTML = listagem[k].clubeid.nome
        document.getElementsByClassName('pts')[k].innerText = listagem[k].geral.pontos
        document.getElementsByClassName('vit')[k].innerText = listagem[k].geral.vitorias
        document.getElementsByClassName('emp')[k].innerText = listagem[k].geral.empates
        document.getElementsByClassName('der')[k].innerText = listagem[k].geral.derrotas
        document.getElementsByClassName('golb')[k].innerText = listagem[k].geral.saldo > 0 ? '+'+listagem[k].geral.saldo : listagem[k].geral.saldo
        document.getElementsByClassName('golp')[k].innerText = listagem[k].geral.golspro
        document.getElementsByClassName('golc')[k].innerText = listagem[k].geral.golscontra
        document.getElementsByClassName('jogos')[k].innerText = listagem[k].geral.jogos
        document.getElementsByClassName('pts_mandante')[k].innerText = listagem[k].casa.pontos
        document.getElementsByClassName('vit_mandante')[k].innerText = listagem[k].casa.vitorias
        document.getElementsByClassName('emp_mandante')[k].innerText = listagem[k].casa.empates
        document.getElementsByClassName('der_mandante')[k].innerText = listagem[k].casa.derrotas
        document.getElementsByClassName('golb_mandante')[k].innerText = listagem[k].casa.saldo > 0 ? '+'+listagem[k].casa.saldo : listagem[k].casa.saldo
        document.getElementsByClassName('golp_mandante')[k].innerText = listagem[k].casa.golspro
        document.getElementsByClassName('golc_mandante')[k].innerText = listagem[k].casa.golscontra
        document.getElementsByClassName('jogos_mandante')[k].innerText = listagem[k].casa.jogos
        document.getElementsByClassName('pts_visitante')[k].innerText = listagem[k].fora.pontos
        document.getElementsByClassName('vit_visitante')[k].innerText = listagem[k].fora.vitorias
        document.getElementsByClassName('emp_visitante')[k].innerText = listagem[k].fora.empates
        document.getElementsByClassName('der_visitante')[k].innerText = listagem[k].fora.derrotas
        document.getElementsByClassName('golb_visitante')[k].innerText = listagem[k].fora.saldo > 0 ? '+'+listagem[k].fora.saldo : listagem[k].fora.saldo
        document.getElementsByClassName('golp_visitante')[k].innerText = listagem[k].fora.golspro
        document.getElementsByClassName('golc_visitante')[k].innerText = listagem[k].fora.golscontra
        document.getElementsByClassName('jogos_visitante')[k].innerText = listagem[k].fora.jogos
    }
}

function confronto(casa,fora){
    return console.log( `${tabelaRR[casa][0]} ${tabelaRR[casa][fora][0]}-${tabelaRR[casa][fora][1]} ${tabelaRR[fora][0]} | ${tabelaRR[fora][0]} ${tabelaRR[fora][casa][0]}-${tabelaRR[fora][casa][1]} ${tabelaRR[casa][0]}` )
}
function confrontoturno(casa,fora){
    return console.log( `${tabelaRR[casa][0]} ${tabelaRR[casa][fora][0]}-${tabelaRR[casa][fora][1]} ${tabelaRR[fora][0]}` )
}

function competidores(){
    for (let esse = 1; esse != equipe.length; esse++) {
        console.log(`${esse}. ${equipe[esse][0]}`);
    }
}