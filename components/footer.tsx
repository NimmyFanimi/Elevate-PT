import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary">
      {/* Top Row - CTA */}
      <div className="px-6 sm:px-10 lg:px-16 py-20">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0f0f0f] leading-tight">
            Ready to start?
          </h2>
          <Link
            href="/packages#contact"
            className="inline-block border-2 border-[#0f0f0f] text-[#0f0f0f] px-8 py-4 text-lg font-semibold hover:bg-[#0f0f0f] hover:text-white transition-colors shrink-0"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
      
      {/* Divider */}
      <div className="h-px bg-[#e06810]" />
      
      {/* Bottom Row - Info */}
      <div className="px-6 sm:px-10 lg:px-16 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#0f0f0f]">
          <p className="font-bold">Elevate PT</p>
          <p className="font-light">Stevenage, Hertfordshire</p>
          <p className="font-light">© 2025 Elevate PT</p>
        </div>
      </div>
    </footer>
  )
}
