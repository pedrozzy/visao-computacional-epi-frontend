"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

export default function GenerateReportPage() {
  const [type, setType] = useState("todos")

  const handleGenerate = () => {
    toast.success("Relatório gerado com sucesso!")
  }

  return (
    <div className="px-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Gerar Relatório
        </h1>
        <p className="text-muted-foreground">
          Filtre os dados e gere relatórios personalizados das análises feitas.
        </p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Filtros do Relatório</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="data-inicial">Data Inicial</Label>
              <Input id="data-inicial" type="date" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="data-final">Data Final</Label>
              <Input id="data-final" type="date" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="tipo-analise">Tipo de Análise</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="tipo-analise" className="w-full md:w-1/2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="imagem">Imagem</SelectItem>
                <SelectItem value="video">Vídeo</SelectItem>
                <SelectItem value="webcam">Webcam</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleGenerate}>Gerar Relatório</Button>
        </CardContent>
      </Card>
    </div>
  )
}
