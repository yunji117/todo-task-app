import { useEffect } from "react";
import { useTaskStore } from "./store/taskStore";

function App() {
  const { fetchTasks, loading, error } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>에러가 발생했습니다. 다시 시도해 주세요.</div>;

  return <div className="p-4">Todo App</div>;
}

export default App;
