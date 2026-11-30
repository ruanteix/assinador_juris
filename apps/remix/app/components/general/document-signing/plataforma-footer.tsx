/**
 * Rodapé exigido pela AGPL-3.0 e pelo acordo com a plataforma: referência textual
 * ao Documenso e link para o código-fonte desta versão modificada.
 * Ver MODIFICACOES.md na raiz do fork.
 */
export const PLATAFORMA_FORK_SOURCE_URL = 'https://github.com/ruanteix/assinador_juris';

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
