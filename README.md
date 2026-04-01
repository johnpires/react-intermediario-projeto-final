# Gerenciador de Tarefas Profissional

Um projeto React avançado que demonstra state management com Context API, useReducer, custom hooks e validação de formulários.

## Sobre o Projeto

Este é o projeto final do **Curso React Intermediário** da DestinoDev. Aplica conceitos avançados de React incluindo gerenciamento de estado global, padrões de hooks customizados e validação com Zod.

## Funcionalidades

- ✅ **Gerenciamento de Tarefas** — Criar, editar e remover tarefas
- ✅ **Prioridades** — Alta, Média, Baixa com código de cores
- ✅ **Listas Personalizadas** — Organizar tarefas em categorias
- ✅ **Filtros Dinâmicos** — Por status, prioridade e lista
- ✅ **Busca Debounced** — Pesquisa em tempo real otimizada
- ✅ **Edição Inline** — Editar título diretamente na lista
- ✅ **Validação Formulário** — Com React Hook Form + Zod
- ✅ **Persistência** — localStorage com carregamento automático
- ✅ **Estatísticas** — Contador de tarefas ativas e alta prioridade
- ✅ **Performance** — useMemo, React.memo, Context splitting

## Arquitetura

```
src/
├── components/
│   ├── TarefaItem.jsx         # Componente memoizado de tarefa
│   └── FormularioTarefa.jsx   # Formulário com validação Zod
├── contexts/
│   └── TarefasContext.jsx     # Context + useReducer + persistência
├── hooks/
│   ├── useTarefas.js          # Ações semânticas
│   ├── useDebounce.js         # Debounce para busca
│   └── useLocalStorage.js     # Hook de persistência (opcional)
├── pages/
│   └── PaginaTarefas.jsx      # Página principal
├── App.jsx
├── App.css
└── main.jsx
```

## Conceitos React Aplicados

### Estado Global
- **Context API** — Separação de StateContext e DispatchContext
- **useReducer** — Lógica centralizada com actions tipadas
- **Persistência Automática** — localStorage sincronizado

### Performance
- **React.memo** — Previne re-renders desnecessários em TarefaItem
- **useMemo** — Cálculos derivados (tarefasFiltradas, estatísticas)
- **useCallback** — Funções memoizadas em hooks customizados
- **Context Splitting** — Estado e dispatch em contextos separados

### Hooks Customizados
- **useTarefas()** — Ações semânticas (adicionarTarefa, editarTarefa, etc)
- **useDebounce()** — Otimiza busca com delay
- **useTarefasState()** — Acesso ao estado global com error handling
- **useTarefasDispatch()** — Acesso ao dispatch com error handling

### Formulários
- **React Hook Form** — Gerenciamento eficiente de formulários
- **Zod** — Validação tipada de schema
- **Validação em Tempo Real** — Feedback instantâneo ao usuário

## Instalação e Uso

### Pré-requisitos
- Node.js 16+
- npm ou yarn

### Passos

```bash
cd react-intermediario-projeto-final

npm install

npm run dev
# Abre em http://localhost:5173
```

### Build para Produção

```bash
npm run build
# Gera pasta dist/ otimizada
```

## Como Usar

1. **Adicionar Tarefa**: Clique em "+ Nova Tarefa", preencha os campos
2. **Editar Tarefa**: Clique no ícone ✏️ ou no título
3. **Marcar Concluída**: Checkbox ao lado da tarefa
4. **Remover**: Clique no ícone 🗑️
5. **Buscar**: Use o campo de busca (com debounce de 300ms)
6. **Filtrar**: Use os dropdowns para status, prioridade e lista

Os dados são salvos automaticamente no localStorage.

## Estado Global

```javascript
{
  tarefas: [
    {
      id: "tarefa-1234567890",
      titulo: "Aprender Context API",
      descricao: "Entender contextos e reducers",
      status: "ativa",        // "ativa" | "concluida"
      prioridade: "alta",     // "alta" | "media" | "baixa"
      lista: "estudos",
      criadaEm: "2026-03-16T...",
      concluidaEm: null
    }
  ],
  listas: [
    { id: "pessoal", nome: "Pessoal", cor: "#4CAF50" },
    { id: "trabalho", nome: "Trabalho", cor: "#2196F3" },
    { id: "estudos", nome: "Estudos", cor: "#FF9800" }
  ],
  filtros: {
    status: "todas",      // "todas" | "ativa" | "concluida"
    prioridade: "todas",  // "todas" | "alta" | "media" | "baixa"
    lista: "todas"        // "todas" | id
  }
}
```

## Actions do Reducer

```javascript
const ACTIONS = {
  ADICIONAR_TAREFA: "ADICIONAR_TAREFA",
  EDITAR_TAREFA: "EDITAR_TAREFA",
  REMOVER_TAREFA: "REMOVER_TAREFA",
  ALTERNAR_CONCLUSAO: "ALTERNAR_CONCLUSAO",
  DEFINIR_FILTRO: "DEFINIR_FILTRO",
  ADICIONAR_LISTA: "ADICIONAR_LISTA",
  REMOVER_LISTA: "REMOVER_LISTA",
  CARREGAR_DO_STORAGE: "CARREGAR_DO_STORAGE"
};
```

## Usando os Hooks

```javascript
// No componente
import { useTarefas } from "../hooks/useTarefas";
import { useTarefasState } from "../contexts/TarefasContext";

export function MeuComponente() {
  const { tarefas, filtros, listas } = useTarefasState();
  const { adicionarTarefa, removerTarefa, editarTarefa } = useTarefas();

  // Use as ações aqui
}
```

## Validação com Zod

```javascript
const schemaTarefa = z.object({
  titulo: z.string().min(1, "Obrigatório").max(200),
  descricao: z.string().max(1000).optional(),
  prioridade: z.enum(["alta", "media", "baixa"]),
  lista: z.string().min(1)
});
```

## Próximos Passos

- **TypeScript** — Tipagem estática para maior segurança
- **Testes** — Vitest + React Testing Library
- **React Router** — Múltiplas páginas (Dashboard, Relatórios)
- **Sincronização Backend** — Integrar com API real
- **Offline-First** — Service Workers e sincronização

## Paleta de Cores

- Prioridade Alta: `#ef4444`
- Prioridade Média: `#f59e0b`
- Prioridade Baixa: `#10b981`
- Primária: `#007bff`
- Perigo: `#dc3545`
- Alerta: `#fff3cd`

## Performance

Este projeto demonstra otimizações importantes:

1. **Context Splitting** — Reduz re-renders ao separar leitura de escrita
2. **React.memo** — TarefaItem só re-renderiza se `tarefa` muda
3. **useMemo** — Tarefas filtradas calculadas apenas quando necessário
4. **useDebounce** — Busca não filtra a cada keystroke
5. **useCallback** — Funções dispatch memoizadas

## Contribuindo

Sinta-se livre para:
- Adicionar novas funcionalidades
- Implementar TypeScript
- Integrar com backend
- Criar testes automatizados
- Melhorar o design responsivo

---

**Desenvolvido com ❤️ como projeto final do Curso React Intermediário — DestinoDev**
