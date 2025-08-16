import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Plus, ShoppingCart } from 'lucide-react';
import { Badge } from './ui/badge';

interface FeedbackAdicaoItemProps {
  nomePrato: string;
  quantidade: number;
  ativo: boolean;
  aoFinalizar: () => void;
}

export default function FeedbackAdicaoItem({ 
  nomePrato, 
  quantidade, 
  ativo, 
  aoFinalizar 
}: FeedbackAdicaoItemProps) {
  const [mostrarFeedback, setMostrarFeedback] = useState(false);

  useEffect(() => {
    if (ativo) {
      setMostrarFeedback(true);
      
      const timer = setTimeout(() => {
        setMostrarFeedback(false);
        setTimeout(aoFinalizar, 300); // Aguardar animação terminar
      }, 1800);

      return () => clearTimeout(timer);
    }
  }, [ativo, aoFinalizar]);

  return (
    <AnimatePresence>
      {mostrarFeedback && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ 
            type: "spring", 
            stiffness: 400, 
            damping: 25,
            duration: 0.3 
          }}
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[60] pointer-events-none"
        >
          <div className="bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl border border-emerald-400 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                className="flex-shrink-0"
              >
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
              </motion.div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="font-medium text-sm truncate"
                  >
                    {nomePrato}
                  </motion.span>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                  >
                    <Badge className="bg-white/20 text-white border-white/30 text-xs">
                      {quantidade}x
                    </Badge>
                  </motion.div>
                </div>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="text-xs text-white/80 mt-1"
                >
                  Adicionado ao carrinho
                </motion.p>
              </div>

              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 300 }}
                className="flex-shrink-0"
              >
                <ShoppingCart className="w-5 h-5" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}