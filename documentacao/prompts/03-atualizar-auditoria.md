# PROMPT 03 — Ciclo da auditoria CISA (a cada entrega do projeto)

> A auditoria é o documento mais vivo: clonar o template com a data real a cada
> ciclo e fazer o delta. O HTML original tem o comentário de uso no topo — este
> prompt dá o fluxo completo.

---

Nova entrega concluída em `[data]` do projeto `[X]`. Rode o ciclo da auditoria:

1. **Clonar** `_modelos/auditoria-cisa-AAAA-MM-DD.html` →
   `auditoria-cisa-[data real].html` na pasta de documentação do projeto
   (a anterior fica como histórico — não sobrescrever).
2. **Atualizar chips/KPIs** com números EXECUTADOS nesta data:
   build (rotas), suíte E2E (checks/suítes/falhas), pgTAP, migrations
   (`0001→[n]`), tabelas + RLS (count no banco), vereditos por módulo.
   Número novo só de execução real — rodar o que for preciso para tê-los.
3. **Novo módulo/entrega:** adicionar ao array `MODULOS` no formato
   `{id, n, t, v, vc:"ok|par|bad", html:...}` com evidências `arquivo:linha`
   e checks.
4. **Pendências:** riscar as resolvidas (`<s>` + **RESOLVIDA em [data]** +
   como foi resolvida); adicionar as novas com dono e ação.
5. **Rodapé:** data de atualização + as evidências novas (quantidade de suítes,
   migrations, contagem de tabelas).
6. **Gráfico de suítes:** incluir a suíte nova no array de `barraSuítes()` —
   a escala recalcula sozinha; conferir o `viewBox`/height se o número de
   suítes crescer (altura = suítes × 24 + margem para o TOTAL).
7. **Resumo ao cliente** no fim: veredito por módulo, o que mudou desde a
   auditoria anterior e as 3 pendências críticas.

Nada de estimativa: cada afirmação vem de check executado ou `arquivo:linha`.
