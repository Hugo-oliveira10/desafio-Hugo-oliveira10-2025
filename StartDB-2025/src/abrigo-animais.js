class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    this.brinquedosValidos = new Set([
      "RATO",
      "BOLA",
      "LASER",
      "CAIXA",
      "NOVELO",
      "SKATE",
    ]);
  }

  //aqui eu faço a verificação da lista
  contemSubsequencia(lista, alvo) {
    let i = 0;
    for (let item of lista) {
      if (item === alvo[i]) i++;
      if (i === alvo.length) return true;
    }
    return i === alvo.length;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // converto as entradas em array
    const p1 = brinquedosPessoa1.split(",").map((s) => s.trim());
    const p2 = brinquedosPessoa2.split(",").map((s) => s.trim());
    const ordem = ordemAnimais.split(",").map((s) => s.trim());

    // brinquedos repetidos ou desgastado
    const todosBrinquedos = [...p1, ...p2];
    const setBrinq = new Set(todosBrinquedos);
    if (setBrinq.size !== todosBrinquedos.length) {
      return { erro: "Brinquedo inválido" };
    }
    for (let b of todosBrinquedos) {
      if (!this.brinquedosValidos.has(b)) {
        return { erro: "Brinquedo inválido" };
      }
    }

    // animais repetidos caso possua
    const setAnimais = new Set(ordem);
    if (setAnimais.size !== ordem.length) {
      return { erro: "Animal inválido" };
    }
    for (let a of ordem) {
      if (!this.animais[a]) {
        return { erro: "Animal inválido" };
      }
    }

    // contador de adoção
    let adotadosP1 = 0;
    let adotadosP2 = 0;
    let resultados = [];

    for (let animal of ordem) {
      const dados = this.animais[animal];
      let destino = "abrigo";

      if (animal === "Loco") {
        // Loco so sai se existir outro animal
        if (adotadosP1 > 0 || adotadosP2 > 0) {
          // ordem aleatória dos brinquedos
          if (adotadosP1 <= adotadosP2 && adotadosP1 < 3) {
            destino = "pessoa 1";
            adotadosP1++;
          } else if (adotadosP2 < 3) {
            destino = "pessoa 2";
            adotadosP2++;
          }
        }
      } else {
        //avalia subsequencia 
        const p1ok = this.contemSubsequencia(p1, dados.brinquedos);
        const p2ok = this.contemSubsequencia(p2, dados.brinquedos);

        if (p1ok && !p2ok && adotadosP1 < 3) {
          destino = "pessoa 1";
          adotadosP1++;
        } else if (p2ok && !p1ok && adotadosP2 < 3) {
          destino = "pessoa 2";
          adotadosP2++;
        } else if (p1ok && p2ok) {
          // se os dois derem verdadeiro enviar para o abrigo
          destino = "abrigo";
        }
      }

      resultados.push(`${animal} - ${destino}`);
    }

    return {
      lista: resultados.sort((a, b) => a.localeCompare(b)),
    };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
