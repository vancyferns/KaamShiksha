'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  BookOpen, 
  MapPin, 
  Clock, 
  DollarSign, 
  Users, 
  Calendar,
  ArrowLeft,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

// Mock data - in real app, this would be fetched based on the ID
const mockInternship = {
  id: '1',
  title: 'Tyre Changing & Basic Bike Repair',
  domain: 'Repair & Maintenance',
  giverName: 'Rajesh Sharma',
  giverBusinessName: 'Sharma Auto Garage',
  giverBio: 'Experienced mechanic with 15+ years in bike and auto repair. Passionate about teaching practical skills to the next generation.',
  businessAddress: 'Main Road, Near Bus Stand, Pandharkawada, Maharashtra',
  description: 'Learn the fundamentals of bike maintenance including tyre changing, oil checks, chain adjustment, and basic repairs. This hands-on internship will give you practical skills that are always in demand.',
  responsibilities: [
    'Assist with daily bike maintenance tasks',
    'Learn to change tyres and tubes',
    'Understand basic engine diagnostics',
    'Help with inventory management',
    'Interact with customers and learn service basics'
  ],
  requirements: [
    'Interest in mechanics and vehicles',
    'Basic physical fitness',
    'Willingness to learn hands-on skills',
    'Good communication skills',
    'Age 16+ preferred'
  ],
  stipend: 1500,
  duration: '2 weeks, 3 hrs/day',
  location: 'Pandharkawada, Maharashtra',
  status: 'open' as const,
  postedOn: '2024-01-15',
  lastDateToApply: '2024-01-25',
  positionsAvailable: 2,
  skillsLearned: [
    'Tyre changing and repair',
    'Basic bike maintenance',
    'Customer service',
    'Inventory management',
    'Safety protocols'
  ]
};

export default function InternshipDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [applicationMessage, setApplicationMessage] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const handleApply = async () => {
    if (!applicationMessage.trim()) {
      return;
    }

    setIsApplying(true);
    
    try {
      // TODO: Implement actual application submission
      console.log('Applying with message:', applicationMessage);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setHasApplied(true);
      setShowApplicationForm(false);
    } catch (error) {
      console.error('Error applying:', error);
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">KaamShiksha</h1>
              </Link>
            </div>
            <Button variant="ghost" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Status Alert */}
          {hasApplied && (
            <Alert className="mb-6 border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Your application has been submitted successfully! The business owner will review your application and get back to you soon.
              </AlertDescription>
            </Alert>
          )}

          {/* Header Section */}
          <div className="bg-white rounded-lg p-6 mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="secondary">{mockInternship.domain}</Badge>
              <Badge className="bg-green-100 text-green-800">Open</Badge>
              <Badge variant="outline">{mockInternship.positionsAvailable} positions available</Badge>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {mockInternship.title}
            </h1>
            
            <p className="text-lg text-gray-600 mb-6">
              Learn practical skills with {mockInternship.giverBusinessName}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="text-sm text-gray-500">Stipend</p>
                  <p className="font-semibold">₹{mockInternship.stipend}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500">Duration</p>
                  <p className="font-semibold">{mockInternship.duration}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold">{mockInternship.location}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-500">Apply by</p>
                  <p className="font-semibold">{mockInternship.lastDateToApply}</p>
                </div>
              </div>
            </div>

            {!hasApplied && (
              <div className="flex gap-4">
                <Button 
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600"
                  onClick={() => setShowApplicationForm(true)}
                >
                  Apply Now
                </Button>
                <Button size="lg" variant="outline">
                  Save for Later
                </Button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>About this Opportunity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {mockInternship.description}
                  </p>
                </CardContent>
              </Card>

              {/* Responsibilities */}
              <Card>
                <CardHeader>
                  <CardTitle>What You'll Do</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {mockInternship.responsibilities.map((responsibility, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-600">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle>What We're Looking For</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {mockInternship.requirements.map((requirement, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-600">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Skills You'll Learn */}
              <Card>
                <CardHeader>
                  <CardTitle>Skills You'll Learn</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {mockInternship.skillsLearned.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Business Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    About the Business
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {mockInternship.giverBusinessName}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {mockInternship.giverName}
                    </p>
                  </div>
                  
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {mockInternship.giverBio}
                  </p>
                  
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-gray-900 mb-1">Address</p>
                    <p className="text-sm text-gray-600">
                      {mockInternship.businessAddress}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Application Form */}
              {showApplicationForm && !hasApplied && (
                <Card>
                  <CardHeader>
                    <CardTitle>Apply for this Opportunity</CardTitle>
                    <CardDescription>
                      Tell us why you're interested in this internship
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="message">Your Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Why are you interested in this opportunity? What relevant skills or experience do you have?"
                        value={applicationMessage}
                        onChange={(e) => setApplicationMessage(e.target.value)}
                        rows={4}
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleApply}
                        disabled={!applicationMessage.trim() || isApplying}
                        className="bg-orange-500 hover:bg-orange-600"
                      >
                        {isApplying ? 'Submitting...' : 'Submit Application'}
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => setShowApplicationForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Important Dates */}
              <Card>
                <CardHeader>
                  <CardTitle>Important Dates</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Posted on</span>
                    <span className="text-sm font-medium">{mockInternship.postedOn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Last date to apply</span>
                    <span className="text-sm font-medium text-orange-600">
                      {mockInternship.lastDateToApply}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Expected start</span>
                    <span className="text-sm font-medium">After selection</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}