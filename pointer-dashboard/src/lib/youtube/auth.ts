import { createClient } from '@/lib/supabase/server'

export async function getValidToken(userId: string): Promise<string> {
  const supabase = await createClient()

  const { data: token, error } = await supabase
    .from('yt_oauth_tokens')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error || !token) {
    throw new Error('No YouTube token found. Please connect your YouTube account.')
  }

  // Check if token is still valid (with 5 minute buffer)
  const expiresAt = new Date(token.expires_at)
  const bufferMs = 5 * 60 * 1000
  const now = Date.now()

  if (expiresAt.getTime() > now + bufferMs) {
    return token.access_token
  }

  // Token expired or expiring soon — refresh it
  const clientId = process.env.YOUTUBE_ANALYTICS_OAUTH_CLIENT_ID!
  const clientSecret = process.env.YOUTUBE_ANALYTICS_OAUTH_CLIENT_SECRET!

  const refreshRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      refresh_token: token.refresh_token,
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: 'refresh_token',
    }),
  })

  if (!refreshRes.ok) {
    const body = await refreshRes.text()
    console.error('YouTube token refresh failed:', body)
    throw new Error('Failed to refresh YouTube token. Please reconnect your account.')
  }

  const refreshData = await refreshRes.json()
  const newExpiresAt = new Date(Date.now() + refreshData.expires_in * 1000).toISOString()

  const { error: updateError } = await supabase
    .from('yt_oauth_tokens')
    .update({
      access_token: refreshData.access_token,
      expires_at: newExpiresAt,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)

  if (updateError) {
    console.error('Failed to update refreshed token:', updateError)
  }

  return refreshData.access_token
}
