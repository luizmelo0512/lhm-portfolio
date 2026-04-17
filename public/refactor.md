# Prompt de Refatoração: Portfolio Master UI/UX (React/Next.js)

## 1. Contexto do Projeto
Você deve atuar como um Desenvolvedor Frontend Senior e Designer UI/UX. O objetivo é remodelar completamente um portfólio React/Next.js existente, transformando-o em uma experiência imersiva, performática e visualmente impactante. 

**Brand Identity:** - **Nome:** LHM Group / LHM
- **Estética:** "Oceanic Tech" (Dark mode profundo, tons de azul ciano, destaques em dourado, referências sutis a elementos de força e precisão como um tridente).
- **Foco Profissional:** Fullstack (Frontend: React/Next.js/TS; Backend: Java/Spring Boot).

---

## 2. Passo a Passo de Execução

### Passo 1: Auditoria e Limpeza
- Analise a estrutura de pastas atual (`/components`, `/pages` ou `/app`).
- Remova componentes legados que não seguem o novo design system.
- Configure/Atualize o `tailwind.config.js` com a nova paleta:
  - `primary`: #00d2ff (Azul Oceano)
  - `accent`: #d4af37 (Dourado/Gold)
  - `bg-deep`: #0a0a0b (Fundo principal)

### Passo 2: Camada de Dados (`/src/data/projects.ts`)
Crie um arquivo central de dados para os projetos. Cada projeto deve seguir esta estrutura:
- `title`, `description` (breve e impactante), `bgImage` (URL da imagem de fundo), `languages` (array de objetos com {name, color}), `slug` (para URL dinâmica) e `category` (Profissional ou Pessoal).

### Passo 3: Componente `ProjectCard.tsx` (O Coração do Portfólio)
Crie um card de projeto com as seguintes especificações:
- **Aspect Ratio:** 16/9 ou similar.
- **Background:** A imagem de fundo deve ter um `overlay` de gradiente linear (transparente no topo para preto opaco na base).
- **Animação (Framer Motion):** `whileHover={{ scale: 1.03 }}`.
- **Conteúdo Inferior:** Título e descrição posicionados sobre a parte escura do gradiente.
- **Language Bar:** Uma barra horizontal fina (2px ou 3px) na extremidade inferior do card. A barra deve ser segmentada ou mudar de cor dinamicamente com base nas linguagens (ex: se o projeto usa TS e Java, a barra é metade azul, metade laranja).

### Passo 4: Estrutura de Páginas (Navegação Separada)
1.  **Home (`/`):** Hero section minimalista com animações de texto e CTA para os projetos.
2.  **Galeria de Projetos (`/projetos`):** - Grid responsivo exibindo os `ProjectCard`.
    - Filtros por categoria (Trabalhos Realizados vs. Projetos Pessoais).
3.  **Página de Detalhes (`/projetos/[slug]`):** - Layout de "Case Study".
    - Header com imagem em parallax.
    - Seção de descrição técnica detalhada (preparada para Markdown/MDX futuramente).

### Passo 5: Refatoração da Navbar e Layout
- Implemente uma Navbar com `backdrop-filter: blur(10px)` (Glassmorphism).
- O logo "LHM" deve ter um brilho sutil em dourado.
- Adicione transições de página suaves (Page Transitions) usando `AnimatePresence` do Framer Motion.

---

## 3. Especificações Técnicas Adicionais

- **Tipografia:** Use a fonte 'Inter' ou 'Geist' para o corpo e uma fonte mais robusta (como 'Archivo Black') para títulos.
- **Responsividade:** O grid deve ser 1 coluna (mobile), 2 colunas (tablet) e 3 colunas (desktop 1440px+).
- **Imagens:** Utilize o componente `next/image` para otimização de carregamento, com `placeholder="blur"` onde disponível.

---

## 4. Comandos de Início de Tarefa
1. Comece atualizando o arquivo `tailwind.config.js` com a paleta de cores e fontes mencionadas.
2. Em seguida, crie o arquivo de mock `projects.ts` incluindo pelo menos 3 projetos de exemplo (ex: Um sistema financeiro chamado "My Finance", um projeto em Java/Spring e um projeto Frontend React).
3. Prossiga para a criação do componente `ProjectCard`.