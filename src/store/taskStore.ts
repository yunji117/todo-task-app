// src/store/taskStore.ts

import { create } from "zustand";
import type { Task, TaskStatus } from "../types/task";

interface TaskState {
  tasks: Task[];
  filter: TaskStatus | "all";
  loading: boolean;
  error: boolean;

  fetchTasks: () => void;
  addTask: (title: string) => void;
  updateStatus: (id: string, status: TaskStatus) => void;
  setFilter: (filter: TaskState["filter"]) => void;
  triggerError: () => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  filter: "all",
  loading: false,
  error: false,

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

  addTask: (title) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        { id: Date.now().toString(), title, status: "todo" },
      ],
    })),

  updateStatus: (id, status) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, status } : t
      ),
    })),

  setFilter: (filter) => set({ filter }),

  triggerError: () => set({ error: true }),
}));
