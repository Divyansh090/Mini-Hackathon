import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Log the emergency call attempt (in a real app, you might want to log this to a monitoring service)
    const timestamp = new Date().toISOString()
    const userAgent = request.headers.get('user-agent') || 'Unknown'
    
    console.log(`Emergency call initiated at ${timestamp} from ${userAgent}`)
    
    // In a production app, you might want to:
    // - Log to a monitoring service
    // - Send notifications to administrators
    // - Track usage statistics
    
    return NextResponse.json({ 
      success: true, 
      message: 'Emergency call logged',
      timestamp 
    })
  } catch (error) {
    console.error('Error logging emergency call:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to log emergency call' }, 
      { status: 500 }
    )
  }
}