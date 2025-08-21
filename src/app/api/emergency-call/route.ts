import { NextRequest, NextResponse } from 'next/server'

// Store calls in memory for demo (in production, use a database)
const activeCalls = new Map()

export async function POST(request: NextRequest) {
  try {
    const callData = await request.json()
    
    // Generate unique call ID if not provided
    const callId = callData.id || `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // Store call data
    const emergencyCall = {
      ...callData,
      id: callId,
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get('user-agent'),
      ip: request.headers.get('x-forwarded-for') || 'localhost'
    }
    
    activeCalls.set(callId, emergencyCall)
    
    // Log emergency call (in production, this would go to monitoring systems)
    console.log('🚨 EMERGENCY CALL INITIATED:', {
      id: callId,
      timestamp: emergencyCall.timestamp,
      location: emergencyCall.location,
      userAgent: emergencyCall.userAgent
    })
    
    // Simulate emergency service response
    const mockResponse = {
      success: true,
      callId: callId,
      message: 'Emergency call connected - 911 dispatch notified',
      dispatchInfo: {
        dispatchCenter: 'Metro Emergency Services',
        operatorId: 'EMG_' + Math.floor(Math.random() * 1000),
        estimatedResponse: '5-8 minutes'
      },
      location: emergencyCall.location ? {
        received: true,
        accuracy: emergencyCall.location.accuracy + 'm',
        nearestUnits: ['Unit 23A', 'Unit 45B']
      } : null
    }
    
    // In a real system, this would:
    // 1. Route to appropriate emergency services based on location
    // 2. Create incident ticket
    // 3. Dispatch emergency responders
    // 4. Send notifications to relevant departments
    
    return NextResponse.json(mockResponse)
    
  } catch (error) {
    console.error('❌ Emergency call failed:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to initiate emergency call',
        details: typeof error === 'object' && error !== null && 'message' in error ? (error as { message: string }).message : String(error)
      }, 
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const callData = await request.json()
    
    if (activeCalls.has(callData.id)) {
      activeCalls.set(callData.id, callData)
      console.log('📞 Emergency call updated:', callData.id, 'Status:', callData.status)
    }
    
    return NextResponse.json({ success: true, message: 'Call updated' })
  } catch (error) {
    console.error('Error updating call:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update call' }, 
      { status: 500 }
    )
  }
}

export async function GET() {
  // Return active calls for admin dashboard (hackathon demo feature)
  const calls = Array.from(activeCalls.values())
  return NextResponse.json({ 
    activeCalls: calls,
    totalCalls: calls.length,
    timestamp: new Date().toISOString()
  })
}
