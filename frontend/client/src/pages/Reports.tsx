import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Download, 
  Share2, 
  BarChart, 
  PieChart, 
  TrendingUp,
  Calendar
} from "lucide-react";

const reports = [
  { title: "Relatório Mensal de Eficiência CII", date: "Junho 2024", type: "Conformidade", size: "2.4 MB" },
  { title: "Análise de Impacto Financeiro (Bioincrustação)", date: "Q2 2024", type: "Financeiro", size: "1.8 MB" },
  { title: "Histórico de Manutenções Preventivas", date: "2023-2024", type: "Operacional", size: "5.1 MB" },
  { title: "Previsão de Emissões de Carbono", date: "2024-2025", type: "Sustentabilidade", size: "3.2 MB" },
  { title: "Performance Hidrodinâmica da Frota", date: "Maio 2024", type: "Técnico", size: "4.5 MB" },
];

export default function Reports() {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">Relatórios e Análises</h1>
          <p className="text-muted-foreground mt-1">Documentação oficial e insights estratégicos.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" /> Período
          </Button>
          <Button className="gap-2">
            <FileText className="w-4 h-4" /> Gerar Novo Relatório
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <BarChart className="w-4 h-4 text-primary" /> Relatórios Gerados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-display font-bold">128</div>
            <p className="text-xs text-muted-foreground mt-1">+12% vs. mês anterior</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <PieChart className="w-4 h-4 text-primary" /> Tipos Mais Acessados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-display font-bold">Eficiência CII</div>
            <p className="text-xs text-muted-foreground mt-1">45% dos downloads</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" /> Economia Identificada
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-display font-bold text-emerald-600">$1.2M</div>
            <p className="text-xs text-muted-foreground mt-1">Em relatórios de Q2 2024</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Documentos Disponíveis</CardTitle>
          <CardDescription>Acesse e baixe os relatórios mais recentes da frota.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {reports.map((report, index) => (
              <div key={index} className="flex items-center justify-between p-4 hover:bg-muted/50 rounded-lg transition-colors group border-b border-border last:border-0">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-muted rounded-lg group-hover:bg-background transition-colors border border-border">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base">{report.title}</h4>
                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <span>{report.date}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>{report.type}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>{report.size}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Share2 className="w-4 h-4" /> Compartilhar
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 border-primary/20 hover:bg-primary/5 hover:text-primary">
                    <Download className="w-4 h-4" /> Baixar PDF
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </Layout>
  );
}
