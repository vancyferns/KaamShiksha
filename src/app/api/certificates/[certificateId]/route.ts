import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/certificates/[certificateId] - Verify a certificate (public endpoint)
export async function GET(
  request: NextRequest,
  { params }: { params: { certificateId: string } }
) {
  try {
    const { certificateId } = params;

    if (!certificateId) {
      return NextResponse.json(
        { error: 'Certificate ID is required' },
        { status: 400 }
      );
    }

    // Find the certificate by ID
    const certificate = await db.certificate.findUnique({
      where: { certificateId },
      include: {
        seeker: {
          select: {
            name: true,
            location: true
          }
        },
        internship: {
          select: {
            title: true,
            domain: true,
            duration: true,
            stipend: true,
            description: true
          }
        }
      }
    });

    if (!certificate) {
      return NextResponse.json(
        { 
          error: 'Certificate not found',
          message: 'This certificate does not exist in our database. Please check the certificate ID and try again.'
        },
        { status: 404 }
      );
    }

    // Return certificate details for verification
    return NextResponse.json({
      success: true,
      certificate: {
        id: certificate.id,
        certificateId: certificate.certificateId,
        seekerName: certificate.seekerName,
        seekerLocation: certificate.seeker?.location,
        giverBusinessName: certificate.giverBusinessName,
        skillLearned: certificate.skillLearned,
        issuedOn: certificate.issuedOn,
        verificationUrl: certificate.verificationUrl,
        internship: {
          title: certificate.internship?.title,
          domain: certificate.internship?.domain,
          duration: certificate.internship?.duration,
          stipend: certificate.internship?.stipend,
          description: certificate.internship?.description
        }
      },
      verified: true,
      issuedBy: 'KaamShiksha - Work-Based Learning Platform'
    });

  } catch (error) {
    console.error('Error verifying certificate:', error);
    return NextResponse.json(
      { 
        error: 'Failed to verify certificate',
        message: 'An error occurred while verifying the certificate. Please try again later.'
      },
      { status: 500 }
    );
  }
}