import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { X, Star, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Prato } from './CardapioDigital';

interface SugestoesPratosProps {
  pratosSugeridos: Prato[];
  onFechar: () => void;
  onNovaConsulta: () => void;
}

export default function SugestoesPratos({ pratosSugeridos, onFechar, onNovaConsulta }: SugestoesPratosProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
        <CardHeader className="flex flex-row items-center justify-between border-b">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Suas sugestões personalizadas
            </CardTitle>
            <p className="text-muted-foreground">
              Baseado nas suas preferências, encontramos {pratosSugeridos.length} {pratosSugeridos.length === 1 ? 'prato perfeito' : 'pratos perfeitos'} para você!
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onFechar}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="p-6">
          {pratosSugeridos.length > 0 ? (
            <div className="space-y-6">
              {pratosSugeridos.map((prato, index) => (
                <Card key={prato.id} className="overflow-hidden border-2 border-primary/20 hover:border-primary/40 transition-colors">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3">
                      <div className="aspect-video md:aspect-square relative">
                        <ImageWithFallback
                          src={prato.imagem}
                          alt={prato.nome}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-2 left-2 bg-primary">
                          #{index + 1} Sugestão
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="md:w-2/3 p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-semibold">{prato.nome}</h3>
                        <Badge variant="secondary" className="text-lg px-3 py-1">
                          R$ {prato.preco.toFixed(2)}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground mb-4">
                        {prato.descricao}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="outline">
                          {prato.categoria} • {prato.subcategoria}
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {prato.tempoPreparacao}
                        </Badge>
                        {prato.vegetariano && (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Vegetariano
                          </Badge>
                        )}
                        {prato.vegano && (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Vegano
                          </Badge>
                        )}
                        {prato.semGluten && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            Sem Glúten
                          </Badge>
                        )}
                      </div>
                      
                      <div className="text-sm text-muted-foreground">
                        <p><strong>Ingredientes principais:</strong> {prato.ingredientes.join(', ')}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
              
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                <Button onClick={onNovaConsulta} variant="outline" className="flex-1">
                  Fazer nova consulta
                </Button>
                <Button onClick={onFechar} className="flex-1">
                  Voltar ao cardápio
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mb-4">
                <Star className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Ops! Nenhum prato encontrado</h3>
                <p className="text-muted-foreground mb-6">
                  Não encontramos pratos que atendam exatamente às suas preferências. 
                  Que tal tentar com critérios mais flexíveis?
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={onNovaConsulta} variant="outline">
                  Tentar novamente
                </Button>
                <Button onClick={onFechar}>
                  Ver todos os pratos
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}