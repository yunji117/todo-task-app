import { useEffect } from "react";
import { useTaskStore } from "./store/taskStore";
import TaskList from "./components/TaskList";
import TaskInput from "./components/TaskInput";
import FilterTabs from "./components/FilterTabs";



function App() {
  // store에서 처음 Task 목록을 가져오는 함수
  const fetchTasks = useTaskStore((state) => state.fetchTasks);

  // 처음 데이터 로딩 상태 (1초 지연 동안 true)
  const loading = useTaskStore((state) => state.loading);

  // 에러 발생 여부 (에러 시 에러 UI 표시)
  const error = useTaskStore((state) => state.error);
  // 에러 시뮬레이션 호출 함수
  const triggerError = useTaskStore((state) => state.triggerError);

  // 컴포넌트 처음 렌더링 시 Task 목록 불러오기
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // 로딩 중일 때 보여줄 UI
  if (loading) return <div className="p-4">로딩 중...</div>;

  // 에러 발생 시 보여줄 UI
  if (error) return <div className="p-4">에러가 발생했습니다.</div>;

  return (
    //  화면 전체 높이를 차지하며,
    // flex를 사용해 콘텐츠를 가로/세로 중앙 정렬
    <div className="min-h-screen flex items-center justify-center">
      
      {/* 실제 Todo App 내용이 들어가는 카드 영역 */}
      <div className="w-full max-w-md bg-white p-4 rounded-lg shadow">
        
        {/* 앱 제목 (가운데 정렬) */}
        <h1 className="text-xl font-bold mb-4 text-center">
          Todo App
        </h1>

        {/* 작업(Task) 추가 입력 UI */}
        <TaskInput />

        {/* 상태별 필터 탭 UI (전체 / todo / doing / done) */}
        <FilterTabs />

        {/* 필터 결과에 따라 작업 목록을 보여주는 영역 */}
        <TaskList />

        {/* 에러 상황을 강제로 보여주기 위한 버튼 */}
        <div className="mt-4 text-center">
          <button
            onClick={() => triggerError()}
            className="text-sm text-red-600 underline"
          >
            에러 시뮬레이션
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

