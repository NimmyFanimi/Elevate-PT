import type { Metadata } from "next"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking-form"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "About | Elevate PT",
  description: "Six years of personal training in Stevenage. Learn about my approach and how I can help you reach your fitness goals.",
}

const faqs = [
  {
    question: "Do I need to be fit before starting?",
    answer: "No. I work with people at every level, including complete beginners. If you can show up, I can work with that.",
  },
  {
    question: "Where do the sessions take place?",
    answer: "I train clients at a private gym in Stevenage. Online coaching clients can train anywhere.",
  },
  {
    question: "How quickly will I see results?",
    answer: "Most people notice a real difference within six to eight weeks. I'll always be straight with you about timelines.",
  },
  {
    question: "What if I need to cancel a session?",
    answer: "I just ask for 24 hours' notice where possible, and we'll rearrange from there.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      {/* Hero Image */}
      <section className="pt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[21/9] relative overflow-hidden">
            <Image
              src="/images/trainer-hero.jpg"
              alt="Personal trainer coaching a client during a training session"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
            About Me
          </h1>
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&apos;ve been personal training in Stevenage for six years, and the honest truth is I got into it because I needed someone like me when I was starting out — and couldn&apos;t find one.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-6">
              I don&apos;t do cookie-cutter plans or 12-week quick fixes. What I do is sit down with you properly, figure out what&apos;s realistic given your life, and build from there.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-6">
              Most of my clients have been with me for over a year, which I think says more than any before-and-after photo could. If you&apos;re ready to stop restarting, I&apos;m ready to help you get going for real.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Get in Touch
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Got a question or ready to get started? Fill in the form below and I&apos;ll get back to you within 24 hours.
          </p>
          <BookingForm />
        </div>
      </section>

      <Footer />
    </main>
  )
}
