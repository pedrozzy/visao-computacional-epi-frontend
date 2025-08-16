import { CameraGrid } from "@/components/camera-grid"

export default function RtspStreamsPage() {
  return (
    <div className="px-6 py-6 space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">RTSP Streams</h1>
      <p className="text-muted-foreground">
        Exemplo do monitoramento de múltiplas câmeras em tempo real.
      </p>

      <CameraGrid />
    </div>
  )
}
