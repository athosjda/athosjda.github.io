# Athos José de Araújo — Portfólio Acadêmico

Site acadêmico pessoal hospedado via **GitHub Pages** em [athosjda.github.io](https://athosjda.github.io).

O layout adota uma abordagem híbrida inspirada no [AcademicPages](https://github.com/academicpages/academicpages.github.io) (barra lateral acadêmica fixa com foto, afiliação e links) e no [Hugo Blox Academic CV](https://github.com/HugoBlox/hugo-theme-academic-cv) (estética contemporânea, cartões de pesquisa/publicações, filtros interativos, citações BibTeX e modo claro/escuro).

## Recursos

- **Paleta "Euler & Turing" (Azul-Índigo + Ardósia + Âmbar/Ouro):** calibrada para leitura editorial, fórmulas matemáticas e blocos de código em modo claro (`#F9FAFB` / `#1E40AF` / `#B45309`) e modo escuro (`#0F172A` / `#60A5FA` / `#FBBF24`).
- **Tipografia Acadêmica & KaTeX:** títulos em *Newsreader*, texto em *Inter*, código/BibTeX em *JetBrains Mono* e equações ($P_4$, $H_{\ell,p}$, $(1+1)\text{-EA}$) renderizadas nativamente via **KaTeX**.
- **Bilíngue (PT-BR / EN):** alternância instantânea com persistência em `localStorage`.
- **Publicações com Filtros & BibTeX:** filtragem por categoria (artigos completos, resumos expandidos, resumos/TCC e apresentações) e modal de citação BibTeX com cópia em um clique.
- **Projetos de Software & Extensão:** separação entre repositórios do GitHub e projetos de extensão/ensino.
- **CV pronto para impressão / PDF:** botão *Imprimir / Salvar CV* com folha de estilos `@media print`.
- **Zero dependências de build:** HTML5, CSS3 e JavaScript puro + dados estruturados em `js/data.js`, pronto para deploy direto no GitHub Pages.

## Estrutura do Projeto

```text
athosjda.github.io/
├── index.html          # Página inicial (Sobre, Pesquisa, Ensino e Habilidades)
├── publicacoes/
│   └── index.html      # Página dedicada de Publicações com filtros e BibTeX
├── projetos/
│   ├── index.html      # Página dedicada de Projetos e Estudos de Caso
│   ├── previsao-atrasos-voos/
│   │   ├── index.html      # Estudo de caso D15 (ANAC) — HTML estático PT + EN
│   │   ├── case-study.js   # Alternância PT/EN, tema sincronizado e KaTeX
│   │   └── img/            # Gráficos reais extraídos da EDA
│   └── tc-ecmp/
│       ├── index.html      # Estudo de caso do TCC ((1+1)-EA vs. Blossom)
│       └── case-study.js   # Alternância PT/EN, tema sincronizado e KaTeX
├── css/
│   └── styles.css      # Sistema visual, responsivo, dark mode, estudos de caso e @media print
├── js/
│   ├── data.js         # Dados bilíngues (editar aqui para atualizar o site)
│   └── main.js         # Renderização multipágina, filtros, idioma, tema e modal BibTeX
├── images/
│   └── me.jpg          # Foto de perfil (substitua mantendo o nome para atualizar)
└── assets/
    └── favicon.svg     # Ícone geométrico inspirado em Teoria dos Grafos
```

## Como Atualizar o Conteúdo

1. **Publicações, projetos, formação ou bio:** edite o arquivo `js/data.js`. Cada entrada possui suporte a `pt` e `en`.
2. **Foto de perfil:** substitua o arquivo `images/me.jpg` (recomendado formato quadrado, mínimo 400×400 px).
3. **Preview local:** abra `index.html` diretamente no navegador ou execute:
   ```bash
   python -m http.server 8000
   ```
   e acesse `http://localhost:8000`.
4. **Publicação no GitHub Pages:** basta fazer `git push origin main`.
