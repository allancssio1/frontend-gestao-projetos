import { Trash2 } from 'lucide-react'
import { useUpdateTask, useDeleteTask } from '@/hooks/useTasks'
import { Checkbox } from './ui/checkbox'
import { Button } from './ui/button'
import type { Task } from '@/types'

interface TaskItemProps {
  task: Task
}

export function TaskItem({ task }: TaskItemProps) {
  const updateTask = useUpdateTask()
  const deleteTask = useDeleteTask()

  const handleToggle = () => {
    updateTask.mutate({
      id: task.id,
      data: { completed: !task.completed },
      projectId: task.project_id,
    })
  }

  const handleDelete = () => {
    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
      deleteTask.mutate({ id: task.id, projectId: task.project_id })
    }
  }

  return (
    <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-accent/50 transition-colors">
      <Checkbox checked={task.completed} onChange={handleToggle} />
      <span className={`flex-1 ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
        {task.title}
      </span>
      <Button variant="ghost" size="icon" onClick={handleDelete}>
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </div>
  )
}
