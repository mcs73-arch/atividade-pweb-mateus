function jogar() {
  const opcoes = ["pedra", "papel", "tesoura"];

  const entrada = prompt("Pedra, papel ou tesoura?");
  const jogadorEscolheu = (entrada || "").trim().toLowerCase();

  if (!opcoes.includes(jogadorEscolheu)) {
    alert("Opção inválida. Escolha pedra, papel ou tesoura.");
    return;
  }

  const sorteio = Math.floor(Math.random() * opcoes.length);
  const pcEscolheu = opcoes[sorteio];

  let resultado;

  if (jogadorEscolheu === pcEscolheu) {
    resultado = "Empatou!";
  } else if (
    (jogadorEscolheu === "pedra" && pcEscolheu === "tesoura") ||
    (jogadorEscolheu === "tesoura" && pcEscolheu === "papel") ||
    (jogadorEscolheu === "papel" && pcEscolheu === "pedra")
  ) {
    resultado = "Você ganhou!";
  } else {
    resultado = "Você perdeu!";
  }

  alert("Você: " + jogadorEscolheu + "\nComputador: " + pcEscolheu + "\n" + resultado);
}

jogar();
