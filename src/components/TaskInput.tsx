import { useState } from "react";
import { useTaskStore } from "../store/taskStore";

const TaskInput = () => {
  // 입력창에 입력된 작업 제목 상태
  const [title, setTitle] = useState("");

  // 새로운 작업을 추가하는 함수
  const addTask = useTaskStore((state) => state.addTask);

  // 작업 추가 버튼 클릭 시 실행
  const handleAdd = () => {
    // 유효성 검사: 공백만 입력된 경우 추가 방지
    if (!title.trim()) return;

    // 작업 추가
    addTask(title);

    // 입력창 초기화
    setTitle("");
  };

  return (
    // 입력창 + 버튼을 가로로 배치
    <div className="flex gap-2 mb-4">
      <input
        // 입력값을 상태와 연결 (controlled input)
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="할 일을 입력하세요"
        className="flex-1 border rounded px-3 py-2"
      />
      <button
        // 클릭 시 작업 추가
        onClick={handleAdd}
        className="bg-blue-600 text-white px-4 rounded"
      >
        추가
      </button>
    </div>
  );
};

export default TaskInput;
