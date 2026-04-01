import { useMemo } from "react";
import { useTarefasDispatch } from "../contexts/TarefasContext";

export function useTarefas() {
  const dispatch = useTarefasDispatch();

  return useMemo(() => ({
    adicionarTarefa: (dados) => dispatch({ type: "ADICIONAR_TAREFA", payload: dados }),
    editarTarefa: (id, dados) => dispatch({ type: "EDITAR_TAREFA", id, payload: dados }),
    removerTarefa: (id) => dispatch({ type: "REMOVER_TAREFA", id }),
    alternarConclusao: (id) => dispatch({ type: "ALTERNAR_CONCLUSAO", id }),
    definirFiltro: (chave, valor) => dispatch({ type: "DEFINIR_FILTRO", chave, valor }),
    adicionarLista: (dados) => dispatch({ type: "ADICIONAR_LISTA", payload: dados }),
    removerLista: (id) => dispatch({ type: "REMOVER_LISTA", id }),
  }), [dispatch]);
}
