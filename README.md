# Lucassantuss

Landing page de criação de sites, em HTML, CSS e JavaScript puros, com animações GSAP + ScrollTrigger.

## Como publicar

Os arquivos finais (`index.html`, `css/styles.css`, `js/main.js`) já estão gerados. Basta enviar a pasta para o GitHub/hospedagem.

## Como editar

O código-fonte fica em `src/`. Depois de editar, gere os arquivos finais:

```bash
npm install
npm run build   # gera index.html, css/styles.css e js/main.js
npm run watch   # rebuild automático ao salvar
```

## Estrutura

```
src/
  index.html            esqueleto, <head> e ordem das seções
  sections/             um arquivo por seção (header, hero, services, process, projects, about, contact, footer, whatsapp)
  styles/
    base/               tokens (cores, fonte, espaçamentos), reset, tipografia
    components/         botão, navbar, aparelhos, checks, rodapé, WhatsApp
    sections/           um CSS por seção
  scripts/
    core/               tokens.js (ritmo das animações) e motion.js (orquestrador)
    components/         menu mobile, âncoras, ano
    animations/         uma animação por seção + reveal.js (reveals por data-attribute)
assets/                 imagens .webp, ícones e fonte Schibsted Grotesk (local)
js/vendor/              GSAP, ScrollTrigger e SplitText (local, sem CDN)
```

## Padrão de animação

- `data-motion="lines"`: título revelado por linha, com máscara
- `data-motion="rise"`: texto que sobe suavemente
- `data-motion="mask"`: imagem revelada por máscara
- Ritmo global em `src/scripts/core/tokens.js`
- Tudo roda dentro de `gsap.matchMedia()`: com "reduzir movimento" a página fica estática e completa; sem JavaScript o conteúdo continua visível.
