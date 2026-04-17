import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  Home, CreditCard, Clock, Calculator, Sparkles,
  Users, Landmark, Settings, ChevronDown, ChevronsUpDown,
} from 'lucide-react'

const navItems = [
  { label: 'Home', icon: Home },
  { label: 'Wallet', icon: CreditCard },
  { label: 'Activity', icon: Clock },
  { label: 'Rewards Calculator', icon: Calculator },
  { label: 'Aeroplan', icon: Sparkles, active: true },
  { label: 'Referrals', icon: Users },
  { label: 'Credit Builder', icon: Landmark },
]

const settingsItems = ['My Details', 'Security', 'Delete Account']

export default function Sidebar() {
  const [settingsOpen, setSettingsOpen] = useState(true)

  return (
    <aside className="w-60 bg-card border-r border-border flex flex-col min-h-screen">
      {/* Logo */}
      <div className="px-6 pt-6 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          chexy<span className="text-pink-400">.</span>
        </h1>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3">
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.label}>
                <Button
                  variant={item.active ? 'secondary' : 'ghost'}
                  className={`w-full justify-start gap-3 h-10 font-medium ${
                    item.active ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                  asChild
                >
                  <a href="#">
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </a>
                </Button>
              </li>
            )
          })}
        </ul>

        {/* Settings */}
        <Collapsible open={settingsOpen} onOpenChange={setSettingsOpen} className="mt-1">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between h-10 text-muted-foreground font-medium">
              <span className="flex items-center gap-3">
                <Settings className="h-5 w-5" />
                Settings
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform ${settingsOpen ? '' : '-rotate-90'}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="ml-11 space-y-0.5">
              {settingsItems.map((label) => (
                <li key={label}>
                  <Button variant="ghost" className="w-full justify-start h-9 text-sm text-muted-foreground font-normal" asChild>
                    <a href="#">{label}</a>
                  </Button>
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </nav>

      {/* User */}
      <Separator />
      <div className="px-4 py-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-teal-600 text-white text-xs font-semibold">
              C
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">christineung99</p>
            <p className="text-xs text-muted-foreground truncate">christineung99@gmail.com</p>
          </div>
          <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </aside>
  )
}
