import { useState } from 'react'
import { cn } from '../lib/utils'
import { ArrowLeft, X, Home, Building2 } from 'lucide-react'

// ─── Progress Bar Variations ───────────────────────────────────────────────

// V1: Bar + Dots — short filled bar followed by dots
function BarPlusDots({ current, total }) {
  return (
    <div className="flex items-center gap-2 w-full">
      <div className="h-1 w-12 rounded-full bg-primary" />
      {Array.from({ length: total - 1 }, (_, i) => (
        <div
          key={i}
          className={cn(
            'w-2 h-2 rounded-full transition-all duration-300',
            i < current - 1 ? 'bg-primary' : 'bg-gray-200'
          )}
        />
      ))}
    </div>
  )
}

// V2: Wide Bar + Dots — larger filled bar + remaining dots
function WideBarPlusDots({ current, total }) {
  return (
    <div className="flex items-center gap-2 w-full">
      <div
        className="h-1 rounded-full bg-primary transition-all duration-500"
        style={{ width: `${(current / total) * 100}%`, minWidth: 24 }}
      />
      {Array.from({ length: total - current }, (_, i) => (
        <div key={i} className="w-2 h-2 rounded-full bg-gray-200" />
      ))}
    </div>
  )
}

// V3: Segmented Bars — equal-width segments with gaps
function SegmentedBars({ current, total }) {
  return (
    <div className="flex items-center gap-1.5 w-full">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={cn(
            'h-1 flex-1 rounded-full transition-all duration-300',
            i < current ? 'bg-primary' : 'bg-gray-200'
          )}
        />
      ))}
    </div>
  )
}

// V4: Pure Dots — active dot is larger, rest are smaller
function PureDots({ current, total }) {
  return (
    <div className="flex items-center justify-center gap-3 w-full">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={cn(
            'rounded-full transition-all duration-300',
            i + 1 === current
              ? 'w-3 h-3 bg-primary'
              : i + 1 < current
                ? 'w-2.5 h-2.5 bg-primary'
                : 'w-2.5 h-2.5 bg-gray-200'
          )}
        />
      ))}
    </div>
  )
}

// V5: Continuous Bar + Trailing Dots — wider bar taking up filled portion, dots for rest
function ContinuousBarDots({ current, total }) {
  const barWidth = Math.max(20, (current / total) * 60)
  const dotsRemaining = total - current
  return (
    <div className="flex items-center gap-2 w-full">
      <div
        className="h-1.5 rounded-full bg-primary transition-all duration-500"
        style={{ width: `${barWidth}%` }}
      />
      {Array.from({ length: dotsRemaining }, (_, i) => (
        <div key={i} className="w-2 h-2 rounded-full bg-gray-200" />
      ))}
    </div>
  )
}

// V6: Thick Segmented Bars — chunkier rounded segments
function ThickSegmentedBars({ current, total }) {
  return (
    <div className="flex items-center gap-2 w-full">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={cn(
            'h-1.5 flex-1 rounded-full transition-all duration-300',
            i < current ? 'bg-primary' : 'bg-gray-100'
          )}
        />
      ))}
    </div>
  )
}

// V7: Continuous Bar with step counter — full-width thin bar + "1/6" label
function ContinuousBarCounter({ current, total }) {
  const progress = (current / total) * 100
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-xs text-gray-400 font-medium tabular-nums whitespace-nowrap">
        {current}/{total}
      </span>
    </div>
  )
}

const VARIATIONS = [
  { name: 'Bar + Dots', Component: BarPlusDots },
  { name: 'Wide Bar + Dots', Component: WideBarPlusDots },
  { name: 'Segmented Bars', Component: SegmentedBars },
  { name: 'Pure Dots', Component: PureDots },
  { name: 'Bar + Trailing Dots', Component: ContinuousBarDots },
  { name: 'Thick Segments', Component: ThickSegmentedBars },
  { name: 'Continuous + Counter', Component: ContinuousBarCounter },
]

// ─── Mobile Phone Frame ────────────────────────────────────────────────────

function PhoneFrame({ children, label, isActive, onClick }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-3 cursor-pointer group'
      )}
      onClick={onClick}
    >
      <div
        className={cn(
          'w-[280px] bg-white rounded-[32px] shadow-lg border-[6px] overflow-hidden transition-all duration-300',
          isActive
            ? 'border-primary shadow-xl scale-[1.02]'
            : 'border-gray-200 hover:border-gray-300 hover:shadow-xl'
        )}
      >
        {children}
      </div>
      <span
        className={cn(
          'text-xs font-semibold transition-colors',
          isActive ? 'text-primary' : 'text-gray-400 group-hover:text-gray-600'
        )}
      >
        {label}
      </span>
    </div>
  )
}

// ─── Onboarding Screen Content ─────────────────────────────────────────────

function OnboardingScreen({ progressBar, step, totalSteps, selectedOption, onSelect }) {
  return (
    <div className="flex flex-col h-[500px]">
      {/* Status bar */}
      <div className="flex items-center justify-between px-5 pt-2 pb-1">
        <span className="text-[10px] font-semibold text-foreground">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-[2px]">
            <div className="w-[3px] h-[4px] bg-foreground rounded-sm" />
            <div className="w-[3px] h-[6px] bg-foreground rounded-sm" />
            <div className="w-[3px] h-[8px] bg-foreground rounded-sm" />
            <div className="w-[3px] h-[10px] bg-foreground rounded-sm" />
          </div>
          <svg width="12" height="10" viewBox="0 0 12 10" fill="currentColor"><path d="M6 2C8.2 2 10.1 3 11.3 4.5L12 3.7C10.5 2 8.4.8 6 .8S1.5 2 0 3.7l.7.8C2 3 3.8 2 6 2zm0 3c1.3 0 2.5.5 3.3 1.3l.7-.8C8.8 4.5 7.5 3.8 6 3.8S3.2 4.5 2 5.5l.7.8C3.5 5.5 4.7 5 6 5zm0 3c.7 0 1.3.3 1.7.7L8.3 8C7.7 7.3 6.9 7 6 7s-1.7.3-2.3 1l.6.7c.4-.4 1-.7 1.7-.7z"/></svg>
          <svg width="18" height="10" viewBox="0 0 18 10" fill="currentColor"><rect x="0" y="1" width="14" height="8" rx="1.5" stroke="currentColor" strokeWidth="0.8" fill="none"/><rect x="14.5" y="3" width="1.5" height="4" rx="0.5"/><rect x="1.5" y="2.5" width="9" height="5" rx="0.5" fill="currentColor"/></svg>
        </div>
      </div>

      {/* Top nav */}
      <div className="flex items-center justify-between px-5 py-3">
        <ArrowLeft className="w-5 h-5 text-foreground" />
        <span className="text-lg font-bold tracking-tight" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          chexy<span className="text-primary">.</span>
        </span>
        <X className="w-5 h-5 text-foreground" />
      </div>

      {/* Progress bar */}
      <div className="px-5 py-2">
        {progressBar}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col px-5 pt-4">
        <h2 className="text-base font-bold text-foreground leading-tight mb-5">
          Let's get started. What's your housing situation?
        </h2>

        <div className="flex flex-col gap-3">
          {/* Homeowner option */}
          <button
            onClick={(e) => { e.stopPropagation(); onSelect('homeowner') }}
            className={cn(
              'flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all text-left',
              selectedOption === 'homeowner'
                ? 'border-primary bg-primary/[0.03] ring-1 ring-primary'
                : 'border-gray-200 hover:border-gray-300'
            )}
          >
            <Home className="w-4 h-4 text-foreground shrink-0" />
            <span className="text-sm font-medium text-foreground">Homeowner</span>
            {selectedOption === 'homeowner' && (
              <svg className="w-4 h-4 text-primary ml-auto" viewBox="0 0 16 16" fill="none">
                <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>

          {/* Renter option */}
          <button
            onClick={(e) => { e.stopPropagation(); onSelect('renter') }}
            className={cn(
              'flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all text-left',
              selectedOption === 'renter'
                ? 'border-primary bg-primary/[0.03] ring-1 ring-primary'
                : 'border-gray-200 hover:border-gray-300'
            )}
          >
            <Building2 className="w-4 h-4 text-foreground shrink-0" />
            <span className="text-sm font-medium text-foreground">Renter</span>
            {selectedOption === 'renter' && (
              <svg className="w-4 h-4 text-primary ml-auto" viewBox="0 0 16 16" fill="none">
                <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 pt-3">
        <button
          className={cn(
            'w-full py-3.5 rounded-xl text-sm font-semibold transition-all',
            selectedOption
              ? 'bg-primary text-primary-foreground hover:opacity-90'
              : 'bg-primary/80 text-primary-foreground cursor-not-allowed'
          )}
        >
          Continue
        </button>
        <div className="flex justify-center mt-2">
          <div className="w-28 h-1 bg-foreground/20 rounded-full" />
        </div>
      </div>
    </div>
  )
}

// ─── Main Prototype Component ──────────────────────────────────────────────

export default function ProgressBarPrototype() {
  const [activeVariation, setActiveVariation] = useState(0)
  const [step, setStep] = useState(1)
  const [selectedOption, setSelectedOption] = useState(null)
  const totalSteps = 6

  return (
    <div className="space-y-8">
      {/* Step Selector */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Step:</span>
          {Array.from({ length: totalSteps }, (_, i) => (
            <button
              key={i}
              onClick={() => setStep(i + 1)}
              className={cn(
                'w-8 h-8 rounded-lg text-sm font-semibold transition-all',
                step === i + 1
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-gray-100 text-muted-foreground hover:bg-gray-200'
              )}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* All 7 phone screens in scrollable row */}
      <div className="overflow-x-auto pb-6 -mx-10 px-10">
        <div className="flex gap-6" style={{ minWidth: 'max-content' }}>
          {VARIATIONS.map((v, idx) => {
            const ProgressComp = v.Component
            return (
              <PhoneFrame
                key={idx}
                label={`V${idx + 1}: ${v.name}`}
                isActive={activeVariation === idx}
                onClick={() => setActiveVariation(idx)}
              >
                <OnboardingScreen
                  step={step}
                  totalSteps={totalSteps}
                  selectedOption={selectedOption}
                  onSelect={setSelectedOption}
                  progressBar={
                    <ProgressComp current={step} total={totalSteps} />
                  }
                />
              </PhoneFrame>
            )
          })}
        </div>
      </div>

      {/* Variation labels */}
      <div className="flex flex-wrap gap-2">
        {VARIATIONS.map((v, idx) => (
          <button
            key={idx}
            onClick={() => setActiveVariation(idx)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              activeVariation === idx
                ? 'bg-primary text-primary-foreground'
                : 'bg-gray-100 text-muted-foreground hover:bg-gray-200'
            )}
          >
            V{idx + 1}: {v.name}
          </button>
        ))}
      </div>
    </div>
  )
}
