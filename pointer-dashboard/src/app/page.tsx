import { Card } from '@/components/ui/Card'
import { PointerButton } from '@/components/ui/PointerButton'
import { AIModelBadge } from '@/components/ui/AIModelBadge'
import { ScoreBadge } from '@/components/ui/ScoreBadge'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">
          Pointer <span className="text-[#FF5362]">Dashboard</span>
        </h1>
        <p className="text-pointer-secondary text-lg max-w-md">
          AI-gestuurde contentstrategie voor KRO-NCRV Pointer
        </p>
        <AIModelBadge />
      </div>

      <Card className="max-w-md w-full space-y-4" hover>
        <h2 className="text-lg font-semibold">Score voorbeelden</h2>
        <div className="flex items-center gap-3 flex-wrap">
          <ScoreBadge score={2} showLabel />
          <ScoreBadge score={5} showLabel />
          <ScoreBadge score={8} showLabel />
          <ScoreBadge score={10} showLabel />
        </div>
      </Card>

      <div className="flex gap-3">
        <PointerButton variant="primary">Genereer titel</PointerButton>
        <PointerButton variant="secondary">Projecten</PointerButton>
        <PointerButton variant="ghost">Instellingen</PointerButton>
      </div>
    </div>
  )
}
