import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">SLG Thangangal</div>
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

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">
            Secure Your Future with Gold & Silver Investment Schemes
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Trusted investment solutions for your financial security. Start your journey with SLG Thangangal today.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/services">
              <Button size="lg">Explore Schemes</Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">Get Started</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose SLG Thangangal?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Secure Investment</CardTitle>
              <CardDescription>
                Your investments are protected with industry-leading security measures
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Flexible Plans</CardTitle>
              <CardDescription>
                Choose from a variety of gold and silver investment schemes
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Expert Support</CardTitle>
              <CardDescription>
                Our team is here to guide you through your investment journey
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 SLG Thangangal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

