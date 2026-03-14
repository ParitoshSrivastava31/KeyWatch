export type PlanType = 'free' | 'enthusiast' | 'collector'
export type GbStatus = 'ic' | 'gb' | 'shipping' | 'delivered' | 'closed'
export type ItemCondition = 'mint' | 'excellent' | 'good' | 'fair'
export type RestockStatus = 'in_stock' | 'out_of_stock' | 'unknown'
export type NotificationType = 'alert_hit' | 'restock' | 'gb_update'

export interface Profile {
  id: string
  user_id: string
  plan: PlanType
  created_at: string
  updated_at: string
}

export interface TrackedGb {
  id: string
  user_id: string
  name: string
  vendor: string | null
  url: string | null
  status: GbStatus
  expected_ship_date: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface AlertKeyword {
  id: string
  user_id: string
  keyword: string
  sources: string[]
  is_active: boolean
  created_at: string
}

export interface AlertHit {
  id: string
  keyword_id: string
  user_id: string
  title: string
  url: string
  price_text: string | null
  source: string | null
  raw_snippet: string | null
  seen_at: string
  notified_at: string | null
}

export interface CollectionItem {
  id: string
  user_id: string
  name: string
  vendor: string | null
  purchase_price: number | null
  current_market_value: number | null
  condition: ItemCondition
  notes: string | null
  image_url: string | null
  created_at: string
}

export interface RestockWatch {
  id: string
  user_id: string
  product_name: string
  product_url: string | null
  vendor: string | null
  is_active: boolean
  last_checked_at: string | null
  last_status: RestockStatus
}

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  body: string | null
  link: string | null
  read: boolean
  created_at: string
}

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Profile, 'id' | 'user_id'>>
      }
      tracked_gbs: {
        Row: TrackedGb
        Insert: Omit<TrackedGb, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<TrackedGb, 'id' | 'user_id'>>
      }
      alert_keywords: {
        Row: AlertKeyword
        Insert: Omit<AlertKeyword, 'id' | 'created_at'>
        Update: Partial<Omit<AlertKeyword, 'id' | 'user_id'>>
      }
      alert_hits: {
        Row: AlertHit
        Insert: Omit<AlertHit, 'id' | 'seen_at'>
        Update: Partial<Omit<AlertHit, 'id' | 'keyword_id' | 'user_id'>>
      }
      collection_items: {
        Row: CollectionItem
        Insert: Omit<CollectionItem, 'id' | 'created_at'>
        Update: Partial<Omit<CollectionItem, 'id' | 'user_id'>>
      }
      restock_watches: {
        Row: RestockWatch
        Insert: Omit<RestockWatch, 'id'>
        Update: Partial<Omit<RestockWatch, 'id' | 'user_id'>>
      }
      notifications: {
        Row: Notification
        Insert: Omit<Notification, 'id' | 'created_at'>
        Update: Partial<Omit<Notification, 'id' | 'user_id'>>
      }
    }
  }
}
