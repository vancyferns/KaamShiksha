import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ZAI } from 'z-ai-web-dev-sdk';

// GET /api/certificates - Get certificates for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }

    const certificates = await db.certificate.findMany({
      where: { seekerId: userId },
      include: {
        internship: {
          select: {
            title: true,
            domain: true,
            duration: true,
            stipend: true
          }
        }
      },
      orderBy: {
        issuedOn: 'desc'
      }
    });

    return NextResponse.json({
      success: true,
      certificates
    });

  } catch (error) {
    console.error('Error fetching certificates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch certificates' },
      { status: 500 }
    );
  }
}

// POST /api/certificates - Create a new certificate (when internship is completed)
export async function POST(request: NextRequest) {
  try {
    const { internshipId, seekerId, seekerName, giverBusinessName, skillLearned } = await request.json();

    // Validate required fields
    if (!internshipId || !seekerId || !seekerName || !giverBusinessName || !skillLearned) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if internship exists and is completed
    const internship = await db.internship.findUnique({
      where: { id: internshipId }
    });

    if (!internship) {
      return NextResponse.json(
        { error: 'Internship not found' },
        { status: 404 }
      );
    }

    if (internship.status !== 'completed') {
      return NextResponse.json(
        { error: 'Internship must be completed before issuing certificate' },
        { status: 400 }
      );
    }

    // Generate unique certificate ID
    const certificateId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/verify/${certificateId}`;

    // Create the certificate
    const certificate = await db.certificate.create({
      data: {
        seekerId,
        seekerName,
        giverBusinessName,
        skillLearned,
        internshipId,
        certificateId,
        verificationUrl
      }
    });

    // Generate AI-powered certificate description and achievements
    try {
      const zai = await ZAI.create();
      const achievements = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an expert in skill assessment and career development. Based on the completed internship, generate a list of 3-4 specific achievements and skills that the certificate holder can highlight in their resume or future job applications.'
          },
          {
            role: 'user',
            content: `Skill Learned: ${skillLearned}\nBusiness: ${giverBusinessName}\nDuration: ${internship.duration}\n\nGenerate specific achievements for this certificate holder.`
          }
        ],
        max_tokens: 200,
        temperature: 0.7,
      });

      const aiAchievements = achievements.choices[0]?.message?.content || 
        'Successfully completed practical training and gained hands-on experience in the specified skill area.';

      return NextResponse.json({
        success: true,
        certificate,
        aiAchievements
      });
    } catch (aiError) {
      console.error('AI achievements generation failed:', aiError);
      
      return NextResponse.json({
        success: true,
        certificate,
        aiAchievements: 'Successfully completed practical training and gained hands-on experience in the specified skill area.'
      });
    }

  } catch (error) {
    console.error('Error creating certificate:', error);
    return NextResponse.json(
      { error: 'Failed to create certificate' },
      { status: 500 }
    );
  }
}