'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Award, MapPin, Clock, DollarSign } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">KaamShiksha</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#how-it-works" className="text-gray-600 hover:text-gray-900">
              How it Works
            </Link>
            <Link href="#features" className="text-gray-600 hover:text-gray-900">
              Features
            </Link>
            <Link href="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-orange-100 text-orange-800 hover:bg-orange-100">
            🚀 Work-Based Learning Platform
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Learn Real Skills,
            <span className="text-orange-500"> Earn While You Learn</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with local businesses for practical micro-internships. 
            Gain hands-on experience, earn stipends, and get verifiable skill certificates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                Start Learning
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button size="lg" variant="outline">
                Hire Local Talent
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How KaamShiksha Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simple 3-step process to start your work-based learning journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>1. Sign Up & Choose Role</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Join as a Seeker to learn skills or as a Giver to teach and mentor
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>2. Find or Post Opportunities</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Browse local internships or post skill-based learning opportunities
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>3. Learn & Get Certified</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Complete the internship, earn stipend, and receive a verifiable certificate
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose KaamShiksha?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Designed for local communities with practical learning in mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <MapPin className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle>Hyperlocal Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Connect with businesses in your local area for convenient learning opportunities
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Clock className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle>Flexible Duration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Short-term micro-internships that fit around your schedule
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <DollarSign className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle>Earn While Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Receive stipends for your work and gain valuable experience
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle>Verifiable Certificates</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get digital certificates with QR codes for easy verification
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle>Real-World Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Learn practical skills that employers actually value
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BookOpen className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle>Mentorship Opportunity</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Learn directly from experienced business owners and professionals
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of youth and businesses already transforming local communities through work-based learning
          </p>
          <Link href="/auth/signup">
            <Button size="lg" variant="secondary" className="bg-white text-orange-500 hover:bg-gray-100">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-orange-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold">KaamShiksha</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2024 KaamShiksha. Empowering local communities through work-based learning.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}