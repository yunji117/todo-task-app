import { useEffect } from "react";
import { useTaskStore } from "./store/taskStore";
import TaskList from "./components/TaskList";
import TaskInput from "./components/TaskInput";
import FilterTabs from "./components/FilterTabs";



function App() {
  const { fetchTasks, loading, error } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) return <div className="p-4">로딩 중...</div>;
  if (error) return <div className="p-4">에러가 발생했습니다.</div>;

  return (
  <div className="max-w-md mx-auto p-4">
    <h1 className="text-xl font-bold mb-4">Todo App</h1>

    {/* todo 추가 */}
    <TaskInput />
    <FilterTabs />
    <TaskList />
  </div>
);

}

export default App;
