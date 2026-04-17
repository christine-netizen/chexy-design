import { useState } from 'react'
import { cn } from '../lib/utils'
import { ArrowLeft, X, Home, Zap, Shield, DollarSign, TrendingUp, Sparkles } from 'lucide-react'

const CASHBACK_RATE = 0.04

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

// ─── Shared Components ────────────────────────────────────────────────────

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-2 pb-1">
      <span className="text-[10px] font-semibold text-foreground">9:41</span>
      <div className="flex items-center gap-1">
        <div className="flex gap-[2px]">
          <div className="w-[3px] h-[4px] bg-foreground rounded-sm" />
          <div className="w-[3px] h-[6px] bg-foreground rounded-sm" />
          <div className="w-[3px] h-[8px] bg-foreground rounded-sm" />
          <div className="w-[3px] h-[10px] bg-foreground rounded-sm" />
        </div>
        <svg width="12" height="10" viewBox="0 0 12 10" fill="currentColor"><path d="M6 2C8.2 2 10.1 3 11.3 4.5L12 3.7C10.5 2 8.4.8 6 .8S1.5 2 0 3.7l.7.8C2 3 3.8 2 6 2zm0 3c1.3 0 2.5.5 3.3 1.3l.7-.8C8.8 4.5 7.5 3.8 6 3.8S3.2 4.5 2 5.5l.7.8C3.5 5.5 4.7 5 6 5zm0 3c.7 0 1.3.3 1.7.7L8.3 8C7.7 7.3 6.9 7 6 7s-1.7.3-2.3 1l.6.7c.4-.4 1-.7 1.7-.7z" /></svg>
        <svg width="18" height="10" viewBox="0 0 18 10" fill="currentColor"><rect x="0" y="1" width="14" height="8" rx="1.5" stroke="currentColor" strokeWidth="0.8" fill="none" /><rect x="14.5" y="3" width="1.5" height="4" rx="0.5" /><rect x="1.5" y="2.5" width="9" height="5" rx="0.5" fill="currentColor" /></svg>
      </div>
    </div>
  )
}

function TopNav() {
  return (
    <div className="flex items-center justify-between px-5 py-3">
      <ArrowLeft className="w-5 h-5 text-foreground" />
      <span className="text-lg font-bold tracking-tight" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        chexy<span className="text-pink-400">.</span>
      </span>
      <X className="w-5 h-5 text-foreground" />
    </div>
  )
}

function ProgressDots() {
  return (
    <div className="flex items-center gap-2 px-5 py-1">
      <div className="h-1 w-10 rounded-full bg-primary" />
      <div className="w-2 h-2 rounded-full bg-gray-200" />
      <div className="w-2 h-2 rounded-full bg-gray-200" />
      <div className="w-2 h-2 rounded-full bg-gray-200" />
      <div className="w-2 h-2 rounded-full bg-gray-200" />
    </div>
  )
}

function PhoneFrame({ children, label, sublabel }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-[300px] bg-white rounded-[32px] shadow-lg border-[6px] border-gray-200 overflow-hidden">
        {children}
      </div>
      <div className="text-center">
        <span className="text-xs font-semibold text-gray-600">{label}</span>
        {sublabel && <p className="text-[10px] text-gray-400 mt-0.5">{sublabel}</p>}
      </div>
    </div>
  )
}

// ─── Variation A: Classic Form ────────────────────────────────────────────
// Matches left Figma — labels above inputs, $ prefix, result below

function VariationA() {
  const [propertyTax, setPropertyTax] = useState('')
  const [utilities, setUtilities] = useState('')
  const [insurance, setInsurance] = useState('')

  const total = (Number(propertyTax) || 0) + (Number(utilities) || 0) * 12 + (Number(insurance) || 0) * 12
  const cashback = Math.round(total * CASHBACK_RATE)

  return (
    <PhoneFrame label="Variation A" sublabel="Classic form with labels">
      <div className="flex flex-col h-[540px]">
        <StatusBar />
        <TopNav />
        <ProgressDots />

        <div className="flex-1 flex flex-col px-5 pt-4">
          <h2 className="text-[17px] font-bold text-foreground leading-tight">
            Calculate your annual rewards
          </h2>
          <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
            Estimate your annual returns based when paying your bills with Chexy.
          </p>

          <div className="flex flex-col gap-4 mt-5">
            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Property Tax</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                <input
                  type="number"
                  value={propertyTax}
                  onChange={(e) => setPropertyTax(e.target.value)}
                  placeholder="0"
                  className="w-full h-10 pl-7 pr-3 text-sm rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 transition-shadow"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Utilities</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                <input
                  type="number"
                  value={utilities}
                  onChange={(e) => setUtilities(e.target.value)}
                  placeholder="0"
                  className="w-full h-10 pl-7 pr-3 text-sm rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 transition-shadow"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-foreground mb-1.5 block">Insurance</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
                <input
                  type="number"
                  value={insurance}
                  onChange={(e) => setInsurance(e.target.value)}
                  placeholder="0"
                  className="w-full h-10 pl-7 pr-3 text-sm rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 transition-shadow"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">You could be earning</span>
              <span className={cn(
                'text-2xl font-bold transition-all duration-300',
                cashback > 0 ? 'text-foreground' : 'text-muted-foreground'
              )}>
                {formatCurrency(cashback)}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground underline mt-1">
              Calculations based on 4% cashback
            </p>
          </div>
        </div>

        <div className="px-5 pb-6 pt-3">
          <button className="w-full h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
            Continue
          </button>
        </div>
      </div>
    </PhoneFrame>
  )
}

// ─── Variation B: Icon-Prefixed Inputs ────────────────────────────────────
// Matches right Figma — icons inline with inputs, placeholder text inside

function VariationB() {
  const [propertyTax, setPropertyTax] = useState('')
  const [utilities, setUtilities] = useState('')
  const [insurance, setInsurance] = useState('')

  const total = (Number(propertyTax) || 0) + (Number(utilities) || 0) * 12 + (Number(insurance) || 0) * 12
  const cashback = Math.round(total * CASHBACK_RATE)

  const fields = [
    { icon: Home, placeholder: 'Annual property tax', value: propertyTax, onChange: setPropertyTax },
    { icon: Zap, placeholder: 'Monthly utilities', value: utilities, onChange: setUtilities },
    { icon: Shield, placeholder: 'Monthly insurance', value: insurance, onChange: setInsurance },
  ]

  return (
    <PhoneFrame label="Variation B" sublabel="Icon-prefixed inputs">
      <div className="flex flex-col h-[540px]">
        <StatusBar />
        <TopNav />
        <ProgressDots />

        <div className="flex-1 flex flex-col px-5 pt-4">
          <h2 className="text-[17px] font-bold text-foreground leading-tight">
            Calculate your annual rewards
          </h2>
          <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
            Estimate your annual returns based when paying your bills with Chexy.
          </p>

          <div className="flex flex-col gap-3 mt-6">
            {fields.map(({ icon: Icon, placeholder, value, onChange }) => (
              <div key={placeholder} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder={placeholder}
                  className="flex-1 h-10 px-3 text-sm rounded-lg border border-input bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 transition-shadow"
                />
              </div>
            ))}
          </div>

          {cashback > 0 && (
            <div className="mt-6 p-4 rounded-xl bg-green-50 border border-green-100 text-center animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-green-600 font-medium">You could be earning</p>
              <p className="text-3xl font-bold text-green-700 mt-1">{formatCurrency(cashback)}</p>
              <p className="text-[10px] text-green-500 mt-1">per year with 4% cashback</p>
            </div>
          )}
        </div>

        <div className="px-5 pb-6 pt-3">
          <button className="w-full h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
            Continue
          </button>
        </div>
      </div>
    </PhoneFrame>
  )
}

// ─── Variation C: Slider-Based with Visual Breakdown ──────────────────────
// Creative third variation — sliders with animated cashback breakdown

function SliderField({ icon: Icon, label, value, onChange, max, step = 50 }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs font-medium text-foreground">{label}</span>
        </div>
        <span className="text-xs font-semibold text-foreground tabular-nums">
          {formatCurrency(value)}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none bg-gray-200 accent-primary cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-md
          [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white"
      />
      <div className="flex justify-between text-[9px] text-muted-foreground">
        <span>$0</span>
        <span>{formatCurrency(max)}</span>
      </div>
    </div>
  )
}

function VariationC() {
  const [propertyTax, setPropertyTax] = useState(5000)
  const [utilities, setUtilities] = useState(200)
  const [insurance, setInsurance] = useState(150)

  const annualTotal = propertyTax + utilities * 12 + insurance * 12
  const cashback = Math.round(annualTotal * CASHBACK_RATE)

  const breakdown = [
    { label: 'Property Tax', amount: Math.round(propertyTax * CASHBACK_RATE), color: 'bg-blue-500' },
    { label: 'Utilities', amount: Math.round(utilities * 12 * CASHBACK_RATE), color: 'bg-emerald-500' },
    { label: 'Insurance', amount: Math.round(insurance * 12 * CASHBACK_RATE), color: 'bg-amber-500' },
  ]

  const maxCashback = Math.round((15000 + 500 * 12 + 400 * 12) * CASHBACK_RATE)

  return (
    <PhoneFrame label="Variation C" sublabel="Sliders with breakdown">
      <div className="flex flex-col h-[540px]">
        <StatusBar />
        <TopNav />
        <ProgressDots />

        <div className="flex-1 flex flex-col px-5 pt-4 overflow-y-auto">
          <h2 className="text-[17px] font-bold text-foreground leading-tight">
            Calculate your annual rewards
          </h2>
          <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
            Drag the sliders to estimate your cashback.
          </p>

          {/* Cashback hero */}
          <div className="mt-4 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 mb-2">
              <Sparkles className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-medium text-primary">Annual cashback</span>
            </div>
            <p className={cn(
              'text-4xl font-bold transition-all duration-300',
              cashback > 0 ? 'text-foreground' : 'text-muted-foreground'
            )}>
              {formatCurrency(cashback)}
            </p>
          </div>

          {/* Breakdown bar */}
          {cashback > 0 && (
            <div className="mt-3 mb-5">
              <div className="flex rounded-full overflow-hidden h-2 bg-gray-100">
                {breakdown.map(({ label, amount, color }) => (
                  <div
                    key={label}
                    className={cn('transition-all duration-500', color)}
                    style={{ width: `${(amount / (cashback || 1)) * 100}%` }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-center gap-3 mt-2">
                {breakdown.map(({ label, amount, color }) => (
                  <div key={label} className="flex items-center gap-1">
                    <div className={cn('w-1.5 h-1.5 rounded-full', color)} />
                    <span className="text-[9px] text-muted-foreground">{formatCurrency(amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sliders */}
          <div className="flex flex-col gap-4">
            <SliderField
              icon={Home}
              label="Property Tax"
              value={propertyTax}
              onChange={setPropertyTax}
              max={15000}
              step={100}
            />
            <SliderField
              icon={Zap}
              label="Monthly Utilities"
              value={utilities}
              onChange={setUtilities}
              max={500}
              step={10}
            />
            <SliderField
              icon={Shield}
              label="Monthly Insurance"
              value={insurance}
              onChange={setInsurance}
              max={400}
              step={10}
            />
          </div>

          <p className="text-[10px] text-muted-foreground text-center mt-4">
            Based on 4% cashback on all bill payments
          </p>
        </div>

        <div className="px-5 pb-6 pt-3">
          <button className="w-full h-11 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
            Continue
          </button>
        </div>
      </div>
    </PhoneFrame>
  )
}

// ─── Main Export ───────────────────────────────────────────────────────────

export default function CashbackCalculator() {
  return (
    <div className="flex flex-wrap gap-8 justify-start">
      <VariationA />
      <VariationB />
      <VariationC />
    </div>
  )
}
