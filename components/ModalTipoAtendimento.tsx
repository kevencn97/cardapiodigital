import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Store, Package, MapPin, Clock } from 'lucide-react';

export type TipoAtendimento = 'local' | 'viagem';

interface ModalTipoAtendimentoProps {
  aberto: boolean;
  aoFechar: () => void;
  aoConfirmar: (tipo: TipoAtendimento) => void;
  valorTotal: number;
  quantidadeItens: number;
}

export default function ModalTipoAtendimento({ 
  aberto, 
  aoFechar, 
  aoConfirmar, 
  valorTotal, 
  quantidadeItens 
}: ModalTipoAtendimentoProps) {
  return (
    <Dialog open={aberto} onOpenChange={aoFechar}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Como você vai consumir?</DialogTitle>
          <DialogDescription className="text-center">
            Escolha uma das opções abaixo para finalizar seu pedido
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Resumo do pedido */}
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <p className="text-sm text-muted-foreground mb-1">
              {quantidadeItens} {quantidadeItens === 1 ? 'item' : 'itens'} no seu pedido
            </p>
            <p className="font-semibold">Total: R$ {valorTotal.toFixed(2)}</p>
          </div>

          <div className="grid gap-3">
            {/* Opção: Consumir no Local */}
            <Card 
              className="cursor-pointer transition-colors hover:bg-primary/5 border-2 hover:border-primary/20"
              onClick={() => aoConfirmar('local')}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                  <Store className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="font-medium">Consumir no Local</h4>
                  <p className="text-sm text-muted-foreground">
                    Aproveite no conforto do nosso restaurante
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>Mesa identificada automaticamente</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Opção: Para Viagem */}
            <Card 
              className="cursor-pointer transition-colors hover:bg-primary/5 border-2 hover:border-primary/20"
              onClick={() => aoConfirmar('viagem')}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full">
                  <Package className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="font-medium">Para Viagem</h4>
                  <p className="text-sm text-muted-foreground">
                    Retire no balcão quando estiver pronto
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Tempo médio: 15-25 minutos</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={aoFechar} className="flex-1">
              Voltar ao carrinho
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Seu pedido será enviado para a cozinha após a confirmação
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}