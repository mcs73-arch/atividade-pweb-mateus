const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nomeTime");
const status = document.getElementById("status");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  const nome = campoNome.value.trim();

  if (!nome) {
    status.textContent = "Digite o nome de um time.";
    return;
  }

  buscarTime(nome);
});

async function buscarTime(nome) {
  status.textContent = "Buscando...";
  resultado.innerHTML = "";

  const url = "https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=" + encodeURIComponent(nome);

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (!dados.teams) {
      status.textContent = "Time não encontrado.";
      return;
    }

    const time = dados.teams[0];
    status.textContent = "";
    mostrarTime(time);

  } catch (erro) {
    console.error("Erro ao buscar dados:", erro);
    status.textContent = "Ocorreu um erro na busca.";
  }
}

function mostrarTime(time) {
  const capacidade = time.intStadiumCapacity || "não informada";
  const fundacao = time.intFormedYear || "não informado";

  resultado.innerHTML = `
    <div class="card">
      <img src="${time.strTeamBadge}" alt="Escudo do ${time.strTeam}">
      <div>
        <h2>${time.strTeam}</h2>
        <p><strong>Estádio:</strong> ${time.strStadium}</p>
        <p><strong>Capacidade:</strong> ${capacidade}</p>
        <p><strong>Cidade:</strong> ${time.strLocation}</p>
        <p><strong>Fundado em:</strong> ${fundacao}</p>
      </div>
    </div>
  `;
}
