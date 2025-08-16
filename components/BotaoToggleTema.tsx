import React from 'react';
import { Button } from './ui/button';
import { Sun, Moon } from 'lucide-react';
import { usarTema } from './GerenciadorTema';

export function BotaoToggleTema() {
  const { tema, alternarTema } = usarTema();

  const ehModoEscuro = tema === 'escuro';

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={alternarTema}
      className="w-9 h-9 p-0 transition-all duration-200 hover:scale-105"
      title={ehModoEscuro ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
    >
      {ehModoEscuro ? (
        <Sun className="h-4 w-4 text-yellow-500" />
      ) : (
        <Moon className="h-4 w-4 text-slate-600 dark:text-slate-400" />
      )}
      <span className="sr-only">
        {ehModoEscuro ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
      </span>
    </Button>
  );
}