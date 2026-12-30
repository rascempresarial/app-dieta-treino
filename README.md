# Portal da Saúde dos Deuses

Sistema web (PWA) de saúde/fitness com duas frentes: **nutricionista** e **personal trainer**,
mais o portal do paciente/aluno. Primeira versão completa do front-end, **sem banco de dados**:
os registros salvam no `localStorage` do aparelho e os pacientes/alunos dos painéis são
fictícios, rotulados como demonstração.

## O que já funciona

- Cadastro simples (nome, e-mail, perfil: paciente/aluno, nutricionista, personal)
- Portal do usuário: tela Hoje, frase motivacional, ofensivas estilo Duolingo
  (academia só nos dias programados, creatina, água 3 L+), checks de refeições/creatina/água
- Modo Academia: treino do dia, GIF de execução, registro de cargas por série com recorde,
  check por exercício e cronômetro de descanso (compostos 2–3 min, isoladores 60–90 s)
- Finalizar treino: animação de celebração + foto do momento (câmera/galeria) com card
  de compartilhamento estilo Strava (baixar ou compartilhar a imagem)
- Dieta: cardápio, macros, lista de compras do ticket com check
- Insígnias, peso com gráfico, aba Mente com check-in emocional e respiração guiada
- Painel da nutricionista: pacientes, adesão, plano alimentar, anotações
- Painel do personal: alunos, treino da semana, cargas/recordes, frequência, anotações
- Identidade visual da referência: personal preto + verde-limão; nutricionista branco +
  rosa claro com cinza/preto no contraste; barra inferior com botão central circular
- PWA: instalável no iPhone pelo link (manifest + service worker + ícone)

## Rodar localmente

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Deploy

GitHub Pages via GitHub Actions (`.github/workflows/pages.yml`): todo push na `main`
publica o site. Em repositório **privado**, o GitHub Pages exige plano pago
(GitHub Pro/Team/Enterprise); no plano gratuito, Pages só funciona em repositório público.

## Próxima etapa: banco de dados (Supabase)

1. Criar projeto no Supabase (conta do dono do sistema).
2. Tabelas: `profiles` (papel: paciente/nutricionista/personal), `patients`,
   `meal_plans`, `workouts`, `exercise_checks`, `set_logs`, `daily_checks`,
   `streaks`, `badges`, `weight_log`, `progress_photos` (Storage).
3. Row Level Security: paciente só vê os próprios dados; profissional vê os seus
   pacientes/alunos. Cadastro por convite para a primeira leva (~150 usuários).
4. Trocar o `localStorage` por chamadas à API do Supabase e o cadastro local por
   autenticação real (e-mail/senha ou link mágico).
5. LGPD: dado de saúde é sensível — consentimento, política de privacidade e
   exclusão de conta antes de abrir para usuários reais.

## Estrutura

- `index.html` — entrada
- `styles.css` — identidade visual das duas frentes
- `app.js` — toda a lógica do front-end
- `assets/gifs.js` — GIFs de execução embutidos (data URI)
- `assets/exercises/` — GIFs originais
- `manifest.webmanifest`, `sw.js`, `icon.svg` — PWA
