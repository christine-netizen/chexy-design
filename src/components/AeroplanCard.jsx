import { Card, CardContent } from '@/components/ui/card'

export default function AeroplanCard() {
  return (
    <div className="flex items-start gap-8">
      {/* Card Image */}
      <Card className="w-80 h-48 bg-gradient-to-br from-muted/60 to-muted overflow-hidden flex-shrink-0 shadow-md">
        <CardContent className="p-6 h-full flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-wider text-foreground/70">AEROPLAN</span>
              <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </div>
            </div>
          </div>
          {/* Decorative lines */}
          <div className="space-y-2">
            <div className="h-0.5 bg-border rounded w-3/4"></div>
            <div className="h-0.5 bg-border rounded w-2/3"></div>
            <div className="h-0.5 bg-border rounded w-1/2"></div>
          </div>
          <div className="text-right">
            <span className="text-lg font-medium tracking-wider text-muted-foreground">319 813 366</span>
          </div>
        </CardContent>
      </Card>

      {/* Points Info */}
      <div className="pt-2">
        <p className="text-sm text-muted-foreground">Aeroplan&reg; points earned</p>
        <p className="text-5xl font-bold text-foreground mt-1">0</p>
        <p className="text-sm text-muted-foreground/70 mt-2">Points arrive within 60 days</p>
      </div>
    </div>
  )
}
