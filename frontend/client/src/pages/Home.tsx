import Layout from "@/components/Layout";
import { StatsCard, RiskOverviewChart, FleetStatusTable } from "@/components/DashboardWidgets";
import { AlertTriangle, DollarSign, Droplets, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">Dashboard Operacional</h1>
          <p className="text-muted-foreground mt-1">Visão geral de risco e eficiência da frota Transpetro.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Exportar Relatório</Button>
          <Link href="/new-analysis">
            <Button>Nova Análise</Button>
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Risco Médio da Frota" 
          value="32%" 
          change="+4.5%" 
          trend="up" 
          icon={AlertTriangle}
          description="vs. mês anterior"
          alert={true}
        />
        <StatsCard 
          title="Custo Extra (Mês)" 
          value="$42.5k" 
          change="+12%" 
          trend="up" 
          icon={DollarSign}
          description="Devido ao arrasto"
          alert={true}
        />
        <StatsCard 
          title="Emissões CO₂ Extras" 
          value="128t" 
          change="-2%" 
          trend="down" 
          icon={Droplets}
          description="Economia projetada"
        />
        <StatsCard 
          title="Eficiência Energética" 
          value="CII: B" 
          change="Estável" 
          trend="neutral" 
          icon={Gauge}
          description="Média da frota"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        {/* Risk Chart */}
        <RiskOverviewChart />
        
        {/* Fleet Table */}
        <FleetStatusTable />
      </div>
    </Layout>
  );
}
