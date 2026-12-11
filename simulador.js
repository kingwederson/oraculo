var ncomp = equipe.length-1
var fatorcasa = 1.05
// Usa os mesmos índices de tabelaRR; cada confronto armazena [média casa, média fora].
var mediasRR = equipe.map((mandante, l) => equipe.map((visitante, m) => {
    if (l === 0) return visitante[0]
    if (m === 0) return mandante[0]
    if (l === m) return 'nn'

    const fatorAtaque = e((equipe[l][2].rat-equipe[m][2].rat)/400)
    const fatorDefesa = e((equipe[m][2].rat/equipe[l][2].rat)/400)
    const mediaCasa = fatorAtaque*(equipe[l][2].a+equipe[m][2].d)/2
    const mediaFora = fatorDefesa*(equipe[m][2].a+equipe[l][2].d)/2

    return [mediaCasa*fatorcasa, mediaFora/fatorcasa]
}))

function simular(){
    for(let l=1; l<ncomp+1;l++){
        for(let m=1; m<ncomp+1;m++){
            if(l!=m && (tabelaRR[l][m][0] == null && tabelaRR[l][m][1] == null && tabelaRR[l][m] != 'nn')){
                tabelaRR[l][m][0] = golmarcado(mediasRR[l][m][0])
                tabelaRR[l][m][1] = golmarcado(mediasRR[l][m][1])
            }
        }
    }
}

function partida(mandante,visitante){
    return `${equipe[mandante][0]} ${golmarcado(mediasRR[mandante][visitante][0])}-${golmarcado(mediasRR[mandante][visitante][1])} ${equipe[visitante][0]}`
}

var jpr //Jogos por rodada
var jogosnarodadaNeutro = []
if(ncomp%2 == 1){
    jpr = parseInt(ncomp/2+0.5);
}else{
    jpr = ncomp/2;
}
console.log(jogosnarodadaNeutro)
var fatia = ncomp-1

console.log(competidores())
function rodada(numr){
    console.log(`rodada ${numr}`)
    let esquerda
    let direita
    document.querySelector("#ligacalendario").innerHTML = ``;
    document.querySelector("#numr").innerHTML = `${numr}`;
    for(let i = 0; i<jpr;i++){
    const calendario = document.querySelector("#ligacalendario");
    const linhadecalendario = document.createElement("tr");
        jogosnarodadaNeutro.push(['mandante','placar','visitante'])
        if(i==0){
            esquerda = ((i+numr)%fatia) == 0 ? fatia : ((i+numr)%fatia)
            direita = ncomp
        }else{
            esquerda = ((i+numr)%fatia) == 0 ? fatia : ((i+numr)%fatia)
            direita = ((fatia-i+numr)%fatia) == 0 ? fatia : ((fatia-i+numr)%fatia)
        }
        if(numr%2 == 1){
            jogosnarodadaNeutro[i][0] = equipe[esquerda][0];
            jogosnarodadaNeutro[i][1] = `${tabelaRR[esquerda][direita][0]}-${tabelaRR[esquerda][direita][1]}`;
            jogosnarodadaNeutro[i][2] = equipe[direita][0];
            console.log(`tabelaRR[${esquerda}][${direita}] = [${tabelaRR[esquerda][direita][0]},${tabelaRR[esquerda][direita][1]}]`);
            linhadecalendario.innerHTML =  `
                <td class="escudo"><img class="crest" src="${equipe[esquerda][1]}"></td>
                <td class="timenomedir">${equipe[esquerda][0]}</td>
                <td class="placar">${tabelaRR[esquerda][direita][0] == null ? 'v' : tabelaRR[esquerda][direita][0]}${tabelaRR[esquerda][direita][1] == undefined ? 's' : '-'+tabelaRR[esquerda][direita][1]}</td>
                <td class="timenome">${equipe[direita][0]}</td>
                <td class="escudo"><img class="crest" src="${equipe[direita][1]}"></td>
            `
            calendario.appendChild(linhadecalendario);
        }else{
            jogosnarodadaNeutro[i][0] = equipe[direita][0];
            jogosnarodadaNeutro[i][1] = `${tabelaRR[direita][esquerda][0]}-${tabelaRR[direita][esquerda][1]}`;
            jogosnarodadaNeutro[i][2] = equipe[esquerda][0];
            console.log(`tabelaRR[${esquerda}][${direita}] = [${tabelaRR[direita][esquerda][0]},${tabelaRR[direita][esquerda][1]}]`);
            linhadecalendario.innerHTML =  `
                <td class="escudo"><img class="crest" src="${equipe[direita][1]}"></td>
                <td class="timenomedir">${equipe[direita][0]}</td>
                <td class="placar">${tabelaRR[direita][esquerda][0] == null?'v':tabelaRR[direita][esquerda][0]}${tabelaRR[direita][esquerda][1] == undefined ? 's' :'-'+tabelaRR[direita][esquerda][1]}</td>
                <td class="timenome">${equipe[esquerda][0]}</td>
                <td class="escudo"><img class="crest" src="${equipe[esquerda][1]}"></td>
            `
            calendario.appendChild(linhadecalendario);
        }
    }
}