import { useTaskStore } from "../store/taskStore";
import type { TaskStatus } from "../types/task";

type FilterValue = TaskStatus | "all";

const filters: { label: string; value: FilterValue }[] = [
  { label: "전체", value: "all" },
  { label: "할 일", value: "todo" },
  { label: "진행중", value: "doing" },
  { label: "완료", value: "done" },
];

const FilterTabs = () => {
  const filter = useTaskStore((state) => state.filter);
  const setFilter = useTaskStore((state) => state.setFilter);

  return (
    <div className="flex gap-2 mb-4">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`px-3 py-1 rounded
            ${
              filter === f.value
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }
          `}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
