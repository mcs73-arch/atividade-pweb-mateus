function jogar() {
  const LIMITE_MIN = 1;
  const LIMITE_MAX = 50;
  const numeroSorteado = Math.floor(Math.random() * LIMITE_MAX) + LIMITE_MIN;

  let rodada = 1;
  let acertou = false;

  while (!acertou) {
    const entrada = prompt("Rodada " + rodada + "\nQual é o número? (entre " + LIMITE_MIN + " e " + LIMITE_MAX + ")");

    if (entrada === null) {
      alert("Ok, saindo do jogo.");
      return;
    }

    const chute = Number(entrada);

    if (chute === 0 && entrada.trim() === "") {
      alert("Digite algum número.");
      continue;
    }

    if (isNaN(chute)) {
      alert("Isso não é um número válido.");
      continue;
    }

    if (chute === numeroSorteado) {
      acertou = true;
      alert("Acertou! O número era " + numeroSorteado + ". Rodadas jogadas: " + rodada);
    } else if (chute < numeroSorteado) {
      alert("O número é maior que " + chute + ".");
    } else {
      alert("O número é menor que " + chute + ".");
    }

    rodada = rodada + 1;
  }
}

jogar();
