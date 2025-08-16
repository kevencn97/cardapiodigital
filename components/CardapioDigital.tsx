import React, { useState, useMemo } from 'react';
import { Search, Filter, ChefHat, Utensils, ShoppingCart, Plus, Minus, MessageSquare, History, Brain, 
         Soup, Pizza, Salad, Coffee, IceCream, Wine, Cookie, Beef } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BotaoToggleTema } from './BotaoToggleTema';
import MiniCarrinho from './MiniCarrinho';
import { ItemCarrinho } from './CarrinhoCompras';

export interface Prato {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  subcategoria: string;
  imagem: string;
  ingredientes: string[];
  tempoPreparacao: string;
  vegano?: boolean;
  vegetariano?: boolean;
  semGluten?: boolean;
}

interface CardapioDigitalProps {
  pratos: Prato[];
  aoAbrirQuestionario: () => void;
  aoAbrirCarrinho: () => void;
  aoAbrirHistorico: () => void;
  itensCarrinho: ItemCarrinho[];
  aoAdicionarItem: (prato: Prato, observacoes?: string) => void;
  aoAtualizarQuantidade: (id: number, novaQuantidade: number) => void;
}

// Categorias com ícones ilustrativos minimalistas
const categoriasComIcones = [
  { valor: "Todos", etiqueta: "Todos", icone: ChefHat },
  { valor: "Entradas", etiqueta: "Entradas", icone: Soup },
  { valor: "Pratos Principais", etiqueta: "Principais", icone: Utensils },
  { valor: "Massas", etiqueta: "Massas", icone: Pizza },
  { valor: "Carnes", etiqueta: "Carnes", icone: Beef },
  { valor: "Peixes", etiqueta: "Peixes", icone: Salad },
  { valor: "Vegetariano", etiqueta: "Veggie", icone: Salad },
  { valor: "Sobremesas", etiqueta: "Doces", icone: IceCream },
  { valor: "Bebidas", etiqueta: "Bebidas", icone: Coffee }
];

const subcategoriasPorCategoria = {
  "Todos": [],
  "Entradas": ["Frias", "Quentes", "Saladas"],
  "Pratos Principais": ["Carnes", "Peixes", "Massas", "Vegetarianos", "Lanches", "Pizzas", "Wraps"],
  "Massas": ["Tradicionais", "Recheadas", "Especiais"],
  "Carnes": ["Bovina", "Suína", "Frango", "Grelhados"],
  "Peixes": ["Salmão", "Bacalhau", "Camarão", "Frutos do Mar"],
  "Vegetariano": ["Pratos principais", "Saladas", "Wraps"],
  "Sobremesas": ["Tradicionais", "Doces", "Gelados"],
  "Bebidas": ["Sucos", "Coquetéis", "Refrigerantes", "Cafés"]
};

// Mapeamento de palavras-chave para busca inteligente
const palavrasChaveInteligente = {
  'frango': ['Salada Caesar'],
  'carne': ['Picanha Grelhada', 'Hambúrguer Gourmet', 'Feijoada Completa'],
  'peixe': ['Carpaccio de Salmão', 'Risotto de Camarão'],
  'massa': ['Pasta Carbonara', 'Risotto de Camarão'],
  'vegetariano': ['Wrap Vegetariano', 'Pizza Margherita', 'Bruschetta Italiana'],
  'doce': ['Tiramisù da Casa', 'Brigadeiro Gourmet'],
  'bebida': ['Caipirinha de Frutas', 'Suco Natural Detox'],
  'leve': ['Salada Caesar', 'Wrap Vegetariano', 'Carpaccio de Salmão'],
  'combina com frango': ['Caipirinha de Frutas', 'Suco Natural Detox', 'Bruschetta Italiana'],
  'combina com carne': ['Caipirinha de Frutas', 'Bruschetta Italiana'],
  'combina com peixe': ['Suco Natural Detox', 'Bruschetta Italiana'],
  'entrada': ['Bruschetta Italiana', 'Camarão na Moranga', 'Carpaccio de Salmão', 'Salada Caesar']
};

export default function CardapioDigital({ 
  pratos, 
  aoAbrirQuestionario, 
  aoAbrirCarrinho,
  aoAbrirHistorico,
  itensCarrinho,
  aoAdicionarItem,
  aoAtualizarQuantidade
}: CardapioDigitalProps) {
  const [termoPesquisa, setTermoPesquisa] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [subcategoriaSelecionada, setSubcategoriaSelecionada] = useState("Todas");
  const [observacoesDialogo, setObservacoesDialogo] = useState<{aberto: boolean, prato: Prato | null}>({
    aberto: false, 
    prato: null
  });
  const [observacoesTexto, setObservacoesTexto] = useState("");

  const quantidadeItensCarrinho = itensCarrinho.reduce((total, item) => total + item.quantidade, 0);
  const valorTotalCarrinho = itensCarrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);

  // Busca inteligente
  const buscarPratosIntelligente = (termo: string) => {
    const termoMinusculo = termo.toLowerCase().trim();
    
    // Busca por palavras-chave inteligentes
    const pratosPorPalavraChave = Object.entries(palavrasChaveInteligente)
      .filter(([chave]) => chave.includes(termoMinusculo) || termoMinusculo.includes(chave))
      .flatMap(([, nomesPratos]) => nomesPratos);

    return pratosPorPalavraChave;
  };

  const pratosOrganizados = useMemo(() => {
    let pratosFiltrados = pratos.filter(prato => {
      // Busca tradicional
      const buscaTradicional = prato.nome.toLowerCase().includes(termoPesquisa.toLowerCase()) ||
                               prato.descricao.toLowerCase().includes(termoPesquisa.toLowerCase()) ||
                               prato.ingredientes.some(ing => ing.toLowerCase().includes(termoPesquisa.toLowerCase()));
      
      // Busca inteligente
      const pratosInteligentes = buscarPratosIntelligente(termoPesquisa);
      const buscaInteligente = pratosInteligentes.includes(prato.nome);
      
      const correspondeTermo = buscaTradicional || buscaInteligente;
      
      let correspondeCategoria = true;
      if (categoriaSelecionada !== "Todos") {
        if (categoriaSelecionada === "Massas") {
          correspondeCategoria = prato.subcategoria === "Massas";
        } else if (categoriaSelecionada === "Carnes") {
          correspondeCategoria = prato.subcategoria === "Carnes" || prato.subcategoria === "Lanches";
        } else if (categoriaSelecionada === "Peixes") {
          correspondeCategoria = prato.subcategoria === "Peixes";
        } else if (categoriaSelecionada === "Vegetariano") {
          correspondeCategoria = (prato.vegetariano ?? false) || (prato.vegano ?? false);
        } else {
          correspondeCategoria = prato.categoria === categoriaSelecionada;
        }
      }
      
      const correspondeSubcategoria = subcategoriaSelecionada === "Todas" || 
                                      prato.subcategoria === subcategoriaSelecionada;
      
      return correspondeTermo && correspondeCategoria && correspondeSubcategoria;
    });

    // Organizar por categoria
    const organizados: { [key: string]: Prato[] } = {};
    pratosFiltrados.forEach(prato => {
      const categoria = prato.categoria;
      if (!organizados[categoria]) {
        organizados[categoria] = [];
      }
      organizados[categoria].push(prato);
    });

    return organizados;
  }, [pratos, termoPesquisa, categoriaSelecionada, subcategoriaSelecionada]);

  const subcategoriasDisponiveis = subcategoriasPorCategoria[categoriaSelecionada as keyof typeof subcategoriasPorCategoria] || [];

  const obterQuantidadeNoCarrinho = (idPrato: number) => {
    const item = itensCarrinho.find(item => item.id === idPrato);
    return item ? item.quantidade : 0;
  };

  const abrirDialogoObservacoes = (prato: Prato) => {
    setObservacoesDialogo({ aberto: true, prato });
    setObservacoesTexto("");
  };

  const fecharDialogoObservacoes = () => {
    setObservacoesDialogo({ aberto: false, prato: null });
    setObservacoesTexto("");
  };

  const confirmarComObservacoes = () => {
    if (observacoesDialogo.prato) {
      aoAdicionarItem(observacoesDialogo.prato, observacoesTexto.trim() || undefined);
      fecharDialogoObservacoes();
    }
  };

  const renderizarCardPrato = (prato: Prato) => {
    const quantidadeCarrinho = obterQuantidadeNoCarrinho(prato.id);
    
    return (
      <Card key={prato.id} className="grupo overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-[1.02] bg-card">
        <div className="aspect-video relative overflow-hidden">
          <ImageWithFallback
            src={prato.imagem}
            alt={prato.nome}
            className="w-full h-full object-cover transition-transform duration-300 grupo-hover:scale-110"
          />
          {quantidadeCarrinho > 0 && (
            <Badge className="absolute top-3 left-3 bg-emerald-500 hover:bg-emerald-600 shadow-lg text-white">
              {quantidadeCarrinho}
            </Badge>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 grupo-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <CardHeader className="pb-2">
          <CardTitle className="text-lg leading-tight text-card-foreground">{prato.nome}</CardTitle>
          <p className="text-muted-foreground text-sm leading-relaxed">{prato.descricao}</p>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            <span className="bg-muted/50 px-2 py-1 rounded-full">{prato.tempoPreparacao}</span>
            {prato.vegetariano && <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">Vegetariano</Badge>}
            {prato.vegano && <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">Vegano</Badge>}
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-bold text-primary">R$ {prato.preco.toFixed(2)}</span>
          </div>

          {/* Controles de quantidade direto no card */}
          {quantidadeCarrinho > 0 ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => aoAtualizarQuantidade(prato.id, quantidadeCarrinho - 1)}
                  className="w-8 h-8 p-0 hover:bg-background"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                
                <span className="w-8 text-center font-bold text-foreground">
                  {quantidadeCarrinho}
                </span>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => aoAtualizarQuantidade(prato.id, quantidadeCarrinho + 1)}
                  className="w-8 h-8 p-0 hover:bg-background"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => abrirDialogoObservacoes(prato)}
                className="flex items-center gap-1 hover:bg-muted/50"
              >
                <MessageSquare className="w-3 h-3" />
                Obs.
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button 
                onClick={() => aoAdicionarItem(prato)} 
                size="sm" 
                className="flex-1 shadow-md hover:shadow-lg transition-shadow"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => abrirDialogoObservacoes(prato)}
                className="hover:bg-muted/50"
              >
                <MessageSquare className="w-4 h-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-20">
      {/* Header */}
      <header className="bg-background/95 backdrop-blur-sm border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                  Restaurante Sabor & Arte
                </h1>
                <p className="text-sm text-muted-foreground">Quinta-feira • Aberto até 20h</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                onClick={aoAbrirHistorico}
                variant="outline" 
                size="sm"
                className="hidden sm:flex hover:shadow-md transition-shadow"
              >
                <History className="w-4 h-4 mr-2" />
                Histórico
              </Button>
              
              <Button 
                onClick={aoAbrirQuestionario}
                variant="outline" 
                size="sm"
                className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 text-purple-700 hover:from-purple-100 hover:to-pink-100 shadow-md hover:shadow-lg transition-all dark:from-purple-900/20 dark:to-pink-900/20 dark:text-purple-300 dark:border-purple-800"
              >
                <Brain className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Não sei o que pedir</span>
                <span className="sm:hidden">IA</span>
              </Button>
              
              <MiniCarrinho 
                itensCarrinho={itensCarrinho.filter(item => item.quantidade > 0)}
                aoAbrirCarrinho={aoAbrirCarrinho}
                aoAdicionarItem={aoAdicionarItem}
                aoAtualizarQuantidade={aoAtualizarQuantidade}
              />
              
              <BotaoToggleTema />
            </div>
          </div>
          
          {/* Barra de pesquisa inteligente */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Busque por prato, ingrediente ou pergunte: 'o que combina com frango?'"
              value={termoPesquisa}
              onChange={(e) => setTermoPesquisa(e.target.value)}
              className="pl-10 bg-background/50 backdrop-blur-sm border-0 shadow-md focus:shadow-lg transition-all"
            />
            {termoPesquisa && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Badge variant="secondary" className="text-xs bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border-blue-200 dark:from-blue-900/20 dark:to-indigo-900/20 dark:text-blue-300 dark:border-blue-800">
                  <Brain className="w-3 h-3 mr-1" />
                  IA
                </Badge>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Navegação por Abas com Ícones Minimalistas */}
      <div className="bg-background/95 backdrop-blur-sm border-b sticky top-[140px] z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <Tabs value={categoriaSelecionada} onValueChange={setCategoriaSelecionada}>
            <TabsList className="w-full justify-start h-auto p-1 bg-muted/30 backdrop-blur-sm overflow-x-auto">
              {categoriasComIcones.map(categoria => {
                const IconeCategoria = categoria.icone;
                return (
                  <TabsTrigger 
                    key={categoria.valor} 
                    value={categoria.valor}
                    className="flex items-center gap-2 px-4 py-3 whitespace-nowrap data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-md transition-all"
                  >
                    <IconeCategoria className="w-4 h-4" />
                    <span className="hidden sm:inline">{categoria.etiqueta}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Filtros */}
      {subcategoriasDisponiveis.length > 0 && (
        <div className="bg-muted/20 border-b">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Filtros</span>
              </div>
              <Select value={subcategoriaSelecionada} onValueChange={setSubcategoriaSelecionada}>
                <SelectTrigger className="w-48 bg-background/50 border-0 shadow-md">
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todas">Todas as subcategorias</SelectItem>
                  {subcategoriasDisponiveis.map(sub => (
                    <SelectItem key={sub} value={sub}>
                      {sub}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}

      {/* Conteúdo Principal */}
      <main className="container mx-auto px-4 py-8">
        {Object.keys(pratosOrganizados).length > 0 ? (
          <div className="space-y-12">
            {Object.entries(pratosOrganizados).map(([categoria, pratosCategoria]) => (
              <section key={categoria} className="animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-primary/60 rounded-full" />
                  <h2 className="text-2xl font-bold text-foreground">{categoria}</h2>
                  <Badge variant="outline" className="ml-auto">
                    {pratosCategoria.length} {pratosCategoria.length === 1 ? 'prato' : 'pratos'}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {pratosCategoria.map(prato => renderizarCardPrato(prato))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center">
              <Search className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-foreground">Nenhum prato encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Tente ajustar seus filtros ou fazer uma nova busca
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              💡 Dica: Tente buscar por "frango", "vegetariano", "combina com carne" ou "entrada"
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setTermoPesquisa("");
                setCategoriaSelecionada("Todos");
                setSubcategoriaSelecionada("Todas");
              }}
              className="shadow-md hover:shadow-lg transition-shadow"
            >
              Limpar filtros
            </Button>
          </div>
        )}
      </main>

      {/* Carrinho Fixo Aprimorado */}
      {quantidadeItensCarrinho > 0 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 sm:left-auto sm:right-6 sm:transform-none">
          <div className="relative group">
            <Button
              onClick={aoAbrirCarrinho}
              className="rounded-full w-14 h-14 sm:w-16 sm:h-16 shadow-xl hover:shadow-2xl transition-all duration-300 bg-gradient-to-r from-primary to-primary/90 hover:scale-105 group-hover:shadow-primary/25"
              size="lg"
            >
              <div className="flex flex-col items-center">
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-xs font-bold">{quantidadeItensCarrinho}</span>
              </div>
            </Button>
            
            <Badge className="absolute -top-2 -right-2 w-7 h-7 p-0 flex items-center justify-center text-xs bg-gradient-to-r from-red-500 to-red-600 border-2 border-background shadow-lg text-white animate-pulse">
              {quantidadeItensCarrinho}
            </Badge>
            
            {/* Preview do valor total - aparece apenas no hover/desktop */}
            <div className="absolute bottom-1 right-16 bg-background/95 backdrop-blur-sm border rounded-xl shadow-xl px-3 py-1 text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none hidden sm:block">
              R$ {valorTotalCarrinho.toFixed(2)}
            </div>
            
            {/* Indicador de quantidade para mobile */}
            <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-background/95 backdrop-blur-sm border rounded-lg shadow-lg px-2 py-1 text-xs font-medium whitespace-nowrap opacity-90 sm:hidden">
              {quantidadeItensCarrinho} {quantidadeItensCarrinho === 1 ? 'item' : 'itens'}
            </div>
          </div>
        </div>
      )}

      {/* Diálogo de Observações */}
      <Dialog open={observacoesDialogo.aberto} onOpenChange={() => fecharDialogoObservacoes()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Observações do Pedido
            </DialogTitle>
            <DialogDescription>
              Adicione observações especiais para personalizar seu pedido
            </DialogDescription>
          </DialogHeader>
          
          {observacoesDialogo.prato && (
            <div className="space-y-4">
              <div className="text-sm bg-muted/50 rounded-lg p-3">
                <strong>{observacoesDialogo.prato.nome}</strong>
                <p className="text-muted-foreground">{observacoesDialogo.prato.descricao}</p>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Observações especiais (opcional):
                </label>
                <Textarea
                  placeholder="Ex: Sem cebola, mais molho, ponto da carne mal passada..."
                  value={observacoesTexto}
                  onChange={(e) => setObservacoesTexto(e.target.value)}
                  rows={3}
                  className="bg-background/50"
                />
                <p className="text-xs text-muted-foreground">
                  Informe aqui qualquer alteração ou preferência especial para este prato.
                </p>
              </div>
              
              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={fecharDialogoObservacoes} className="flex-1">
                  Cancelar
                </Button>
                <Button onClick={confirmarComObservacoes} className="flex-1">
                  Adicionar ao carrinho
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}