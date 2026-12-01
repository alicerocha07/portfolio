// =========================================================
// Portfólio de Maria Alice Rocha de Alcantara — recursos em JavaScript
// 1. Tema claro/escuro (o navegador lembra a escolha)
// 2. Menu para celular
// 3. Filtro de projetos por área (página Projetos)
// 4. Simulador de PWM do projeto com Arduino (página Projetos)
// 5. Busca e filtro dos links de estudo (página Estudos)
// 6. Ano atual no rodapé
// =========================================================

// Salva a preferência sem quebrar a página se o navegador bloquear o armazenamento.
function salvarPreferencia(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch (erro) {
    // Sem armazenamento disponível: a escolha vale só para esta visita.
  }
}

// ---------- 1. Tema claro/escuro ----------
const botaoTema = document.querySelector(".theme-toggle");

function atualizarBotaoTema() {
  const escuro = document.documentElement.dataset.theme === "dark";
  botaoTema.setAttribute("aria-pressed", String(escuro));
}

if (botaoTema) {
  atualizarBotaoTema();
  botaoTema.addEventListener("click", () => {
    const novoTema = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = novoTema;
    salvarPreferencia("tema", novoTema);
    atualizarBotaoTema();
  });
}

// ---------- 2. Menu para celular ----------
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu-principal");

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(aberto));
  });
}

// ---------- 3. Filtro de projetos por área ----------
const botoesArea = document.querySelectorAll("[data-filtro-area]");
const projetos = document.querySelectorAll("[data-areas]");
const gruposProjetos = document.querySelectorAll(".project-group");
const contadorProjetos = document.getElementById("contador-projetos");
const nomesAreas = {
  todos: "todas as áreas",
  jogos: "Jogos",
  programacao: "Programação",
  hardware: "Hardware",
  web: "Web",
  design: "Design"
};

function filtrarProjetos(area) {
  let visiveis = 0;

  projetos.forEach((projeto) => {
    const areasDoProjeto = projeto.dataset.areas.split(" ");
    const mostrar = area === "todos" || areasDoProjeto.includes(area);
    projeto.hidden = !mostrar;
    if (mostrar) {
      visiveis++;
    }
  });

  // Esconde o grupo inteiro (título e introdução) quando nenhum projeto dele aparece.
  gruposProjetos.forEach((grupo) => {
    grupo.hidden = grupo.querySelector("[data-areas]:not([hidden])") === null;
  });

  botoesArea.forEach((botao) => {
    botao.setAttribute("aria-pressed", String(botao.dataset.filtroArea === area));
  });

  if (contadorProjetos) {
    const palavra = visiveis === 1 ? "projeto" : "projetos";
    contadorProjetos.textContent = area === "todos"
      ? `Mostrando todos os ${visiveis} projetos.`
      : `Mostrando ${visiveis} ${palavra} de ${nomesAreas[area]}.`;
  }
}

if (botoesArea.length > 0) {
  botoesArea.forEach((botao) => {
    botao.addEventListener("click", () => filtrarProjetos(botao.dataset.filtroArea));
  });

  // Permite abrir a página já filtrada, por exemplo: projetos.html?area=jogos
  const areaDaUrl = new URLSearchParams(window.location.search).get("area");
  const areaValida = Object.prototype.hasOwnProperty.call(nomesAreas, areaDaUrl);
  filtrarProjetos(areaValida ? areaDaUrl : "todos");
}

// ---------- 4. Simulador de PWM ----------
const controlePwm = document.getElementById("pwm-valor");

if (controlePwm) {
  const figuraPwm = controlePwm.closest(".pwm");
  const saidaPwm = document.getElementById("pwm-saida");
  const codigoPwm = document.getElementById("pwm-codigo");

  function atualizarPwm() {
    const valor = Number(controlePwm.value);
    const porcentagem = Math.round((valor / 255) * 100);
    figuraPwm.style.setProperty("--brilho", (valor / 255).toFixed(3));
    saidaPwm.textContent = `${valor} de 255: o pino fica ligado ${porcentagem}% do tempo.`;
    codigoPwm.textContent = valor;
  }

  controlePwm.addEventListener("input", atualizarPwm);
  atualizarPwm();
}

// ---------- 5. Busca e filtro dos links de estudo ----------
const campoBusca = document.getElementById("busca");
const botoesCategoria = document.querySelectorAll("[data-filtro-categoria]");
const itensEstudo = document.querySelectorAll(".study-item");
const contadorEstudos = document.getElementById("contador-estudos");
const semResultados = document.getElementById("sem-resultados");
let categoriaAtiva = "todos";

function atualizarEstudos() {
  const termo = campoBusca ? campoBusca.value.trim().toLowerCase() : "";
  let visiveis = 0;

  itensEstudo.forEach((item) => {
    const daCategoria = categoriaAtiva === "todos" || item.dataset.categoria === categoriaAtiva;
    const temOTermo = item.textContent.toLowerCase().includes(termo);
    item.hidden = !(daCategoria && temOTermo);
    if (!item.hidden) {
      visiveis++;
    }
  });

  if (contadorEstudos) {
    contadorEstudos.textContent = `Mostrando ${visiveis} de ${itensEstudo.length} links.`;
  }
  if (semResultados) {
    semResultados.hidden = visiveis !== 0;
  }
}

if (itensEstudo.length > 0) {
  botoesCategoria.forEach((botao) => {
    botao.addEventListener("click", () => {
      categoriaAtiva = botao.dataset.filtroCategoria;
      botoesCategoria.forEach((outro) => {
        outro.setAttribute("aria-pressed", String(outro === botao));
      });
      atualizarEstudos();
    });
  });

  if (campoBusca) {
    campoBusca.addEventListener("input", atualizarEstudos);
    // Impede que o Enter recarregue a página.
    campoBusca.form.addEventListener("submit", (evento) => evento.preventDefault());
  }

  atualizarEstudos();
}

// ---------- 6. Ano atual no rodapé ----------
document.querySelectorAll(".ano-atual").forEach((elemento) => {
  elemento.textContent = new Date().getFullYear();
});
