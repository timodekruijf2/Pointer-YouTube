export type ProjectStatus   = 'active' | 'archived' | 'trash'
export type ProjectPriority = 'low' | 'medium' | 'high'
export type ProjectTheme    = 'zorg'|'onderwijs'|'misinfo'|'veiligheid'|'wonen'|'overig'
export type CreditRole      = 'presentator'|'verslaggever'|'research'|'camera'|
                              'montage'|'vormgeving'|'productie'|
                              'contentstrateeg'|'samenstelling'|'eindredactie'
export type SavedCategory   = 'title'|'thumbnail'|'hook'|'script'|
                              'community_post'|'description'|'hashtag'|
                              'idea'|'outlier_idea'
export type AnalyticsPeriod = '24h'|'3d'|'7d'|'30d'|'60d'|'90d'
export type AnalyzerType    = 'deep_dive'|'ab_test'|'feed_preview'

export interface Project {
  id: string; user_id: string; name: string
  status: ProjectStatus; priority: ProjectPriority; theme: ProjectTheme | null
  live_date: string | null; created_at: string; deleted_at: string | null
}

export interface ProjectCredit {
  id: string; project_id: string; role: CreditRole; person_name: string
}

export interface ProjectContext {
  id: string; project_id: string; field_type: string
  content: string; updated_at: string
}

export interface SavedItem {
  id: string; project_id: string; user_id: string
  category: SavedCategory; content: Record<string, unknown>
  score: number | null; is_favorite: boolean; created_at: string
}

export interface ChatSession {
  id: string; user_id: string; page_context: string
  project_id: string | null
  messages: ChatMessage[]; updated_at: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'; content: string; timestamp: string
}

export interface AnalyzerSession {
  id: string; project_id: string | null; user_id: string
  type: AnalyzerType; input_data: Record<string, unknown>
  result_data: Record<string, unknown>; created_at: string
}

export interface YtChannelCache {
  id: string; fetched_at: string; channel_data: YtChannelData
  videos: YtVideo[]; shorts: YtVideo[]
}

export interface YtVideo {
  id: string; title: string; thumbnailUrl: string
  publishedAt: string; viewCount: number; likeCount: number
  commentCount: number; durationSeconds: number
}

export interface YtChannelData {
  subscriberCount: number; viewCount: number; videoCount: number
}

export interface TrafficSourceData {
  source: string; sourceLabel: string
  views: number; watchTimeMinutes: number
  avgViewDurationSeconds: number; impressions: number
  ctr: number; shareOfTotalViews: number
}

export interface OrganicMetrics {
  organicSources: string[]
  avgViewDurationSeconds_organic: number
  avgViewDurationSeconds_with_ads: number
  differencePct: number; organicViewShare: number
}

export interface VideoAnalyticsData {
  period: AnalyticsPeriod
  metrics: {
    views: number; watchTimeMinutes: number
    avgViewDurationSeconds: number; avgViewPercentage: number
    impressions: number; ctr: number
    likes: number; comments: number; likeRatio: number
  }
  trafficSources: TrafficSourceData[]
  organicMetrics: OrganicMetrics
  retentionData?: { second: number; retention_pct: number }[]
}

export interface YtVideoAnalyticsCache {
  id: string; video_id: string; period: AnalyticsPeriod
  cached_at: string; metrics: VideoAnalyticsData['metrics']
  traffic_sources: TrafficSourceData[]
  organic_metrics: OrganicMetrics
  retention_data?: { second: number; retention_pct: number }[]
}

export interface YtOAuthToken {
  id: string; user_id: string; access_token: string
  refresh_token: string; expires_at: string
  scope: string; updated_at: string
}

export interface OutlierScore {
  multiplier: number; label: string
  tier: 'under'|'average'|'good'|'outlier'|'viral'
  color: string
}
