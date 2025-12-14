import { useState } from "react";
import { useTaskStore } from "../store/taskStore";
import TaskItem from "./TaskItem";

const TaskList = () => {
  // 전체 작업 목록 가져오기
  const tasks = useTaskStore((state) => state.tasks);

  // 현재 선택된 필터 값
  const filter = useTaskStore((state) => state.filter);

  // 로컬 검색어 상태 (제목 검색 기능)
  const [query, setQuery] = useState("");

  // 필터 상태에 따라서 보여줄 작업 목록 결정
  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  // 검색어가 있는 경우 제목에 검색어가 포함된 항목만 보여줌 (대소문자 무시)
  const visibleTasks = query.trim()
    ? filteredTasks.filter((task) =>
        task.title.toLowerCase().includes(query.toLowerCase())
      )
    : filteredTasks;

  return (
    <div>
      {/* 검색 입력 */}
      <div className="flex gap-2 mb-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="제목으로 검색하세요"
          className="flex-1 border rounded px-3 py-2"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="px-3 py-2 border rounded"
          >
            초기화
          </button>
        )}
      </div>

      {/* 작업 목록 */}
      <div className="space-y-2">
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
