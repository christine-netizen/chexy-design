import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const recipients = [
  { name: 'City of Toronto Property Tax', color: 'bg-blue-50', initials: 'CT' },
  { name: 'Canada Revenue Agency', color: 'bg-red-50', initials: 'CRA' },
  { name: 'Enbridge Gas', color: 'bg-orange-50', initials: 'EG' },
  { name: 'Toronto Hydro', color: 'bg-teal-700', initials: 'TH', light: true },
]

function EditableCity({ value, onChange }) {
  const inputRef = useRef(null)

  return (
    <span className="relative inline-flex items-center">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={(e) => e.target.select()}
        size={Math.max(1, value.length)}
        aria-label="City"
        className="bg-transparent px-1 -mx-1 text-[#1c1917] font-normal border-b border-dashed border-stone-400 outline-none focus:border-solid focus:border-stone-700 hover:bg-stone-100/60 rounded-sm transition-colors"
      />
    </span>
  )
}

export default function NewPaymentButton() {
  const [city, setCity] = useState('Toronto')

  return (
    <div className="bg-[#fafaf9] border border-[#e7e5e4] rounded-3xl p-12">
      <div className="max-w-[836px] mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-light text-[#0c0a09] leading-9">
            Who would you like to pay?
          </h2>
        </div>

        {/* Search */}
        <div className="max-w-[500px] mx-auto mb-10">
          <div className="flex items-center gap-2 bg-white border border-[#d6d3d1] rounded-full px-4 py-2.5 shadow-sm">
            <svg className="w-5 h-5 text-stone-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.3-4.3m1.8-5.4a7.2 7.2 0 1 1-14.4 0 7.2 7.2 0 0 1 14.4 0Z" />
            </svg>
            <span className="text-base text-stone-400">
              Search recipients or add a new one
            </span>
          </div>
        </div>

        {/* Carousel header */}
        <div className="flex items-center gap-6 mb-6">
          <h3 className="flex-1 text-2xl font-normal text-[#1c1917] leading-8">
            People in <EditableCity value={city} onChange={setCity} /> are also paying
          </h3>
          <div className="flex items-center gap-2">
            <button
              aria-label="Previous"
              className="w-10 h-10 flex items-center justify-center bg-white border border-[#f5f5f4] rounded-full hover:bg-stone-50"
            >
              <ChevronLeft className="w-4 h-4 text-stone-700" />
            </button>
            <button
              aria-label="Next"
              className="w-10 h-10 flex items-center justify-center bg-white border border-[#f5f5f4] rounded-full hover:bg-stone-50"
            >
              <ChevronRight className="w-4 h-4 text-stone-700" />
            </button>
          </div>
        </div>

        {/* Carousel cards */}
        <div className="flex gap-2 overflow-x-auto">
          {recipients.map((r) => (
            <button
              key={r.name}
              className="shrink-0 w-[220px] h-[147px] bg-white border border-[#eeedec] rounded-2xl p-5 flex flex-col justify-between text-left hover:border-stone-300 transition-colors"
            >
              <div className={`w-10 h-10 rounded-lg border border-[#f5f5f4] ${r.color} flex items-center justify-center`}>
                <span className={`text-xs font-semibold ${r.light ? 'text-white' : 'text-stone-700'}`}>
                  {r.initials}
                </span>
              </div>
              <span className="text-base font-medium text-[#0c0a09] leading-6">
                {r.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
