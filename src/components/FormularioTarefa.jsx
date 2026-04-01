import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTarefas } from "../hooks/useTarefas";
import { useTarefasState } from "../contexts/TarefasContext";

const schemaTarefa = z.object({
  titulo: z.string().min(1, "Título obrigatório").max(200, "Título muito longo"),
  descricao: z.string().max(1000).optional(),
  prioridade: z.enum(["alta", "media", "baixa"]),
  lista: z.string().min(1),
});

export function FormularioTarefa({ aoFechar }) {
  const { listas } = useTarefasState();
  const { adicionarTarefa } = useTarefas();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schemaTarefa),
    defaultValues: { titulo: "", descricao: "", prioridade: "media", lista: listas[0]?.id ?? "" },
  });

  const onSubmit = (dados) => {
    adicionarTarefa(dados);
    reset();
    aoFechar?.();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form-tarefa">
      <h3>Nova Tarefa</h3>

      <div className="campo">
        <input {...register("titulo")} placeholder="O que precisa ser feito?" autoFocus />
        {errors.titulo && <span className="erro">{errors.titulo.message}</span>}
      </div>

      <div className="campo">
        <textarea {...register("descricao")} placeholder="Descrição (opcional)" rows={3} />
      </div>

      <div className="campo-linha">
        <div className="campo">
          <label>Prioridade</label>
          <select {...register("prioridade")}>
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </div>

        <div className="campo">
          <label>Lista</label>
          <select {...register("lista")}>
            {listas.map(lista => (
              <option key={lista.id} value={lista.id}>{lista.nome}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-tarefa__acoes">
        <button type="button" onClick={() => { reset(); aoFechar?.(); }}>
          Cancelar
        </button>
        <button type="submit" className="btn-primario">
          Adicionar Tarefa
        </button>
      </div>
    </form>
  );
}
