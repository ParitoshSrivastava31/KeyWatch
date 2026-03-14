-- KeyWatch Database Schema
-- Phase 1: Initial migration

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create enum types
CREATE TYPE plan_type AS ENUM ('free', 'enthusiast', 'collector');
CREATE TYPE gb_status AS ENUM ('ic', 'gb', 'shipping', 'delivered', 'closed');
CREATE TYPE item_condition AS ENUM ('mint', 'excellent', 'good', 'fair');
CREATE TYPE restock_status AS ENUM ('in_stock', 'out_of_stock', 'unknown');
CREATE TYPE notification_type AS ENUM ('alert_hit', 'restock', 'gb_update');

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  plan plan_type NOT NULL DEFAULT 'free',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tracked group buys table
CREATE TABLE tracked_gbs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  vendor VARCHAR(255),
  url TEXT,
  status gb_status NOT NULL DEFAULT 'ic',
  expected_ship_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Alert keywords table
CREATE TABLE alert_keywords (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  keyword VARCHAR(255) NOT NULL,
  sources TEXT[] DEFAULT ARRAY['mechmarket', 'geekhack']::TEXT[],
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Alert hits table
CREATE TABLE alert_hits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  keyword_id UUID NOT NULL REFERENCES alert_keywords(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title VARCHAR(500) NOT NULL,
  url TEXT NOT NULL,
  price_text VARCHAR(100),
  source VARCHAR(50),
  raw_snippet TEXT,
  seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  notified_at TIMESTAMPTZ
);

-- Collection items table
CREATE TABLE collection_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  vendor VARCHAR(255),
  purchase_price NUMERIC(10, 2),
  current_market_value NUMERIC(10, 2),
  condition item_condition NOT NULL DEFAULT 'good',
  notes TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Restock watches table
CREATE TABLE restock_watches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_name VARCHAR(255) NOT NULL,
  product_url TEXT,
  vendor VARCHAR(255),
  is_active BOOLEAN NOT NULL DEFAULT true,
  last_checked_at TIMESTAMPTZ,
  last_status restock_status NOT NULL DEFAULT 'unknown'
);

-- Notifications table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type notification_type NOT NULL,
  title VARCHAR(255) NOT NULL,
  body TEXT,
  link TEXT,
  read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracked_gbs ENABLE ROW LEVEL SECURITY;
ALTER TABLE alert_keywords ENABLE ROW LEVEL SECURITY;
ALTER TABLE alert_hits ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE restock_watches ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles RLS policies
CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = user_id);

-- Tracked GBs RLS policies
CREATE POLICY "Users can view their own tracked GBs" ON tracked_gbs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tracked GBs" ON tracked_gbs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tracked GBs" ON tracked_gbs
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tracked GBs" ON tracked_gbs
  FOR DELETE USING (auth.uid() = user_id);

-- Alert keywords RLS policies
CREATE POLICY "Users can view their own alert keywords" ON alert_keywords
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own alert keywords" ON alert_keywords
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own alert keywords" ON alert_keywords
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own alert keywords" ON alert_keywords
  FOR DELETE USING (auth.uid() = user_id);

-- Alert hits RLS policies
CREATE POLICY "Users can view their own alert hits" ON alert_hits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own alert hits" ON alert_hits
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own alert hits" ON alert_hits
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own alert hits" ON alert_hits
  FOR DELETE USING (auth.uid() = user_id);

-- Collection items RLS policies
CREATE POLICY "Users can view their own collection items" ON collection_items
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own collection items" ON collection_items
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own collection items" ON collection_items
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own collection items" ON collection_items
  FOR DELETE USING (auth.uid() = user_id);

-- Restock watches RLS policies
CREATE POLICY "Users can view their own restock watches" ON restock_watches
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own restock watches" ON restock_watches
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own restock watches" ON restock_watches
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own restock watches" ON restock_watches
  FOR DELETE USING (auth.uid() = user_id);

-- Notifications RLS policies
CREATE POLICY "Users can view their own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own notifications" ON notifications
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own notifications" ON notifications
  FOR DELETE USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX idx_tracked_gbs_user_id ON tracked_gbs(user_id);
CREATE INDEX idx_tracked_gbs_status ON tracked_gbs(status);
CREATE INDEX idx_alert_keywords_user_id ON alert_keywords(user_id);
CREATE INDEX idx_alert_keywords_is_active ON alert_keywords(is_active);
CREATE INDEX idx_alert_hits_keyword_id ON alert_hits(keyword_id);
CREATE INDEX idx_alert_hits_user_id ON alert_hits(user_id);
CREATE INDEX idx_collection_items_user_id ON collection_items(user_id);
CREATE INDEX idx_restock_watches_user_id ON restock_watches(user_id);
CREATE INDEX idx_restock_watches_is_active ON restock_watches(is_active);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);

-- Create function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, plan)
  VALUES (NEW.id, 'free');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
