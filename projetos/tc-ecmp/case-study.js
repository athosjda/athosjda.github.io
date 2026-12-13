(function () {
  "use strict";

  const COPY = {
    pt: {
      pageTitle: "TC-ECMP: (1+1)-EA vs. Blossom de Edmonds — Athos José de Araújo",
      skip: "Ir para o conteúdo",
      navProblem: "Problema",
      navCharts: "Descobertas",
      navResults: "Resultados",
      navDecisions: "Conclusões",
      backLink: "← Voltar aos projetos",
      backLinkBottom: "← Voltar aos projetos",
      badge: "Estudo de caso · TCC · Otimização Combinatória",
      meta: "IF Goiano (2023) · Python · Orient. Prof. Dr. André da Cunha Ribeiro",
      title: "Análise do algoritmo evolutivo $(1+1)$-EA no emparelhamento de cardinalidade máxima",
      lead: "Avaliação empírica e assintótica da meta-heurística $(1+1)$-EA ($O(nm)$) frente ao algoritmo exato Blossom de Edmonds ($O(n^2m)$) em grafos esparsos e densos de até 1.500 vértices",
      thesisBtn: "Ler monografia (IF Goiano) ↗",
      repoBtn: "Ver código no GitHub ↗",
      allProjectsBtn: "Todos os projetos",
      stat1Val: "60",
      stat1Label: "Execuções experimentais (6 grafos × 10 rodadas)",
      stat2Val: "96,6%",
      stat2Label: "Melhor aproximação média em grafos densos (n = 1.500)",
      stat3Val: "90,8%",
      stat3Label: "Aproximação média em grafos esparsos",
      stat4Val: "O(nm)",
      stat4Label: "Complexidade do (1+1)-EA vs. O(n²m) do Blossom",
      sec1Title: "Problema e formulação",
      sec1Sub: "Emparelhamento de cardinalidade máxima e por que testar um algoritmo evolutivo em um problema polinomial",
      sec1Body: [
        "Dado um grafo simples $G = (V, E)$ com $n = |V|$ vértices e $m = |E|$ arestas, o <strong>problema de emparelhamento de cardinalidade máxima</strong> busca um subconjunto $M \\subseteq E$ de arestas duas a duas não adjacentes que maximize $|M|$. Trata-se de um problema clássico em $\\mathrm{P}$, resolvido de forma exata em grafos gerais pelo <strong>algoritmo Blossom de Edmonds</strong> com base no Teorema de Berge (caminhos $M$-aumentantes).",
        "O trabalho teve caráter investigativo, dialogando com a análise teórica de Giel e Wegener (2003): em vez de propor um substituto para métodos exatos, o objetivo foi medir empiricamente o comportamento do <strong>$(1+1)$-EA</strong> — a forma mais simples de algoritmo evolutivo — observando sua taxa de aproximação, estabilidade estatística, custo computacional e tendência a estagnar em ótimos locais.",
        "Para comparação controlada em Python (Intel Core i5-3470, Linux Mint 19.1), ambos os métodos foram avaliados em 6 grafos conexos gerados aleatoriamente com emparelhamento perfeito ($|M^*| = n/2$): 3 esparsos e 3 densos, com $n \\in \\{500, 1000, 1500\\}$, executando o algoritmo evolutivo 10 vezes por instância."
      ],
      sec1Note: "<strong>Formulação do $(1+1)$-EA implementado:</strong> cada candidato é um vetor binário $x \\in \\{0, 1\\}^m$ (1 bit por aresta). A inicialização constrói um emparelhamento válido sem colisões em $O(m)$ via vetor indexado de vértices saturados. A cada geração, cada bit sofre <em>flip</em> independente com probabilidade $p_m = 1/m$ (garantindo ao menos 1 alteração). A função de avaliação retorna $f(x) = |M|$ se o número de vértices com colisão for $c = 0$, ou $f(x) = -c$ caso contrário. Com parada em $20n$ gerações, a complexidade total resulta em $O(m + n(m + m)) = O(nm)$.",
      sec2Title: "Principais descobertas experimentais",
      sec2Sub: "Aproximação em relação ao ótimo exato e comportamento do tempo de execução",
      fig1Eyebrow: "Fig. 1 · Aproximação média do (1+1)-EA (Tabelas 1 e 2)",
      legSparse: "Esparsos",
      legDense: "Densos",
      legOpt: "Ótimo exato (100%)",
      svgOptLine: "Blossom · 100% (ótimo exato)",
      fig1Caption: "<strong>Grafos densos aproximam melhor, mas o ótimo nunca é atingido.</strong> Em grafos densos, o $(1+1)$-EA alcançou de 95,4% a 96,6% do emparelhamento perfeito, contra 90,2% a 91,6% nos esparsos — porém nenhuma das 60 execuções atingiu 100%.",
      fig2Eyebrow: "Fig. 2 · Tempo médio de execução em segundos (escala linear por densidade)",
      svgSparseTitle: "Grafos esparsos (0 – 50 s)",
      svgDenseTitle: "Grafos densos (0 – 1.500 s)",
      fig2Caption: "<strong>Vantagem de tempo sobre a implementação $O(n^2m)$, mas ainda inferior aos melhores exatos.</strong> O $(1+1)$-EA ($O(nm)$) reduziu o tempo médio em até 32% frente ao Blossom de Szwarcfiter (2018) nos grafos densos de 500 e 1.000 vértices, porém algoritmos exatos como Micali e Vazirani (1980) resolvem o problema em $O(\\sqrt{n}\\,m)$.",
      sec3Title: "Resultados comparativos",
      sec3Sub: "Quartis (10 execuções), desvio padrão, taxa de aproximação e tempo médio — Tabelas 1 e 2 da monografia",
      thGraph: "Grafo (n)",
      thQuartiles: "Q1 / Med / Q3",
      thMax: "Máx.",
      thApprox: "Aprox.",
      thStd: "Desvio",
      thTimeEa: "EA (s)",
      thOpt: "Ótimo",
      thTimeBl: "Blossom (s)",
      groups: [
        {
          heading: "Tabela 1 — Grafos esparsos (10 execuções por instância)",
          rows: [
            { graph: "500 vértices", q: "227 / 229 / 231", max: "233", approx: "91.6%", std: "2.5", tea: "4.63", opt: "250", tbl: "4.33" },
            { graph: "1.000 vértices", q: "450 / 452 / 453", max: "455", approx: "90.2%", std: "2.4", tea: "19.05", opt: "500", tbl: "19.30" },
            { graph: "1.500 vértices", q: "676 / 679 / 684", max: "686", approx: "90.7%", std: "3.9", tea: "42.66", opt: "750", tbl: "47.59" }
          ]
        },
        {
          heading: "Tabela 2 — Grafos densos (10 execuções por instância)",
          rows: [
            { graph: "500 vértices", q: "238 / 238 / 240", max: "243", approx: "95.4%", std: "2.4", tea: "21.21", opt: "250", tbl: "31.07" },
            { graph: "1.000 vértices", q: "480 / 480 / 482", max: "484", approx: "96.1%", std: "1.9", tea: "281.72", opt: "500", tbl: "396.37" },
            { graph: "1.500 vértices", tag: "Maior aprox.", q: "722 / 723 / 727", max: "733", approx: "96.6%", std: "4.1", tea: "1300.90", opt: "750", tbl: "1427.41", selected: true }
          ]
        }
      ],
      sec3Takeaway: [
        "Os quartis e desvios padrão ($\\sigma$ entre 1,9 e 4,1) mostram <strong>alta consistência entre execuções</strong>: no Apêndice A da monografia, as curvas de pior, mediana e melhor execução caminham muito próximas e entram em platô antes de $10n$ gerações.",
        "Por outro lado, exigir convergência até o ótimo exato revelou-se inviável na prática: em testes preliminares com critério de parada no emparelhamento máximo, uma única instância executou por <strong>mais de 3 horas</strong> sem alcançar $|M^*|$, evidenciando a dificuldade de escapar de ótimos locais usando apenas mutação uniforme bit a bit."
      ],
      sec4Title: "Decisões técnicas e conclusões",
      sec4Sub: "Escolhas de implementação, avaliação crítica dos resultados e desdobramentos",
      decTitle: "Decisões técnicas",
      decisions: [
        "<strong>Inicialização viável em $O(m)$:</strong> em contraste com Giel e Wegener (2003), que partem de vetores puramente aleatórios e acumulam muitas colisões, a inicialização seleciona apenas arestas com vértices livres usando lista indexada em $O(1)$.",
        "<strong>Penalização negativa de colisões:</strong> a função objetivo $f(x)$ descarta rapidamente mutações inválidas retornando $-c$ quando $c > 0$ vértices ficam saturados por duas ou mais arestas.",
        "<strong>Parada orientada por convergência:</strong> fixar o limite em $20n$ gerações permitiu comparar tempo e qualidade de forma reprodutível após observar estagnação sistemática a partir de $10n$.",
        "<strong>Baseline exato implementado do zero:</strong> implementação completa do algoritmo de emparelhamento geral (Szwarcfiter, 2018) na mesma linguagem e estrutura de grafo por lista de adjacência."
      ],
      nextTitle: "Conclusão crítica e trabalhos futuros",
      nextSteps: [
        "<strong>Quando não usar meta-heurística:</strong> como o emparelhamento máximo está em $\\mathrm{P}$ e possui algoritmo exato $O(\\sqrt{n}\\,m)$ (Micali e Vazirani, 1980), não há justificativa prática para substituí-lo por um $(1+1)$-EA aproximado.",
        "<strong>Métodos híbridos (<em>warm start</em>):</strong> usar o evolutivo para atingir rapidamente ~95% de aproximação e iniciar um método exato por caminhos aumentantes a partir do platô encontrado.",
        "<strong>Mutação estruturada:</strong> substituir <em>bit-flips</em> independentes por operadores inspirados em caminhos alternantes para vencer ótimos locais onde o salto exige múltiplas arestas simultâneas.",
        "<strong>Transferência para problemas NP-completos:</strong> adaptar a mesma arquitetura binária com verificação de conflitos em $O(1)$ ao problema do <strong>Conjunto Independente Máximo</strong>, onde não há algoritmo polinomial exato conhecido."
      ],
      footerThesis: "Monografia (IF Goiano) ↗",
      footerRepo: "GitHub · TC-ECMP ↗",
      toggleTheme: "Alternar tema",
      toggleMenu: "Abrir menu"
    },
    en: {
      pageTitle: "TC-ECMP: (1+1)-EA vs. Edmonds' Blossom — Athos José de Araújo",
      skip: "Skip to content",
      navProblem: "Problem",
      navCharts: "Findings",
      navResults: "Results",
      navDecisions: "Conclusions",
      backLink: "← Back to projects",
      backLinkBottom: "← Back to projects",
      badge: "Case study · B.Sc. Thesis · Combinatorial Optimization",
      meta: "IF Goiano (2023) · Python · Advisor: Prof. Dr. André da Cunha Ribeiro",
      title: "Analysis of the $(1+1)$-EA evolutionary algorithm for maximum cardinality matching",
      lead: "Empirical and asymptotic evaluation of the $(1+1)$-EA ($O(nm)$) against Edmonds' exact Blossom algorithm ($O(n^2m)$) on sparse and dense graphs up to 1,500 vertices",
      thesisBtn: "Read thesis (IF Goiano) ↗",
      repoBtn: "View code on GitHub ↗",
      allProjectsBtn: "All projects",
      stat1Val: "60",
      stat1Label: "Experimental runs (6 graphs × 10 trials)",
      stat2Val: "96.6%",
      stat2Label: "Peak mean approximation on dense graphs (n = 1,500)",
      stat3Val: "90.8%",
      stat3Label: "Mean approximation on sparse graphs",
      stat4Val: "O(nm)",
      stat4Label: "(1+1)-EA complexity vs. O(n²m) Blossom",
      sec1Title: "Problem and formulation",
      sec1Sub: "Maximum cardinality matching and why evaluate an evolutionary algorithm on a polynomial problem",
      sec1Body: [
        "Given a simple graph $G = (V, E)$ with $n = |V|$ vertices and $m = |E|$ edges, the <strong>maximum cardinality matching problem</strong> seeks a subset $M \\subseteq E$ of pairwise non-adjacent edges maximizing $|M|$. It is a classic problem in $\\mathrm{P}$, solved exactly on general graphs by <strong>Edmonds' Blossom algorithm</strong> via Berge's $M$-augmenting path theorem.",
        "This undergraduate thesis was designed as an investigative study inspired by Giel and Wegener (2003): rather than proposing a replacement for exact algorithms, it empirically measures how the simplest evolutionary heuristic — the <strong>$(1+1)$-EA</strong> — behaves in terms of approximation ratio, statistical stability, runtime, and local-optimum stagnation.",
        "Both algorithms were implemented in Python and benchmarked on Linux Mint 19.1 (Intel Core i5-3470) across 6 connected random graphs admitting a perfect matching ($|M^*| = n/2$): 3 sparse and 3 dense instances with $n \\in \\{500, 1000, 1500\\}$, running the evolutionary algorithm 10 times per graph."
      ],
      sec1Note: "<strong>Implemented $(1+1)$-EA formulation:</strong> solutions are binary vectors $x \\in \\{0, 1\\}^m$ (one bit per edge). Initialization builds a collision-free valid matching in $O(m)$ using an indexed saturation array. Each generation flips every bit independently with probability $p_m = 1/m$ (enforcing at least one flip). Fitness returns $f(x) = |M|$ when zero vertices collide ($c = 0$), or $-c$ otherwise. Stopping at $20n$ generations yields $O(m + n(m + m)) = O(nm)$ total complexity.",
      sec2Title: "Key experimental findings",
      sec2Sub: "Approximation quality relative to the exact optimum and runtime scaling",
      fig1Eyebrow: "Fig. 1 · Mean (1+1)-EA approximation (Tables 1 & 2)",
      legSparse: "Sparse",
      legDense: "Dense",
      legOpt: "Exact optimum (100%)",
      svgOptLine: "Blossom · 100% (exact optimum)",
      fig1Caption: "<strong>Dense graphs approximate closer, yet the exact optimum is never reached.</strong> On dense instances the $(1+1)$-EA reached 95.4%–96.6% of the perfect matching, versus 90.2%–91.6% on sparse graphs — yet none of the 60 trials achieved 100%.",
      fig2Eyebrow: "Fig. 2 · Mean execution time in seconds (linear scale per density)",
      svgSparseTitle: "Sparse graphs (0 – 50 s)",
      svgDenseTitle: "Dense graphs (0 – 1,500 s)",
      fig2Caption: "<strong>Faster than the $O(n^2m)$ implementation, still behind optimal exact solvers.</strong> The $(1+1)$-EA ($O(nm)$) cut runtime by up to 32% against Szwarcfiter's (2018) Blossom implementation on 500- and 1,000-vertex dense graphs, but exact solvers such as Micali and Vazirani (1980) run in $O(\\sqrt{n}\\,m)$.",
      sec3Title: "Comparative results",
      sec3Sub: "Quartiles (10 trials), standard deviation, approximation ratio, and mean runtime — Thesis Tables 1 and 2",
      thGraph: "Graph (n)",
      thQuartiles: "Q1 / Med / Q3",
      thMax: "Max",
      thApprox: "Approx.",
      thStd: "Std dev",
      thTimeEa: "EA (s)",
      thOpt: "Opt.",
      thTimeBl: "Blossom (s)",
      groups: [
        {
          heading: "Table 1 — Sparse graphs (10 trials per instance)",
          rows: [
            { graph: "500 vertices", q: "227 / 229 / 231", max: "233", approx: "91.6%", std: "2.5", tea: "4.63", opt: "250", tbl: "4.33" },
            { graph: "1,000 vertices", q: "450 / 452 / 453", max: "455", approx: "90.2%", std: "2.4", tea: "19.05", opt: "500", tbl: "19.30" },
            { graph: "1,500 vertices", q: "676 / 679 / 684", max: "686", approx: "90.7%", std: "3.9", tea: "42.66", opt: "750", tbl: "47.59" }
          ]
        },
        {
          heading: "Table 2 — Dense graphs (10 trials per instance)",
          rows: [
            { graph: "500 vertices", q: "238 / 238 / 240", max: "243", approx: "95.4%", std: "2.4", tea: "21.21", opt: "250", tbl: "31.07" },
            { graph: "1,000 vertices", q: "480 / 480 / 482", max: "484", approx: "96.1%", std: "1.9", tea: "281.72", opt: "500", tbl: "396.37" },
            { graph: "1,500 vertices", tag: "Peak approx.", q: "722 / 723 / 727", max: "733", approx: "96.6%", std: "4.1", tea: "1300.90", opt: "750", tbl: "1427.41", selected: true }
          ]
        }
      ],
      sec3Takeaway: [
        "Quartiles and standard deviations ($\\sigma$ between 1.9 and 4.1) indicate <strong>strong run-to-run stability</strong>: in Appendix A of the thesis, worst, median, and best convergence curves track tightly together and plateau before $10n$ generations.",
        "Conversely, waiting for exact optimality proved impractical: in preliminary runs stopping only at $|M^*|$, a single instance ran for <strong>over 3 hours</strong> without converging, exposing how difficult local-optimum escapes are under uniform bit-flip mutation."
      ],
      sec4Title: "Technical decisions and conclusions",
      sec4Sub: "Implementation choices, critical evaluation, and future research directions",
      decTitle: "Technical decisions",
      decisions: [
        "<strong>Collision-free $O(m)$ initialization:</strong> unlike Giel and Wegener (2003), whose uniform random starts require costly collision repair, initialization inserts only edges with free endpoints via $O(1)$ saturation checks.",
        "<strong>Negative collision penalty:</strong> fitness $f(x)$ immediately rejects infeasible offspring by returning $-c$ whenever $c > 0$ vertices are incident to multiple selected edges.",
        "<strong>Convergence-guided stopping:</strong> setting the budget to $20n$ generations provided reproducible runtime and quality comparisons after preliminary runs consistently plateaued near $10n$.",
        "<strong>Exact baseline from scratch:</strong> implemented the general-graph Blossom algorithm (Szwarcfiter, 2018) in Python over the same adjacency-list graph class for a fair comparison."
      ],
      nextTitle: "Critical takeaway and future work",
      nextSteps: [
        "<strong>When not to use a metaheuristic:</strong> because maximum matching is in $\\mathrm{P}$ and admits an $O(\\sqrt{n}\\,m)$ exact algorithm (Micali & Vazirani, 1980), an approximate $(1+1)$-EA is not justified for production matching.",
        "<strong>Hybrid warm-start solvers:</strong> use the evolutionary phase to reach ~95% rapidly, then hand the plateau solution to an exact augmenting-path phase.",
        "<strong>Structured mutation operators:</strong> replace independent bit-flips with alternating-path moves to escape local optima that require coordinated multi-edge swaps.",
        "<strong>Transfer to NP-complete problems:</strong> reuse the binary representation and $O(1)$ conflict check on the <strong>Maximum Independent Set</strong> problem, where no exact polynomial algorithm is known."
      ],
      footerThesis: "Thesis (IF Goiano) ↗",
      footerRepo: "GitHub · TC-ECMP ↗",
      toggleTheme: "Toggle theme",
      toggleMenu: "Open menu"
    }
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("athos_lang");
      if (saved === "pt" || saved === "en") return saved;
    } catch (e) {}
    return "pt";
  }

  let lang = getSavedLang();

  function renderMath() {
    if (typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(document.getElementById("main-content") || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
        throwOnError: false
      });
    } catch (e) {}
  }

  function applyLang(nextLang) {
    lang = nextLang;
    const c = COPY[lang];
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = c.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (c[key]) el.textContent = c[key];
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", c.toggleTheme);
      themeBtn.setAttribute("title", c.toggleTheme);
    }
    const menuBtn = document.getElementById("mobile-menu-toggle");
    if (menuBtn) menuBtn.setAttribute("aria-label", c.toggleMenu);

    const titleEl = document.getElementById("case-title");
    if (titleEl) titleEl.textContent = c.title;
    const leadEl = document.getElementById("case-lead");
    if (leadEl) leadEl.textContent = c.lead;

    const sec1Body = document.getElementById("sec1-body");
    if (sec1Body) sec1Body.innerHTML = c.sec1Body.map((p) => `<p>${p}</p>`).join("");

    const sec1Note = document.getElementById("sec1-note");
    if (sec1Note) sec1Note.innerHTML = c.sec1Note;

    const fig1 = document.getElementById("fig1-caption");
    if (fig1) fig1.innerHTML = c.fig1Caption;

    const fig2 = document.getElementById("fig2-caption");
    if (fig2) fig2.innerHTML = c.fig2Caption;

    const tbody = document.getElementById("metrics-tbody");
    if (tbody) {
      tbody.innerHTML = c.groups
        .map((group) => {
          const headRow = `<tr class="table-group-row"><td colspan="8">${group.heading}</td></tr>`;
          const dataRows = group.rows
            .map((r) => {
              const tagHtml = r.tag ? ` <span class="model-tag">${r.tag}</span>` : "";
              return `
                <tr${r.selected ? ' class="is-selected"' : ""}>
                  <td>${r.graph}${tagHtml}</td>
                  <td class="num">${r.q}</td>
                  <td class="num">${r.max}</td>
                  <td class="num">${r.approx}</td>
                  <td class="num">${r.std}</td>
                  <td class="num">${r.tea}</td>
                  <td class="num">${r.opt}</td>
                  <td class="num">${r.tbl}</td>
                </tr>
              `;
            })
            .join("");
          return headRow + dataRows;
        })
        .join("");
    }

    const takeaway = document.getElementById("sec3-takeaway");
    if (takeaway) takeaway.innerHTML = c.sec3Takeaway.map((p) => `<p>${p}</p>`).join("");

    const decList = document.getElementById("decisions-list");
    if (decList) decList.innerHTML = c.decisions.map((item) => `<li>${item}</li>`).join("");

    const nextList = document.getElementById("next-list");
    if (nextList) nextList.innerHTML = c.nextSteps.map((item) => `<li>${item}</li>`).join("");

    renderMath();
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang !== lang) {
          try {
            localStorage.setItem("athos_lang", nextLang);
          } catch (e) {}
          applyLang(nextLang);
        }
      });
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("athos_theme", next);
        } catch (e) {}
      });
    }

    const menuBtn = document.getElementById("mobile-menu-toggle");
    const nav = document.getElementById("main-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    if (lang !== "pt") {
      applyLang(lang);
    } else {
      renderMath();
    }
  });
})();
