import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ZAI } from 'z-ai-web-dev-sdk';

// GET /api/internships - Fetch all internships
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const domain = searchParams.get('domain');
    const search = searchParams.get('search');
    const location = searchParams.get('location');

    // Build the where clause
    const where: any = {
      status: 'open'
    };

    if (domain && domain !== 'all') {
      where.domain = domain;
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { giverBusinessName: { contains: search, mode: 'insensitive' } }
      ];
    }

    if (location) {
      where.giverBusinessName = {
        contains: location,
        mode: 'insensitive'
      };
    }

    const internships = await db.internship.findMany({
      where,
      include: {
        giver: {
          select: {
            name: true,
            businessName: true,
            location: true
          }
        },
        _count: {
          select: {
            applications: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({
      success: true,
      internships
    });

  } catch (error) {
    console.error('Error fetching internships:', error);
    return NextResponse.json(
      { error: 'Failed to fetch internships' },
      { status: 500 }
    );
  }
}

// POST /api/internships - Create a new internship
export async function POST(request: NextRequest) {
  try {
    const {
      giverId,
      giverName,
      giverBusinessName,
      title,
      domain,
      description,
      stipend,
      duration,
      positionsAvailable,
      lastDateToApply,
      responsibilities,
      requirements,
      skillsLearned
    } = await request.json();

    // Validate required fields
    if (!giverId || !title || !domain || !description || !stipend || !duration || !lastDateToApply) {
      return NextResponse.json(
        { error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    // Verify the giver exists and is a giver
    const giver = await db.user.findUnique({
      where: { id: giverId }
    });

    if (!giver || giver.role !== 'giver') {
      return NextResponse.json(
        { error: 'Invalid giver or user is not a giver' },
        { status: 400 }
      );
    }

    // Create the internship
    const internship = await db.internship.create({
      data: {
        giverId,
        giverName: giver.name,
        giverBusinessName: giver.businessName || giverBusinessName,
        title,
        domain,
        description,
        stipend: parseInt(stipend),
        duration,
        positionsAvailable: parseInt(positionsAvailable) || 1,
        lastDateToApply: new Date(lastDateToApply),
        responsibilities: JSON.stringify(responsibilities || []),
        requirements: JSON.stringify(requirements || []),
        skillsLearned: JSON.stringify(skillsLearned || [])
      }
    });

    // Generate AI-powered suggestions for improving the internship posting
    try {
      const zai = await ZAI.create();
      const suggestions = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an expert in work-based learning and internship design. Analyze the following internship posting and provide 3-4 specific suggestions to make it more attractive to seekers and more effective for skill development.'
          },
          {
            role: 'user',
            content: `Internship Title: ${title}\nDomain: ${domain}\nDescription: ${description}\nSkills to be learned: ${skillsLearned?.join(', ')}\n\nProvide suggestions to improve this posting.`
          }
        ],
        max_tokens: 200,
        temperature: 0.7,
      });

      const aiSuggestions = suggestions.choices[0]?.message?.content || 
        'Your internship posting looks great! Consider adding more specific details about daily tasks and expected learning outcomes.';

      return NextResponse.json({
        success: true,
        internship,
        aiSuggestions
      });
    } catch (aiError) {
      console.error('AI suggestions generation failed:', aiError);
      
      return NextResponse.json({
        success: true,
        internship,
        aiSuggestions: 'Your internship has been posted successfully! Consider adding more specific details about daily tasks and expected learning outcomes.'
      });
    }

  } catch (error) {
    console.error('Error creating internship:', error);
    return NextResponse.json(
      { error: 'Failed to create internship' },
      { status: 500 }
    );
  }
}