# Padrão — Ritual de migration (o formato-exemplo deste repo)

> **O quê:** procedimento obrigatório para toda mudança de schema em qualquer
> projeto com Supabase/Postgres versionado. É o padrão #1 do índice — serviu de
> molde ao ritual de 28 migrations num projeto inteiro, com 0 falha em produção.

## Por quê

- Migrations quebram produção em silêncio se aplicadas "na hora do merge".
- Sem preflight, descobre-se conflito já com o deploy rodando.
- Sem pgTAP automatizado, o "parece certo" vira regressão na próxima migration.
- Numeração criada de memória = duas migrations com o mesmo número.

## Passos (ordem importa — é esta)

1. **Conferir a numeração real** na pasta `supabase/migrations/` — próximo número
   livre **listado no disco**, nunca de memória de sessão anterior.
2. **Criar a trilha completa:**
   - `preflight/NNNN_preflight.sql` — verifica pré-condições (existe a coluna/tabela
     anterior? versão do PG?) e **falha alto** se algo estiver errado;
   - `supabase/migrations/NNNN_<nome>.sql` — o DDL (idempotente com
     `create table if not exists` onde fizer sentido);
   - `supabase/tests/NNNN_test.sql` — pgTAP;
   - `rollback/NNNN_rollback.sql` — reversão enquanto ela for reversível.
3. **Banco de staging primeiro:** preflight → migration → teste, nesta ordem,
   no banco de desenvolvimento.
4. **pgTAP com gate numérico:** a query API de apoio devolve só o **último**
   result set → acumular asserts em `create temp table _out (line text)` e devolver
   `count(*)` / `falhas` na última linha. **Gate = `falhas = 0`** — nunca
   interpretar "deu ok" sem fechar a conta.
5. **Produção ANTES do merge** (regra de ouro): aplicar a MESMA trilha em produção
   enquanto o código novo ainda não está no ar — assim o deploy nunca encontra
   schema inexistente, e um schema extra inofensivo nunca quebra o código antigo.
6. **Validação de código** antes do merge: `type-check` → `lint` → `build` →
   suíte E2E completa, com o dev server parado antes do build.
7. **Merge** (único gatilho de deploy) → CI → deploy → conferir produção.

## Pegadinhas (as que custaram tempo de verdade)

- **Helper da query API exige pwsh 7** (`pwsh -File …`): no Windows PowerShell 5.1
  o `ConvertTo-Json` serializa o SQL como objeto `{"value":…}` e a API responde 400;
  `Content-Type` tem de ser parâmetro `-ContentType`, não hashtable.
- **Preflight idiomático `case…1/0` quebra no PG17** (const-folding) — usar
  `DO/raise exception`.
- **Order by/colunas novas precisam de cast** quando a coluna é `char` vs `integer`
  — o erro 42883/42703 aparece só na produção, se o teste cobrir o caminho feliz.
- **Alteração de função testada por pgTAP:** se a migration antiga ficou com versão
  diferente entre as bases, o assert falha — reaplicar e limpar dados duplicados
  que a versão antiga criou (contar referências antes de apagar).

## Onde foi usado

Projeto-piloto: 28 migrations (0001→0028) nas duas bases, pgTAP por migration,
0 falha em produção — do RBAC ao schema de frete. Detalhes de execução ficam nos
AGENTS.md de cada projeto (não aqui — aqui fica só o padrão).
