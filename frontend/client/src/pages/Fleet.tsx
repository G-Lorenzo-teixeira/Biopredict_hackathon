import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Search, Filter, Ship, MapPin, AlertTriangle, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

const fleetData = [
  { id: "TR-01", name: "BRUNO LIMA", type: "Suezmax", status: "Crítico", risk: 85, location: "Porto de Santos", lastClean: "12/01/2024", nextClean: "Imediato" },
  { id: "TR-05", name: "CARLA SILVA", type: "Suezmax", status: "Alerta", risk: 62, location: "Atlântico Sul", lastClean: "15/03/2024", nextClean: "15/07/2024" },
  { id: "TR-12", name: "DANIEL PEREIRA", type: "Panamax", status: "Normal", risk: 12, location: "Golfo do México", lastClean: "20/05/2024", nextClean: "20/11/2024" },
  { id: "TR-08", name: "EDUARDO COSTA", type: "Suezmax", status: "Normal", risk: 24, location: "Rota China-Brasil", lastClean: "10/04/2024", nextClean: "10/10/2024" },
  { id: "TR-03", name: "FABIO SANTOS", type: "Aframax", status: "Alerta", risk: 58, location: "Terminal Angra", lastClean: "28/02/2024", nextClean: "28/06/2024" },
  { id: "TR-15", name: "FELIPE RIBEIRO", type: "Suezmax", status: "Normal", risk: 18, location: "Em Trânsito", lastClean: "05/05/2024", nextClean: "05/11/2024" },
  { id: "TR-22", name: "GABRIELA MARTINS", type: "Suezmax", status: "Crítico", risk: 78, location: "Baía de Guanabara", lastClean: "15/12/2023", nextClean: "Imediato" },
  { id: "TR-09", name: "GISELLE CARVALHO", type: "Panamax", status: "Normal", risk: 30, location: "Terminal São Sebastião", lastClean: "01/04/2024", nextClean: "01/10/2024" },
];

export default function Fleet() {
  const [, setLocation] = useLocation();

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">Gestão da Frota</h1>
          <p className="text-muted-foreground mt-1">Monitoramento detalhado de 45 navios ativos.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" /> Filtros
          </Button>
          <Button className="gap-2">
            <Ship className="w-4 h-4" /> Adicionar Navio
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle>Lista de Embarcações</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar por nome ou ID..." className="pl-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Identificação</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Status Bio</TableHead>
                <TableHead>Risco</TableHead>
                <TableHead>Última Limpeza</TableHead>
                <TableHead>Próxima Ação</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fleetData.map((ship) => (
                <TableRow 
                  key={ship.id} 
                  className="cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setLocation("/maintenance")}
                >
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{ship.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">{ship.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>{ship.type}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-3 h-3" /> {ship.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(
                      "font-medium border-0",
                      ship.status === "Crítico" ? "bg-destructive/10 text-destructive" : 
                      ship.status === "Alerta" ? "bg-orange-400/10 text-orange-500" : "bg-emerald-500/10 text-emerald-600"
                    )}>
                      {ship.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={cn("font-bold font-mono", 
                        ship.risk > 70 ? "text-destructive" : 
                        ship.risk > 40 ? "text-orange-500" : "text-emerald-600"
                      )}>{ship.risk}%</span>
                      {ship.risk > 70 && <AlertTriangle className="w-4 h-4 text-destructive" />}
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{ship.lastClean}</TableCell>
                  <TableCell className={cn("font-medium", ship.nextClean === "Imediato" ? "text-destructive" : "")}>
                    {ship.nextClean}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Layout>
  );
}
