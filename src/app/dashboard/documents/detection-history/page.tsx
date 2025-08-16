"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const mockData = [
  {
    id: 1,
    type: "Camera",
    date: "2025-07-01 14:32",
    result: "Sem Capacete",
    thumbnail: "/img/simulation-preview/cam1.jpg",
  },
  {
    id: 2,
    type: "Camera",
    date: "2025-07-01 15:12",
    result: "Sem Colete Refletor",
    thumbnail: "/img/simulation-preview/cam2.jpg",
  },
  {
    id: 3,
    type: "Camera",
    date: "2025-07-01 15:45",
    result: "Sem Óculos de Segurança",
    thumbnail: "/img/simulation-preview/cam3.jpg",
  },
]

export default function DetectionHistoryPage() {
  return (
    <div className="px-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Histórico de Detecções
        </h1>
        <p className="text-muted-foreground">
          Visualize os resultados das análises realizadas.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Últimas análises</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Visual</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Resultado</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockData.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>
                    <Image
                      src={entry.thumbnail}
                      alt="Thumb"
                      height={48}
                      width={80}
                      className="h-12 w-20 rounded-md object-cover"
                    />
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{entry.type}</Badge>
                  </TableCell>
                  <TableCell>{entry.date}</TableCell>
                  <TableCell>{entry.result}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Ver Detalhes
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
