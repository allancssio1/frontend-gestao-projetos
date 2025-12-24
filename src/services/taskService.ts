import { api } from '@/lib/api'
import type { Task } from '@/types'

export const taskService = {
  getByProject: async (projectId: string): Promise<Task[]> => {
    const response = await api.get<Task[]>(`/projects/${projectId}/tasks`)
    return response.data
  },

  create: async (projectId: string, data: { title: string }): Promise<Task> => {
    const response = await api.post<Task>(`/projects/${projectId}/tasks`, data)
    return response.data
  },

  update: async (id: string, data: { title?: string; completed?: boolean }): Promise<Task> => {
    const response = await api.put<Task>(`/tasks/${id}`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/tasks/${id}`)
  },
}
