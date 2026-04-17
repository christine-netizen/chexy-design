import { useState } from 'react'
import { Home, Building2, ArrowLeft, X, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Shared phone frame wrapper
function PhoneFrame({ children, label }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
      <div className="w-[390px] h-[852px] bg-white rounded-[40px] border border-border shadow-xl overflow-hidden flex flex-col relative">
        {/* Status Bar */}
        <div className="flex items-center justify-between px-8 pt-4 pb-1">
          <span className="text-[15px] font-semibold">9:41</span>
          <div className="flex items-center gap-1">
            <svg width="17" height="12" viewBox="0 0 17 12" fill="none"><rect x="0" y="3" width="3" height="9" rx="1" fill="#1C1C1E"/><rect x="4.5" y="2" width="3" height="10" rx="1" fill="#1C1C1E"/><rect x="9" y="0.5" width="3" height="11.5" rx="1" fill="#1C1C1E"/><rect x="13.5" y="0" width="3" height="12" rx="1" fill="#1C1C1E"/></svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M8 3.6C9.98 3.6 11.78 4.36 13.12 5.6L14.4 4.32C12.72 2.76 10.48 1.8 8 1.8C5.52 1.8 3.28 2.76 1.6 4.32L2.88 5.6C4.22 4.36 6.02 3.6 8 3.6Z" fill="#1C1C1E"/><path d="M8 7.2C9.1 7.2 10.1 7.6 10.88 8.24L12.16 6.96C11.04 6 9.6 5.4 8 5.4C6.4 5.4 4.96 6 3.84 6.96L5.12 8.24C5.9 7.6 6.9 7.2 8 7.2Z" fill="#1C1C1E"/><circle cx="8" cy="10.2" r="1.5" fill="#1C1C1E"/></svg>
            <svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x="0.5" y="0.5" width="22" height="12" rx="2" stroke="#1C1C1E" strokeOpacity="0.35"/><rect x="1.5" y="1.5" width="20" height="10" rx="1.5" fill="#34C759"/><rect x="23.5" y="4" width="2" height="5" rx="1" fill="#1C1C1E" fillOpacity="0.4"/></svg>
          </div>
        </div>

        {children}
      </div>
    </div>
  )
}

// Shared header with nav + progress
function ScreenHeader() {
  return (
    <>
      <div className="flex items-center justify-between px-5 py-3">
        <ArrowLeft className="w-6 h-6 text-foreground" />
        <X className="w-6 h-6 text-foreground" />
      </div>
      <div className="flex items-center gap-3 px-5 mb-1">
        <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-[16.7%] bg-primary rounded-full" />
        </div>
        <span className="text-sm text-muted-foreground">1/6</span>
      </div>
    </>
  )
}

// ─── VARIATION A: Icon right, border highlight on select ────────────
function VariationA() {
  const [selected, setSelected] = useState(null)

  const options = [
    { id: 'homeowner', label: 'Homeowner', icon: Home },
    { id: 'renter', label: 'Renter', icon: Building2 },
  ]

  return (
    <PhoneFrame label="A — Icon right, border highlight">
      <ScreenHeader />
      <div className="flex-1 flex flex-col px-5 pt-4">
        <h1 className="text-[26px] font-bold text-foreground leading-tight mb-6">
          What's your housing<br />arrangement?
        </h1>

        <div className="space-y-3">
          {options.map((opt) => {
            const Icon = opt.icon
            const isSelected = selected === opt.id
            return (
              <button
                key={opt.id}
                onClick={() => setSelected(opt.id)}
                className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border transition-all ${
                  isSelected
                    ? 'border-primary ring-1 ring-primary bg-primary/[0.03]'
                    : 'border-border bg-white hover:border-muted-foreground/30'
                }`}
              >
                <span className={`text-base font-medium ${isSelected ? 'text-foreground' : 'text-foreground'}`}>
                  {opt.label}
                </span>
                <Icon className={`w-5 h-5 flex-shrink-0 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
              </button>
            )
          })}
        </div>
      </div>

      {/* Continue */}
      <div className="px-5 pb-10 pt-4">
        <Button className="w-full h-14 rounded-full bg-primary text-primary-foreground text-base font-semibold">
          Continue
        </Button>
      </div>
    </PhoneFrame>
  )
}

// ─── VARIATION B: Icon right + checkmark on select ──────────────────
function VariationB() {
  const [selected, setSelected] = useState(null)

  const options = [
    { id: 'homeowner', label: 'Homeowner', icon: Home },
    { id: 'renter', label: 'Renter', icon: Building2 },
  ]

  return (
    <PhoneFrame label="B — Icon right + checkmark">
      <ScreenHeader />
      <div className="flex-1 flex flex-col px-5 pt-4">
        <h1 className="text-[26px] font-bold text-foreground leading-tight mb-6">
          What's your housing<br />arrangement?
        </h1>

        <div className="space-y-3">
          {options.map((opt) => {
            const Icon = opt.icon
            const isSelected = selected === opt.id
            return (
              <button
                key={opt.id}
                onClick={() => setSelected(opt.id)}
                className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border transition-all ${
                  isSelected
                    ? 'border-primary ring-1 ring-primary bg-primary/[0.03]'
                    : 'border-border bg-white hover:border-muted-foreground/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Checkmark circle — visible when selected, empty circle when not */}
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                    isSelected ? 'bg-primary' : 'border-2 border-muted-foreground/30'
                  }`}>
                    {isSelected && (
                      <Check className="w-3 h-3 text-primary-foreground" strokeWidth={3} />
                    )}
                  </div>
                  <span className={`text-base font-medium ${isSelected ? 'text-foreground' : 'text-foreground'}`}>
                    {opt.label}
                  </span>
                </div>
                <Icon className={`w-5 h-5 flex-shrink-0 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
              </button>
            )
          })}
        </div>
      </div>

      {/* Continue */}
      <div className="px-5 pb-10 pt-4">
        <Button className="w-full h-14 rounded-full bg-primary text-primary-foreground text-base font-semibold">
          Continue
        </Button>
      </div>
    </PhoneFrame>
  )
}

export default function HousingArrangement() {
  return (
    <div className="flex gap-8 items-start" style={{ transform: 'scale(0.6)', transformOrigin: 'top left', width: 'calc(100% / 0.6)' }}>
      <VariationA />
      <VariationB />
    </div>
  )
}
