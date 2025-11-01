import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ZAI } from 'z-ai-web-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, location, bio } = await request.json();

    // Validate input
    if (!name || !email || !password || !location || !bio) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    // Create new user (in a real app, you'd hash the password)
    const user = await db.user.create({
      data: {
        name,
        email,
        location,
        bio,
        // In a real app, you'd store a hashed password
        // For demo purposes, we're not implementing password hashing
      }
    });

    // Generate a welcome message using AI
    try {
      const zai = await ZAI.create();
      const welcomeMessage = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant for KaamShiksha, a work-based learning platform. Generate a warm, encouraging welcome message for a new user named {name} from {location} who just joined the platform.'
          },
          {
            role: 'user',
            content: `Generate a welcome message for ${name} from ${location} who just joined KaamShiksha.`
          }
        ],
        max_tokens: 150,
        temperature: 0.7,
      });

      const aiMessage = welcomeMessage.choices[0]?.message?.content || 
        `Welcome to KaamShiksha, ${name}! We're excited to have you join our community from ${location}.`;

      return NextResponse.json({
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          location: user.location,
          bio: user.bio,
          role: user.role
        },
        welcomeMessage: aiMessage
      });
    } catch (aiError) {
      console.error('AI welcome message generation failed:', aiError);
      
      // Fallback welcome message
      return NextResponse.json({
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          location: user.location,
          bio: user.bio,
          role: user.role
        },
        welcomeMessage: `Welcome to KaamShiksha, ${name}! We're excited to have you join our community from ${location}.`
      });
    }

  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}