/**
 * Rodapé exigido pela AGPL-3.0 e pelo acordo com a plataforma: referência textual
 * ao Documenso e link para o código-fonte desta versão modificada.
 * Ver MODIFICACOES.md na raiz do fork.
 */
// Atualizar para a URL pública do fork antes de publicar (Task 7, passo 4).
export const PLATAFORMA_FORK_SOURCE_URL = 'https://github.com/PLACEHOLDER/documenso-plataforma';

export const PlataformaFooter = () => {
  return (
    <footer className="fixed inset-x-0 bottom-32 z-30 lg:bottom-0 border-t bg-background/95 px-4 py-1 text-center text-muted-foreground text-[11px]">
      <p>
        Baseado no Documenso (AGPL-3.0).{' '}
        <a
          href={PLATAFORMA_FORK_SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground"
        >
          Código-fonte desta versão
        </a>
      </p>
    </footer>
  );
};
