import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const milestones = [
  { points: '1000', label: 'Make first payment' },
  { points: '3000', label: 'Make $3,000 in payments' },
  { points: '1000', label: 'Make 12 months of payments' },
]

export default function CurrentOffers() {
  return (
    <Card>
      <CardContent className="p-0">
        <Accordion type="single" collapsible defaultValue="offers">
          <AccordionItem value="offers" className="border-b-0">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10 rounded-lg">
                  <AvatarFallback className="rounded-lg bg-primary text-primary-foreground text-[10px] font-bold">
                    chexy.
                  </AvatarFallback>
                </Avatar>
                <span className="text-base font-semibold text-foreground">
                  Limited-time offer: Earn up to 5,000 Aeroplan points{' '}
                  <span className="text-pink-500">*</span>
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              {/* Points Header */}
              <div className="ml-14 mb-1">
                <p className="text-sm text-muted-foreground">Aeroplan</p>
              </div>
              <div className="ml-14 mb-5">
                <p className="text-sm text-muted-foreground/60">Points</p>
              </div>

              {/* Milestones */}
              <div className="space-y-4 ml-14">
                {milestones.map((milestone, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-2 border-border flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-foreground">{milestone.points}</span>
                    </div>
                    <span className="text-sm text-foreground/80">{milestone.label}</span>
                  </div>
                ))}
              </div>

              {/* Referral bonus */}
              <p className="text-sm text-foreground/80 mt-6 ml-14">
                Plus, earn 1,000 for each successful referral
              </p>

              {/* Footer */}
              <Separator className="mt-4 ml-14" />
              <p className="text-sm text-muted-foreground mt-4 ml-14">
                <span className="text-pink-500">* </span>
                <a href="#" className="text-pink-500 hover:underline">
                  Spend and Conditions apply.
                </a>{' '}
                Offer ends March 31, 2026.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  )
}
