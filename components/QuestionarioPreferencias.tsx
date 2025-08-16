import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { X, ChefHat } from 'lucide-react';
import { Prato } from './CardapioDigital';
import type { CheckedState } from '@radix-ui/react-checkbox';

interface QuestionarioPreferenciasProps {
  pratos: Prato[];
  onFechar: () => void;
  onSugestao: (pratosSugeridos: Prato[]) => void;
}

interface Preferencias {
  categoriaPreferida: string;
  faixaPreco: string;
  restricoesDietarias: string[];
  sabor: string;
  tempoPreparo: string;
  ingredientesEvitar: string[];
}

const opcoesCategoria = [
  { valor: "Entradas", label: "Entradas" },
  { valor: "Pratos Principais", label: "Pratos Principais" },
  { valor: "Sobremesas", label: "Sobremesas" },
  { valor: "Bebidas", label: "Bebidas" },
  { valor: "Qualquer", label: "Qualquer categoria" }
];

const opcoesFaixaPreco = [
  { valor: "economico", label: "Econômico (até R$ 25)" },
  { valor: "medio", label: "Preço médio (R$ 25-40)" },
  { valor: "premium", label: "Premium (acima de R$ 40)" },
  { valor: "qualquer", label: "Qualquer preço" }
];

const restricoesDietarias = [
  { valor: "vegetariano", label: "Vegetariano" },
  { valor: "vegano", label: "Vegano" },
  { valor: "semGluten", label: "Sem glúten" }
];

const opcoesSabor = [
  { valor: "suave", label: "Sabores suaves" },
  { valor: "intenso", label: "Sabores intensos" },
  { valor: "doce", label: "Prefiro doce" },
  { valor: "salgado", label: "Prefiro salgado" }
];

const opcoesTempoPreparo = [
  { valor: "rapido", label: "Rápido (até 15 min)" },
  { valor: "medio", label: "Médio (15-30 min)" },
  { valor: "longo", label: "Não me importo com o tempo" }
];

const ingredientesComuns = [
  "Carne vermelha", "Frutos do mar", "Cogumelos", "Queijo", "Picante"
];

export default function QuestionarioPreferencias({ pratos, onFechar, onSugestao }: QuestionarioPreferenciasProps) {
  const [etapaAtual, setEtapaAtual] = useState(1);
  const [preferencias, setPreferencias] = useState<Preferencias>({
    categoriaPreferida: "",
    faixaPreco: "",
    restricoesDietarias: [],
    sabor: "",
    tempoPreparo: "",
    ingredientesEvitar: []
  });

  const atualizarPreferencia = (campo: keyof Preferencias, valor: any) => {
    setPreferencias(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const proximaEtapa = () => {
    if (etapaAtual < 5) {
      setEtapaAtual(etapaAtual + 1);
    } else {
      gerarSugestoes();
    }
  };

  const etapaAnterior = () => {
    if (etapaAtual > 1) {
      setEtapaAtual(etapaAtual - 1);
    }
  };

  const gerarSugestoes = () => {
    let pratosCompatveis = [...pratos];

    // Filtrar por categoria
    if (preferencias.categoriaPreferida && preferencias.categoriaPreferida !== "Qualquer") {
      pratosCompatveis = pratosCompatveis.filter(p => p.categoria === preferencias.categoriaPreferida);
    }

    // Filtrar por preço
    if (preferencias.faixaPreco) {
      switch (preferencias.faixaPreco) {
        case "economico":
          pratosCompatveis = pratosCompatveis.filter(p => p.preco <= 25);
          break;
        case "medio":
          pratosCompatveis = pratosCompatveis.filter(p => p.preco > 25 && p.preco <= 40);
          break;
        case "premium":
          pratosCompatveis = pratosCompatveis.filter(p => p.preco > 40);
          break;
      }
    }

    // Filtrar por restrições dietárias
    if (preferencias.restricoesDietarias.includes("vegetariano")) {
      pratosCompatveis = pratosCompatveis.filter(p => p.vegetariano);
    }
    if (preferencias.restricoesDietarias.includes("vegano")) {
      pratosCompatveis = pratosCompatveis.filter(p => p.vegano);
    }
    if (preferencias.restricoesDietarias.includes("semGluten")) {
      pratosCompatveis = pratosCompatveis.filter(p => p.semGluten);
    }

    // Filtrar por tempo de preparo
    if (preferencias.tempoPreparo === "rapido") {
      pratosCompatveis = pratosCompatveis.filter(p => {
        const tempo = parseInt(p.tempoPreparacao);
        return tempo <= 15;
      });
    } else if (preferencias.tempoPreparo === "medio") {
      pratosCompatveis = pratosCompatveis.filter(p => {
        const tempo = parseInt(p.tempoPreparacao);
        return tempo > 15 && tempo <= 30;
      });
    }

    // Embaralhar e pegar os 3 melhores
    const sugestoes = pratosCompatveis
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    onSugestao(sugestoes);
  };

  const renderEtapa = () => {
    switch (etapaAtual) {
      case 1:
        return (
          <div className="space-y-4">
            <h3>Que tipo de prato você está procurando?</h3>
            <RadioGroup
              value={preferencias.categoriaPreferida}
              onValueChange={(valor) => atualizarPreferencia('categoriaPreferida', valor)}
            >
              {opcoesCategoria.map(opcao => (
                <div key={opcao.valor} className="flex items-center space-x-2">
                  <RadioGroupItem value={opcao.valor} id={opcao.valor} />
                  <Label htmlFor={opcao.valor}>{opcao.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3>Qual sua faixa de preço preferida?</h3>
            <RadioGroup
              value={preferencias.faixaPreco}
              onValueChange={(valor) => atualizarPreferencia('faixaPreco', valor)}
            >
              {opcoesFaixaPreco.map(opcao => (
                <div key={opcao.valor} className="flex items-center space-x-2">
                  <RadioGroupItem value={opcao.valor} id={opcao.valor} />
                  <Label htmlFor={opcao.valor}>{opcao.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3>Você tem alguma restrição dietária?</h3>
            <div className="space-y-2">
              {restricoesDietarias.map(restricao => (
                <div key={restricao.valor} className="flex items-center space-x-2">
                  <Checkbox
                    id={restricao.valor}
                    checked={preferencias.restricoesDietarias.includes(restricao.valor)}
                    onCheckedChange={(checked: CheckedState) => {
                      if (checked === true) {
                        atualizarPreferencia('restricoesDietarias', 
                          [...preferencias.restricoesDietarias, restricao.valor]
                        );
                      } else {
                        atualizarPreferencia('restricoesDietarias',
                          preferencias.restricoesDietarias.filter(r => r !== restricao.valor)
                        );
                      }
                    }}
                  />
                  <Label htmlFor={restricao.valor}>{restricao.label}</Label>
                </div>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h3>Que tipo de sabor você prefere?</h3>
            <RadioGroup
              value={preferencias.sabor}
              onValueChange={(valor) => atualizarPreferencia('sabor', valor)}
            >
              {opcoesSabor.map(opcao => (
                <div key={opcao.valor} className="flex items-center space-x-2">
                  <RadioGroupItem value={opcao.valor} id={opcao.valor} />
                  <Label htmlFor={opcao.valor}>{opcao.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h3>Quanto tempo você quer esperar?</h3>
            <RadioGroup
              value={preferencias.tempoPreparo}
              onValueChange={(valor) => atualizarPreferencia('tempoPreparo', valor)}
            >
              {opcoesTempoPreparo.map(opcao => (
                <div key={opcao.valor} className="flex items-center space-x-2">
                  <RadioGroupItem value={opcao.valor} id={opcao.valor} />
                  <Label htmlFor={opcao.valor}>{opcao.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <ChefHat className="w-5 h-5" />
            <CardTitle>Encontrar o prato ideal</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onFechar}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Indicador de progresso */}
          <div className="flex gap-2">
            {Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full ${
                  i + 1 <= etapaAtual ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>

          <div className="text-sm text-muted-foreground">
            Etapa {etapaAtual} de 5
          </div>

          {renderEtapa()}

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={etapaAnterior}
              disabled={etapaAtual === 1}
            >
              Anterior
            </Button>
            <Button onClick={proximaEtapa}>
              {etapaAtual === 5 ? 'Ver sugestões' : 'Próximo'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}