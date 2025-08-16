import { useState, useEffect } from 'react';
import { ItemCarrinho } from './CarrinhoCompras';
import { ItemPedidoEnviado } from '../App';

interface EstadoCarrinho {
  itensDoCarrinho: ItemCarrinho[];
  pedidosEnviados: ItemPedidoEnviado[];
  numeroDoPedidoAtual: number;
  comandaFoiEncerrada: boolean;
  identificadorMesa: string;
}

interface HistoricoPedido {
  id: string;
  itens: ItemCarrinho[];
  valorTotal: number;
  tipoAtendimento: 'local' | 'viagem';
  dataHora: Date;
  numeroPedido: string;
}

export const useGerenciadorEstado = () => {
  const [estadoCarrinho, setEstadoCarrinho] = useState<EstadoCarrinho>({
    itensDoCarrinho: [],
    pedidosEnviados: [],
    numeroDoPedidoAtual: 1001,
    comandaFoiEncerrada: false,
    identificadorMesa: `MESA_${Math.floor(Math.random() * 100) + 1}`
  });
  
  const [historicoPedidos, setHistoricoPedidos] = useState<HistoricoPedido[]>([]);
  const [pedidosOffline, setPedidosOffline] = useState<any[]>([]);

  // Carregar dados do localStorage na inicialização
  useEffect(() => {
    const estadoSalvo = localStorage.getItem('cardapio_estado_carrinho');
    const historicoSalvo = localStorage.getItem('cardapio_historico_pedidos');
    const pedidosOfflineSalvos = localStorage.getItem('cardapio_pedidos_offline');

    if (estadoSalvo) {
      try {
        const estadoParsed = JSON.parse(estadoSalvo);
        setEstadoCarrinho(estadoParsed);
      } catch (error) {
        console.error('Erro ao carregar estado do carrinho:', error);
      }
    }

    if (historicoSalvo) {
      try {
        const historicoParsed = JSON.parse(historicoSalvo);
        setHistoricoPedidos(historicoParsed.map((h: any) => ({
          ...h,
          dataHora: new Date(h.dataHora)
        })));
      } catch (error) {
        console.error('Erro ao carregar histórico:', error);
      }
    }

    if (pedidosOfflineSalvos) {
      try {
        const pedidosOfflineParsed = JSON.parse(pedidosOfflineSalvos);
        setPedidosOffline(pedidosOfflineParsed);
      } catch (error) {
        console.error('Erro ao carregar pedidos offline:', error);
      }
    }
  }, []);

  // Salvar estado no localStorage sempre que houver mudanças
  useEffect(() => {
    localStorage.setItem('cardapio_estado_carrinho', JSON.stringify(estadoCarrinho));
  }, [estadoCarrinho]);

  useEffect(() => {
    localStorage.setItem('cardapio_historico_pedidos', JSON.stringify(historicoPedidos));
  }, [historicoPedidos]);

  useEffect(() => {
    localStorage.setItem('cardapio_pedidos_offline', JSON.stringify(pedidosOffline));
  }, [pedidosOffline]);

  // Função para simular envio para backend
  const enviarPedidoParaBackend = async (dadosPedido: any) => {
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simular sucesso/falha baseado na conectividade
      if (navigator.onLine) {
        console.log('Pedido enviado para backend:', dadosPedido);
        return { sucesso: true, numeroPedido: dadosPedido.numeroPedido };
      } else {
        throw new Error('Sem conexão com a internet');
      }
    } catch (error) {
      // Salvar pedido offline
      const pedidoOffline = {
        ...dadosPedido,
        timestamp: Date.now(),
        tentativasEnvio: 0
      };
      setPedidosOffline(prevPedidos => [...prevPedidos, pedidoOffline]);
      throw error;
    }
  };

  // Função para sincronizar pedidos offline quando houver conexão
  const sincronizarPedidosOffline = async () => {
    if (!navigator.onLine || pedidosOffline.length === 0) return;

    const pedidosParaSincronizar = [...pedidosOffline];
    setPedidosOffline([]);

    for (const pedido of pedidosParaSincronizar) {
      try {
        await enviarPedidoParaBackend(pedido);
        console.log(`Pedido offline ${pedido.numeroPedido} sincronizado com sucesso`);
      } catch (error) {
        // Se falhar, volta para a lista offline
        setPedidosOffline(prev => [...prev, { ...pedido, tentativasEnvio: pedido.tentativasEnvio + 1 }]);
      }
    }
  };

  // Detectar quando fica online e tentar sincronizar
  useEffect(() => {
    const handleOnline = () => {
      sincronizarPedidosOffline();
    };

    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [pedidosOffline]);

  return {
    estadoCarrinho,
    setEstadoCarrinho,
    historicoPedidos,
    setHistoricoPedidos,
    pedidosOffline,
    enviarPedidoParaBackend,
    sincronizarPedidosOffline
  };
};