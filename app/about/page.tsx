import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">SLG Thangangal</Link>
          <nav className="flex gap-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/services" className="hover:underline">Services</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">About Us</h1>
        <div className="max-w-3xl space-y-6">
          <p className="text-lg">
            SLG Thangangal is a trusted investment scheme management company specializing in gold and silver investment plans.
          </p>
          <p>
            We provide secure, flexible investment options that help you build wealth over time. Our commitment to transparency,
            security, and customer service sets us apart in the industry.
          </p>
          <p>
            With years of experience and a dedicated team, we ensure that your investment journey is smooth, secure, and rewarding.
          </p>
        </div>
      </main>
    </div>
  )
}

