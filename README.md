# Firkløver Apoteket — Site

Site multilíngue (DA · EN · PT) com 14 páginas, design moderno e otimizado para mobile.

## Estrutura

```
firklover-apoteket/
├── index.html                    Forside (Home com carrossel)
├── sundhedsydelser.html          Sundhedsydelser (Serviços de saúde)
├── vacciner.html                 Vacciner (Vacinação)
├── medicingennemgang.html        Medicingennemgang (Revisão de medicamentos)
├── forsendelse.html              Forsendelse (Entrega)
├── apoteker.html                 Vores apoteker (Lista de lojas)
├── om-os.html                    Om os (Sobre nós)
├── kontakt.html                  Kontakt (Contato)
│
├── apoteker/                     Páginas individuais por loja
│   ├── soendergade.html          Søndergade 37, 8700 Horsens
│   ├── bankager.html             Bankagervej 111 (Føtex), 8700 Horsens
│   ├── braedstrup.html           Søndergade 32, 8740 Brædstrup
│   ├── oestbirk.html             H.C. Andersensvej 2A, 8752 Østbirk
│   ├── horsens-bilka.html        Høegh Guldbergsgade 10, 8700 Horsens
│   └── stensballe.html           Sundgårdsvej 1 (Super Brugsen), 8700 Horsens
│
└── assets/
    ├── style.css                 CSS único compartilhado
    ├── i18n-base.js              Traduções base (header, nav, footer)
    ├── main.js                   Lógica (carrossel, idiomas, FAQ)
    └── img/                      Imagens otimizadas
        ├── logo.png, logo-dark.png
        ├── kerly-main.jpg, kerly-front.jpg, kerly-inside.jpg, kerly-with-logo.jpg
        └── store-sondergade.jpg, store-braedstrup.jpg, store-ostbirk.jpg
```

## Idiomas

Cada página tem suporte a **três línguas**:
- **DA** (Dansk) — idioma padrão
- **EN** (English)
- **PT** (Português)

A escolha é guardada em `localStorage` (`fk-lang`) e persiste entre páginas.

## Como hospedar

### Opção 1 — Vercel / Netlify Drop (mais fácil)
1. Vai em https://app.netlify.com/drop ou https://vercel.com
2. Arrasta a pasta `firklover-apoteket/` inteira
3. Pronto — o site fica online com HTTPS automático

### Opção 2 — Dentro do servidor Express atual
1. Renomeia a pasta para algo neutro (ex.: `farmacia/`)
2. Coloca dentro de `public/`:
   ```
   public/farmacia/index.html
   public/farmacia/assets/...
   public/farmacia/apoteker/...
   ```
3. Faz commit e push no GitHub
4. Railway faz redeploy automático
5. Acessa em `seu-dominio.com/farmacia/`

### Opção 3 — Domínio próprio
Recomendo um domínio próprio para a farmácia (por ex.: `firkloverapoteket.dk`). Aí joga só a pasta no Vercel/Netlify e aponta o DNS para lá.

## Editar conteúdo

- **Texto traduzido**: editar os dicionários `I18N_PAGE` no início do `<script>` em cada HTML, ou `assets/i18n-base.js` para textos compartilhados (header, nav, footer)
- **Imagens**: substituir os arquivos em `assets/img/` mantendo os mesmos nomes
- **Estilos**: editar `assets/style.css` (todos os HTMLs herdam dele)
- **Adicionar páginas**: copiar uma página existente, ajustar o nav e o conteúdo

## Tecnologias

- HTML estático — sem build, sem dependências
- Fontes Google: Newsreader (display) + Manrope (texto)
- JavaScript vanilla — sem React, jQuery ou frameworks
- CSS único compartilhado por todas as páginas
- Cores e tipografia derivadas do logo da Kerly

## Telefone/email das lojas

Os dados (endereço, telefone, e-mail, horários, serviços por loja) foram extraídos do site oficial **apoteket.dk** e estão atualizados.

---

**Total**: 14 páginas + 2,5 MB de assets · Pronto para deploy.
