import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Clock, Repeat, ShoppingCart, MapPin, Package } from 'lucide-react';
import { ItemCarrinho } from './CarrinhoCompras';

interface HistoricoPedido {
  id: string;
  itens: ItemCarrinho[];
  valorTotal: number;
  tipoAtendimento: 'local' | 'viagem';
  dataHora: Date;
  numeroPedido: string;
}

interface HistoricoPedidosProps {
  aberto: boolean;
  aoFechar: () => void;
  historico: HistoricoPedido[];
  aoRepetirPedido: (itens: ItemCarrinho[]) => void;
}

export default function HistoricoPedidos({
  aberto,
  aoFechar,
  historico,
  aoRepetirPedido
}: HistoricoPedidosProps) {
  const formatarDataHora = (data: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(data);
  };

  const obterIconeTipoAtendimento = (tipo: 'local' | 'viagem') => {
    return tipo === 'local' ? MapPin : Package;
  };

  const obterTextoTipoAtendimento = (tipo: 'local' | 'viagem') => {
    return tipo === 'local' ? 'Consumir no Local' : 'Para Viagem';
  };

  return (
    <Dialog open={aberto} onOpenChange={aoFechar}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Histórico de Pedidos
          </DialogTitle>
          <DialogDescription>
            Seus pedidos anteriores estão aqui. Clique em "Repetir" para adicionar novamente ao carrinho.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {historico.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium mb-2">Nenhum pedido anterior</h3>
              <p className="text-sm text-muted-foreground">
                Seus pedidos aparecerão aqui após serem finalizados
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {historico.map((pedido) => {
                const IconeTipo = obterIconeTipoAtendimento(pedido.tipoAtendimento);
                
                return (
                  <Card key={pedido.id} className="overflow-hidden">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">
                            Pedido #{pedido.numeroPedido}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {formatarDataHora(pedido.dataHora)}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="flex items-center gap-1">
                            <IconeTipo className="w-3 h-3" />
                            {obterTextoTipoAtendimento(pedido.tipoAtendimento)}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      {/* Lista de itens do pedido */}
                      <div className="space-y-2 mb-4">
                        {pedido.itens.map((item, indice) => (
                          <div key={`${item.id}-${indice}`} className="flex justify-between items-center text-sm">
                            <div className="flex-1">
                              <span className="font-medium">{item.nome}</span>
                              {item.observacoes && (
                                <p className="text-xs text-muted-foreground">
                                  Obs: {item.observacoes}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <span>{item.quantidade}x</span>
                              <div className="font-medium">
                                R$ {(item.preco * item.quantidade).toFixed(2)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Total e botão repetir */}
                      <div className="flex items-center justify-between pt-3 border-t">
                        <div>
                          <span className="text-sm text-muted-foreground">Total: </span>
                          <span className="font-semibold">R$ {pedido.valorTotal.toFixed(2)}</span>
                        </div>
                        
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            aoRepetirPedido(pedido.itens);
                            aoFechar();
                          }}
                          className="flex items-center gap-1"
                        >
                          <Repeat className="w-3 h-3" />
                          Repetir pedido
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Botão fechar */}
          <div className="flex justify-center pt-4 border-t">
            <Button onClick={aoFechar} className="px-8">
              Fechar histórico
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}