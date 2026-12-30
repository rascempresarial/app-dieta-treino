# FitClub

Sistema web (PWA) de saúde/fitness com duas frentes: **nutricionista** e **personal trainer**,
mais o portal do paciente/aluno. Primeira versão completa do front-end, **sem banco de dados**:
os registros salvam no `localStorage` do aparelho e os pacientes/alunos dos painéis são
fictícios, rotulados como demonstração.

## O que já funciona

- Acesso por CPF: tela de login minimalista com um único campo de CPF
  (teclado numérico, máscara automática 000.000.000-00 ao digitar só os
  11 números, validação dos dígitos verificadores). No primeiro acesso a
  pessoa se cadastra com nome, e-mail, perfil e CPF; o CPF vira o ID de
  acesso dela e nas próximas vezes ela entra só com o CPF, direto no perfil
  vinculado (sem escolha de perfil no login). Sem banco ainda, os cadastros
  ficam no `localStorage` do aparelho e qualquer CPF válido pode se cadastrar
  para testar. O CPF nunca aparece completo na tela: pop-up de perfil e seção
  de rotina mostram só a forma mascarada (***.***.000-00)
- CPFs de demonstração (fictícios, sequenciais, só para teste; também ficam
  visíveis de forma discreta na tela de login, em "Testar a demonstração",
  com toque para entrar): aluno/paciente `123.456.789-09`, nutricionista
  `987.654.321-00`, personal `111.222.333-96`
- Migração: os códigos antigos de 12 caracteres (NUTR/PERS/ALUN-DEM0-2026)
  deixaram de funcionar; o acesso agora é só por CPF
- Banco de alimentos brasileiro embutido (`assets/foods.js`, 100+ alimentos,
  valores de referência por 100 g inspirados em TACO/IBGE): a nutricionista
  busca, vê macros e micronutrientes, adiciona alimentos com quantidade a cada
  refeição do paciente e cria opções de substituição por refeição; totais da
  refeição e do dia recalculam e o paciente vê plano + trocas na aba Dieta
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
2. Tabelas: `authorized_cpfs` (CPF como identificador, papel
   paciente/nutricionista/personal, nome, e-mail, ativo), `profiles`,
   `patients`, `meal_plans`, `workouts`, `exercise_checks`, `set_logs`,
   `daily_checks`, `streaks`, `badges`, `weight_log`, `progress_photos`
   (Storage).
3. Liberação por cadastro prévio: o CPF precisa estar previamente cadastrado
   e ativo em `authorized_cpfs` para o acesso ser liberado; CPF não cadastrado
   não entra. No primeiro acesso, a pessoa confirma os dados vinculados ao
   CPF autorizado. Primeira leva de ~150 usuários cadastrada pelo dono do
   sistema e pelos profissionais.
4. Row Level Security: paciente só vê os próprios dados; profissional vê os
   seus pacientes/alunos.
5. Trocar o `localStorage` por chamadas à API do Supabase. O CPF identifica a
   pessoa, mas CPF sozinho NÃO é autenticação segura para produção com dados
   de saúde: a liberação depende do cadastro prévio + autenticação adequada
   no Supabase Auth (e-mail/senha ou link mágico) + RLS.
6. LGPD: CPF é dado pessoal e dado de saúde é sensível — base legal,
   consentimento, política de privacidade, minimização (nunca exibir o CPF
   completo na tela, só mascarado) e exclusão de conta antes de abrir para
   usuários reais.

## Estrutura

- `index.html` — entrada
- `styles.css` — identidade visual das duas frentes
- `app.js` — toda a lógica do front-end
- `assets/gifs.js` — GIFs de execução embutidos (data URI)
- `assets/foods.js` — banco de alimentos brasileiro de referência
- `assets/exercises/` — GIFs originais
- `manifest.webmanifest`, `sw.js`, `icon.svg` — PWA
