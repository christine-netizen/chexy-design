import { useState, useCallback } from 'react'
import { ArrowLeft, X, Home, Building2, Landmark, Zap, Shield, Wrench, Baby, GraduationCap, Smartphone, ChevronRight } from 'lucide-react'

const CHEXY_NAVY = '#1a1147'
const CHEXY_PURPLE = '#6c5ce7'

const BILL_TYPES = [
  { id: 'propertyTax', label: 'Property taxes', icon: Landmark, monthly: true, fieldLabel: 'Monthly Property Tax' },
  { id: 'utilities', label: 'Utilities', icon: Zap, monthly: true, fieldLabel: 'Monthly Utilities' },
  { id: 'insurance', label: 'Insurance', icon: Shield, monthly: true, fieldLabel: 'Monthly Insurance' },
  { id: 'maintenanceFees', label: 'Maintenance Fees', icon: Wrench, monthly: true, fieldLabel: 'Monthly Maintenance Fees' },
  { id: 'daycare', label: 'Daycare & K-12', icon: Baby, monthly: true, fieldLabel: 'Monthly Daycare & K-12' },
  { id: 'tuition', label: 'Tuition', icon: GraduationCap, monthly: false, fieldLabel: 'Annual Tuition' },
  { id: 'phone', label: 'Phone', icon: Smartphone, monthly: true, fieldLabel: 'Monthly Phone' },
]

function PhoneFrame({ children, onEnlarge, enlarged }) {
  return (
    <div
      className={`relative bg-white rounded-[40px] shadow-xl border border-gray-200 transition-all duration-300 cursor-pointer ${
        enlarged ? 'w-[390px]' : 'w-[320px]'
      }`}
      onClick={onEnlarge}
      style={{ minHeight: enlarged ? 852 : 700 }}
    >
      {/* Status bar */}
      <div className="flex items-center justify-between px-8 pt-4 pb-1">
        <span className="text-xs font-medium">9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 flex items-end gap-[2px]">
            <div className="w-[3px] h-[40%] bg-black rounded-sm" />
            <div className="w-[3px] h-[60%] bg-black rounded-sm" />
            <div className="w-[3px] h-[80%] bg-black rounded-sm" />
            <div className="w-[3px] h-full bg-black rounded-sm" />
          </div>
          <svg width="15" height="12" viewBox="0 0 15 12" fill="none"><path d="M7.5 3C9.7 3 11.6 3.9 13 5.3L14.5 3.8C12.7 2 10.2 1 7.5 1S2.3 2 .5 3.8L2 5.3C3.4 3.9 5.3 3 7.5 3Z" fill="black"/><path d="M7.5 7C8.8 7 10 7.5 10.9 8.3L12.4 6.8C11.1 5.6 9.4 5 7.5 5S3.9 5.6 2.6 6.8L4.1 8.3C5 7.5 6.2 7 7.5 7Z" fill="black"/><circle cx="7.5" cy="10.5" r="1.5" fill="black"/></svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0" y="1" width="22" height="10" rx="2" stroke="black" strokeWidth="1"/><rect x="1.5" y="2.5" width="16" height="7" rx="1" fill="black"/><rect x="23" y="4" width="2" height="4" rx="1" fill="black"/></svg>
        </div>
      </div>
      {children}
      {/* Home indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full" />
    </div>
  )
}

function TopNav({ onBack, onClose, step, totalSteps }) {
  const dots = Array.from({ length: totalSteps }, (_, i) => i)
  return (
    <div className="px-5 pt-2 pb-3">
      <div className="flex items-center justify-between mb-3">
        <button onClick={onBack} className="p-1 -ml-1 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={20} className="text-gray-800" />
        </button>
        <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
          <text x="0" y="20" fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="20" fill={CHEXY_NAVY}>chexy</text>
          <circle cx="73" cy="6" r="3" fill={CHEXY_NAVY} />
        </svg>
        <button onClick={onClose} className="p-1 -mr-1 hover:bg-gray-100 rounded-lg transition-colors">
          <X size={20} className="text-gray-800" />
        </button>
      </div>
      {/* Progress dots */}
      <div className="flex justify-center gap-2">
        {dots.map((i) => (
          <div
            key={i}
            className={`h-[5px] rounded-full transition-all duration-300 ${
              i < step ? 'w-6 bg-indigo-900' : i === step ? 'w-6 bg-indigo-900' : 'w-[5px] bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

function HousingStep({ onSelect }) {
  const [selected, setSelected] = useState(null)
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 px-5 pt-4">
        <h2 className="text-[22px] font-bold text-gray-900 leading-tight mb-6">
          Let's get started. What's your housing situation?
        </h2>
        <div className="space-y-3">
          <button
            onClick={() => setSelected('homeowner')}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
              selected === 'homeowner' ? 'border-indigo-900 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Home size={22} className="text-gray-700 shrink-0" />
            <span className="text-[16px] font-medium text-gray-900">Homeowner</span>
          </button>
          <button
            onClick={() => setSelected('renter')}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
              selected === 'renter' ? 'border-indigo-900 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Building2 size={22} className="text-gray-700 shrink-0" />
            <span className="text-[16px] font-medium text-gray-900">Renter</span>
          </button>
        </div>
      </div>
      <div className="px-5 pb-8">
        <button
          onClick={() => selected && onSelect(selected)}
          disabled={!selected}
          className={`w-full py-4 rounded-xl text-[16px] font-semibold transition-all ${
            selected
              ? 'text-white hover:opacity-90'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          style={selected ? { backgroundColor: CHEXY_NAVY } : {}}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

function BillSelectionStep({ onContinue, onBack }) {
  const [selectedBills, setSelectedBills] = useState([])

  const toggleBill = (id) => {
    setSelectedBills((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 px-5 pt-4">
        <h2 className="text-[22px] font-bold text-gray-900 leading-tight mb-1">
          What bills are you paying?
        </h2>
        <p className="text-[14px] text-gray-500 mb-6">Earn rewards on your recurring payments.</p>
        <div className="flex flex-wrap gap-3">
          {BILL_TYPES.map((bill) => {
            const Icon = bill.icon
            const isSelected = selectedBills.includes(bill.id)
            return (
              <button
                key={bill.id}
                onClick={() => toggleBill(bill.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all text-[14px] font-medium ${
                  isSelected
                    ? 'text-white border-transparent'
                    : 'text-gray-700 border-gray-300 hover:border-gray-400 bg-white'
                }`}
                style={isSelected ? { backgroundColor: CHEXY_NAVY } : {}}
              >
                <Icon size={16} />
                {bill.label}
              </button>
            )
          })}
        </div>
      </div>
      <div className="px-5 pb-8 flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-4 rounded-xl text-[16px] font-semibold border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={() => selectedBills.length > 0 && onContinue(selectedBills)}
          disabled={selectedBills.length === 0}
          className={`flex-1 py-4 rounded-xl text-[16px] font-semibold transition-all ${
            selectedBills.length > 0
              ? 'text-white hover:opacity-90'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
          style={selectedBills.length > 0 ? { backgroundColor: CHEXY_NAVY } : {}}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

function BillInputStep({ bill, onContinue, onBack, value, onChange }) {
  const Icon = bill.icon
  const [isFocused, setIsFocused] = useState(false)

  const handleKeypad = (key) => {
    if (key === 'delete') {
      onChange(value.slice(0, -1))
    } else {
      onChange(value + key)
    }
  }

  const displayValue = value ? `$${(parseInt(value) / 100).toFixed(2)}` : '$0.00'

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 px-5 pt-4">
        <h2 className="text-[22px] font-bold text-gray-900 leading-tight mb-1">
          Calculate your rewards
        </h2>
        <p className="text-[14px] text-gray-500 mb-8">
          Estimate your annual returns when paying your bills with Chexy.
        </p>
        <p className="text-[14px] text-gray-500 text-center mb-3">{bill.fieldLabel}</p>
        <div
          className={`w-full py-3 px-4 rounded-xl border-2 text-center text-[20px] font-medium transition-colors ${
            isFocused ? 'border-indigo-900' : 'border-gray-200'
          } ${value ? 'text-gray-900' : 'text-gray-400'}`}
          onClick={() => setIsFocused(true)}
        >
          {displayValue}
        </div>
      </div>
      <div className="px-5 pb-2 flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-4 rounded-xl text-[16px] font-semibold border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onContinue}
          className="flex-1 py-4 rounded-xl text-[16px] font-semibold text-white hover:opacity-90 transition-all"
          style={{ backgroundColor: CHEXY_NAVY }}
        >
          Continue
        </button>
      </div>
      {/* Numeric keypad */}
      <div className="bg-gray-100 px-1 pb-4 pt-2">
        <div className="grid grid-cols-3 gap-[2px]">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((key) => (
            <button
              key={key}
              onClick={() => handleKeypad(key)}
              className="py-3 text-[22px] font-medium text-gray-900 bg-white rounded-lg hover:bg-gray-50 active:bg-gray-200 transition-colors"
            >
              {key}
              {key === '2' && <span className="block text-[9px] tracking-[2px] text-gray-500">ABC</span>}
              {key === '3' && <span className="block text-[9px] tracking-[2px] text-gray-500">DEF</span>}
              {key === '4' && <span className="block text-[9px] tracking-[2px] text-gray-500">GHI</span>}
              {key === '5' && <span className="block text-[9px] tracking-[2px] text-gray-500">JKL</span>}
              {key === '6' && <span className="block text-[9px] tracking-[2px] text-gray-500">MNO</span>}
              {key === '7' && <span className="block text-[9px] tracking-[2px] text-gray-500">PQRS</span>}
              {key === '8' && <span className="block text-[9px] tracking-[2px] text-gray-500">TUV</span>}
              {key === '9' && <span className="block text-[9px] tracking-[2px] text-gray-500">WXYZ</span>}
            </button>
          ))}
          <div />
          <button
            onClick={() => handleKeypad('0')}
            className="py-3 text-[22px] font-medium text-gray-900 bg-white rounded-lg hover:bg-gray-50 active:bg-gray-200 transition-colors"
          >
            0
          </button>
          <button
            onClick={() => handleKeypad('delete')}
            className="py-3 flex items-center justify-center bg-white rounded-lg hover:bg-gray-50 active:bg-gray-200 transition-colors"
          >
            <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
              <path d="M9 1L1 9L9 17H23V1H9Z" stroke="#333" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M13 6L19 12M19 6L13 12" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function SummaryStep({ bills, amounts, onEdit, onContinue, showDetail, onToggleDetail }) {
  const annualAmounts = {}
  let totalAnnual = 0
  bills.forEach((billId) => {
    const bill = BILL_TYPES.find((b) => b.id === billId)
    const raw = parseInt(amounts[billId] || '0') / 100
    const annual = bill.monthly ? raw * 12 : raw
    annualAmounts[billId] = annual
    totalAnnual += annual
  })

  const cashbackRate = 0.04
  const scotiaMomentum = totalAnnual * cashbackRate
  const chexyCashPerBill = 5
  const chexyCash = bills.length * chexyCashPerBill * 12
  const totalCashback = scotiaMomentum + chexyCash
  const chexyFeePerMonth = 35
  const chexyFees = chexyFeePerMonth * 11
  const yearOneGain = totalCashback - chexyFees

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 px-5 pt-4 overflow-y-auto">
        {/* Earnings header */}
        <div className="text-center mb-4">
          <p className="text-[14px] text-gray-500 mb-1">You could be earning</p>
          <p className="text-[42px] font-bold text-gray-900 leading-none">
            $ {Math.round(yearOneGain).toLocaleString()}
          </p>
          <button
            onClick={onToggleDetail}
            className="text-[13px] text-gray-500 mt-1 flex items-center justify-center gap-1 mx-auto hover:text-gray-700"
          >
            with 4% cashback + bonuses <ChevronRight size={14} />
          </button>
        </div>

        {showDetail ? (
          /* Cashback detail breakdown */
          <div className="border-t border-dashed border-gray-300 pt-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-gray-200 flex items-center justify-center">
                  <span className="text-[8px] font-bold">SM</span>
                </div>
                <div>
                  <span className="text-[13px] text-gray-700">Scotia Momentum</span>
                  <span className="text-[12px] text-gray-400 ml-1">4% x ${totalAnnual.toLocaleString()}</span>
                </div>
              </div>
              <span className="text-[14px] font-medium">${Math.round(scotiaMomentum).toLocaleString()}</span>
            </div>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-[8px] font-bold">C</span>
                </div>
                <div>
                  <span className="text-[13px] text-gray-700">Chexy Cash</span>
                  <span className="text-[12px] text-gray-400 ml-1">{bills.length} bills x $5 x 12 mo</span>
                </div>
              </div>
              <span className="text-[14px] font-medium">${chexyCash.toLocaleString()}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 space-y-2">
              <div className="flex justify-between">
                <span className="text-[14px] font-semibold">Total cashback</span>
                <span className="text-[14px] font-semibold">${Math.round(totalCashback).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <div>
                  <span className="text-[14px] text-gray-600">Chexy fees</span>
                  <span className="text-[12px] text-gray-400 ml-1">${chexyFeePerMonth}/mo x 11(12 mo)</span>
                </div>
                <span className="text-[14px] text-gray-600">-${chexyFees}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-[14px] font-bold">Year 1 net gain</span>
                <span className="text-[14px] font-bold text-indigo-900">${Math.round(yearOneGain).toLocaleString()}</span>
              </div>
            </div>
          </div>
        ) : (
          /* Summary breakdown */
          <div className="border-t border-dashed border-gray-300 pt-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[14px] font-semibold text-gray-900">Summary</span>
              <button onClick={onEdit} className="text-[13px] text-gray-500 underline hover:text-gray-700">Edit</button>
            </div>
            <div className="space-y-2.5">
              {bills.map((billId) => {
                const bill = BILL_TYPES.find((b) => b.id === billId)
                const Icon = bill.icon
                return (
                  <div key={billId} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-gray-400" />
                      <span className="text-[14px] text-gray-700">{bill.label}</span>
                    </div>
                    <span className="text-[14px] text-gray-900 font-medium">
                      ${annualAmounts[billId].toLocaleString()}
                    </span>
                  </div>
                )
              })}
            </div>
            <div className="border-t border-gray-200 mt-4 pt-3 flex justify-between">
              <span className="text-[14px] font-semibold">Total annual payments</span>
              <span className="text-[14px] font-semibold">${totalAnnual.toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>
      <div className="px-5 pb-8 pt-4">
        <button
          onClick={onContinue}
          className="w-full py-4 rounded-xl text-[16px] font-semibold text-white hover:opacity-90 transition-all"
          style={{ backgroundColor: CHEXY_NAVY }}
        >
          Set up your first bill
        </button>
      </div>
    </div>
  )
}

export default function HomeOwnerOnboarding() {
  const [enlarged, setEnlarged] = useState(false)
  const [step, setStep] = useState(0) // 0: housing, 1: bills, 2+: inputs, last: summary
  const [housingType, setHousingType] = useState(null)
  const [selectedBills, setSelectedBills] = useState([])
  const [currentInputIndex, setCurrentInputIndex] = useState(0)
  const [amounts, setAmounts] = useState({})
  const [showDetail, setShowDetail] = useState(false)
  const [phase, setPhase] = useState('housing') // housing, bills, input, summary

  const totalSteps = 3 // housing, bills/input, summary
  const progressStep = phase === 'housing' ? 0 : phase === 'bills' || phase === 'input' ? 1 : 2

  const handleHousingSelect = (type) => {
    setHousingType(type)
    setPhase('bills')
  }

  const handleBillsContinue = (bills) => {
    setSelectedBills(bills)
    setCurrentInputIndex(0)
    setPhase('input')
  }

  const handleInputContinue = () => {
    if (currentInputIndex < selectedBills.length - 1) {
      setCurrentInputIndex((i) => i + 1)
    } else {
      setPhase('summary')
    }
  }

  const handleInputBack = () => {
    if (currentInputIndex > 0) {
      setCurrentInputIndex((i) => i - 1)
    } else {
      setPhase('bills')
    }
  }

  const handleAmountChange = (billId, value) => {
    setAmounts((prev) => ({ ...prev, [billId]: value }))
  }

  const handleEdit = () => {
    setCurrentInputIndex(0)
    setPhase('input')
  }

  const handleBack = () => {
    if (phase === 'summary') {
      setCurrentInputIndex(selectedBills.length - 1)
      setPhase('input')
    } else if (phase === 'input') handleInputBack()
    else if (phase === 'bills') setPhase('housing')
  }

  const handleReset = () => {
    setStep(0)
    setPhase('housing')
    setHousingType(null)
    setSelectedBills([])
    setCurrentInputIndex(0)
    setAmounts({})
    setShowDetail(false)
  }

  const currentBill = phase === 'input' ? BILL_TYPES.find((b) => b.id === selectedBills[currentInputIndex]) : null

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex gap-4 items-start">
        <PhoneFrame enlarged={enlarged} onEnlarge={() => setEnlarged(!enlarged)}>
          <div className="flex flex-col" style={{ height: enlarged ? 780 : 630 }}>
            {phase !== 'housing' && (
              <TopNav
                onBack={handleBack}
                onClose={handleReset}
                step={progressStep}
                totalSteps={totalSteps}
              />
            )}
            {phase === 'housing' && (
              <>
                <TopNav onBack={() => {}} onClose={handleReset} step={0} totalSteps={totalSteps} />
                <HousingStep onSelect={handleHousingSelect} />
              </>
            )}
            {phase === 'bills' && (
              <BillSelectionStep
                onContinue={handleBillsContinue}
                onBack={() => setPhase('housing')}
              />
            )}
            {phase === 'input' && currentBill && (
              <BillInputStep
                bill={currentBill}
                value={amounts[currentBill.id] || ''}
                onChange={(v) => handleAmountChange(currentBill.id, v)}
                onContinue={handleInputContinue}
                onBack={handleInputBack}
              />
            )}
            {phase === 'summary' && (
              <SummaryStep
                bills={selectedBills}
                amounts={amounts}
                onEdit={handleEdit}
                onContinue={() => alert('Prototype complete! This would proceed to bill setup.')}
                showDetail={showDetail}
                onToggleDetail={() => setShowDetail(!showDetail)}
              />
            )}
          </div>
        </PhoneFrame>
      </div>
      {/* Step indicator below phone */}
      <div className="text-center text-sm text-gray-500">
        {phase === 'housing' && 'Step 1: Select housing type'}
        {phase === 'bills' && 'Step 2: Select your bills'}
        {phase === 'input' && `Step 3: Enter amount for ${currentBill?.label} (${currentInputIndex + 1}/${selectedBills.length})`}
        {phase === 'summary' && 'Summary: Review your potential earnings'}
      </div>
    </div>
  )
}
