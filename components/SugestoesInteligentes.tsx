import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Plus, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Prato } from './CardapioDigital';

interface SugestoesInteligentesProps {
  aberto: boolean;
  aoFechar: () => void;
  pratoAdicionado: Prato | null;
  sugestoes: Prato[];
  aoAdicionarSugestao: (prato: Prato) => void;
}

export default function SugestoesInteligentes({
  aberto,
  aoFechar,
  pratoAdicionado,
  sugestoes,
  aoAdicionarSugestao
}: SugestoesInteligentesProps) {
  if (!pratoAdicionado) return null;

  return (
    <Dialog open={aberto} onOpenChange={aoFechar}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            Que tal complementar seu pedido?
          </DialogTitle>
          <DialogDescription>
            Baseado no <strong>{pratoAdicionado.nome}</strong> que você escolheu, 
            selecionamos algumas sugestões perfeitas para acompanhar!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Prato adicionado */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded overflow-hidden">
                <ImageWithFallback
                  src={pratoAdicionado.imagem}
                  alt={pratoAdicionado.nome}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-medium text-green-800">{pratoAdicionado.nome}</p>
                <p className="text-sm text-green-600">✓ Adicionado ao carrinho</p>
              </div>
            </div>
          </div>

          {/* Sugestões */}
          <div>
            <h4 className="font-medium mb-3 text-center">
              Sugestões especiais para você
            </h4>
            
            <div className="grid gap-3 md:grid-cols-2">
              {sugestoes.map((sugestao) => (
                <Card key={sugestao.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video relative">
                    <ImageWithFallback
                      src={sugestao.imagem}
                      alt={sugestao.nome}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-2 left-2 bg-yellow-500 hover:bg-yellow-600">
                      Recomendado
                    </Badge>
                  </div>
                  
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{sugestao.nome}</CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {sugestao.descricao}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">R$ {sugestao.preco.toFixed(2)}</span>
                      <Button 
                        size="sm"
                        onClick={() => aoAdicionarSugestao(sugestao)}
                        className="flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        Adicionar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Botões de ação */}
          <div className="flex gap-3 pt-4 border-t">
            <Button variant="outline" onClick={aoFechar} className="flex-1">
              Não, obrigado
            </Button>
            <Button onClick={aoFechar} className="flex-1">
              Continuar comprando
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            💡 Essas sugestões são baseadas nas combinações mais populares do nosso restaurante
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}