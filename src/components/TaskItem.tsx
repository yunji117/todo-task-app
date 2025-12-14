import type { Task, TaskStatus } from "../types/task";
import { useTaskStore } from "../store/taskStore";

// 부모(TaskList)로부터 각각의 작업을 props로 받음
interface Props {
  task: Task;
}

const TaskItem = ({ task }: Props) => {
  // 작업 상태를 변경하는 함수
  const updateStatus = useTaskStore((state) => state.updateStatus);

  // 드롭다운 값 변경 시 상태 업데이트
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateStatus(task.id, e.target.value as TaskStatus);
  };

  return (
    // 작업 한 개를 카드 형태로 렌더링
    <div className="border p-3 rounded-md flex justify-between items-center">
      <div>
        {/* 작업 제목 표시 */}
        <div className="font-medium">{task.title}</div>

        {/* 현재 작업 상태 표시 */}
        <div className="text-sm text-gray-500">
          현재 상태: {task.status}
        </div>
      </div>

      {/* 작업 상태를 변경할 수 있는 드롭다운 */}
      <select
        value={task.status}
        onChange={handleChange}
        className="border rounded px-2 py-1"
      >
        <option value="todo">할 일</option>
        <option value="doing">진행중</option>
        <option value="done">완료</option>
      </select>
    </div>
  );
};

export default TaskItem;
