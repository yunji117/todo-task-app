import { useTaskStore } from "../store/taskStore";

const TaskList = () => {
  const { tasks, filter } = useTaskStore();

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  return (
    <div className="space-y-2">
      {filteredTasks.map((task) => (
        <div
          key={task.id}
          className="border p-3 rounded-md flex justify-between"
        >
          <div>
            <div className="font-medium">{task.title}</div>
            <div className="text-sm text-gray-500">{task.status}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
