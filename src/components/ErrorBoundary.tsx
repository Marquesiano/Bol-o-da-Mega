import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Erro inesperado ao carregar o bolão.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendly = 'Ocorreu um problema de comunicação com o banco de dados.';
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          friendly = parsed.error;
        }
      } catch {
        friendly = this.state.message;
      }

      return (
        <div className="min-h-screen bg-[#142844] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#f3efe6] border border-[#b8904a]/40 rounded-2xl p-6 space-y-4">
            <h1 className="text-lg font-bold text-[#142844]">
              Não foi possível concluir a ação
            </h1>
            <p className="text-sm text-[#142844]/80 leading-relaxed">{friendly}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full min-h-[44px] px-4 py-2.5 bg-[#b8904a] hover:bg-[#a6803e] text-[#142844] text-sm font-bold rounded-xl transition-colors cursor-pointer"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
