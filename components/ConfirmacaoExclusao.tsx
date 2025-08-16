import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Trash2, Undo2, CheckCircle } from 'lucide-react';
import { ItemCarrinho } from './CarrinhoCompras';

interface ConfirmacaoExclusaoProps {
  aberto: boolean;
  aoFechar: () => void;
  item: ItemCarrinho | null;
  aoConfirmarExclusao: (id: number) => void;
  aoDesfazerExclusao: (item: ItemCarrinho) => void;
}

export default function ConfirmacaoExclusao({
  aberto,
  aoFechar,
  item,
  aoConfirmarExclusao,
  aoDesfazerExclusao
}: ConfirmacaoExclusaoProps) {
  const [itemExcluido, setItemExcluido] = useState<ItemCarrinho | null>(null);
  const [mostrarSucesso, setMostrarSucesso] = useState(false);
  const [tempoRestante, setTempoRestante] = useState(5);

  useEffect(() => {
    if (mostrarSucesso && tempoRestante > 0) {
      const timer = setTimeout(() => {
        setTempoRestante(prev => prev - 1);
      }, 1000);
      
      return () => clearTimeout(timer);
    } else if (tempoRestante === 0) {
      fecharTudo();
    }
  }, [mostrarSucesso, tempoRestante]);

  const confirmarExclusao = () => {
    if (item) {
      setItemExcluido(item);
      aoConfirmarExclusao(item.id);
      setMostrarSucesso(true);
      setTempoRestante(5);
    }
  };

  const desfazerExclusao = () => {
    if (itemExcluido) {
      aoDesfazerExclusao(itemExcluido);
      fecharTudo();
    }
  };

  const fecharTudo = () => {
    setItemExcluido(null);
    setMostrarSucesso(false);
    setTempoRestante(5);
    aoFechar();
  };

  if (!item && !mostrarSucesso) return null;

  return (
    <Dialog open={aberto} onOpenChange={fecharTudo}>
      <DialogContent className="sm:max-w-md">
        {mostrarSucesso ? (
          // Tela de sucesso com opção de desfazer
          <div className="space-y-4">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              
              <DialogTitle>Item removido com sucesso!</DialogTitle>
              <DialogDescription className="mt-2">
                <strong>{itemExcluido?.nome}</strong> foi removido do seu carrinho
              </DialogDescription>
            </div>

            <Alert>
              <Undo2 className="h-4 w-4" />
              <AlertDescription>
                Mudou de ideia? Você tem <strong>{tempoRestante} segundos</strong> para desfazer esta ação.
              </AlertDescription>
            </Alert>

            <div className="flex gap-3">
              <Button variant="outline" onClick={desfazerExclusao} className="flex-1 flex items-center gap-2">
                <Undo2 className="w-4 h-4" />
                Desfazer remoção
              </Button>
              <Button onClick={fecharTudo} className="flex-1">
                Continuar
              </Button>
            </div>

            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-1000 ease-linear"
                style={{ width: `${(tempoRestante / 5) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          // Tela de confirmação de exclusão
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-destructive" />
                Remover item do carrinho?
              </DialogTitle>
              <DialogDescription>
                Tem certeza que deseja remover este item do seu carrinho?
              </DialogDescription>
            </DialogHeader>

            {item && (
              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="font-medium">{item.nome}</div>
                  <div className="text-sm text-muted-foreground">
                    Quantidade: {item.quantidade} • R$ {(item.preco * item.quantidade).toFixed(2)}
                  </div>
                  {item.observacoes && (
                    <div className="text-xs text-muted-foreground mt-1">
                      Obs: {item.observacoes}
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={aoFechar} className="flex-1">
                    Cancelar
                  </Button>
                  <Button variant="destructive" onClick={confirmarExclusao} className="flex-1">
                    Sim, remover
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}