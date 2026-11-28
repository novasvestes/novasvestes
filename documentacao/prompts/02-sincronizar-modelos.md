# PROMPT 02 — Sincronizar a FORMA (o projeto evoluiu → atualizar os modelos)

> Colar quando a estrutura dos documentos do projeto mudou e isso deve valer para
> TODOS os futuros (ex.: roadmap ganhou seção "Entregas datadas", AGENTS ganhou
> seção "Pegadinhas do helper"). Produz o diff da forma para aplicar em `_modelos/`.

---

A documentação viva deste projeto evoluiu além do template original. Compare os
documentos reais em `[pasta documentação do projeto]` com os modelos em `_modelos/`
e devolva **apenas o delta da FORMA** (estrutura, seções, campos, convenções) —
nunca o conteúdo/dados deste projeto.

Passos:
1. Liste as seções de cada documento real vs. seu modelo correspondente
   (AGENTS, parecer, roadmap, PRD, auditoria).
2. Marque: [NOVA SEÇÃO] · [CAMPO NOVO] · [FORMATO MUDOU] · [REMOVIDO] — com a
   linha-fonte (arquivo:linha) do documento real que motivou a mudança.
3. Para cada delta, escreva o trecho de modelo já anonimizado (com `[placeholder]`),
   pronto para colar.
4. Aponte se `prompts/01` precisa do mesmo ajuste (ex.: nova seção no item 1..5).
5. Liste o que NÃO deve ir para o modelo (conteúdo específico deste projeto).

Formato de saída: um bloco por arquivo, com o texto final atualizado do modelo.
