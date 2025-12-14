import type { Task, TaskStatus } from "../types/task";
import { useTaskStore } from "../store/taskStore";

interface Props {
  task: Task;
}

const TaskItem = ({ task }: Props) => {
  const updateStatus = useTaskStore((state) => state.updateStatus);

  return (
    <div className="border p-3 rounded-md flex justify-between items-center">
      <div>
        <div className="font-medium">{task.title}</div>
        <div className="text-sm text-gray-500">{task.status}</div>
      </div>

      <select
        value={task.status}
        onChange={(e) =>
          updateStatus(task.id, e.target.value as TaskStatus)
        }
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
