import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking-form"
import { Check } from "lucide-react"

export const metadata: Metadata = {
  title: "Training Packages | Elevate PT",
  description: "Three training packages built around results. Choose from Starter, Standard, or Premium personal training in Stevenage.",
}

const packages = [
  {
    name: "Starter",
    popular: false,
    description: "Ideal if you're just getting started or easing back in after a break.",
    sessions: "2 sessions/week",
    price: "TBC",
    features: [
      "2 personal training sessions per week",
      "Personalised programme",
      "Form guidance and coaching",
    ],
  },
  {
    name: "Standard",
    popular: true,
    description: "For those ready to commit to real progress with structured support.",
    sessions: "3 sessions/week",
    price: "TBC",
    features: [
      "3 personal training sessions per week",
      "Monthly check-in and programme update",
      "Personalised programme",
      "Form guidance and coaching",
      "Progress tracking",
    ],
  },
  {
    name: "Premium",
    popular: false,
    description: "Full support for those who want everything covered.",
    sessions: "Unlimited sessions",
    price: "TBC",
    features: [
      "Unlimited personal training sessions",
      "Full nutrition support",
      "Direct access throughout the week",
      "Weekly programme adjustments",
      "Priority booking",
    ],
  },
]

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      {/* Header */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Training Packages
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Three options. All of them built around results.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative p-6 bg-card transition-all duration-200 ${
                  pkg.popular
                    ? "border-2 border-primary"
                    : "border border-[#2a2a2a] hover:border-[#3a3a3a] hover:bg-[#1f1f1f]"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-0.5 text-xs font-semibold uppercase tracking-wide">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold">{pkg.name}</h3>
                <p className="mt-1 text-sm text-primary font-medium">{pkg.sessions}</p>
                <p className="mt-3 text-sm text-muted-foreground">{pkg.description}</p>
                <p className="mt-4 text-xl text-muted-foreground/60 font-medium">{pkg.price}</p>
                <ul className="mt-5 space-y-2.5">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Get in Touch
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Ready to get started? Fill in the form below and I&apos;ll get back to you within 24 hours.
          </p>
          <BookingForm />
        </div>
      </section>

      <Footer />
    </main>
  )
}
