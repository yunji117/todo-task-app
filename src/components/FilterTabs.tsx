import { useTaskStore } from "../store/taskStore";
import type { TaskStatus } from "../types/task";

// 필터 값 타입 (전체 + Task 상태)
type FilterValue = TaskStatus | "all";

// 필터 탭에 사용할 버튼 목록 정의
const filters: { label: string; value: FilterValue }[] = [
  { label: "전체", value: "all" },
  { label: "할 일", value: "todo" },
  { label: "진행중", value: "doing" },
  { label: "완료", value: "done" },
];

const FilterTabs = () => {
  // 현재 선택된 필터 상태
  const filter = useTaskStore((state) => state.filter);

  // 필터 상태를 변경하는 함수
  const setFilter = useTaskStore((state) => state.setFilter);

  return (
    // 필터 버튼들을 가로로 배치
    <div className="flex gap-2 mb-4">
      {filters.map((f) => (
        <button
          key={f.value}
          // 버튼 클릭 시 선택된 필터로 상태 변경
          onClick={() => setFilter(f.value)}
          className={`px-3 py-1 rounded
            ${
              // 현재 선택된 필터는 강조 표시
              filter === f.value
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }
          `}
        >
          {/* 버튼에 표시될 텍스트 */}
          {f.label}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
