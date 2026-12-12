(function () {
  "use strict";

  const COPY = {
    pt: {
      pageTitle: "Previsão de atrasos de voos (D15) — Athos José de Araújo",
      skip: "Ir para o conteúdo",
      navProblem: "Problema",
      navEda: "EDA",
      navModel: "Modelagem",
      navDecisions: "Decisões",
      backLink: "← Voltar aos projetos",
      backLinkBottom: "← Voltar aos projetos",
      badge: "Estudo de caso · Ciência de Dados",
      meta: "ANAC VRA (set/2025) · Python · Scikit-Learn",
      title: "Previsão de atrasos de voos na malha aérea brasileira (D15)",
      lead: "Classificação binária de risco de atraso superior a 15 minutos em 76.536 voos regulares de passageiros, analisando o efeito cascata ao longo do dia e o equilíbrio entre precisão e sensibilidade",
      repoBtn: "Ver repositório no GitHub ↗",
      allProjectsBtn: "Todos os projetos",
      stat1Val: "76.536",
      stat1Label: "Voos regulares de passageiros (de 82.156 brutos)",
      stat2Val: "13,9%",
      stat2Label: "Taxa de atraso D15 no conjunto de teste",
      stat3Val: "0,57",
      stat3Label: "Recall D15 no Random Forest (vs. 0,03 baseline)",
      stat4Val: "0,33",
      stat4Label: "F1-Score D15 no Random Forest (vs. 0,06 baseline)",
      sec1Title: "Problema de negócio",
      sec1Sub: "O padrão D15 e por que atrasos acumulados importam na malha aérea",
      sec1Body: [
        "Na aviação comercial, o indicador <strong>D15</strong> (<em>Departure 15</em>) define como atrasado todo voo cuja partida real ultrapassa em mais de 15 minutos o horário previsto ($t_{\\text{real}} - t_{\\text{prev}} > 15\\text{ min}$). Essa janela absorve pequenas variações de embarque e solo, mas acima dela o atraso passa a impactar conexões, alocação de portões e indicadores regulatórios.",
        "O ponto crítico para a operação não é um atraso isolado, mas o <strong>efeito cascata</strong>: uma mesma aeronave cumpre várias pernas consecutivas ao longo do dia com intervalos curtos de solo (<em>turnaround</em>). Quando um voo atrasa no fim da manhã em um grande hub como Guarulhos (<code class=\"inline-mono\">SBGR</code>) ou Congonhas (<code class=\"inline-mono\">SBSP</code>), o desvio se propaga para as partidas seguintes, congestiona a tripulação e amplia a taxa de atrasos no período noturno.",
        "A partir da base pública VRA da ANAC (setembro de 2025, 82.156 registros brutos), foram removidos 3.858 voos cancelados ou sem horário previsto e excluídas linhas cargueiras (<code class=\"inline-mono\">C</code> e <code class=\"inline-mono\">G</code> — esta última com 52,5% de atraso D15 por operar sob outra dinâmica logística). O escopo final reuniu <strong>76.536 voos comerciais de passageiros</strong>: 64.319 nacionais (12,51% de atraso D15) e 12.217 internacionais (21,24%)."
      ],
      sec1Note: "<strong>Por que classificação desbalanceada?</strong> Com 86,1% dos voos dentro do padrão D15 e apenas 13,9% atrasados, um classificador trivial que prevê \"sempre pontual\" já alcança 86,1% de acurácia errando todos os atrasos. Por isso, a avaliação priorizou <strong>Recall</strong>, <strong>Precision</strong> e <strong>F1-Score</strong> da classe minoritária (D15 = 1).",
      sec2Title: "Principais descobertas da EDA",
      sec2Sub: "Comportamento horário da malha e diferenças operacionais entre companhias",
      fig1Caption: "<strong>Fig. 1 — Efeito cascata ao longo do dia.</strong> A taxa de atraso D15 cai ao mínimo entre 5h e 6h (cerca de 6,4%), cruza a média geral a partir das 12h e atinge o pico próximo de 19,7% às 22h — confirmando o acúmulo de atrasos na malha.",
      fig2Caption: "<strong>Fig. 2 — Política operacional por companhia aérea.</strong> Gol (<code class=\"inline-mono\">GLO</code>) e Azul (<code class=\"inline-mono\">AZU</code>) têm medianas negativas (partidas frequentemente antecipadas), enquanto a Latam (<code class=\"inline-mono\">TAM</code>) concentra mediana em 0 min com maior dispersão acima do previsto.",
      sec3Title: "Resultados da modelagem",
      sec3Sub: "Comparação na classe de atrasos (D15 = 1) sobre o conjunto de teste estratificado (15.308 voos; 2.128 atrasos)",
      thModel: "Modelo",
      thFeatures: "Variáveis",
      thPrec: "Precision",
      thRec: "Recall",
      thF1: "F1-Score",
      thAcc: "Acurácia",
      rows: [
        { name: "Decision Tree (Baseline)", sub: "max_depth=5 · sem peso de classe", features: "Companhia, hora, dia", p: "0.69", r: "0.03", f1: "0.06", acc: "86.3%" },
        { name: "Decision Tree balanceada", sub: "max_depth=5 · class_weight='balanced'", features: "Companhia, hora, dia", p: "0.19", r: "0.68", f1: "0.29", acc: "54.1%" },
        { name: "Decision Tree V2", sub: "max_depth=5 · class_weight='balanced'", features: "+ Top 10 aeroportos", p: "0.18", r: "0.77", f1: "0.29", acc: "48.8%" },
        { name: "Random Forest", tag: "Final", sub: "100 árvores · max_depth=10 · balanced", features: "+ Top 10 aeroportos", p: "0.23", r: "0.57", f1: "0.33", acc: "67.4%", selected: true },
        { name: "Random Forest (limiar 0,70)", sub: "threshold = 0.70 sobre predict_proba", features: "+ Top 10 aeroportos", p: "0.43", r: "0.11", f1: "0.17", acc: "85.6%" }
      ],
      sec3Takeaway: [
        "O baseline ilustra a armadilha do desbalanceamento: apesar de 86,3% de acurácia global, detecta apenas <strong>3%</strong> dos atrasos reais (F1 = 0,06). Ao balancear os pesos e migrar para <strong>Random Forest</strong> com os 10 principais aeroportos de origem (<code class=\"inline-mono\">SBGR</code>, <code class=\"inline-mono\">SBSP</code>, <code class=\"inline-mono\">SBBR</code>, <code class=\"inline-mono\">SBGL</code>, <code class=\"inline-mono\">SBCF</code>, <code class=\"inline-mono\">SBKP</code>, <code class=\"inline-mono\">SBRF</code>, <code class=\"inline-mono\">SBPA</code>, <code class=\"inline-mono\">SBRJ</code>, <code class=\"inline-mono\">SBSV</code>), o modelo alcança o melhor equilíbrio da bateria (<strong>F1 = 0,33</strong> e <strong>Recall = 0,57</strong>).",
        "O experimento com <em>threshold tuning</em> em <code class=\"inline-mono\">0.70</code> demonstra o controle operacional do risco: a precisão sobe de 0,23 para 0,43 (menos falsos alarmes), mas o recall cai para 0,11 — escolha útil apenas quando o custo de intervenção preventiva supera o custo de um atraso não previsto."
      ],
      sec4Title: "Decisões técnicas e próximos passos",
      sec4Sub: "Escolhas de modelagem, limites atuais da base e evoluções planejadas",
      decTitle: "Decisões técnicas",
      decisions: [
        "<strong>Prevenção de data leakage:</strong> apenas variáveis conhecidas antes da decolagem (companhia, hora prevista, dia da semana e origem) entram no modelo; horários reais e duração efetiva ficam restritos ao cálculo do target.",
        "<strong>Controle de cardinalidade:</strong> aeroportos foram reduzidos aos 10 hubs de maior volume mais a categoria <code class=\"inline-mono\">OUTROS</code> antes do One-Hot Encoding, evitando matrizes esparsas com ruído de aeródromos pequenos.",
        "<strong>Recorte de domínio:</strong> separação explícita entre voos de passageiros (<code class=\"inline-mono\">N</code>, <code class=\"inline-mono\">I</code>) e cargueiros (<code class=\"inline-mono\">C</code>, <code class=\"inline-mono\">G</code>) após a EDA mostrar perfis operacionais incompatíveis.",
        "<strong>Separação de métricas:</strong> abandono da acurácia como critério principal em favor de Recall, Precision e F1 da classe D15."
      ],
      nextTitle: "Limitações e próximos passos",
      nextSteps: [
        "<strong>Incluir PR-AUC e curvas Precision-Recall:</strong> incorporar <code class=\"inline-mono\">average_precision_score</code> ao pipeline para comparar modelos de forma independente do limiar em cenários desbalanceados.",
        "<strong>Validação temporal e sazonalidade:</strong> substituir o <code class=\"inline-mono\">train_test_split</code> aleatório estratificado por divisão cronológica e expandir a amostra de 1 mês para 12 meses de VRA (capturando férias, chuvas e feriados).",
        "<strong>Sinais de causa raiz:</strong> adicionar dados meteorológicos (METAR/INMET nos hubs) e atraso da perna anterior da aeronave — fatores externos que explicam o teto atual de precisão (~0,23).",
        "<strong>Gradient Boosting e calibração:</strong> avaliar LightGBM/XGBoost com validação cruzada temporal e calibração de probabilidades (Platt/isotônica) para decisões orientadas a custo."
      ],
      footerRepo: "GitHub · Previsao-Atrasos-Voos ↗",
      toggleTheme: "Alternar tema",
      toggleMenu: "Abrir menu"
    },
    en: {
      pageTitle: "Flight Delay Prediction (D15) — Athos José de Araújo",
      skip: "Skip to content",
      navProblem: "Problem",
      navEda: "EDA",
      navModel: "Modeling",
      navDecisions: "Decisions",
      backLink: "← Back to projects",
      backLinkBottom: "← Back to projects",
      badge: "Case study · Data Science",
      meta: "ANAC VRA (Sep 2025) · Python · Scikit-Learn",
      title: "Flight delay prediction across the Brazilian air network (D15)",
      lead: "Binary risk classification for departure delays above 15 minutes across 76,536 scheduled passenger flights, analyzing the daily cascade effect and the precision–recall trade-off",
      repoBtn: "View repository on GitHub ↗",
      allProjectsBtn: "All projects",
      stat1Val: "76,536",
      stat1Label: "Scheduled passenger flights (from 82,156 raw)",
      stat2Val: "13.9%",
      stat2Label: "D15 delay rate in the test set",
      stat3Val: "0.57",
      stat3Label: "Random Forest D15 Recall (vs. 0.03 baseline)",
      stat4Val: "0.33",
      stat4Label: "Random Forest D15 F1-Score (vs. 0.06 baseline)",
      sec1Title: "Business problem",
      sec1Sub: "The D15 standard and why cumulative delays matter to airline networks",
      sec1Body: [
        "In commercial aviation, the <strong>D15</strong> (<em>Departure 15</em>) metric flags a flight as delayed when actual departure exceeds scheduled departure by more than 15 minutes ($t_{\\text{real}} - t_{\\text{prev}} > 15\\text{ min}$). Minor boarding variations fit inside that buffer, but breaches above 15 minutes disrupt connections, gate assignments, and on-time performance targets.",
        "The main operational threat is not an isolated delay, but the <strong>cascade effect</strong>: a single aircraft operates multiple consecutive legs per day with tight turnaround windows. A late-morning delay at a major hub such as Guarulhos (<code class=\"inline-mono\">SBGR</code>) or Congonhas (<code class=\"inline-mono\">SBSP</code>) propagates to subsequent legs, strains crew schedules, and drives higher evening delay rates.",
        "Starting from ANAC's public VRA dataset (September 2025, 82,156 raw rows), 3,858 cancelled or unscheduled flights were dropped and cargo lines (<code class=\"inline-mono\">C</code> and <code class=\"inline-mono\">G</code> — where cargo line <code class=\"inline-mono\">G</code> showed 52.5% D15 delays under different logistics rules) were excluded. The final scope covers <strong>76,536 scheduled passenger flights</strong>: 64,319 domestic (12.51% D15) and 12,217 international (21.24%)."
      ],
      sec1Note: "<strong>Why imbalanced classification?</strong> With 86.1% on-time flights and 13.9% D15 delays, a trivial model predicting \"always on-time\" achieves 86.1% accuracy while missing every delay. Evaluation therefore focused on <strong>Recall</strong>, <strong>Precision</strong>, and <strong>F1-Score</strong> for the positive delay class (D15 = 1).",
      sec2Title: "Key EDA findings",
      sec2Sub: "Hourly delay accumulation and operational differences across airlines",
      fig1Caption: "<strong>Fig. 1 — Cascade effect across the operating day.</strong> The D15 delay rate hits its trough at 05:00–06:00 (~6.4%), crosses the network mean from 12:00 onward, and peaks near 19.7% at 22:00 — confirming cumulative propagation.",
      fig2Caption: "<strong>Fig. 2 — Departure behavior by carrier.</strong> Gol (<code class=\"inline-mono\">GLO</code>) and Azul (<code class=\"inline-mono\">AZU</code>) show negative medians (frequent early departures), whereas Latam (<code class=\"inline-mono\">TAM</code>) sits at a 0 min median with wider upper spread.",
      sec3Title: "Modeling results",
      sec3Sub: "Delay class (D15 = 1) comparison on the stratified test split (15,308 flights; 2,128 delays)",
      thModel: "Model",
      thFeatures: "Features",
      thPrec: "Precision",
      thRec: "Recall",
      thF1: "F1-Score",
      thAcc: "Accuracy",
      rows: [
        { name: "Decision Tree (Baseline)", sub: "max_depth=5 · unweighted", features: "Carrier, hour, weekday", p: "0.69", r: "0.03", f1: "0.06", acc: "86.3%" },
        { name: "Balanced Decision Tree", sub: "max_depth=5 · class_weight='balanced'", features: "Carrier, hour, weekday", p: "0.19", r: "0.68", f1: "0.29", acc: "54.1%" },
        { name: "Decision Tree V2", sub: "max_depth=5 · class_weight='balanced'", features: "+ Top 10 airports", p: "0.18", r: "0.77", f1: "0.29", acc: "48.8%" },
        { name: "Random Forest", tag: "Final", sub: "100 trees · max_depth=10 · balanced", features: "+ Top 10 airports", p: "0.23", r: "0.57", f1: "0.33", acc: "67.4%", selected: true },
        { name: "Random Forest (threshold 0.70)", sub: "threshold = 0.70 on predict_proba", features: "+ Top 10 airports", p: "0.43", r: "0.11", f1: "0.17", acc: "85.6%" }
      ],
      sec3Takeaway: [
        "The baseline highlights the class-imbalance trap: despite 86.3% overall accuracy, it catches only <strong>3%</strong> of actual delays (F1 = 0.06). Adding balanced weights and moving to a <strong>Random Forest</strong> with the top 10 origin hubs (<code class=\"inline-mono\">SBGR</code>, <code class=\"inline-mono\">SBSP</code>, <code class=\"inline-mono\">SBBR</code>, <code class=\"inline-mono\">SBGL</code>, <code class=\"inline-mono\">SBCF</code>, <code class=\"inline-mono\">SBKP</code>, <code class=\"inline-mono\">SBRF</code>, <code class=\"inline-mono\">SBPA</code>, <code class=\"inline-mono\">SBRJ</code>, <code class=\"inline-mono\">SBSV</code>) delivers the best balance in the suite (<strong>F1 = 0.33</strong>, <strong>Recall = 0.57</strong>).",
        "Raising the decision threshold to <code class=\"inline-mono\">0.70</code> illustrates operational risk tuning: precision rises from 0.23 to 0.43 (fewer false alarms), while recall drops to 0.11 — suited only when preventive action costs outweigh missed delays."
      ],
      sec4Title: "Technical decisions and next steps",
      sec4Sub: "Modeling choices, current dataset limits, and planned improvements",
      decTitle: "Technical decisions",
      decisions: [
        "<strong>Leakage prevention:</strong> only pre-departure variables (carrier, scheduled hour, weekday, and origin) are used as features; actual timestamps are strictly restricted to target construction.",
        "<strong>Cardinality control:</strong> origin airports were grouped into the top 10 hubs plus <code class=\"inline-mono\">OUTROS</code> before One-Hot Encoding to avoid sparse, noisy columns from low-volume airfields.",
        "<strong>Domain scoping:</strong> explicit separation between passenger flights (<code class=\"inline-mono\">N</code>, <code class=\"inline-mono\">I</code>) and cargo operations (<code class=\"inline-mono\">C</code>, <code class=\"inline-mono\">G</code>) after EDA revealed incompatible delay profiles.",
        "<strong>Metric alignment:</strong> replacing accuracy with minority-class Recall, Precision, and F1 for model selection."
      ],
      nextTitle: "Limitations and next steps",
      nextSteps: [
        "<strong>Add PR-AUC and Precision–Recall curves:</strong> include <code class=\"inline-mono\">average_precision_score</code> in the pipeline for threshold-independent comparison under class imbalance.",
        "<strong>Temporal validation and seasonality:</strong> replace random stratified <code class=\"inline-mono\">train_test_split</code> with chronological splits and expand from 1 month to 12 months of VRA data (capturing holidays and weather seasons).",
        "<strong>Root-cause signals:</strong> join hub weather data (METAR/INMET) and incoming aircraft lag — external drivers behind the current ~0.23 precision ceiling.",
        "<strong>Gradient Boosting and calibration:</strong> benchmark LightGBM/XGBoost with time-series cross-validation and probability calibration (Platt/isotonic) for cost-sensitive alerting."
      ],
      footerRepo: "GitHub · Previsao-Atrasos-Voos ↗",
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
      tbody.innerHTML = c.rows
        .map((row) => {
          const tagHtml = row.tag ? ` <span class="model-tag">${row.tag}</span>` : "";
          return `
            <tr${row.selected ? ' class="is-selected"' : ""}>
              <td>
                <div class="model-name">
                  <span>${row.name}${tagHtml}</span>
                  <span class="model-sub">${row.sub}</span>
                </div>
              </td>
              <td>${row.features}</td>
              <td class="num">${row.p}</td>
              <td class="num">${row.r}</td>
              <td class="num">${row.f1}</td>
              <td class="num">${row.acc}</td>
            </tr>
          `;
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
