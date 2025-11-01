'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  ArrowLeft, 
  Plus, 
  X,
  DollarSign,
  Clock,
  MapPin,
  Briefcase
} from 'lucide-react';

const domains = [
  'Repair & Maintenance',
  'Marketing & Sales',
  'Retail & Operations',
  'Technology',
  'Hospitality',
  'Education & Tutoring',
  'Agriculture',
  'Handicrafts & Art',
  'Healthcare Support',
  'Other'
];

export default function PostInternshipPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    domain: '',
    description: '',
    responsibilities: [''],
    requirements: [''],
    stipend: '',
    duration: '',
    positionsAvailable: '1',
    lastDateToApply: '',
    skillsLearned: ['']
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addArrayItem = (field: 'responsibilities' | 'requirements' | 'skillsLearned') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (field: 'responsibilities' | 'requirements' | 'skillsLearned', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const updateArrayItem = (field: 'responsibilities' | 'requirements' | 'skillsLearned', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate form
      if (!formData.title || !formData.domain || !formData.description || !formData.stipend || !formData.duration || !formData.lastDateToApply) {
        throw new Error('Please fill in all required fields');
      }

      // Clean up empty items
      const cleanedData = {
        ...formData,
        responsibilities: formData.responsibilities.filter(r => r.trim()),
        requirements: formData.requirements.filter(r => r.trim()),
        skillsLearned: formData.skillsLearned.filter(s => s.trim())
      };

      // TODO: Implement actual API call
      console.log('Posting internship:', cleanedData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccess(true);
      
      // Redirect after 2 seconds
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to post internship. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Internship Posted!</h2>
            <p className="text-gray-600 mb-4">
              Your internship opportunity has been successfully posted and is now visible to seekers.
            </p>
            <p className="text-sm text-gray-500">Redirecting to dashboard...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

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
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Post New Internship
            </h1>
            <p className="text-gray-600">
              Create an opportunity to teach practical skills to local youth
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>
                  Provide the essential details about your internship opportunity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="title">Internship Title *</Label>
                    <Input
                      id="title"
                      name="title"
                      placeholder="e.g., Tyre Changing & Basic Bike Repair"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="domain">Domain/Category *</Label>
                    <select
                      id="domain"
                      name="domain"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      value={formData.domain}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select a domain</option>
                      {domains.map(domain => (
                        <option key={domain} value={domain}>{domain}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe what the intern will learn and do. Be specific about the skills they'll gain."
                    rows={4}
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle>Responsibilities</CardTitle>
                <CardDescription>
                  What will the intern be doing? List their main tasks and duties.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {formData.responsibilities.map((responsibility, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Enter a responsibility"
                      value={responsibility}
                      onChange={(e) => updateArrayItem('responsibilities', index, e.target.value)}
                    />
                    {formData.responsibilities.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeArrayItem('responsibilities', index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => addArrayItem('responsibilities')}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Responsibility
                </Button>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
                <CardDescription>
                  What are you looking for in an intern? List the essential requirements.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {formData.requirements.map((requirement, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Enter a requirement"
                      value={requirement}
                      onChange={(e) => updateArrayItem('requirements', index, e.target.value)}
                    />
                    {formData.requirements.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeArrayItem('requirements', index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => addArrayItem('requirements')}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Requirement
                </Button>
              </CardContent>
            </Card>

            {/* Skills Learned */}
            <Card>
              <CardHeader>
                <CardTitle>Skills They'll Learn</CardTitle>
                <CardDescription>
                  What specific skills will the intern gain from this experience?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {formData.skillsLearned.map((skill, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Enter a skill they'll learn"
                      value={skill}
                      onChange={(e) => updateArrayItem('skillsLearned', index, e.target.value)}
                    />
                    {formData.skillsLearned.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeArrayItem('skillsLearned', index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => addArrayItem('skillsLearned')}
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Skill
                </Button>
              </CardContent>
            </Card>

            {/* Logistics */}
            <Card>
              <CardHeader>
                <CardTitle>Logistics & Compensation</CardTitle>
                <CardDescription>
                  Details about duration, stipend, and other practical information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="stipend">Stipend Amount (₹) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="stipend"
                        name="stipend"
                        type="number"
                        placeholder="1500"
                        className="pl-10"
                        value={formData.stipend}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="duration">Duration *</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="duration"
                        name="duration"
                        placeholder="e.g., 2 weeks, 3 hrs/day"
                        className="pl-10"
                        value={formData.duration}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="positionsAvailable">Positions Available</Label>
                    <Input
                      id="positionsAvailable"
                      name="positionsAvailable"
                      type="number"
                      min="1"
                      value={formData.positionsAvailable}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <Label htmlFor="lastDateToApply">Last Date to Apply *</Label>
                    <Input
                      id="lastDateToApply"
                      name="lastDateToApply"
                      type="date"
                      value={formData.lastDateToApply}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600"
                disabled={loading}
              >
                {loading ? 'Posting...' : 'Post Internship'}
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}