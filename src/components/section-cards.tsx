import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SectionCards() {
  return (
    <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="bg-gradient-to-t from-[#001C43]/5 to-white shadow-sm">
        <CardHeader>
          <CardDescription className="text-[#001C43]">
            Câmeras Ativas
          </CardDescription>
          <CardTitle className="text-3xl font-bold text-[#001C43] tabular-nums">
            412
          </CardTitle>
          <CardAction>
            <Badge className="text-green-600 border-green-200 bg-green-100">
              <IconTrendingUp className="size-4 mr-1" />
              +5 hoje
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex gap-2 font-medium text-green-700">
            Infraestrutura estável <IconTrendingUp className="size-4" />
          </div>
          <div className="text-gray-500">Total de câmeras em funcionamento</div>
        </CardFooter>
      </Card>

      <Card className="bg-gradient-to-t from-[#001C43]/5 to-white shadow-sm">
        <CardHeader>
          <CardDescription className="text-[#001C43]">
            Alertas de EPI
          </CardDescription>
          <CardTitle className="text-3xl font-bold text-[#001C43] tabular-nums">
            87
          </CardTitle>
          <CardAction>
            <Badge className="text-red-600 border-red-200 bg-red-100">
              <IconTrendingDown className="size-4 mr-1" />
              -12%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex gap-2 font-medium text-red-600">
            Queda nas últimas 24h <IconTrendingDown className="size-4" />
          </div>
          <div className="text-gray-500">Verifique zonas com recorrência</div>
        </CardFooter>
      </Card>

      <Card className="bg-gradient-to-t from-[#001C43]/5 to-white shadow-sm">
        <CardHeader>
          <CardDescription className="text-[#001C43]">
            Detecções Corretas
          </CardDescription>
          <CardTitle className="text-3xl font-bold text-[#001C43] tabular-nums">
            98.6%
          </CardTitle>
          <CardAction>
            <Badge className="text-green-600 border-green-200 bg-green-100">
              <IconTrendingUp className="size-4 mr-1" />
              +1.2%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex gap-2 font-medium text-green-700">
            Alta acurácia <IconTrendingUp className="size-4" />
          </div>
          <div className="text-gray-500">Baseado nos últimos 7 dias</div>
        </CardFooter>
      </Card>

      <Card className="bg-gradient-to-t from-[#001C43]/5 to-white shadow-sm">
        <CardHeader>
          <CardDescription className="text-[#001C43]">
            Falhas de Detecção
          </CardDescription>
          <CardTitle className="text-3xl font-bold text-[#001C43] tabular-nums">
            9
          </CardTitle>
          <CardAction>
            <Badge className="text-red-600 border-red-200 bg-red-100">
              <IconTrendingDown className="size-4 mr-1" />
              -3%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="flex gap-2 font-medium text-red-600">
            Em queda <IconTrendingDown className="size-4" />
          </div>
          <div className="text-gray-500">Menos falhas nas últimas 48h</div>
        </CardFooter>
      </Card>
    </div>
  );
}
