'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Users, Award, Search, MapPin, Clock, DollarSign, Briefcase, Plus } from 'lucide-react';

// Mock data for demonstration
const mockInternships = [
  {
    id: '1',
    title: 'Tyre Changing & Basic Bike Repair',
    domain: 'Repair & Maintenance',
    giverName: 'Rajesh Sharma',
    giverBusinessName: 'Sharma Auto Garage',
    description: 'Learn the fundamentals of bike maintenance including tyre changing, oil checks, and basic repairs.',
    stipend: 1500,
    duration: '2 weeks, 3 hrs/day',
    location: 'Pandharkawada, Maharashtra',
    status: 'open' as const,
    postedOn: '2024-01-15'
  },
  {
    id: '2',
    title: 'Digital Marketing for Local Business',
    domain: 'Marketing & Sales',
    giverName: 'Priya Patel',
    giverBusinessName: 'Patel General Store',
    description: 'Help create social media content, manage online listings, and learn digital marketing basics.',
    stipend: 2000,
    duration: '3 weeks, 2 hrs/day',
    location: 'Pandharkawada, Maharashtra',
    status: 'open' as const,
    postedOn: '2024-01-14'
  },
  {
    id: '3',
    title: 'Inventory Management & Customer Service',
    domain: 'Retail & Operations',
    giverName: 'Amit Kumar',
    giverBusinessName: 'Kumar Electronics',
    description: 'Learn inventory tracking, customer handling, and basic retail operations.',
    stipend: 1800,
    duration: '2 weeks, 4 hrs/day',
    location: 'Pandharkawada, Maharashtra',
    status: 'open' as const,
    postedOn: '2024-01-13'
  }
];

const mockUserStats = {
  applied: 2,
  active: 1,
  completed: 0,
  earned: 0
};

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [userRole, setUserRole] = useState<'seeker' | 'giver'>('seeker'); // In real app, this would come from auth

  const filteredInternships = mockInternships.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = selectedDomain === 'all' || internship.domain === selectedDomain;
    return matchesSearch && matchesDomain;
  });

  const domains = ['all', 'Repair & Maintenance', 'Marketing & Sales', 'Retail & Operations', 'Technology', 'Hospitality'];

  // Mock data for giver view
  const mockGiverStats = {
    posted: 3,
    active: 2,
    completed: 5,
    totalPaid: 12500
  };

  const mockPostedInternships = [
    {
      ...mockInternships[0],
      applications: 3,
      status: 'active' as const
    },
    {
      ...mockInternships[1],
      applications: 5,
      status: 'open' as const
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">KaamShiksha</h1>
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                <Link href="/dashboard" className="text-gray-900 font-medium">
                  Dashboard
                </Link>
                <Link href="/browse" className="text-gray-600 hover:text-gray-900">
                  Browse
                </Link>
                <Link href="/my-internships" className="text-gray-600 hover:text-gray-900">
                  My Internships
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Award className="w-4 h-4 mr-2" />
                Certificates
              </Button>
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {userRole === 'seeker' ? 'Learner' : 'Business Owner'}! 👋
            </h1>
            <p className="text-gray-600">
              {userRole === 'seeker' 
                ? 'Discover new learning opportunities and track your progress'
                : 'Manage your internship postings and mentor local talent'
              }
            </p>
          </div>
          {userRole === 'giver' && (
            <Link href="/post">
              <Button className="bg-orange-500 hover:bg-orange-600">
                <Plus className="w-4 h-4 mr-2" />
                Post New Internship
              </Button>
            </Link>
          )}
        </div>

        {/* Role Toggle */}
        <div className="mb-6">
          <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
            <button
              onClick={() => setUserRole('seeker')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                userRole === 'seeker'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Seeker View
            </button>
            <button
              onClick={() => setUserRole('giver')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                userRole === 'giver'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Giver View
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {userRole === 'seeker' ? (
            <>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Applied</p>
                      <p className="text-2xl font-bold text-gray-900">{mockUserStats.applied}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active</p>
                      <p className="text-2xl font-bold text-gray-900">{mockUserStats.active}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Completed</p>
                      <p className="text-2xl font-bold text-gray-900">{mockUserStats.completed}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Award className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Earned</p>
                      <p className="text-2xl font-bold text-gray-900">₹{mockUserStats.earned}</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Posted</p>
                      <p className="text-2xl font-bold text-gray-900">{mockGiverStats.posted}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active</p>
                      <p className="text-2xl font-bold text-gray-900">{mockGiverStats.active}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Completed</p>
                      <p className="text-2xl font-bold text-gray-900">{mockGiverStats.completed}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Award className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Paid</p>
                      <p className="text-2xl font-bold text-gray-900">₹{mockGiverStats.totalPaid}</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        {/* Main Content */}
        <Tabs defaultValue={userRole === 'seeker' ? 'opportunities' : 'postings'} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            {userRole === 'seeker' ? (
              <>
                <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
                <TabsTrigger value="applications">My Applications</TabsTrigger>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
              </>
            ) : (
              <>
                <TabsTrigger value="postings">My Postings</TabsTrigger>
                <TabsTrigger value="applications">Applications</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </>
            )}
          </TabsList>

          {userRole === 'seeker' ? (
            <>
              <TabsContent value="opportunities" className="space-y-6">
                {/* Search and Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search opportunities..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <select
                    className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={selectedDomain}
                    onChange={(e) => setSelectedDomain(e.target.value)}
                  >
                    {domains.map(domain => (
                      <option key={domain} value={domain}>
                        {domain === 'all' ? 'All Domains' : domain}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Internship Cards */}
                <div className="grid gap-6">
                  {filteredInternships.map((internship) => (
                    <Card key={internship.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary">{internship.domain}</Badge>
                              <Badge className="bg-green-100 text-green-800">Open</Badge>
                            </div>
                            <CardTitle className="text-xl">{internship.title}</CardTitle>
                            <CardDescription className="text-base">
                              with {internship.giverBusinessName}
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-orange-500">₹{internship.stipend}</p>
                            <p className="text-sm text-gray-500">stipend</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">{internship.description}</p>
                        
                        <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {internship.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {internship.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {internship.giverName}
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <p className="text-sm text-gray-500">
                            Posted {internship.postedOn}
                          </p>
                          <div className="flex gap-2">
                            <Link href={`/internships/${internship.id}`}>
                              <Button variant="outline">View Details</Button>
                            </Link>
                            <Button className="bg-orange-500 hover:bg-orange-600">
                              Apply Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredInternships.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-500">No opportunities found matching your criteria.</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="applications">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Applications</CardTitle>
                    <CardDescription>
                      Track the status of your internship applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <p className="text-gray-500">You haven't applied to any internships yet.</p>
                      <Button className="mt-4 bg-orange-500 hover:bg-orange-600">
                        Browse Opportunities
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="certificates">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Certificates</CardTitle>
                    <CardDescription>
                      Your earned skill certificates and achievements
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">Complete internships to earn certificates.</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </>
          ) : (
            <>
              <TabsContent value="postings" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Your Active Postings</h3>
                  <Link href="/post">
                    <Button className="bg-orange-500 hover:bg-orange-600">
                      <Plus className="w-4 h-4 mr-2" />
                      Post New
                    </Button>
                  </Link>
                </div>

                <div className="grid gap-6">
                  {mockPostedInternships.map((internship) => (
                    <Card key={internship.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary">{internship.domain}</Badge>
                              <Badge className={internship.status === 'active' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                                {internship.status === 'active' ? 'Active' : 'Open'}
                              </Badge>
                            </div>
                            <CardTitle className="text-xl">{internship.title}</CardTitle>
                            <CardDescription className="text-base">
                              {internship.applications} applications received
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-orange-500">₹{internship.stipend}</p>
                            <p className="text-sm text-gray-500">stipend</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">{internship.description}</p>
                        
                        <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {internship.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {internship.duration}
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <p className="text-sm text-gray-500">
                            Posted {internship.postedOn}
                          </p>
                          <div className="flex gap-2">
                            <Button variant="outline">View Applications</Button>
                            <Button variant="outline">Edit Posting</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="applications">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Applications</CardTitle>
                    <CardDescription>
                      Review and manage applications to your internships
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <p className="text-gray-500">No new applications at this time.</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="completed">
                <Card>
                  <CardHeader>
                    <CardTitle>Completed Internships</CardTitle>
                    <CardDescription>
                      Track your mentoring history and issued certificates
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">Completed internships will appear here.</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </>
          )}
        </Tabs>
      </main>
    </div>
  );
}