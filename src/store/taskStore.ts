import { create } from "zustand";
import type { Task, TaskStatus } from "../types/task";

// 전역 상태 구조 정의
interface TaskState {
  tasks: Task[]; // 작업 목록
  filter: TaskStatus | "all"; // 현재 필터 상태
  loading: boolean; // 로딩 상태
  error: boolean; // 에러 상태

  fetchTasks: () => void; // 초기 데이터 로딩
  addTask: (title: string) => void; // 작업 추가
  updateStatus: (id: string, status: TaskStatus) => void; // 상태 변경
  setFilter: (filter: TaskState["filter"]) => void; // 필터 변경
  triggerError: () => void; // 에러 시뮬레이션
}

// Zustand store 생성
export const useTaskStore = create<TaskState>((set) => ({
  // 초기 상태 값
  tasks: [],
  filter: "all",
  loading: false,
  error: false,

  // 초기 작업 목록을 불러오는 비동기 처리 (1초 지연)
  fetchTasks: () => {
    set({ loading: true });
    setTimeout(() => {
      set({
        tasks: [
          { id: "1", title: "첫 번째 작업", status: "todo" },
          { id: "2", title: "두 번째 작업", status: "doing" },
        ],
        loading: false,
      });
    }, 1000);
  },

  // 새로운 작업 추가 (기본 상태는 todo)
  addTask: (title) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        { id: Date.now().toString(), title, status: "todo" },
      ],
    })),

  // 특정 작업의 상태 변경
  updateStatus: (id, status) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, status } : t
      ),
    })),

  // 필터 상태 변경 (전체 / todo / doing / done)
  setFilter: (filter) => set({ filter }),

  // 에러 상태를 강제로 발생시키는 함수
  triggerError: () => set({ error: true }),
}));
