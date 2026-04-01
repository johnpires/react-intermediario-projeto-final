import { useState, memo } from "react";
import { useTarefas } from "../hooks/useTarefas";

const CORES_PRIORIDADE = {
  alta: "#ef4444",
  media: "#f59e0b",
  baixa: "#10b981",
};

export const TarefaItem = memo(function TarefaItem({ tarefa }) {
  const [expandida, setExpandida] = useState(false);
  const [editando, setEditando] = useState(false);
  const { alternarConclusao, removerTarefa, editarTarefa } = useTarefas();

  const [tituloEditado, setTituloEditado] = useState(tarefa.titulo);

  const salvarEdicao = () => {
    if (tituloEditado.trim()) {
      editarTarefa(tarefa.id, { titulo: tituloEditado.trim() });
    }
    setEditando(false);
  };

  return (
    <div
      className={`tarefa ${tarefa.status === "concluida" ? "tarefa--concluida" : ""}`}
      style={{ borderLeft: `4px solid ${CORES_PRIORIDADE[tarefa.prioridade]}` }}
    >
      <div className="tarefa__cabecalho">
        <input
          type="checkbox"
          checked={tarefa.status === "concluida"}
          onChange={() => alternarConclusao(tarefa.id)}
          aria-label={`Marcar "${tarefa.titulo}" como ${tarefa.status === "concluida" ? "ativa" : "concluída"}`}
        />

        {editando ? (
          <input
            value={tituloEditado}
            onChange={e => setTituloEditado(e.target.value)}
            onBlur={salvarEdicao}
            onKeyDown={e => e.key === "Enter" && salvarEdicao()}
            autoFocus
            className="tarefa__input-edicao"
          />
        ) : (
          <span
            className="tarefa__titulo"
            onClick={() => setExpandida(e => !e)}
          >
            {tarefa.titulo}
          </span>
        )}

        <div className="tarefa__acoes">
          <span className="tarefa__prioridade">{tarefa.prioridade}</span>
          <button onClick={() => setEditando(e => !e)} title="Editar">✏️</button>
          <button onClick={() => removerTarefa(tarefa.id)} title="Remover">🗑️</button>
        </div>
      </div>

      {expandida && tarefa.descricao && (
        <p className="tarefa__descricao">{tarefa.descricao}</p>
      )}
    </div>
  );
});
