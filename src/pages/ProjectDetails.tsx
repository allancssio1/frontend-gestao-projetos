import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Plus } from 'lucide-react'
import { useProject } from '@/hooks/useProjects'
import { useTasks, useCreateTask } from '@/hooks/useTasks'
import { taskSchema } from '@/schemas/taskSchemas'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { TaskItem } from '@/components/TaskItem'
import { ThemeToggle } from '@/components/ThemeToggle'

interface TaskFormData {
  title: string
}

export function ProjectDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: project, isLoading: isLoadingProject } = useProject(id!)
  const { data: tasks, isLoading: isLoadingTasks } = useTasks(id!)
  const createTask = useCreateTask()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
  })

  const onSubmit = (data: TaskFormData) => {
    if (!id) return

    createTask.mutate(
      { projectId: id, data },
      {
        onSuccess: () => {
          reset()
        },
      }
    )
  }

  if (isLoadingProject || isLoadingTasks) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-destructive">Projeto não encontrado</p>
      </div>
    )
  }

  const completedTasks = tasks?.filter((task) => task.completed) || []
  const pendingTasks = tasks?.filter((task) => !task.completed) || []

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/projects')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{project.name}</h1>
              {project.description && (
                <p className="text-sm text-muted-foreground">{project.description}</p>
              )}
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Nova Tarefa</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder="Digite o título da tarefa..."
                  {...register('title')}
                />
                {errors.title && (
                  <p className="text-sm text-destructive mt-1">{errors.title.message}</p>
                )}
              </div>
              <Button type="submit" disabled={createTask.isPending}>
                <Plus className="mr-2 h-4 w-4" />
                Adicionar
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {pendingTasks.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-3">
                Tarefas Pendentes ({pendingTasks.length})
              </h2>
              <div className="space-y-2">
                {pendingTasks.map((task) => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}

          {completedTasks.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-3">
                Concluídas ({completedTasks.length})
              </h2>
              <div className="space-y-2">
                {completedTasks.map((task) => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}

          {tasks && tasks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhuma tarefa encontrada.</p>
              <p className="text-sm text-muted-foreground">Adicione sua primeira tarefa acima.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
