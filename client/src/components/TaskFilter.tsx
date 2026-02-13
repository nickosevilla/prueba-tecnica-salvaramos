import type { Assignee } from "../types/api";

interface TaskFilterProps {
  assignees: Assignee[];
  value: number | "";
  onChange: (assigneeId: number | "") => void;
}

export function TaskFilter({ assignees, value, onChange }: TaskFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="filter-assignee" className="text-sm font-medium text-gray-700">
        Filtrar por responsable
      </label>
      <select
        id="filter-assignee"
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          // "" = "Todos"; el padre pasa el id al backend para filtrar.
          onChange(v === "" ? "" : Number(v));
        }}
        className="rounded border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      >
        <option value="">Todos</option>
        {assignees.map((a) => (
          <option key={a.id} value={a.id}>
            {a.name}
          </option>
        ))}
      </select>
    </div>
  );
}
