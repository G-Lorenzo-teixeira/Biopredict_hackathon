import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { 
  Play, 
  Save, 
  RotateCcw, 
  Ship, 
  Map, 
  Settings2,
  Info
} from "lucide-react";

export default function NewAnalysis() {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">Nova Simulação</h1>
          <p className="text-muted-foreground mt-1">Configure os parâmetros para prever o risco de bioincrustação.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="vessel" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="vessel" className="gap-2"><Ship className="w-4 h-4" /> Dados do Navio</TabsTrigger>
              <TabsTrigger value="route" className="gap-2"><Map className="w-4 h-4" /> Rota & Operação</TabsTrigger>
              <TabsTrigger value="advanced" className="gap-2"><Settings2 className="w-4 h-4" /> Parâmetros Avançados</TabsTrigger>
            </TabsList>
            
            <TabsContent value="vessel">
              <Card>
                <CardHeader>
                  <CardTitle>Características da Embarcação</CardTitle>
                  <CardDescription>Selecione um navio da frota ou configure um modelo genérico.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ship-select">Navio</Label>
                      <Select>
                        <SelectTrigger id="ship-select">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tr01">TR-01 Dragão do Mar</SelectItem>
                          <SelectItem value="tr05">TR-05 Zumbi dos Palmares</SelectItem>
                          <SelectItem value="generic">Modelo Genérico (Suezmax)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hull-type">Tipo de Casco</Label>
                      <Select defaultValue="steel">
                        <SelectTrigger id="hull-type">
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="steel">Aço Naval (Padrão)</SelectItem>
                          <SelectItem value="coated">Revestimento Especial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Idade do Revestimento Antiincrustante (Meses)</Label>
                    <div className="flex items-center gap-4">
                      <Slider defaultValue={[12]} max={60} step={1} className="flex-1" />
                      <span className="w-12 font-mono text-right">12</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="length">Comprimento (m)</Label>
                      <Input id="length" type="number" placeholder="274" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="draft">Calado Médio (m)</Label>
                      <Input id="draft" type="number" placeholder="16" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="route">
              <Card>
                <CardHeader>
                  <CardTitle>Perfil Operacional</CardTitle>
                  <CardDescription>Defina a rota e as condições de navegação.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="origin">Porto de Origem</Label>
                      <Input id="origin" placeholder="Ex: Santos, BR" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="destination">Porto de Destino</Label>
                      <Input id="destination" placeholder="Ex: Qingdao, CN" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Velocidade Média de Cruzeiro (nós)</Label>
                    <div className="flex items-center gap-4">
                      <Slider defaultValue={[14]} max={25} step={0.5} className="flex-1" />
                      <span className="w-12 font-mono text-right">14.0</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-0.5">
                      <Label className="text-base">Considerar Paradas (Idle Time)</Label>
                      <p className="text-sm text-muted-foreground">Incluir tempo de espera em fundeadouros.</p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="advanced">
              <Card>
                <CardHeader>
                  <CardTitle>Parâmetros Oceanográficos</CardTitle>
                  <CardDescription>Ajuste as variáveis ambientais da simulação.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Temperatura da Água (°C)</Label>
                    <div className="flex items-center gap-4">
                      <Slider defaultValue={[24]} max={35} min={0} step={1} className="flex-1" />
                      <span className="w-12 font-mono text-right">24°</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Salinidade (PSU)</Label>
                    <div className="flex items-center gap-4">
                      <Slider defaultValue={[35]} max={40} min={0} step={1} className="flex-1" />
                      <span className="w-12 font-mono text-right">35</span>
                    </div>
                  </div>
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg flex gap-3">
                    <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      O modelo BioPredict utiliza dados históricos da NASA/Copernicus para calibrar estas variáveis automaticamente se deixadas no padrão.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3">
            <Button variant="outline" className="gap-2">
              <RotateCcw className="w-4 h-4" /> Resetar
            </Button>
            <Button variant="secondary" className="gap-2">
              <Save className="w-4 h-4" /> Salvar Modelo
            </Button>
            <Button className="gap-2 px-8">
              <Play className="w-4 h-4" /> Executar Simulação
            </Button>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-1">
          <Card className="h-full bg-muted/30 border-dashed">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Resumo da Simulação
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-[400px] p-6 overflow-y-auto">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="text-sm font-medium text-muted-foreground">Status da Simulação</span>
                  <span className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Conectado (NASA/Copernicus)
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Risco Estimado</span>
                      <span className="text-xs font-mono bg-destructive/10 text-destructive px-2 py-0.5 rounded">ALTO</span>
                    </div>
                    <div className="text-3xl font-display font-bold text-destructive">78%</div>
                    <div className="w-full bg-muted h-1.5 mt-2 rounded-full overflow-hidden">
                      <div className="bg-destructive h-full w-[78%]"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-muted/30 p-3 rounded-lg border border-border">
                      <span className="text-xs text-muted-foreground block mb-1">Temp. Média (SST)</span>
                      <span className="text-lg font-mono font-bold">28.4°C</span>
                    </div>
                    <div className="bg-muted/30 p-3 rounded-lg border border-border">
                      <span className="text-xs text-muted-foreground block mb-1">Biomassa (Chl-a)</span>
                      <span className="text-lg font-mono font-bold">4.2 mg/m³</span>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-3 rounded-lg border border-border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-muted-foreground">Impacto Financeiro (Arrasto)</span>
                      <span className="text-xs text-orange-500 font-bold">+12.5%</span>
                    </div>
                    <span className="text-xl font-mono font-bold text-foreground">$ 14,250.00</span>
                    <span className="text-xs text-muted-foreground block mt-1">Custo extra estimado por viagem</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-border/50 pt-6">
              <div className="w-full space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Custo Computacional</span>
                  <span className="font-mono">~2 min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Precisão Estimada</span>
                  <span className="font-mono">87%</span>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
