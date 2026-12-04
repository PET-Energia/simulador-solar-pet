/* Barra de navegação compartilhada.
   Para adicionar um simulador novo, inclua uma linha em ROTAS. */
(() => {
  const base = document.currentScript.dataset.base || "./";
  const ROTAS = [
    { nome: "Início", href: "" },
    { nome: "Solar", href: "solar/" },
    { nome: "Eólico", href: "eolico/" },
    { nome: "Hidrelétrico", href: "hidreletrico/" },
    { nome: "Caldeira", href: "caldeira/" },
    { nome: "Laudo (PDF)", href: "laudo/laudo-simuladores.pdf" }
  ];
  const caminho = location.pathname;
  const dentro = r => r.href && caminho.includes("/" + r.href.split("/")[0] + "/");
  const emSimulador = ROTAS.some(dentro);
  const nav = document.createElement("nav");
  nav.className = "sim-nav";
  nav.innerHTML = ROTAS.map(r => {
    const ativo = r.href ? dentro(r) : !emSimulador;
    return `<a href="${base}${r.href}"${ativo ? ' class="on"' : ""}>${r.nome}</a>`;
  }).join("");
  const css = document.createElement("style");
  css.textContent = `
    :root{--nav-h:40px}
    .sim-nav{height:var(--nav-h);display:flex;gap:4px;align-items:center;padding:0 14px;
      background:var(--card);border-bottom:1px solid var(--bd);font:14px system-ui,sans-serif;
      overflow-x:auto;white-space:nowrap}
    .sim-nav a{color:var(--mut);text-decoration:none;padding:5px 12px;border-radius:8px}
    .sim-nav a:hover{color:var(--tx)}
    .sim-nav a.on{background:var(--ac);color:#fff}
    @media (prefers-color-scheme:dark){.sim-nav a.on{color:#111}}`;
  document.head.append(css);
  document.body.prepend(nav);
})();
