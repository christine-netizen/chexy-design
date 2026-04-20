import HousingArrangement from './components/HousingArrangement'
import ProgressBarVariations from './components/ProgressBarVariations'
import ProgressBarPrototype from './components/ProgressBarPrototype'
import CashbackCalculator from './components/CashbackCalculator'
import HomeOwnerOnboarding from './components/HomeOwnerOnboarding'
import NewPaymentButton from './components/NewPaymentButton'

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] p-10 overflow-auto">
      <h1 className="text-2xl font-bold text-foreground mb-2">New Payment — Editable City</h1>
      <p className="text-muted-foreground mb-8">"Toronto" in the carousel heading is an inline editable field. Click the word to change it.</p>
      <NewPaymentButton />

      <div className="mt-16 pt-16 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-foreground mb-2">Homeowner Onboarding — Rewards Calculator</h2>
        <p className="text-muted-foreground mb-8">Full onboarding flow: housing selection, bill picker, amount entry, and cashback summary. Click the phone to enlarge.</p>
        <HomeOwnerOnboarding />
      </div>

      <div className="mt-16 pt-16 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-foreground mb-2">Chexy Onboarding — Progress Bar Prototype</h2>
        <p className="text-muted-foreground mb-8">7 progress bar variations in a clickable mobile prototype. Click step numbers to change progress. Click a phone to enlarge it.</p>
        <ProgressBarPrototype />
      </div>

      <div className="mt-16 pt-16 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-foreground mb-2">Progress Bar Variations (Simple)</h2>
        <p className="text-muted-foreground mb-8">4 additional variations of the onboarding progress bar.</p>
        <ProgressBarVariations />
      </div>

      <div className="mt-16 pt-16 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-foreground mb-2">Cashback Rewards Calculator</h2>
        <p className="text-muted-foreground mb-8">Three variations of the annual rewards calculator. Enter values to see live cashback estimates.</p>
        <CashbackCalculator />
      </div>

      <div className="mt-16 pt-16 border-t border-gray-200">
        <h2 className="text-2xl font-bold text-foreground mb-2">Housing Arrangement — Selection Patterns</h2>
        <p className="text-muted-foreground mb-8">Two variations with icons on the right. Click to select an option.</p>
        <HousingArrangement />
      </div>
    </div>
  )
}
