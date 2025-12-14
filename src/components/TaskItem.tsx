import type { Task, TaskStatus } from "../types/task";
import { useTaskStore } from "../store/taskStore";

interface Props {
  task: Task;
}

const TaskItem = ({ task }: Props) => {
  const updateStatus = useTaskStore((state) => state.updateStatus);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateStatus(task.id, e.target.value as TaskStatus);
  };

  return (
    <div className="border p-3 rounded-md flex justify-between items-center">
      <div>
        <div className="font-medium">{task.title}</div>
        <div className="text-sm text-gray-500">
          현재 상태: {task.status}
        </div>
      </div>

      {/* (과제 필수 내용) 상태 변경 드롭다운 */}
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
