import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ItemCarrinho } from './CarrinhoCompras';

interface MiniCarrinhoProps {
  itensCarrinho: ItemCarrinho[];
  aoAbrirCarrinho: () => void;
  aoAdicionarItem: (prato: any) => void;
  aoAtualizarQuantidade: (id: number, novaQuantidade: number) => void;
}

export default function MiniCarrinho({ 
  itensCarrinho, 
  aoAbrirCarrinho,
  aoAdicionarItem,
  aoAtualizarQuantidade
}: MiniCarrinhoProps) {
  const quantidadeTotal = itensCarrinho.reduce((total, item) => total + item.quantidade, 0);
  const valorTotal = itensCarrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);

  // Sempre renderizar apenas um botão que funciona corretamente
  return (
    <Button 
      variant="outline"
      size="sm"
      onClick={aoAbrirCarrinho}
      className="relative hover:shadow-md transition-shadow"
    >
      <ShoppingCart className="w-4 h-4 mr-2" />
      <span className="hidden sm:inline">Carrinho</span>
      {quantidadeTotal > 0 && (
        <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs bg-red-500 hover:bg-red-600 text-white">
          {quantidadeTotal}
        </Badge>
      )}
    </Button>
  );
}