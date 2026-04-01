import { createContext, useContext, useReducer, useEffect, useMemo } from "react";

const CHAVE_STORAGE = "gerenciador-tarefas-v1";

const estadoInicial = {
  tarefas: [],
  listas: [
    { id: "pessoal", nome: "Pessoal", cor: "#4CAF50" },
    { id: "trabalho", nome: "Trabalho", cor: "#2196F3" },
    { id: "estudos", nome: "Estudos", cor: "#FF9800" },
  ],
  filtros: {
    status: "todas",
    prioridade: "todas",
    lista: "todas",
  },
};

function tarefasReducer(estado, action) {
  switch (action.type) {
    case "ADICIONAR_TAREFA":
      return {
        ...estado,
        tarefas: [...estado.tarefas, {
          id: `tarefa-${Date.now()}`,
          criadaEm: new Date().toISOString(),
          concluidaEm: null,
          status: "ativa",
          prioridade: "media",
          lista: "pessoal",
          descricao: "",
          ...action.payload,
        }],
      };

    case "EDITAR_TAREFA":
      return {
        ...estado,
        tarefas: estado.tarefas.map(t =>
          t.id === action.id ? { ...t, ...action.payload } : t
        ),
      };

    case "REMOVER_TAREFA":
      return { ...estado, tarefas: estado.tarefas.filter(t => t.id !== action.id) };

    case "ALTERNAR_CONCLUSAO": {
      const concluindo = estado.tarefas.find(t => t.id === action.id)?.status === "ativa";
      return {
        ...estado,
        tarefas: estado.tarefas.map(t =>
          t.id !== action.id ? t : {
            ...t,
            status: concluindo ? "concluida" : "ativa",
            concluidaEm: concluindo ? new Date().toISOString() : null,
          }
        ),
      };
    }

    case "DEFINIR_FILTRO":
      return { ...estado, filtros: { ...estado.filtros, [action.chave]: action.valor } };

    case "ADICIONAR_LISTA":
      return {
        ...estado,
        listas: [...estado.listas, { id: `lista-${Date.now()}`, ...action.payload }],
      };

    case "REMOVER_LISTA":
      return {
        ...estado,
        listas: estado.listas.filter(l => l.id !== action.id),
        tarefas: estado.tarefas.map(t =>
          t.lista === action.id ? { ...t, lista: "pessoal" } : t
        ),
      };

    case "CARREGAR_DO_STORAGE":
      return action.payload;

    default:
      return estado;
  }
}

const TarefasStateContext = createContext(null);
const TarefasDispatchContext = createContext(null);

export function TarefasProvider({ children }) {
  const [estado, dispatch] = useReducer(tarefasReducer, estadoInicial);

  useEffect(() => {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    if (salvo) {
      try {
        dispatch({ type: "CARREGAR_DO_STORAGE", payload: JSON.parse(salvo) });
      } catch {
        console.warn("Erro ao carregar dados salvos");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado));
  }, [estado]);

  const tarefasFiltradas = useMemo(() => {
    let resultado = estado.tarefas;
    if (estado.filtros.status !== "todas") {
      resultado = resultado.filter(t => t.status === estado.filtros.status);
    }
    if (estado.filtros.prioridade !== "todas") {
      resultado = resultado.filter(t => t.prioridade === estado.filtros.prioridade);
    }
    if (estado.filtros.lista !== "todas") {
      resultado = resultado.filter(t => t.lista === estado.filtros.lista);
    }
    return resultado;
  }, [estado.tarefas, estado.filtros]);

  const estatisticas = useMemo(() => ({
    total: estado.tarefas.length,
    ativas: estado.tarefas.filter(t => t.status === "ativa").length,
    concluidas: estado.tarefas.filter(t => t.status === "concluida").length,
    altaPrioridade: estado.tarefas.filter(t => t.prioridade === "alta" && t.status === "ativa").length,
  }), [estado.tarefas]);

  const stateValue = useMemo(
    () => ({ ...estado, tarefasFiltradas, estatisticas }),
    [estado, tarefasFiltradas, estatisticas]
  );

  return (
    <TarefasDispatchContext.Provider value={dispatch}>
      <TarefasStateContext.Provider value={stateValue}>
        {children}
      </TarefasStateContext.Provider>
    </TarefasDispatchContext.Provider>
  );
}

export function useTarefasState() {
  const ctx = useContext(TarefasStateContext);
  if (!ctx) throw new Error("useTarefasState deve estar dentro de TarefasProvider");
  return ctx;
}

export function useTarefasDispatch() {
  const ctx = useContext(TarefasDispatchContext);
  if (!ctx) throw new Error("useTarefasDispatch deve estar dentro de TarefasProvider");
  return ctx;
}
