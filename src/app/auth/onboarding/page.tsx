'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Briefcase, GraduationCap, ArrowRight, Check } from 'lucide-react';

interface RoleOption {
  id: 'seeker' | 'giver';
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
  color: string;
}

export default function OnboardingPage() {
  const [selectedRole, setSelectedRole] = useState<'seeker' | 'giver' | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const roles: RoleOption[] = [
    {
      id: 'seeker',
      title: 'Skill Seeker',
      description: 'Learn practical skills from local businesses and earn while you learn',
      icon: <GraduationCap className="w-8 h-8" />,
      benefits: [
        'Learn real-world skills',
        'Earn stipends while learning',
        'Get verifiable certificates',
        'Build local network',
        'Flexible short-term opportunities'
      ],
      color: 'bg-blue-500'
    },
    {
      id: 'giver',
      title: 'Skill Giver',
      description: 'Share your expertise, mentor local youth, and find motivated talent',
      icon: <Briefcase className="w-8 h-8" />,
      benefits: [
        'Mentor local talent',
        'Get help with daily tasks',
        'Build community reputation',
        'Find future employees',
        'Share your knowledge'
      ],
      color: 'bg-green-500'
    }
  ];

  const handleRoleSelect = (role: 'seeker' | 'giver') => {
    setSelectedRole(role);
  };

  const handleContinue = async () => {
    if (!selectedRole) return;
    
    setLoading(true);
    
    try {
      // TODO: Save role to user profile
      console.log('Selected role:', selectedRole);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Redirect to appropriate dashboard
      if (selectedRole === 'seeker') {
        router.push('/dashboard');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('Error saving role:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">KaamShiksha</h1>
          </div>
          <Badge variant="secondary">Step 1 of 2</Badge>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                    1
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-900">Choose Role</span>
                </div>
                <div className="w-16 h-0.5 bg-gray-300"></div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-medium">
                    2
                  </div>
                  <span className="ml-2 text-sm text-gray-500">Complete Profile</span>
                </div>
              </div>
            </div>
          </div>

          {/* Welcome Message */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Welcome to KaamShiksha!
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose how you'd like to participate in our work-based learning community
            </p>
          </div>

          {/* Role Selection */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {roles.map((role) => (
              <Card
                key={role.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                  selectedRole === role.id
                    ? 'ring-2 ring-orange-500 shadow-lg'
                    : 'hover:shadow-md'
                }`}
                onClick={() => handleRoleSelect(role.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className={`${role.color} text-white p-3 rounded-lg`}>
                      {role.icon}
                    </div>
                    {selectedRole === role.id && (
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                  <CardDescription className="text-base">
                    {role.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {role.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Continue Button */}
          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={handleContinue}
              disabled={!selectedRole || loading}
              className="bg-orange-500 hover:bg-orange-600 px-8"
            >
              {loading ? 'Setting up your profile...' : 'Continue'}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Help Text */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              You can change your role later in your profile settings
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}