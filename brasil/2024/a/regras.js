function compara(alfa, omega){
    if (!alfa) return omega ? -1 : 0
    if (!omega) return 1

    var omegacasa = Number.isFinite(tabelaRR[omega.indice]?.[alfa.indice]?.[0]) ? tabelaRR[omega.indice][alfa.indice][0] : 0;
    var omegafora = Number.isFinite(tabelaRR[alfa.indice]?.[omega.indice]?.[1]) ? tabelaRR[alfa.indice][omega.indice][1] : 0;
    var alfacasa = Number.isFinite(tabelaRR[alfa.indice]?.[omega.indice]?.[0]) ? tabelaRR[alfa.indice][omega.indice][0] : 0;
    var alfafora = Number.isFinite(tabelaRR[omega.indice]?.[alfa.indice]?.[1]) ? tabelaRR[omega.indice][alfa.indice][1] : 0;
    var confrontodireto = omegacasa + omegafora - alfacasa - alfafora;
    if(omega.geral.pontos==alfa.geral.pontos){
        if(omega.geral.vitorias==alfa.geral.vitorias){
            if(omega.geral.saldo==alfa.geral.saldo){
                if(omega.geral.golspro==alfa.geral.golspro){
                    if(confrontodireto == 0){
                        return alfa.clubeid.nome.localeCompare(omega.clubeid.nome, 'pt')
                    }else{
                        //console.log('Desempate no confronto direto:')
                        return confrontodireto
                    }
                }else{
                    return omega.geral.golspro-alfa.geral.golspro
                }
            }else{
                return omega.geral.saldo-alfa.geral.saldo
            }
        }else{
            return omega.geral.vitorias-alfa.geral.vitorias
        }
    }else{
        return omega.geral.pontos-alfa.geral.pontos
    }
}