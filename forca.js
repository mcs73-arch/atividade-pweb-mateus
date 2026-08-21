function jogar() {
  const palavras = [
    "abacaxi", "bicicleta", "girassol", "montanha", "chocolate",
    "elefante", "guitarra", "hospital", "janela", "lampada",
    "morango", "novela", "oceano", "presente", "quintal"
  ];

  const palavraDaVez = palavras[Math.floor(Math.random() * palavras.length)];
  const letras = palavraDaVez.split("");

  const oculto = letras.map(() => "_");

  let vidas = 6;
  let acabou = false;

  while (vidas > 0 && !acabou) {
    const entrada = prompt("Vidas: " + vidas + "\n" + oculto.join(" "));

    if (entrada === null) {
      alert("Você desistiu. A palavra era: " + palavraDaVez);
      return;
    }

    const letraEscolhida = entrada.toLowerCase().charAt(0);
    let acertouLetra = false;

    for (let i = 0; i < letras.length; i++) {
      if (letras[i] === letraEscolhida) {
        oculto[i] = letraEscolhida;
        acertouLetra = true;
      }
    }

    if (!acertouLetra) {
      vidas--;
    }

    acabou = !oculto.includes("_");
  }

  if (acabou) {
    alert("Parabéns, você descobriu: " + palavraDaVez);
  } else {
    alert("Suas vidas acabaram. A palavra era: " + palavraDaVez);
  }
}

jogar();
