import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { 
  Wrench, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowRight
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const maintenanceTasks = [
  { id: "OS-2024-089", ship: "Dragão do Mar", type: "Limpeza de Casco (Robótica)", status: "Agendado", date: "15/06/2024", priority: "Alta" },
  { id: "OS-2024-092", ship: "Marcílio Dias", type: "Inspeção IWS", status: "Pendente", date: "18/06/2024", priority: "Crítica" },
  { id: "OS-2024-085", ship: "Celso Furtado", type: "Aplicação Antiincrustante", status: "Em Progresso", date: "12/06/2024", priority: "Média" },
  { id: "OS-2024-078", ship: "Zumbi dos Palmares", type: "Limpeza de Hélice", status: "Concluído", date: "10/06/2024", priority: "Baixa" },
];

export default function Maintenance() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">Gestão de Manutenção</h1>
          <p className="text-muted-foreground mt-1">Planejamento e execução de intervenções preventivas.</p>
        </div>
        <Button className="gap-2">
          <Wrench className="w-4 h-4" /> Nova Ordem de Serviço
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Section */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Calendário</CardTitle>
            <CardDescription>Agenda de intervenções</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border w-full flex justify-center"
            />
            <div className="mt-6 space-y-4">
              <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Próximos Eventos</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border">
                  <div className="bg-primary/10 p-2 rounded text-primary mt-0.5">
                    <CalendarIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Limpeza Robótica - TR-01</p>
                    <p className="text-xs text-muted-foreground">15 Jun • 08:00 - 16:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border">
                  <div className="bg-destructive/10 p-2 rounded text-destructive mt-0.5">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Inspeção Urgente - TR-22</p>
                    <p className="text-xs text-muted-foreground">18 Jun • 09:00 - 12:00</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Ordens de Serviço Recentes</CardTitle>
            <CardDescription>Acompanhamento de status e prioridades</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {maintenanceTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-2 rounded-full",
                      task.status === "Concluído" ? "bg-emerald-500/10 text-emerald-600" :
                      task.status === "Em Progresso" ? "bg-blue-500/10 text-blue-600" :
                      task.status === "Agendado" ? "bg-orange-500/10 text-orange-600" :
                      "bg-muted text-muted-foreground"
                    )}>
                      {task.status === "Concluído" ? <CheckCircle2 className="w-5 h-5" /> :
                       task.status === "Em Progresso" ? <Clock className="w-5 h-5 animate-pulse" /> :
                       task.status === "Agendado" ? <CalendarIcon className="w-5 h-5" /> :
                       <AlertCircle className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold font-display text-base">{task.ship}</h4>
                        <Badge variant="outline" className="text-[10px] h-5 font-mono text-muted-foreground">{task.id}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{task.type}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Data</p>
                      <p className="font-mono text-sm font-medium">{task.date}</p>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Prioridade</p>
                      <Badge variant="secondary" className={cn(
                        "font-medium",
                        task.priority === "Crítica" ? "text-destructive bg-destructive/10" :
                        task.priority === "Alta" ? "text-orange-600 bg-orange-500/10" :
                        "text-muted-foreground"
                      )}>
                        {task.priority}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <Button variant="outline" className="w-full mt-6">Ver Histórico Completo</Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
