import { NextRequest, NextResponse } from 'next/server'

// Scraper background automated cron jobs are PAUSED by default for zero maintenance.
export async function POST(request: NextRequest) {
  return NextResponse.json({
    status: 'paused',
    message: 'Automated scraper cron jobs are currently paused to maintain a zero-maintenance, serverless setup.',
  })
}

export async function GET(request: NextRequest) {
  return NextResponse.json({
    status: 'paused',
    message: 'Automated cron trigger is paused.',
  })
}

