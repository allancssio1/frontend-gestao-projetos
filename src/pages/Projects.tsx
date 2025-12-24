import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Pencil, Trash2, LogOut, FolderOpen } from 'lucide-react'
import { useProjects, useDeleteProject } from '@/hooks/useProjects'
import { useLogout } from '@/hooks/useAuth'
import { useAuthStore } from '@/stores/authStore'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { ProjectDialog } from '@/components/ProjectDialog'
import { ThemeToggle } from '@/components/ThemeToggle'
import type { Project } from '@/types'

export function Projects() {
  const navigate = useNavigate()
  const { data: projects, isLoading, isError } = useProjects()
  const deleteProject = useDeleteProject()
  const logout = useLogout()
  const user = useAuthStore((state) => state.user)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | undefined>()

  const handleEdit = (project: Project) => {
    setSelectedProject(project)
    setDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este projeto?')) {
      deleteProject.mutate(id)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleNewProject = () => {
    setSelectedProject(undefined)
    setDialogOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Meus Projetos</h1>
            <p className="text-sm text-muted-foreground">Bem-vindo, {user?.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button onClick={handleNewProject}>
            <Plus className="mr-2 h-4 w-4" />
            Novo Projeto
          </Button>
        </div>

        {isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Carregando projetos...</p>
          </div>
        )}

        {isError && (
          <div className="text-center py-12">
            <p className="text-destructive">Erro ao carregar projetos. Tente novamente.</p>
          </div>
        )}

        {projects && projects.length === 0 && (
          <div className="text-center py-12">
            <FolderOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Nenhum projeto encontrado.</p>
            <p className="text-sm text-muted-foreground">Crie seu primeiro projeto clicando no botão acima.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects?.map((project) => (
            <Card
              key={project.id}
              className="hover:shadow-lg transition-shadow cursor-pointer"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div
                    className="flex-1"
                    onClick={() => navigate(`/projects/${project.id}`)}
                  >
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <CardDescription className="mt-2 line-clamp-2">
                      {project.description || 'Sem descrição'}
                    </CardDescription>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleEdit(project)
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(project.id)
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Criado em {new Date(project.created_at).toLocaleDateString('pt-BR')}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <ProjectDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        project={selectedProject}
      />
    </div>
  )
}
