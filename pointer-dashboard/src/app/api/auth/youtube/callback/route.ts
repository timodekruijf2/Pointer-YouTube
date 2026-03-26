import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const errorParam = searchParams.get('error')

  if (errorParam || !code) {
    return NextResponse.redirect(
      new URL('/dashboard/stats?yt_error=access_denied', request.url)
    )
  }

  try {
    const clientId = process.env.YOUTUBE_ANALYTICS_OAUTH_CLIENT_ID!
    const clientSecret = process.env.YOUTUBE_ANALYTICS_OAUTH_CLIENT_SECRET!
    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/youtube/callback`

    // Exchange authorization code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    })

    if (!tokenRes.ok) {
      const errorBody = await tokenRes.text()
      console.error('YouTube token exchange failed:', errorBody)
      return NextResponse.redirect(
        new URL('/dashboard/stats?yt_error=token_exchange', request.url)
      )
    }

    const tokenData = await tokenRes.json()
    const { access_token, refresh_token, expires_in, scope } = tokenData

    // Get current Supabase user
    const supabase = await createClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) {
      return NextResponse.redirect(
        new URL('/login?error=session_expired', request.url)
      )
    }

    // Upsert YouTube OAuth token
    const expiresAt = new Date(Date.now() + expires_in * 1000).toISOString()

    const { error: upsertError } = await supabase
      .from('yt_oauth_tokens')
      .upsert(
        {
          user_id: user.id,
          access_token,
          refresh_token,
          expires_at: expiresAt,
          scope,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      )

    if (upsertError) {
      console.error('Failed to store YouTube token:', upsertError)
      return NextResponse.redirect(
        new URL('/dashboard/stats?yt_error=storage', request.url)
      )
    }

    return NextResponse.redirect(
      new URL('/dashboard/stats?yt_connected=true', request.url)
    )
  } catch (err) {
    console.error('YouTube OAuth callback error:', err)
    return NextResponse.redirect(
      new URL('/dashboard/stats?yt_error=unknown', request.url)
    )
  }
}
