import { useState } from "react";
import { useTaskStore } from "../store/taskStore";

const TaskInput = () => {
  const [title, setTitle] = useState("");
  const addTask = useTaskStore((state) => state.addTask);

  const handleAdd = () => {
    if (!title.trim()) return; // 🔴 (과제 필수 내용) 유효성 검사
    addTask(title);
    setTitle("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="할 일을 입력하세요"
        className="flex-1 border rounded px-3 py-2"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-600 text-white px-4 rounded"
      >
        추가
      </button>
    </div>
  );
};

export default TaskInput;
