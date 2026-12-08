# Athos José de Araújo — Portfólio Acadêmico

Site acadêmico pessoal hospedado via **GitHub Pages** em [athosjda.github.io](https://athosjda.github.io).

O layout adota uma abordagem híbrida inspirada no [AcademicPages](https://github.com/academicpages/academicpages.github.io) (barra lateral acadêmica fixa com foto, afiliação e links) e no [Hugo Blox Academic CV](https://github.com/HugoBlox/hugo-theme-academic-cv) (estética contemporânea, cartões de pesquisa/publicações, filtros interativos, citações BibTeX e modo claro/escuro).

## Recursos

- **Bilíngue (PT-BR / EN):** alternância instantânea com persistência em `localStorage`.
- **Modo Claro & Escuro:** detecção automática da preferência do sistema + alternador manual sem *flash* visual.
- **Publicações com Filtros & BibTeX:** filtragem por categoria (artigos completos, resumos expandidos, resumos/TCC e apresentações) e modal de citação BibTeX com cópia em um clique.
- **Projetos de Software & Extensão:** separação entre repositórios do GitHub e projetos de extensão/ensino.
- **CV pronto para impressão / PDF:** botão *Imprimir / Salvar CV* com folha de estilos `@media print`.
- **Zero dependências de build:** HTML5, CSS3 e JavaScript puro + dados estruturados em `js/data.js`, pronto para deploy direto no GitHub Pages.

## Estrutura do Projeto

```text
athosjda.github.io/
├── index.html          # Estrutura semântica da página
├── css/
│   └── styles.css      # Sistema visual, responsivo, dark mode e @media print
├── js/
│   ├── data.js         # Dados bilíngues (editar aqui para atualizar o site)
│   └── main.js         # Renderização, filtros, idioma, tema e modal BibTeX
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
