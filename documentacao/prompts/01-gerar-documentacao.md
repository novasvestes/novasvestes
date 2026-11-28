# PROMPT 01 — Gerar a documentação viva de um projeto NOVO

> Colar na IA do projeto novo, com a pasta `_modelos/` já copiada para dentro dele
> (ver `ROTINA-NOVO-PROJETO.md`, Parte B).

---

Você é o arquiteto-chefe de sistemas integrados deste projeto. Gere a documentação
viva do projeto em pt-BR, seguindo a ESTRUTURA dos modelos da pasta `_modelos/`
(`AGENTS.md`, `parecer-acesso-enterprise.md`, `roadmap-enterprise.md`,
`PRD-exemplo-modulo.md`, `auditoria-cisa-AAAA-MM-DD.html`) — copie a forma e o rigor,
NUNCA o conteúdo: nenhum dado, data, commit, número, CNPJ, endereço ou nome de outro
projeto pode sobrar; tudo vira `[placeholder]` preenchido com a realidade DESTE repo.

Regras inegociáveis:
1. Primeiro explore o repo de ponta a ponta (rotas reais do build, migrations e
   pgTAP existentes, tabelas + RLS no banco, suítes E2E com contagem de checks).
   Número só de execução real ou leitura no código — nunca estimar.
2. Toda afirmação de "funciona" traz fonte (arquivo:linha ou "check executado");
   toda afirmação de "não existe" vem de busca negativa no código.
3. Data + status no cabeçalho de cada arquivo; todos são "doc viva": mudou a
   realidade do projeto, atualiza o documento.

Arquivos a gerar, nesta ordem:
1. AGENTS.md — memória operacional: fluxo obrigatório (trabalhar em branch de
   dev, type-check → lint → build → testes, ritual de migration preflight →
   migration → pgTAP nas duas bases ANTES do merge, merge é o único gatilho de
   deploy), regras permanentes de sessão, seções por domínio com pegadinhas,
   pendências nomeadas e contadores de teste.
2. parecer-acesso-enterprise.md — parecer técnico: diagnóstico verificado no
   código, fases de acesso/identidade, cronograma datado com o que já executou,
   matriz de papéis × módulos, pendências de decisão do cliente.
3. roadmap-enterprise.md — visão ponta a ponta: diagnóstico (existe vs. gap),
   fases com status CONCLUÍDA/PARCIAL, entregas datadas no formato
   "### Entrega DD/MM/AAAA — o quê · STATUS", pendências abertas e contadores
   de suíte/migrations.
4. PRD-<primeiro-módulo-prioritário>.md — o que já existe, requisitos, modelo de
   dados (número de migration LIVRE conferido na pasta de migrations), UX,
   testes (pgTAP + E2E nova + regressão da suíte), estimativas por etapa e
   decisões pendentes do cliente no fim (§).
5. auditoria-cisa-<AAAA-MM-DD>.html — relatório HTML autocontido: chips de KPI,
   módulos com veredito APROVADO/PARCIAL/REPROVADO, evidências arquivo:linha,
   gráfico de cobertura por suíte, lista de pendências e o "padrão de ouro"
   (só conta o que foi executado). Gere a base primeiro; ela é atualizada a
   cada entrega (clone com a data nova — ver comentários no topo do HTML).

No fim, entregue um resumo: as 3 pendências críticas que a documentação
identificou e qual o próximo passo técnico sugerido.
