import React, { useState, useEffect } from 'react';
import CardapioDigital, { Prato } from './components/CardapioDigital';
import CarrinhoCompras, { ItemCarrinho } from './components/CarrinhoCompras';
import QuestionarioPreferencias from './components/QuestionarioPreferencias';
import SugestoesPratos from './components/SugestoesPratos';
import NotificacaoSistema from './components/NotificacaoSistema';
import ModalTipoAtendimento, { TipoAtendimento } from './components/ModalTipoAtendimento';
import SugestoesInteligentes from './components/SugestoesInteligentes';
import HistoricoPedidos from './components/HistoricoPedidos';
import ConfirmacaoExclusao from './components/ConfirmacaoExclusao';
import FeedbackAdicaoItem from './components/FeedbackAdicaoItem';
import { ProvedorTema } from './components/GerenciadorTema';
import { useGerenciadorEstado } from './components/GerenciadorEstado';
import { Toaster, toast } from "sonner@2.0.3";

// Interface estendida para incluir ID único do pedido e observações
export interface ItemPedidoEnviado extends ItemCarrinho {
  idPedido: string;
  carimboDeTempo: number;
  observacoes?: string;
}

interface HistoricoPedido {
  id: string;
  itens: ItemCarrinho[];
  valorTotal: number;
  tipoAtendimento: TipoAtendimento;
  dataHora: Date;
  numeroPedido: string;
}

// Dados expandidos do cardápio com mais itens para sugestões
const pratosDoCardapio: Prato[] = [
  {
    id: 1,
    nome: "Bruschetta Italiana",
    descricao: "Pão artesanal com tomates frescos, manjericão e azeite extravirgem",
    preco: 24.90,
    categoria: "Entradas",
    subcategoria: "Frias",
    imagem: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop",
    ingredientes: ["Pão artesanal", "Tomate", "Manjericão", "Azeite", "Alho"],
    tempoPreparacao: "10-15 min",
    vegetariano: true
  },
  {
    id: 2,
    nome: "Camarão na Moranga",
    descricao: "Camarões salteados em moranga com catupiry e temperos especiais",
    preco: 45.90,
    categoria: "Entradas",
    subcategoria: "Quentes",
    imagem: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    ingredientes: ["Camarão", "Moranga", "Catupiry", "Temperos especiais"],
    tempoPreparacao: "15-20 min"
  },
  {
    id: 3,
    nome: "Carpaccio de Salmão",
    descricao: "Fatias finas de salmão fresco com alcaparras e molho de mostarda",
    preco: 38.90,
    categoria: "Entradas",
    subcategoria: "Frias",
    imagem: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop",
    ingredientes: ["Salmão", "Alcaparras", "Molho de mostarda", "Rúcula"],
    tempoPreparacao: "10 min"
  },
  {
    id: 4,
    nome: "Picanha Grelhada",
    descricao: "Picanha grelhada no ponto com acompanhamentos da casa",
    preco: 65.90,
    categoria: "Pratos Principais",
    subcategoria: "Carnes",
    imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    ingredientes: ["Picanha", "Temperos da casa", "Acompanhamentos"],
    tempoPreparacao: "25-30 min"
  },
  {
    id: 5,
    nome: "Feijoada Completa",
    descricao: "Feijoada tradicional servida com todos os acompanhamentos",
    preco: 48.90,
    categoria: "Pratos Principais",
    subcategoria: "Tradicionais",
    imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
    ingredientes: ["Feijão preto", "Carnes variadas", "Acompanhamentos"],
    tempoPreparacao: "35-40 min"
  },
  {
    id: 6,
    nome: "Pasta Carbonara",
    descricao: "Massa italiana com molho cremoso, bacon e parmesão",
    preco: 32.90,
    categoria: "Pratos Principais",
    subcategoria: "Massas",
    imagem: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
    ingredientes: ["Pasta", "Bacon", "Ovos", "Parmesão", "Pimenta"],
    tempoPreparacao: "15-20 min"
  },
  {
    id: 7,
    nome: "Risotto de Camarão",
    descricao: "Risotto cremoso com camarões frescos e ervas finas",
    preco: 42.90,
    categoria: "Pratos Principais",
    subcategoria: "Massas",
    imagem: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop",
    ingredientes: ["Arroz arbóreo", "Camarão", "Vinho branco", "Ervas"],
    tempoPreparacao: "25-30 min"
  },
  {
    id: 8,
    nome: "Hambúrguer Gourmet",
    descricao: "Hambúrguer artesanal com carne angus, queijos e molhos especiais",
    preco: 34.90,
    categoria: "Pratos Principais",
    subcategoria: "Lanches",
    imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    ingredientes: ["Carne angus", "Queijos especiais", "Molhos da casa", "Pão brioche"],
    tempoPreparacao: "20-25 min"
  },
  {
    id: 9,
    nome: "Salada Caesar",
    descricao: "Mix de folhas com frango grelhado, croutons e molho caesar",
    preco: 28.90,
    categoria: "Entradas",
    subcategoria: "Saladas",
    imagem: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
    ingredientes: ["Mix de folhas", "Frango", "Croutons", "Molho caesar"],
    tempoPreparacao: "10-15 min"
  },
  {
    id: 10,
    nome: "Wrap Vegetariano",
    descricao: "Tortilla integral com vegetais grelhados, hummus e molhos",
    preco: 26.90,
    categoria: "Pratos Principais",
    subcategoria: "Vegetarianos",
    imagem: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    ingredientes: ["Tortilla integral", "Vegetais grelhados", "Hummus", "Molhos"],
    tempoPreparacao: "15-20 min",
    vegetariano: true,
    vegano: true
  },
  {
    id: 11,
    nome: "Pizza Margherita",
    descricao: "Pizza tradicional com molho de tomate, mozzarella e manjericão",
    preco: 39.90,
    categoria: "Pratos Principais",
    subcategoria: "Pizzas",
    imagem: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    ingredientes: ["Massa artesanal", "Molho de tomate", "Mozzarella", "Manjericão"],
    tempoPreparacao: "20-25 min",
    vegetariano: true
  },
  {
    id: 12,
    nome: "Tiramisù da Casa",
    descricao: "Sobremesa italiana clássica com café, mascarpone e cacau",
    preco: 18.90,
    categoria: "Sobremesas",
    subcategoria: "Tradicionais",
    imagem: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
    ingredientes: ["Mascarpone", "Café", "Biscoito", "Cacau"],
    tempoPreparacao: "5 min",
    vegetariano: true
  },
  {
    id: 13,
    nome: "Brigadeiro Gourmet",
    descricao: "Brigadeiro artesanal com chocolate belga e cobertura especial",
    preco: 12.90,
    categoria: "Sobremesas",
    subcategoria: "Doces",
    imagem: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
    ingredientes: ["Chocolate belga", "Leite condensado", "Cobertura especial"],
    tempoPreparacao: "5 min",
    vegetariano: true
  },
  {
    id: 14,
    nome: "Caipirinha de Frutas",
    descricao: "Caipirinha refrescante com cachaça artesanal e frutas da estação",
    preco: 16.90,
    categoria: "Bebidas",
    subcategoria: "Coquetéis",
    imagem: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop",
    ingredientes: ["Cachaça artesanal", "Frutas da estação", "Açúcar", "Gelo"],
    tempoPreparacao: "5 min"
  },
  {
    id: 15,
    nome: "Suco Natural Detox",
    descricao: "Mix de frutas e vegetais frescos, rico em vitaminas",
    preco: 14.90,
    categoria: "Bebidas",
    subcategoria: "Sucos",
    imagem: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop",
    ingredientes: ["Couve", "Maçã", "Limão", "Gengibre", "Hortelã"],
    tempoPreparacao: "5 min",
    vegetariano: true,
    vegano: true
  },
  // Adicionando mais itens para sugestões
  {
    id: 16,
    nome: "Batata Rústica",
    descricao: "Batatas douradas com ervas e acompanhamentos",
    preco: 15.90,
    categoria: "Acompanhamentos",
    subcategoria: "Batatas",
    imagem: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop",
    ingredientes: ["Batata", "Ervas", "Azeite"],
    tempoPreparacao: "15 min",
    vegetariano: true
  },
  {
    id: 17,
    nome: "Refrigerante Lata",
    descricao: "Coca-Cola, Guaraná ou Sprite gelado",
    preco: 6.90,
    categoria: "Bebidas",
    subcategoria: "Refrigerantes",
    imagem: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400&h=300&fit=crop",
    ingredientes: ["Refrigerante"],
    tempoPreparacao: "Imediato"
  },
  {
    id: 18,
    nome: "Água com Gás",
    descricao: "Água mineral com gás gelada",
    preco: 4.90,
    categoria: "Bebidas",
    subcategoria: "Águas",
    imagem: "https://images.unsplash.com/photo-1559839914-17aae04e55c6?w=400&h=300&fit=crop",
    ingredientes: ["Água mineral com gás"],
    tempoPreparacao: "Imediato"
  }
];

// Mapeamento de sugestões por categoria de prato
const sugestoesPorCategoria = {
  "Carnes": [16, 14, 17], // Batata Rústica, Caipirinha, Refrigerante
  "Massas": [1, 15, 18], // Bruschetta, Suco Detox, Água com Gás
  "Peixes": [15, 18], // Suco Detox, Água com Gás
  "Lanches": [17, 16], // Refrigerante, Batata Rústica
  "Pizzas": [17, 16] // Refrigerante, Batata Rústica
};

function ComponentePrincipal() {
  // Estados dos modais e componentes
  const [exibirQuestionario, setExibirQuestionario] = useState(false);
  const [exibirSugestoes, setExibirSugestoes] = useState(false);
  const [exibirCarrinho, setExibirCarrinho] = useState(false);
  const [exibirNotificacao, setExibirNotificacao] = useState(false);
  const [exibirModalTipoAtendimento, setExibirModalTipoAtendimento] = useState(false);
  const [exibirSugestoesInteligentes, setExibirSugestoesInteligentes] = useState(false);
  const [exibirHistorico, setExibirHistorico] = useState(false);
  const [exibirConfirmacaoExclusao, setExibirConfirmacaoExclusao] = useState(false);
  
  // Estados de dados
  const [pratosSugeridos, setPratosSugeridos] = useState<Prato[]>([]);
  const [pratoParaSugestoes, setPratoParaSugestoes] = useState<Prato | null>(null);
  const [sugestoesInteligentes, setSugestoesInteligentes] = useState<Prato[]>([]);
  const [itemParaExcluir, setItemParaExcluir] = useState<ItemCarrinho | null>(null);
  const [historicoPedidos, setHistoricoPedidos] = useState<HistoricoPedido[]>([]);
  const [tipoDeNotificacao, setTipoDeNotificacao] = useState<'pedido-enviado' | 'comanda-encerrada'>('pedido-enviado');
  const [valorTotalComandaEncerrada, setValorTotalComandaEncerrada] = useState<number>(0);
  
  // Estado para feedback de adição de item
  const [feedbackAdicao, setFeedbackAdicao] = useState<{
    ativo: boolean;
    nomePrato: string;
    quantidade: number;
  }>({ ativo: false, nomePrato: '', quantidade: 0 });

  // Gerenciador de estado com localStorage
  const { 
    estadoCarrinho, 
    setEstadoCarrinho, 
    enviarPedidoParaBackend,
    sincronizarPedidosOffline
  } = useGerenciadorEstado();

  const { 
    itensDoCarrinho, 
    pedidosEnviados, 
    numeroDoPedidoAtual, 
    comandaFoiEncerrada,
    identificadorMesa 
  } = estadoCarrinho;

  // Carregar histórico do localStorage
  useEffect(() => {
    const historicoSalvo = localStorage.getItem('cardapio_historico_pedidos');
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
  }, []);

  // Salvar histórico no localStorage
  useEffect(() => {
    localStorage.setItem('cardapio_historico_pedidos', JSON.stringify(historicoPedidos));
  }, [historicoPedidos]);

  // Sincronizar pedidos offline quando ficar online
  useEffect(() => {
    const verificarConexao = () => {
      if (navigator.onLine) {
        sincronizarPedidosOffline();
      }
    };

    window.addEventListener('online', verificarConexao);
    verificarConexao();

    return () => window.removeEventListener('online', verificarConexao);
  }, [sincronizarPedidosOffline]);

  // Funções de navegação
  const abrirQuestionario = () => setExibirQuestionario(true);
  const fecharQuestionario = () => setExibirQuestionario(false);
  const abrirCarrinho = () => setExibirCarrinho(true);
  const fecharCarrinho = () => setExibirCarrinho(false);
  const abrirHistorico = () => setExibirHistorico(true);
  const fecharHistorico = () => setExibirHistorico(false);

  // Função para gerar sugestões inteligentes
  const gerarSugestoesInteligentes = (prato: Prato) => {
    const sugestoesIds = sugestoesPorCategoria[prato.subcategoria as keyof typeof sugestoesPorCategoria] || [];
    const sugestoes = sugestoesIds.map(id => pratosDoCardapio.find(p => p.id === id)).filter(Boolean) as Prato[];
    return sugestoes;
  };

  // Adicionar item ao carrinho
  const adicionarItemAoCarrinho = (prato: Prato, observacoes?: string) => {
    if (comandaFoiEncerrada) {
      toast.error("Comanda encerrada. Não é possível adicionar mais itens.");
      return;
    }

    let quantidadeAdicionada = 1;
    
    setEstadoCarrinho(estadoAtual => {
      const novosItens = [...estadoAtual.itensDoCarrinho];
      const itemExistente = novosItens.find(item => item.id === prato.id && item.observacoes === observacoes);
      
      if (itemExistente) {
        itemExistente.quantidade += 1;
        quantidadeAdicionada = itemExistente.quantidade;
      } else {
        novosItens.push({ ...prato, quantidade: 1, observacoes });
        quantidadeAdicionada = 1;
      }
      
      return { ...estadoAtual, itensDoCarrinho: novosItens };
    });

    // Mostrar feedback visual aprimorado
    setFeedbackAdicao({
      ativo: true,
      nomePrato: prato.nome,
      quantidade: quantidadeAdicionada
    });

    // Verificar se é prato principal e mostrar sugestões
    if (prato.categoria === "Pratos Principais" && !observacoes) {
      const sugestoes = gerarSugestoesInteligentes(prato);
      if (sugestoes.length > 0) {
        setPratoParaSugestoes(prato);
        setSugestoesInteligentes(sugestoes);
        setExibirSugestoesInteligentes(true);
      }
    }
  };

  // Função para finalizar feedback
  const finalizarFeedback = () => {
    setFeedbackAdicao({ ativo: false, nomePrato: '', quantidade: 0 });
  };

  // Atualizar quantidade do item
  const atualizarQuantidadeDoItem = (id: number, novaQuantidade: number) => {
    if (novaQuantidade <= 0) {
      const item = itensDoCarrinho.find(item => item.id === id);
      if (item) {
        setItemParaExcluir(item);
        setExibirConfirmacaoExclusao(true);
      }
      return;
    }

    setEstadoCarrinho(estadoAtual => ({
      ...estadoAtual,
      itensDoCarrinho: estadoAtual.itensDoCarrinho.map(item =>
        item.id === id ? { ...item, quantidade: novaQuantidade } : item
      )
    }));
  };

  // Remover item do carrinho
  const removerItemDoCarrinho = (id: number) => {
    setEstadoCarrinho(estadoAtual => ({
      ...estadoAtual,
      itensDoCarrinho: estadoAtual.itensDoCarrinho.filter(item => item.id !== id)
    }));
    
    toast.success("Item removido do carrinho!");
  };

  // Limpar carrinho
  const limparTodoOCarrinho = () => {
    setEstadoCarrinho(estadoAtual => ({
      ...estadoAtual,
      itensDoCarrinho: []
    }));
    
    toast.success("Carrinho limpo!");
  };

  // Confirmar exclusão de item
  const confirmarExclusaoItem = (id: number) => {
    removerItemDoCarrinho(id);
    setExibirConfirmacaoExclusao(false);
    setItemParaExcluir(null);
  };

  // Desfazer exclusão de item
  const desfazerExclusaoItem = (item: ItemCarrinho) => {
    setEstadoCarrinho(estadoAtual => ({
      ...estadoAtual,
      itensDoCarrinho: [...estadoAtual.itensDoCarrinho, item]
    }));
    
    toast.success("Item restaurado no carrinho!");
  };

  // Iniciar processo de finalização do pedido
  const iniciarFinalizacaoPedido = () => {
    if (itensDoCarrinho.length === 0) {
      toast.error("Seu carrinho está vazio!");
      return;
    }
    
    setExibirCarrinho(false);
    setExibirModalTipoAtendimento(true);
  };

  // Finalizar pedido com tipo de atendimento
  const finalizarPedidoComTipo = async (tipoAtendimento: TipoAtendimento) => {
    setExibirModalTipoAtendimento(false);

    if (itensDoCarrinho.length === 0) return;

    const carimboDeTempo = Date.now();
    const idDoPedidoAtual = numeroDoPedidoAtual.toString();
    const valorTotal = itensDoCarrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);

    // Dados do pedido para enviar ao backend
    const dadosPedido = {
      numeroPedido: idDoPedidoAtual,
      itens: itensDoCarrinho,
      valorTotal,
      tipoAtendimento,
      identificadorMesa: tipoAtendimento === 'local' ? identificadorMesa : null,
      dataHora: new Date().toISOString(),
      observacoes: "Pedido via cardápio digital"
    };

    try {
      // Tentar enviar para o backend
      await enviarPedidoParaBackend(dadosPedido);
      
      // Se sucesso, continuar com o fluxo normal
      const itensComIdUnico: ItemPedidoEnviado[] = itensDoCarrinho.map(item => ({
        ...item,
        idPedido: idDoPedidoAtual,
        carimboDeTempo: carimboDeTempo
      }));

      // Mover itens para pedidos enviados
      setEstadoCarrinho(estadoAtual => ({
        ...estadoAtual,
        itensDoCarrinho: [],
        pedidosEnviados: [...estadoAtual.pedidosEnviados, ...itensComIdUnico],
        numeroDoPedidoAtual: estadoAtual.numeroDoPedidoAtual + 1
      }));

      // Adicionar ao histórico
      const novoPedidoHistorico: HistoricoPedido = {
        id: `pedido-${carimboDeTempo}`,
        itens: [...itensDoCarrinho],
        valorTotal,
        tipoAtendimento,
        dataHora: new Date(),
        numeroPedido: idDoPedidoAtual
      };

      setHistoricoPedidos(historico => [novoPedidoHistorico, ...historico].slice(0, 20));

      // Mostrar notificação de sucesso
      setTipoDeNotificacao('pedido-enviado');
      setExibirNotificacao(true);

      toast.success("Pedido realizado com sucesso!");

    } catch (error) {
      // Se falhar, mostrar erro mas ainda salvar offline
      toast.error("Sem conexão! Pedido salvo offline e será enviado quando houver internet.");
      
      // Continuar com fluxo local
      const itensComIdUnico: ItemPedidoEnviado[] = itensDoCarrinho.map(item => ({
        ...item,
        idPedido: idDoPedidoAtual,
        carimboDeTempo: carimboDeTempo
      }));

      setEstadoCarrinho(estadoAtual => ({
        ...estadoAtual,
        itensDoCarrinho: [],
        pedidosEnviados: [...estadoAtual.pedidosEnviados, ...itensComIdUnico],
        numeroDoPedidoAtual: estadoAtual.numeroDoPedidoAtual + 1
      }));

      setTipoDeNotificacao('pedido-enviado');
      setExibirNotificacao(true);
    }
  };

  // Encerrar comanda
  const encerrarComandaFinal = () => {
    const valorTotalDaComanda = [...itensDoCarrinho, ...pedidosEnviados]
      .reduce((total, item) => total + (item.preco * item.quantidade), 0);

    if (valorTotalDaComanda === 0) {
      toast.error("Não há itens na comanda!");
      return;
    }

    // Armazenar o valor total antes de resetar
    setValorTotalComandaEncerrada(valorTotalDaComanda);

    // Resetar todo o estado
    setEstadoCarrinho({
      itensDoCarrinho: [],
      pedidosEnviados: [],
      numeroDoPedidoAtual: 1001,
      comandaFoiEncerrada: true,
      identificadorMesa: `MESA_${Math.floor(Math.random() * 100) + 1}`
    });

    setExibirCarrinho(false);
    setTipoDeNotificacao('comanda-encerrada');
    setExibirNotificacao(true);

    toast.success("Comanda encerrada com sucesso!");

    // Redirecionar para o topo da página após 5 segundos
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setEstadoCarrinho(estadoAtual => ({
        ...estadoAtual,
        comandaFoiEncerrada: false
      }));
    }, 5000);
  };

  // Repetir pedido do histórico
  const repetirPedidoDoHistorico = (itens: ItemCarrinho[]) => {
    const novosItens = [...itensDoCarrinho];
    
    itens.forEach(itemHistorico => {
      const itemExistente = novosItens.find(item => 
        item.id === itemHistorico.id && item.observacoes === itemHistorico.observacoes
      );
      
      if (itemExistente) {
        itemExistente.quantidade += itemHistorico.quantidade;
      } else {
        novosItens.push({ ...itemHistorico });
      }
    });

    setEstadoCarrinho(estadoAtual => ({
      ...estadoAtual,
      itensDoCarrinho: novosItens
    }));

    toast.success("Pedido adicionado ao carrinho!");
  };

  // Funções do questionário
  const receberSugestoesDoQuestionario = (sugestoes: Prato[]) => {
    setPratosSugeridos(sugestoes);
    setExibirQuestionario(false);
    setExibirSugestoes(true);
  };

  const fecharSugestoes = () => {
    setExibirSugestoes(false);
    setPratosSugeridos([]);
  };

  const iniciarNovaConsulta = () => {
    setExibirSugestoes(false);
    setExibirQuestionario(true);
  };

  const fecharNotificacao = () => {
    setExibirNotificacao(false);
  };

  // Combinar itens para exibição no cardápio
  const todosOsItensDaComanda = [...itensDoCarrinho, ...pedidosEnviados].reduce((acumulador: ItemCarrinho[], item) => {
    const itemExistente = acumulador.find(itemAcumulado => itemAcumulado.id === item.id);
    
    if (itemExistente) {
      itemExistente.quantidade += item.quantidade;
    } else {
      acumulador.push({
        ...item,
        quantidade: item.quantidade
      });
    }
    
    return acumulador;
  }, []);

  return (
    <>
      <CardapioDigital 
        pratos={pratosDoCardapio}
        aoAbrirQuestionario={abrirQuestionario}
        aoAbrirCarrinho={abrirCarrinho}
        aoAbrirHistorico={abrirHistorico}
        itensCarrinho={todosOsItensDaComanda}
        aoAdicionarItem={adicionarItemAoCarrinho}
        aoAtualizarQuantidade={atualizarQuantidadeDoItem}
      />
      
      {exibirCarrinho && (
        <CarrinhoCompras
          itensCarrinho={itensDoCarrinho}
          aoFechar={fecharCarrinho}
          aoAtualizarQuantidade={atualizarQuantidadeDoItem}
          aoRemoverItem={removerItemDoCarrinho}
          aoLimparCarrinho={limparTodoOCarrinho}
          aoFinalizarPedido={iniciarFinalizacaoPedido}
          aoEncerrarComanda={encerrarComandaFinal}
          pedidosEnviados={pedidosEnviados}
        />
      )}

      {exibirModalTipoAtendimento && (
        <ModalTipoAtendimento
          aberto={exibirModalTipoAtendimento}
          aoFechar={() => setExibirModalTipoAtendimento(false)}
          aoConfirmar={finalizarPedidoComTipo}
          valorTotal={itensDoCarrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0)}
          quantidadeItens={itensDoCarrinho.reduce((total, item) => total + item.quantidade, 0)}
        />
      )}

      {exibirSugestoesInteligentes && (
        <SugestoesInteligentes
          aberto={exibirSugestoesInteligentes}
          aoFechar={() => setExibirSugestoesInteligentes(false)}
          pratoAdicionado={pratoParaSugestoes}
          sugestoes={sugestoesInteligentes}
          aoAdicionarSugestao={(prato) => {
            adicionarItemAoCarrinho(prato);
            setExibirSugestoesInteligentes(false);
          }}
        />
      )}

      {exibirHistorico && (
        <HistoricoPedidos
          aberto={exibirHistorico}
          aoFechar={fecharHistorico}
          historico={historicoPedidos}
          aoRepetirPedido={repetirPedidoDoHistorico}
        />
      )}

      {exibirConfirmacaoExclusao && (
        <ConfirmacaoExclusao
          aberto={exibirConfirmacaoExclusao}
          aoFechar={() => {
            setExibirConfirmacaoExclusao(false);
            setItemParaExcluir(null);
          }}
          item={itemParaExcluir}
          aoConfirmarExclusao={confirmarExclusaoItem}
          aoDesfazerExclusao={desfazerExclusaoItem}
        />
      )}
      
      {exibirQuestionario && (
        <QuestionarioPreferencias
          pratos={pratosDoCardapio}
          onFechar={fecharQuestionario}
          onSugestao={receberSugestoesDoQuestionario}
        />
      )}
      
      {exibirSugestoes && (
        <SugestoesPratos
          pratosSugeridos={pratosSugeridos}
          onFechar={fecharSugestoes}
          onNovaConsulta={iniciarNovaConsulta}
        />
      )}

      {exibirNotificacao && (
        <NotificacaoSistema
          tipo={tipoDeNotificacao}
          valorTotal={tipoDeNotificacao === 'comanda-encerrada' ? valorTotalComandaEncerrada : undefined}
          numeroPedido={tipoDeNotificacao === 'pedido-enviado' ? numeroDoPedidoAtual.toString() : undefined}
          onFechar={fecharNotificacao}
        />
      )}

      <FeedbackAdicaoItem 
        nomePrato={feedbackAdicao.nomePrato}
        quantidade={feedbackAdicao.quantidade}
        ativo={feedbackAdicao.ativo}
        aoFinalizar={finalizarFeedback}
      />

      <Toaster 
        position="top-right" 
        richColors 
        closeButton
        toastOptions={{
          style: {
            background: 'hsl(var(--background))',
            color: 'hsl(var(--foreground))',
            border: '1px solid hsl(var(--border))',
          },
          duration: 2000, // Reduzir duração para 2 segundos
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <ProvedorTema valorPadrao="claro">
      <ComponentePrincipal />
    </ProvedorTema>
  );
}