import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  AlertTriangle, 
  Droplets, 
  Gauge, 
  DollarSign,
  MoreHorizontal,
  MapPin,
  Ship
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

// --- Stats Card Component ---
interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: React.ElementType;
  description?: string;
  alert?: boolean;
}

export function StatsCard({ title, value, change, trend, icon: Icon, description, alert }: StatsCardProps) {
  return (
    <Card className={cn("overflow-hidden border-l-4", alert ? "border-l-destructive" : "border-l-primary")}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-full", alert ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary")}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-display font-bold tracking-tight">{value}</div>
        {(change || description) && (
          <div className="flex items-center mt-1 text-xs">
            {change && (
              <span className={cn(
                "flex items-center font-medium mr-2",
                trend === "up" ? "text-destructive" : trend === "down" ? "text-emerald-500" : "text-muted-foreground"
              )}>
                {trend === "up" ? <ArrowUpRight className="h-3 w-3 mr-1" /> : trend === "down" ? <ArrowDownRight className="h-3 w-3 mr-1" /> : null}
                {change}
              </span>
            )}
            {description && <span className="text-muted-foreground">{description}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// --- Risk Chart Component ---
const data = [
  { name: "Jan", risk: 12, cost: 4000 },
  { name: "Fev", risk: 15, cost: 4500 },
  { name: "Mar", risk: 18, cost: 5200 },
  { name: "Abr", risk: 25, cost: 6800 },
  { name: "Mai", risk: 35, cost: 9000 },
  { name: "Jun", risk: 42, cost: 12000 },
  { name: "Jul", risk: 38, cost: 11500 },
];

export function RiskOverviewChart() {
  return (
    <Card className="col-span-4 lg:col-span-3">
      <CardHeader>
        <CardTitle className="font-display">Evolução do Risco de Bioincrustação</CardTitle>
        <CardDescription>
          Correlação entre aumento do risco biológico e custo extra de combustível (últimos 6 meses)
        </CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
              <XAxis 
                dataKey="name" 
                stroke="var(--muted-foreground)" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                yAxisId="left"
                stroke="var(--muted-foreground)" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `${value}%`} 
              />
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                stroke="var(--muted-foreground)" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `$${value/1000}k`} 
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "var(--card)", 
                  borderColor: "var(--border)", 
                  borderRadius: "var(--radius)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }}
                itemStyle={{ color: "var(--foreground)" }}
              />
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="risk" 
                name="Risco (%)"
                stroke="var(--primary)" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorRisk)" 
              />
              <Area 
                yAxisId="right"
                type="monotone" 
                dataKey="cost" 
                name="Custo Extra ($)"
                stroke="var(--chart-2)" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorCost)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

// --- Fleet Status Table ---
const fleetData = [
  { id: "TR-01", name: "BRUNO LIMA", type: "Suezmax", status: "Crítico", risk: 85, location: "Porto de Santos", eta: "Atracado" },
  { id: "TR-05", name: "CARLA SILVA", type: "Suezmax", status: "Alerta", risk: 62, location: "Atlântico Sul", eta: "12/06 14:00" },
  { id: "TR-12", name: "DANIEL PEREIRA", type: "Panamax", status: "Normal", risk: 12, location: "Golfo do México", eta: "15/06 08:30" },
  { id: "TR-08", name: "EDUARDO COSTA", type: "Suezmax", status: "Normal", risk: 24, location: "Rota China-Brasil", eta: "22/06 10:00" },
  { id: "TR-03", name: "FABIO SANTOS", type: "Aframax", status: "Alerta", risk: 58, location: "Terminal Angra", eta: "Atracado" },
];

export function FleetStatusTable() {
  return (
    <Card className="col-span-4 lg:col-span-4">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-display">Status da Frota</CardTitle>
          <CardDescription>Monitoramento em tempo real de 15 navios ativos</CardDescription>
        </div>
        <Link href="/fleet">
          <Button variant="outline" size="sm">Ver Todos</Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {fleetData.map((ship) => (
            <Link href="/maintenance" key={ship.id}>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors cursor-pointer mb-4">
                <div className="flex items-center gap-4">
                <div className={cn(
                  "w-2 h-12 rounded-full",
                  ship.status === "Crítico" ? "bg-destructive" : 
                  ship.status === "Alerta" ? "bg-orange-400" : "bg-emerald-500"
                )} />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold font-display text-base">{ship.name}</h4>
                    <Badge variant="outline" className="text-[10px] h-5 font-mono text-muted-foreground">{ship.id}</Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Ship className="w-3 h-3" /> {ship.type}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {ship.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="hidden md:block w-32">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Risco Bio</span>
                    <span className={cn("font-mono font-bold", 
                      ship.risk > 70 ? "text-destructive" : 
                      ship.risk > 40 ? "text-orange-400" : "text-emerald-500"
                    )}>{ship.risk}%</span>
                  </div>
                  <Progress value={ship.risk} className={cn("h-2", 
                    ship.risk > 70 ? "[&>div]:bg-destructive" : 
                    ship.risk > 40 ? "[&>div]:bg-orange-400" : "[&>div]:bg-emerald-500"
                  )} />
                </div>
                
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
