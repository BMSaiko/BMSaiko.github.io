const projects = [
  ["Railway Logistics", "Logística ferroviária e de armazéns", "Java, Oracle, RISC-V, C", "2025/26"],
  ["AISafe", "Plataforma de controlo de voos", "Java, ANTLR, C, TCP/UDP", "2025/26"],
  ["Airport Campus Network", "Rede de campus aeroportuário", "Packet Tracer, OSPF, VLAN", "2025/26"],
  ["Plant Floor Management", "Gestão de chão de fábrica", "Java, PL/SQL, C, Assembly", "2024/25"],
  ["Railway Network Game", "Jogo ferroviário e análise de algoritmos", "Java, JUnit", "2024/25"],
  ["Biblioteca Ermesinde", "API de biblioteca com pipeline DevOps", "ASP.NET Core, Docker, Jenkins", "2023/24"],
  ["Feira & Office", "Stock e encomendas", "JavaFX, SQL Server", "2023/24"],
  ["Project Proposals", "Propostas de estágio e projeto", "PHP, Laravel, MySQL", "2023/24"],
  ["Rent a Car", "Gestão de aluguer de automóveis", "JavaFX, SQL Server", "2023/24"],
  ["Porto On Wheels", "Aluguer de veículos", "PHP, MySQL, Bootstrap", "2023/24"],
  ["Airline Management", "Gestão de companhia aérea", "Java, Maven", "2022/23"],
  ["AMD website", "Site informativo", "HTML, CSS, JS", "2022"],
  ["PAP Gym", "Gestão de ginásio e site", "C#, WPF, MySQL", "2021/22"],
];
const caseStudy = [
  ["Problema", "Gerir armazéns e uma rede ferroviária: onde guardar caixas, como preparar encomendas, que estações são mais importantes e o que melhorar na rede."],
  ["O meu contributo", "KD-tree 2D balanceada para as estações, ranking de hubs por centralidade, plano de melhoria da rede com deteção de ciclos, cifra de César e buffer circular em assembly, sensor e semáforo num Raspberry Pi."],
  ["Solução", "Aplicação Java para o armazém, código de estação em assembly e C, scripts Oracle por sprint."],
  ["Prova", "Análise de complexidade por história, testes e relatórios Scrum com burndown no repositório."],
  ["Ligação", '<a href="https://github.com/BMSaiko/railway-logistics">Código no GitHub</a>'],
];
const render = {
  projects: () => projects.map(([n, d, s, y]) => `<li><a href="#case"><strong>${n}</strong><span>${d}<br>${s}</span><time>${y}</time></a></li>`).join(""),
  rows: () => projects.map(([n, d, s, y]) => `<div class="row"><div><h3><a href="#case">${n}</a></h3><p>${d}.</p></div><aside class="side">${y}<br>${s}</aside></div>`).join(""),
  tiles: () => projects.map(([n, d, s, y]) => `<a class="tile" href="#case"><div><h3>${n}</h3><p>${d}.</p></div><p>${s}<br>${y}</p></a>`).join(""),
  case: (el) => caseStudy.map(([t, x]) => el.classList.contains("case") ? `<h3>${t}</h3><p>${x}</p>` : `<div class="case"><h3>${t}</h3><div><p>${x}</p></div></div>`).join(""),
};
document.querySelectorAll("[data-fill]").forEach((el) => (el.innerHTML = render[el.dataset.fill](el)));
const show = () => {
  const [view, theme] = location.hash.slice(1).split("-");
  const name = ["home", "projects", "case"].includes(view) ? view : "home";
  if (theme) document.documentElement.dataset.theme = theme;
  else if (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.dataset.theme = "dark";
  document.querySelectorAll("[data-view]").forEach((s) => s.classList.toggle("on", s.dataset.view === name));
  scrollTo(0, 0);
};
addEventListener("hashchange", show);
show();
