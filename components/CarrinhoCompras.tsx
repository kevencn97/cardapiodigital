import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { X, ShoppingCart, Plus, Minus, Trash2, Send, Receipt, RotateCcw, MessageSquare, UtensilsCrossed } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Prato } from './CardapioDigital';
import { ItemPedidoEnviado } from '../App';

export interface ItemCarrinho extends Prato {
  quantidade: number;
  observacoes?: string;
}

interface CarrinhoComprasProps {
  itensCarrinho: ItemCarrinho[];
  aoFechar: () => void;
  aoAtualizarQuantidade: (id: number, novaQuantidade: number) => void;
  aoRemoverItem: (id: number) => void;
  aoLimparCarrinho: () => void;
  aoFinalizarPedido: () => void;
  aoEncerrarComanda: () => void;
  pedidosEnviados: ItemPedidoEnviado[];
}

export default function CarrinhoCompras({ 
  itensCarrinho, 
  aoFechar, 
  aoAtualizarQuantidade,
  aoRemoverItem,
  aoLimparCarrinho,
  aoFinalizarPedido,
  aoEncerrarComanda,
  pedidosEnviados
}: CarrinhoComprasProps) {
  const totalItens = itensCarrinho.reduce((total, item) => total + item.quantidade, 0);
  const valorTotal = itensCarrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  
  const totalPedidosEnviados = pedidosEnviados.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  const valorTotalComanda = valorTotal + totalPedidosEnviados;

  const temPedidosEnviados = pedidosEnviados.length > 0;
  const temItensNoCarrinho = itensCarrinho.length > 0;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between border-b shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            <CardTitle>Minha Comanda</CardTitle>
            {totalItens > 0 && (
              <Badge variant="secondary">{totalItens} {totalItens === 1 ? 'item' : 'itens'}</Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            {temItensNoCarrinho && (
              <Button
                variant="ghost"
                size="sm"
                onClick={aoLimparCarrinho}
                className="text-muted-foreground hover:text-destructive"
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Limpar
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={aoFechar}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-auto p-0">
          {/* Pedidos Enviados */}
          {temPedidosEnviados && (
            <div className="border-b bg-green-50">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-green-600 hover:bg-green-700">
                    Pedidos Enviados
                  </Badge>
                  <span className="text-sm text-green-700">
                    {pedidosEnviados.length} {pedidosEnviados.length === 1 ? 'item' : 'itens'}
                  </span>
                </div>
                
                <div className="space-y-2">
                  {pedidosEnviados.map((item, indice) => (
                    <div key={`enviado-${item.idPedido}-${item.id}-${indice}`} className="flex items-start gap-3 text-sm">
                      <div className="w-12 h-12 rounded overflow-hidden shrink-0">
                        <ImageWithFallback
                          src={item.imagem}
                          alt={item.nome}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-green-800">{item.nome}</p>
                        <p className="text-green-600 text-xs">
                          {item.quantidade}x R$ {item.preco.toFixed(2)} = R$ {(item.preco * item.quantidade).toFixed(2)}
                        </p>
                        {item.observacoes && (
                          <div className="mt-1 text-xs text-green-600 bg-green-100 rounded px-2 py-1">
                            <MessageSquare className="w-3 h-3 inline mr-1" />
                            {item.observacoes}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-3 pt-3 border-t border-green-200 flex justify-between items-center">
                  <span className="text-sm font-medium text-green-700">Subtotal pedidos enviados:</span>
                  <span className="font-semibold text-green-700">
                    R$ {totalPedidosEnviados.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Itens no Carrinho (Não Enviados) */}
          {temItensNoCarrinho ? (
            <div>
              <div className="p-4 border-b bg-gray-50">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-gray-700">Itens para enviar</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={aoLimparCarrinho}
                    className="text-muted-foreground hover:text-destructive text-xs"
                  >
                    <RotateCcw className="w-3 h-3 mr-1" />
                    Limpar carrinho
                  </Button>
                </div>
              </div>
              <div className="divide-y">
                {itensCarrinho.map(item => (
                  <div key={`carrinho-${item.id}-${item.observacoes || ''}`} className="p-4">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                        <ImageWithFallback
                          src={item.imagem}
                          alt={item.nome}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{item.nome}</h4>
                        <p className="text-sm text-muted-foreground line-clamp-2">{item.descricao}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <p className="text-sm font-medium text-primary">
                            R$ {item.preco.toFixed(2)} cada
                          </p>
                          <div className="text-sm font-semibold">
                            Total: R$ {(item.preco * item.quantidade).toFixed(2)}
                          </div>
                        </div>
                        {item.observacoes && (
                          <div className="mt-2 text-xs text-muted-foreground bg-gray-100 rounded px-2 py-1">
                            <MessageSquare className="w-3 h-3 inline mr-1" />
                            {item.observacoes}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col gap-2 items-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => aoRemoverItem(item.id)}
                          className="p-1 h-auto text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => aoAtualizarQuantidade(item.id, item.quantidade - 1)}
                            className="w-8 h-8 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantidade}
                          </span>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => aoAtualizarQuantidade(item.id, item.quantidade + 1)}
                            className="w-8 h-8 p-0"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : !temPedidosEnviados ? (
            // Mensagem amigável para carrinho vazio
            <div className="flex flex-col items-center justify-center py-16 text-center px-6">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center mb-6">
                <UtensilsCrossed className="w-12 h-12 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Seu prato está esperando por você! 🍽️
              </h3>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Explore nosso delicioso cardápio e adicione alguns pratos incríveis ao seu carrinho
              </p>
              <Button onClick={aoFechar} className="px-8">
                Ver cardápio
              </Button>
            </div>
          ) : (
            <div className="p-4 text-center">
              <p className="text-muted-foreground">
                Todos os pedidos foram enviados para a cozinha.
              </p>
            </div>
          )}
        </CardContent>
        
        {/* Footer com totais e botões */}
        {(temItensNoCarrinho || temPedidosEnviados) && (
          <div className="border-t p-4 space-y-4 shrink-0">
            {/* Resumo de valores */}
            <div className="space-y-2">
              {temItensNoCarrinho && (
                <div className="flex justify-between items-center text-sm">
                  <span>Subtotal (itens para enviar):</span>
                  <span className="font-medium">R$ {valorTotal.toFixed(2)}</span>
                </div>
              )}
              
              {temPedidosEnviados && (
                <div className="flex justify-between items-center text-sm">
                  <span>Pedidos enviados:</span>
                  <span className="font-medium text-green-600">R$ {totalPedidosEnviados.toFixed(2)}</span>
                </div>
              )}
              
              <div className="border-t pt-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total da comanda:</span>
                  <span className="text-lg font-bold text-primary">
                    R$ {valorTotalComanda.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Botões de ação */}
            <div className="space-y-3">
              {temItensNoCarrinho && (
                <div className="flex gap-3">
                  <Button variant="outline" onClick={aoFechar} className="flex-1">
                    Continuar comprando
                  </Button>
                  <Button onClick={aoFinalizarPedido} className="flex-1">
                    <Send className="w-4 h-4 mr-2" />
                    Finalizar pedido
                  </Button>
                </div>
              )}
              
              {(temPedidosEnviados || !temItensNoCarrinho) && valorTotalComanda > 0 && (
                <div className="flex gap-3">
                  {!temItensNoCarrinho && (
                    <Button variant="outline" onClick={aoFechar} className="flex-1">
                      Continuar comprando
                    </Button>
                  )}
                  <Button 
                    onClick={aoEncerrarComanda} 
                    variant="secondary"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Receipt className="w-4 h-4 mr-2" />
                    Encerrar comanda
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}