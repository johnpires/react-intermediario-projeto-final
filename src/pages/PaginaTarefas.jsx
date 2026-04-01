import { useState, useMemo } from "react";
import { useTarefasState } from "../contexts/TarefasContext";
import { useTarefas } from "../hooks/useTarefas";
import { useDebounce } from "../hooks/useDebounce";
import { TarefaItem } from "../components/TarefaItem";
import { FormularioTarefa } from "../components/FormularioTarefa";

export function PaginaTarefas() {
  const { tarefasFiltradas, filtros, listas, estatisticas } = useTarefasState();
  const { definirFiltro } = useTarefas();
  const [busca, setBusca] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const buscaDebounced = useDebounce(busca, 300);

  const tarefasVisiveis = useMemo(() => {
    if (!buscaDebounced) return tarefasFiltradas;
    const termo = buscaDebounced.toLowerCase();
    return tarefasFiltradas.filter(t =>
      t.titulo.toLowerCase().includes(termo) ||
      t.descricao?.toLowerCase().includes(termo)
    );
  }, [tarefasFiltradas, buscaDebounced]);

  return (
    <div className="pagina-tarefas">
      <div className="pagina-tarefas__cabecalho">
        <h1>Minhas Tarefas</h1>
        <div className="estatisticas">
          <span>{estatisticas.ativas} ativas</span>
          <span>{estatisticas.concluidas} concluídas</span>
          {estatisticas.altaPrioridade > 0 && (
            <span className="alerta">{estatisticas.altaPrioridade} alta prioridade</span>
          )}
        </div>
        <button className="btn-primario" onClick={() => setMostrarFormulario(true)}>
          + Nova Tarefa
        </button>
      </div>

      {mostrarFormulario && (
        <FormularioTarefa aoFechar={() => setMostrarFormulario(false)} />
      )}

      <div className="filtros">
        <input
          value={busca}
          onChange={e => setBusca(e.target.value)}
          placeholder="Buscar tarefas..."
          className="campo-busca"
        />

        <select value={filtros.status} onChange={e => definirFiltro("status", e.target.value)}>
          <option value="todas">Todas</option>
          <option value="ativa">Ativas</option>
          <option value="concluida">Concluídas</option>
        </select>

        <select value={filtros.prioridade} onChange={e => definirFiltro("prioridade", e.target.value)}>
          <option value="todas">Qualquer prioridade</option>
          <option value="alta">Alta</option>
          <option value="media">Média</option>
          <option value="baixa">Baixa</option>
        </select>

        <select value={filtros.lista} onChange={e => definirFiltro("lista", e.target.value)}>
          <option value="todas">Todas as listas</option>
          {listas.map(l => (
            <option key={l.id} value={l.id}>{l.nome}</option>
          ))}
        </select>
      </div>

      <div className="lista-tarefas">
        {tarefasVisiveis.length === 0 ? (
          <p className="lista-vazia">
            {busca ? "Nenhuma tarefa encontrada para esta busca." : "Nenhuma tarefa por aqui!"}
          </p>
        ) : (
          tarefasVisiveis.map(tarefa => (
            <TarefaItem key={tarefa.id} tarefa={tarefa} />
          ))
        )}
      </div>
    </div>
  );
}
