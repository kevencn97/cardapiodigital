import { createContext, useContext, useEffect, useState } from 'react';

type TipoTema = 'claro' | 'escuro';

interface ContextoTema {
  tema: TipoTema;
  alternarTema: () => void;
}

const ContextoTema = createContext<ContextoTema | undefined>(undefined);

export function ProvedorTema({
  children,
  valorPadrao = 'claro',
  ...props
}: {
  children: React.ReactNode;
  valorPadrao?: TipoTema;
} & React.ComponentProps<'div'>) {
  const [tema, setTema] = useState<TipoTema>(valorPadrao);

  // Carregar tema salvo do localStorage na inicialização
  useEffect(() => {
    const temaSalvo = localStorage.getItem('cardapio-tema') as TipoTema;
    if (temaSalvo && (temaSalvo === 'claro' || temaSalvo === 'escuro')) {
      setTema(temaSalvo);
    }
  }, []);

  // Aplicar tema ao documento
  useEffect(() => {
    const elementoRaiz = window.document.documentElement;
    
    // Remover classes anteriores
    elementoRaiz.classList.remove('dark');
    
    // Aplicar nova classe se necessário
    if (tema === 'escuro') {
      elementoRaiz.classList.add('dark');
    }
    
    // Salvar no localStorage
    localStorage.setItem('cardapio-tema', tema);
  }, [tema]);

  const alternarTema = () => {
    setTema(temaAtual => temaAtual === 'claro' ? 'escuro' : 'claro');
  };

  const valor = {
    tema,
    alternarTema,
  };

  return (
    <ContextoTema.Provider {...props} value={valor}>
      {children}
    </ContextoTema.Provider>
  );
}

export const usarTema = () => {
  const contexto = useContext(ContextoTema);
  if (contexto === undefined) {
    throw new Error('usarTema deve ser usado dentro de um ProvedorTema');
  }
  return contexto;
};