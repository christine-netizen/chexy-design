import { useState } from 'react'
import { cn } from '../lib/utils'
import { Check } from 'lucide-react'

// ─── Variation 1: Continuous Bar (matches Figma) ───────────────────────────
function ContinuousBar({ currentStep, totalSteps }) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-sm text-muted-foreground font-medium tabular-nums">
        {currentStep}/{totalSteps}
      </span>
    </div>
  )
}

// ─── Variation 2: Segmented Bar ────────────────────────────────────────────
function SegmentedBar({ currentStep, totalSteps }) {
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 flex gap-1.5">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={cn(
              'h-1 flex-1 rounded-full transition-all duration-500 ease-out',
              i < currentStep ? 'bg-primary' : 'bg-gray-200'
            )}
          />
        ))}
      </div>
      <span className="text-sm text-muted-foreground font-medium tabular-nums">
        {currentStep}/{totalSteps}
      </span>
    </div>
  )
}

// ─── Variation 3: Dots with Labels ─────────────────────────────────────────
function DotsProgress({ currentStep, totalSteps, labels }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between relative">
        {/* Connecting line behind dots */}
        <div className="absolute top-3 left-3 right-3 h-0.5 bg-gray-200" />
        <div
          className="absolute top-3 left-3 h-0.5 bg-primary transition-all duration-500 ease-out"
          style={{
            width: `calc(${((currentStep - 1) / (totalSteps - 1)) * 100}% - ${currentStep === 1 ? 0 : 0}px)`,
          }}
        />

        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1
          const isCompleted = stepNum < currentStep
          const isCurrent = stepNum === currentStep
          const isFuture = stepNum > currentStep

          return (
            <div key={i} className="flex flex-col items-center gap-2 relative z-10">
              <div
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300',
                  isCompleted && 'bg-primary text-primary-foreground',
                  isCurrent && 'bg-primary text-primary-foreground ring-4 ring-primary/20',
                  isFuture && 'bg-white border-2 border-gray-300 text-gray-400'
                )}
              >
                {isCompleted ? <Check className="w-3 h-3" /> : stepNum}
              </div>
              {labels?.[i] && (
                <span
                  className={cn(
                    'text-[10px] leading-tight font-medium whitespace-nowrap',
                    isCurrent ? 'text-primary' : isFuture ? 'text-gray-400' : 'text-muted-foreground'
                  )}
                >
                  {labels[i]}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Variation 4: Pill Steps ───────────────────────────────────────────────
function PillSteps({ currentStep, totalSteps }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-foreground">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-sm text-muted-foreground font-medium">
          {Math.round((currentStep / totalSteps) * 100)}%
        </span>
      </div>
      <div className="flex gap-2">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={cn(
              'h-2 flex-1 rounded-full transition-all duration-500 ease-out',
              i < currentStep
                ? 'bg-primary'
                : i === currentStep
                  ? 'bg-primary/30'
                  : 'bg-gray-100'
            )}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Demo Wrapper ──────────────────────────────────────────────────────────
export default function ProgressBarVariations() {
  const [step, setStep] = useState(2)
  const totalSteps = 6
  const stepLabels = ['Housing', 'Address', 'Income', 'Documents', 'Review', 'Submit']

  return (
    <div className="space-y-12">
      {/* Step Controls */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground mr-2">Current step:</span>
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

      {/* Variations in mobile-width cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Variation 1 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-foreground">Variation 1 — Continuous Bar</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Smooth fill bar with step counter</p>
          </div>
          <div className="p-5">
            <div className="max-w-[390px] mx-auto bg-white rounded-xl border border-gray-200 overflow-hidden">
              {/* Mini phone header */}
              <div className="px-4 pt-4 pb-3 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M6 2L3 5L6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </button>
                </div>
                <ContinuousBar currentStep={step} totalSteps={totalSteps} />
              </div>
              <div className="px-4 pb-4">
                <div className="h-24 rounded-lg bg-gray-50 flex items-center justify-center text-xs text-gray-400">
                  Content area
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Variation 2 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-foreground">Variation 2 — Segmented Bar</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Individual segments per step</p>
          </div>
          <div className="p-5">
            <div className="max-w-[390px] mx-auto bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 pt-4 pb-3 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M6 2L3 5L6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </button>
                </div>
                <SegmentedBar currentStep={step} totalSteps={totalSteps} />
              </div>
              <div className="px-4 pb-4">
                <div className="h-24 rounded-lg bg-gray-50 flex items-center justify-center text-xs text-gray-400">
                  Content area
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Variation 3 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-foreground">Variation 3 — Dot Stepper</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Numbered dots with labels and connecting line</p>
          </div>
          <div className="p-5">
            <div className="max-w-[390px] mx-auto bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 pt-4 pb-3 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M6 2L3 5L6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </button>
                </div>
                <DotsProgress currentStep={step} totalSteps={totalSteps} labels={stepLabels} />
              </div>
              <div className="px-4 pb-4">
                <div className="h-24 rounded-lg bg-gray-50 flex items-center justify-center text-xs text-gray-400">
                  Content area
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Variation 4 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-foreground">Variation 4 — Pill Steps</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Thick pills with percentage and next-step glow</p>
          </div>
          <div className="p-5">
            <div className="max-w-[390px] mx-auto bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 pt-4 pb-3 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M6 2L3 5L6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </button>
                </div>
                <PillSteps currentStep={step} totalSteps={totalSteps} />
              </div>
              <div className="px-4 pb-4">
                <div className="h-24 rounded-lg bg-gray-50 flex items-center justify-center text-xs text-gray-400">
                  Content area
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
