import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Dumbbell, Monitor, Apple, Zap, BookOpen, Target, ChevronDown } from "lucide-react"

const services = [
  {
    icon: Dumbbell,
    title: "1-to-1 Personal Training",
    description: "Sessions built entirely around you. We work at your pace, adjust as you progress, and stay focused on what moves the needle.",
  },
  {
    icon: Monitor,
    title: "Online Coaching",
    description: "Full programming and weekly check-ins, wherever you are.",
  },
  {
    icon: Apple,
    title: "Nutrition Guidance",
    description: "Practical advice on eating in a way that supports your training without making your life miserable.",
  },
  {
    icon: Zap,
    title: "Strength & Conditioning",
    description: "For people who want to get strong, move better, and actually enjoy being in the gym.",
  },
  {
    icon: BookOpen,
    title: "Beginner Foundations Programme",
    description: "Six weeks to get comfortable with the basics. No assumptions, no embarrassment, no rush.",
  },
  {
    icon: Target,
    title: "Body Composition",
    description: "Fat loss or muscle gain, done properly. This one takes time and honesty, and I'll give you both.",
  },
]

const transformations = [
  { id: 1, label: "Before", image: "/images/transformation-before-1.jpg" },
  { id: 2, label: "After", image: "/images/transformation-after-1.jpg" },
  { id: 3, label: "Before", image: "/images/transformation-before-2.jpg" },
  { id: 4, label: "After", image: "/images/transformation-after-2.jpg" },
  { id: 5, label: "Before", image: "/images/transformation-before-3.jpg" },
  { id: 6, label: "After", image: "/images/transformation-after-3.jpg" },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-balance">
            Get Stronger. Stay Consistent. See Results.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Personal training in Stevenage built around your schedule, your goals, and what actually works for you.
          </p>
          <Link
            href="/packages#contact"
            className="inline-block mt-10 bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Book a Free Consultation
          </Link>
          <div className="mt-16">
            <ChevronDown className="h-6 w-6 text-white/70 mx-auto animate-bounce-once" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            What I Offer
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-background border border-border p-8 hover:border-primary/50 transition-colors"
              >
                <service.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Gallery */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Client Transformations
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {transformations.map((item) => (
              <div key={item.id} className="relative">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`Client transformation ${item.label.toLowerCase()} photo`}
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="absolute bottom-4 left-4 bg-background/90 px-3 py-1 text-sm font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
