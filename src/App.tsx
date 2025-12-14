import { useEffect } from "react";
import { useTaskStore } from "./store/taskStore";
import TaskList from "./components/TaskList";
import TaskInput from "./components/TaskInput";
import FilterTabs from "./components/FilterTabs";



function App() {
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  if (loading) return <div className="p-4">로딩 중...</div>;
  if (error) return <div className="p-4">에러가 발생했습니다.</div>;

  return (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-full max-w-md bg-white p-4 rounded-lg shadow">
      <h1 className="text-xl font-bold mb-4 text-center">
        Todo App
      </h1>

      <TaskInput />
      <FilterTabs />
      <TaskList />
    </div>
  </div>
);


}

export default App;
