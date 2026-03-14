import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '@/components/ui'
import { ShoppingCart, Bell, Package, Plus } from 'lucide-react'
import Link from 'next/link'

interface GbStatusData {
  status: string
}

interface AlertKeywordData {
  id: string
}

interface NotificationData {
  id: string
}

interface CollectionItemData {
  current_market_value: number | null
}

interface AlertHitData {
  id: string
  title: string
  url: string
  source: string | null
  seen_at: string
}

interface GbUpdateData {
  id: string
  name: string
  status: string
  updated_at: string
}

async function getStats(userId: string) {
  const supabase = await createClient()

  const [trackedGbsResult, alertKeywordsResult, notificationsResult, collectionResult] = await Promise.all([
    supabase
      .from('tracked_gbs')
      .select('status')
      .eq('user_id', userId),
    supabase
      .from('alert_keywords')
      .select('id')
      .eq('user_id', userId)
      .eq('is_active', true),
    supabase
      .from('notifications')
      .select('id')
      .eq('user_id', userId)
      .eq('read', false),
    supabase
      .from('collection_items')
      .select('current_market_value')
      .eq('user_id', userId),
  ])

  const trackedGbs = trackedGbsResult.data as GbStatusData[] | null
  const alertKeywords = alertKeywordsResult.data as AlertKeywordData[] | null
  const notifications = notificationsResult.data as NotificationData[] | null
  const collection = collectionResult.data as CollectionItemData[] | null

  const gbCounts = {
    ic: 0,
    gb: 0,
    shipping: 0,
    delivered: 0,
    closed: 0,
  }
  
  if (trackedGbs) {
    trackedGbs.forEach((gb) => {
      if (gb.status in gbCounts) {
        gbCounts[gb.status as keyof typeof gbCounts]++
      }
    })
  }

  const totalValue = collection?.reduce((sum, item) => sum + (item.current_market_value || 0), 0) || 0

  return {
    trackedGbs: trackedGbs?.length || 0,
    gbCounts,
    activeKeywords: alertKeywords?.length || 0,
    unreadNotifications: notifications?.length || 0,
    collectionCount: collection?.length || 0,
    collectionValue: totalValue,
  }
}

async function getRecentActivity(userId: string) {
  const supabase = await createClient()

  const [alertHitsResult, gbUpdatesResult] = await Promise.all([
    supabase
      .from('alert_hits')
      .select('id, title, url, source, seen_at')
      .eq('user_id', userId)
      .order('seen_at', { ascending: false })
      .limit(5),
    supabase
      .from('tracked_gbs')
      .select('id, name, status, updated_at')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(5),
  ])

  const alertHits = alertHitsResult.data as AlertHitData[] | null
  const gbUpdates = gbUpdatesResult.data as GbUpdateData[] | null

  const activity = [
    ...(alertHits?.map((h) => ({
      id: h.id,
      type: 'alert_hit' as const,
      title: h.title,
      url: h.url,
      source: h.source,
      date: h.seen_at,
    })) || []),
    ...(gbUpdates?.map((g) => ({
      id: g.id,
      type: 'gb_update' as const,
      title: g.name,
      status: g.status,
      date: g.updated_at,
    })) || []),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5)

  return activity
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const stats = await getStats(user.id)
  const recentActivity = await getRecentActivity(user.id)

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-100">Dashboard</h1>
        <p className="text-zinc-500 text-sm mt-1">Overview of your group buys, alerts, and collection</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Tracked GBs */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-500 text-sm">Tracked GBs</p>
                <p className="text-2xl font-semibold text-zinc-100 mt-1">{stats.trackedGbs}</p>
              </div>
              <div className="p-3 bg-zinc-800 rounded-lg">
                <ShoppingCart className="w-5 h-5 text-indigo-500" />
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              {Object.entries(stats.gbCounts).filter(([, v]) => v > 0).slice(0, 3).map(([status, count]) => (
                <Badge key={status} variant={status as 'ic' | 'gb' | 'shipping' | 'delivered' | 'closed'} className="text-xs">
                  {status.toUpperCase()}: {count}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Alerts */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-500 text-sm">Active Alerts</p>
                <p className="text-2xl font-semibold text-zinc-100 mt-1">{stats.activeKeywords}</p>
              </div>
              <div className="p-3 bg-zinc-800 rounded-lg">
                <Bell className="w-5 h-5 text-indigo-500" />
              </div>
            </div>
            <p className="text-xs text-zinc-500 mt-3">keywords being monitored</p>
          </CardContent>
        </Card>

        {/* Collection */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-500 text-sm">Collection</p>
                <p className="text-2xl font-semibold text-zinc-100 mt-1">{stats.collectionCount}</p>
              </div>
              <div className="p-3 bg-zinc-800 rounded-lg">
                <Package className="w-5 h-5 text-indigo-500" />
              </div>
            </div>
            <p className="text-xs text-zinc-500 mt-3">
              ~${stats.collectionValue.toLocaleString()} estimated value
            </p>
          </CardContent>
        </Card>

        {/* Unread Notifications */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-500 text-sm">Unread</p>
                <p className="text-2xl font-semibold text-zinc-100 mt-1">{stats.unreadNotifications}</p>
              </div>
              <div className="p-3 bg-zinc-800 rounded-lg">
                <Bell className="w-5 h-5 text-indigo-500" />
              </div>
            </div>
            <p className="text-xs text-zinc-500 mt-3">notifications</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Link href="/dashboard/tracker">
          <Button variant="secondary" className="gap-2">
            <Plus className="w-4 h-4" />
            Add GB
          </Button>
        </Link>
        <Link href="/dashboard/alerts">
          <Button variant="secondary" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Alert
          </Button>
        </Link>
        <Link href="/dashboard/collection">
          <Button variant="secondary" className="gap-2">
            <Plus className="w-4 h-4" />
            Add to Collection
          </Button>
        </Link>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length === 0 ? (
            <p className="text-zinc-500 text-sm">No recent activity</p>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-zinc-800/50 transition-colors">
                  {item.type === 'alert_hit' ? (
                    <>
                      <Bell className="w-4 h-4 text-indigo-500 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-100 hover:text-indigo-400 truncate block">
                          {item.title}
                        </a>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {item.source} • {new Date(item.date).toLocaleDateString()}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4 mt-0.5 text-green-500" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-zinc-100 truncate">{item.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <Badge variant={item.status as 'ic' | 'gb' | 'shipping' | 'delivered' | 'closed'} className="text-xs">
                            {item.status?.toUpperCase()}
                          </Badge>
                          <span className="text-xs text-zinc-500">
                            {new Date(item.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
