import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ZAI } from 'z-ai-web-dev-sdk';

// POST /api/applications - Apply to an internship
export async function POST(request: NextRequest) {
  try {
    const { internshipId, seekerId, seekerName, message } = await request.json();

    // Validate required fields
    if (!internshipId || !seekerId || !seekerName || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if internship exists and is open
    const internship = await db.internship.findUnique({
      where: { id: internshipId },
      include: {
        giver: {
          select: {
            name: true,
            businessName: true
          }
        }
      }
    });

    if (!internship) {
      return NextResponse.json(
        { error: 'Internship not found' },
        { status: 404 }
      );
    }

    if (internship.status !== 'open') {
      return NextResponse.json(
        { error: 'This internship is no longer accepting applications' },
        { status: 400 }
      );
    }

    // Check if user has already applied
    const existingApplication = await db.application.findUnique({
      where: {
        internshipId_seekerId: {
          internshipId,
          seekerId
        }
      }
    });

    if (existingApplication) {
      return NextResponse.json(
        { error: 'You have already applied to this internship' },
        { status: 400 }
      );
    }

    // Create the application
    const application = await db.application.create({
      data: {
        internshipId,
        seekerId,
        seekerName,
        message
      }
    });

    // Generate AI-powered feedback on the application
    try {
      const zai = await ZAI.create();
      const feedback = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a career counselor and mentor. Review the following internship application message and provide constructive feedback to help the seeker improve their application. Be encouraging and specific.'
          },
          {
            role: 'user',
            content: `Applying for: ${internship.title} at ${internship.giver.businessName}\nApplication message: "${message}"\n\nProvide feedback on this application message.`
          }
        ],
        max_tokens: 150,
        temperature: 0.7,
      });

      const aiFeedback = feedback.choices[0]?.message?.content || 
        'Your application has been submitted successfully! The business owner will review it and get back to you soon.';

      return NextResponse.json({
        success: true,
        application,
        aiFeedback
      });
    } catch (aiError) {
      console.error('AI feedback generation failed:', aiError);
      
      return NextResponse.json({
        success: true,
        application,
        aiFeedback: 'Your application has been submitted successfully! The business owner will review it and get back to you soon.'
      });
    }

  } catch (error) {
    console.error('Error creating application:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}

// GET /api/applications - Get applications for a user or internship
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const internshipId = searchParams.get('internshipId');

    if (!userId && !internshipId) {
      return NextResponse.json(
        { error: 'Either userId or internshipId must be provided' },
        { status: 400 }
      );
    }

    let applications;

    if (userId) {
      // Get applications submitted by a user
      applications = await db.application.findMany({
        where: { seekerId: userId },
        include: {
          internship: {
            include: {
              giver: {
                select: {
                  name: true,
                  businessName: true
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      });
    } else {
      // Get applications for an internship (for givers)
      applications = await db.application.findMany({
        where: { internshipId },
        include: {
          seeker: {
            select: {
              name: true,
              location: true,
              bio: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      });
    }

    return NextResponse.json({
      success: true,
      applications
    });

  } catch (error) {
    console.error('Error fetching applications:', error);
    return NextResponse.json(
      { error: 'Failed to fetch applications' },
      { status: 500 }
    );
  }
}