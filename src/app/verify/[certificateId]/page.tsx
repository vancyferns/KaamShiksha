'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Award, 
  CheckCircle, 
  Calendar, 
  Building, 
  User,
  Download,
  Share2,
  AlertCircle,
  QrCode
} from 'lucide-react';

// Mock certificate data - in real app, this would be fetched based on the ID
const mockCertificate = {
  id: 'CERT-2024-001',
  seekerName: 'Amit Kumar',
  seekerId: 'user_123',
  giverBusinessName: 'Sharma Auto Garage',
  skillLearned: 'Tyre Changing & Basic Bike Repair',
  issuedOn: '2024-01-20',
  verificationUrl: 'https://kaamshiksha.com/verify/CERT-2024-001',
  duration: '2 weeks',
  stipend: '₹1500',
  skills: [
    'Tyre changing and repair',
    'Basic bike maintenance',
    'Customer service',
    'Safety protocols'
  ]
};

export default function CertificateVerificationPage() {
  const params = useParams();
  const [certificate, setCertificate] = useState(mockCertificate);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Simulate fetching certificate data
    const fetchCertificate = async () => {
      try {
        setLoading(true);
        
        // TODO: Implement actual API call
        // const response = await fetch(`/api/certificates/${params.certificateId}`);
        // const data = await response.json();
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // For demo purposes, we'll use mock data
        // In real app, you'd check if certificate exists and set error if not
        setCertificate(mockCertificate);
        setLoading(false);
      } catch (err) {
        setError(true);
        setLoading(false);
      }
    };

    if (params.certificateId) {
      fetchCertificate();
    }
  }, [params.certificateId]);

  const handleDownload = () => {
    // TODO: Implement PDF download
    console.log('Downloading certificate...');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Skill Certificate - KaamShiksha',
        text: `Check out my certificate in ${certificate.skillLearned} from ${certificate.giverBusinessName}!`,
        url: window.location.href
      });
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Certificate link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying certificate...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              Certificate not found. Please check the certificate ID and try again.
            </AlertDescription>
          </Alert>
          <div className="mt-6 text-center">
            <Button onClick={() => window.history.back()}>
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Award className="w-6 h-6 text-green-600" />
              <h1 className="text-xl font-bold text-gray-900">KaamShiksha Certificate Verification</h1>
            </div>
            <Badge className="bg-green-100 text-green-800">
              <CheckCircle className="w-3 h-3 mr-1" />
              Verified
            </Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Verification Status */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Certificate Verified ✓
            </h1>
            <p className="text-lg text-gray-600">
              This is an authentic skill certificate issued by KaamShiksha
            </p>
          </div>

          {/* Certificate Card */}
          <Card className="border-4 border-green-600 shadow-xl mb-8">
            <CardContent className="p-8">
              {/* Certificate Header */}
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-orange-500 rounded-lg flex items-center justify-center">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">
                  CERTIFICATE OF SKILL COMPLETION
                </h2>
                <div className="w-24 h-1 bg-green-600 mx-auto"></div>
              </div>

              {/* Certificate Content */}
              <div className="text-center space-y-6 mb-8">
                <div>
                  <p className="text-lg text-gray-600 mb-2">This certifies that</p>
                  <h3 className="text-3xl font-bold text-gray-900">
                    {certificate.seekerName}
                  </h3>
                </div>

                <div>
                  <p className="text-lg text-gray-600 mb-2">has successfully completed</p>
                  <h4 className="text-2xl font-semibold text-orange-600">
                    "{certificate.skillLearned}"
                  </h4>
                </div>

                <div>
                  <p className="text-lg text-gray-600 mb-2">in partnership with</p>
                  <h5 className="text-xl font-medium text-gray-800">
                    {certificate.giverBusinessName}
                  </h5>
                </div>

                <div className="flex justify-center gap-8 pt-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-semibold">{certificate.duration}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Stipend Earned</p>
                    <p className="font-semibold">{certificate.stipend}</p>
                  </div>
                </div>
              </div>

              {/* Skills Learned */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h6 className="font-semibold text-gray-900 mb-3">Skills Acquired:</h6>
                <div className="flex flex-wrap gap-2">
                  {certificate.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Certificate Footer */}
              <div className="border-t pt-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>Issued on {new Date(certificate.issuedOn).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <QrCode className="w-4 h-4" />
                    <span>Certificate ID: {certificate.id}</span>
                  </div>
                </div>
              </div>

              {/* Verification QR Code Placeholder */}
              <div className="mt-6 text-center">
                <div className="inline-block p-4 bg-white border-2 border-gray-200 rounded-lg">
                  <div className="w-24 h-24 bg-gray-200 flex items-center justify-center">
                    <QrCode className="w-12 h-12 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Scan to verify</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button onClick={handleDownload} className="bg-green-600 hover:bg-green-700">
              <Download className="w-4 h-4 mr-2" />
              Download Certificate
            </Button>
            <Button variant="outline" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Share Certificate
            </Button>
          </div>

          {/* Verification Info */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">About This Verification</h3>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    This certificate has been verified against the KaamShiksha database. 
                    The completion of the skill-based internship has been authenticated by the business mentor. 
                    This verification page is publicly accessible to ensure transparency and trust in the certification process.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-12 pt-8 border-t">
            <p className="text-sm text-gray-500">
              Powered by KaamShiksha - Empowering communities through work-based learning
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Verification URL: {window.location.href}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}