# Modificações em relação ao Documenso

Esta é uma versão modificada do Documenso Community Edition, licenciada sob
AGPL-3.0 (ver `LICENSE`). Os avisos de copyright e de licença originais foram mantidos.

## Alterações

1. **Título da página de assinatura** (`apps/remix/app/routes/_recipient+/_layout.tsx`):
   de "Sign Document - Documenso" para "Assinar documento".
2. **Rodapé de licença** (`apps/remix/app/components/general/document-signing/plataforma-footer.tsx`,
   usado em `apps/remix/app/routes/_recipient+/sign.$token+/_index.tsx`): texto
   "Baseado no Documenso (AGPL-3.0)" com link para o código-fonte desta versão.

## Não alterado

- Motor de assinatura, validação de campos, API, webhooks e tradução.
- O badge "Powered by Documenso" foi mantido por decisão do responsável pelo projeto.
- Nenhum recurso de `packages/ee/` foi ativado ou modificado.

## Build

3. **Dockerfile** (`docker/Dockerfile`): `chown` de `/app` antes de `USER nodejs`, para o `npm ci`
   rodar sem erro de permissão. Sem isso, o build falhou no Docker do Colima.
