import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { CheckCircle, Receipt, ChefHat, Clock } from 'lucide-react';

interface NotificacaoSistemaProps {
  tipo: 'pedido-enviado' | 'comanda-encerrada';
  valorTotal?: number;
  numeroPedido?: string;
  onFechar: () => void;
}

export default function NotificacaoSistema({ 
  tipo, 
  valorTotal, 
  numeroPedido, 
  onFechar 
}: NotificacaoSistemaProps) {
  const conteudoNotificacao = () => {
    if (tipo === 'pedido-enviado') {
      return {
        icone: <CheckCircle className="w-16 h-16 text-green-500" />,
        titulo: "Pedido Realizado com Sucesso!",
        descricao: `Seu pedido #${numeroPedido} foi enviado para a cozinha e está sendo preparado.`,
        detalhes: "Tempo estimado de preparo: 15-25 minutos",
        corFundo: "bg-gradient-to-br from-green-50 to-emerald-50",
        corBorda: "border-green-200"
      };
    } else {
      return {
        icone: <Receipt className="w-16 h-16 text-blue-500" />,
        titulo: "Comanda Encerrada!",
        descricao: "Sua experiência gastronômica foi finalizada com sucesso.",
        detalhes: `Valor total gasto: R$ ${valorTotal?.toFixed(2) || '0,00'}`,
        corFundo: "bg-gradient-to-br from-blue-50 to-indigo-50",
        corBorda: "border-blue-200",
        informacaoAdicional: "Obrigado pela preferência! Esperamos vê-lo novamente em breve."
      };
    }
  };

  const conteudo = conteudoNotificacao();

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className={`max-w-md w-full ${conteudo.corFundo} ${conteudo.corBorda} border-2 shadow-2xl animate-in zoom-in duration-500`}>
        <CardContent className="p-8 text-center space-y-6">
          {/* Ícone principal */}
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-background/80 rounded-full flex items-center justify-center shadow-lg">
              {conteudo.icone}
            </div>
          </div>

          {/* Conteúdo principal */}
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-foreground">
              {conteudo.titulo}
            </h2>
            
            <p className="text-muted-foreground leading-relaxed">
              {conteudo.descricao}
            </p>

            {/* Detalhes específicos */}
            <div className="bg-background/60 rounded-lg p-4 space-y-2">
              {tipo === 'pedido-enviado' ? (
                <div className="flex items-center justify-center gap-2 text-sm font-medium">
                  <Clock className="w-4 h-4" />
                  <span>{conteudo.detalhes}</span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 text-lg font-bold text-primary">
                    <Receipt className="w-5 h-5" />
                    <span>{conteudo.detalhes}</span>
                  </div>
                  
                  {conteudo.informacaoAdicional && (
                    <p className="text-sm text-muted-foreground italic">
                      {conteudo.informacaoAdicional}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <ChefHat className="w-4 h-4" />
                    <span>Restaurante Sabor & Arte</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Botões de ação */}
          <div className="space-y-3">
            {tipo === 'pedido-enviado' ? (
              <div className="space-y-3">
                <Button onClick={onFechar} className="w-full shadow-lg">
                  Continuar Navegando
                </Button>
                <p className="text-xs text-muted-foreground">
                  Você pode acompanhar o status do seu pedido no carrinho
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <Button onClick={onFechar} className="w-full shadow-lg">
                  Iniciar Nova Comanda
                </Button>
                <p className="text-xs text-muted-foreground">
                  Sua sessão será reiniciada e você poderá fazer novos pedidos
                </p>
              </div>
            )}
          </div>

          {/* Indicador de fechamento automático */}
          <div className="w-full bg-muted/50 rounded-full h-1">
            <div 
              className="h-1 bg-gradient-to-r from-primary to-primary/60 rounded-full animate-pulse"
              style={{ 
                width: '100%',
                animation: 'countdown 5s linear forwards'
              }}
            />
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        @keyframes countdown {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}