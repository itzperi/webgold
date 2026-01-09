-- ============================================================================
-- Add routes and leads tables for website functionality
-- ============================================================================

-- ----------------------------------------------------------------------------
-- routes table
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS routes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    area_coverage TEXT,
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    -- Constraints
    CONSTRAINT routes_name_length CHECK (char_length(name) >= 2 AND char_length(name) <= 200)
);

-- Indexes for routes
CREATE INDEX IF NOT EXISTS idx_routes_active ON routes(active) WHERE active = true;
CREATE INDEX IF NOT EXISTS idx_routes_name ON routes(name);

-- Apply updated_at trigger
CREATE TRIGGER update_routes_updated_at
    BEFORE UPDATE ON routes
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ----------------------------------------------------------------------------
-- leads table (for public website form submissions)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    message TEXT,
    source TEXT, -- e.g., 'website_contact_form', 'phone_inquiry', etc.
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    -- Constraints
    CONSTRAINT leads_name_length CHECK (char_length(name) >= 2 AND char_length(name) <= 200),
    CONSTRAINT leads_phone_format CHECK (phone ~ '^\+?[1-9]\d{1,14}$')
);

-- Indexes for leads
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) for routes and leads
-- ============================================================================

-- Enable RLS
ALTER TABLE routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- RLS Policies: routes
-- ----------------------------------------------------------------------------
-- Office staff can read all routes
CREATE POLICY "Office staff can read routes"
    ON routes FOR SELECT
    TO authenticated
    USING (
        is_staff() AND (
            is_admin() OR
            EXISTS (
                SELECT 1
                FROM staff_metadata sm
                JOIN profiles p ON p.id = sm.profile_id
                WHERE p.user_id = auth.uid()
                AND sm.staff_type = 'office'
            )
        )
    );

-- Office staff can manage routes
CREATE POLICY "Office staff can manage routes"
    ON routes FOR ALL
    TO authenticated
    USING (
        is_staff() AND (
            is_admin() OR
            EXISTS (
                SELECT 1
                FROM staff_metadata sm
                JOIN profiles p ON p.id = sm.profile_id
                WHERE p.user_id = auth.uid()
                AND sm.staff_type = 'office'
            )
        )
    )
    WITH CHECK (
        is_staff() AND (
            is_admin() OR
            EXISTS (
                SELECT 1
                FROM staff_metadata sm
                JOIN profiles p ON p.id = sm.profile_id
                WHERE p.user_id = auth.uid()
                AND sm.staff_type = 'office'
            )
        )
    );

-- Admin can manage all routes
CREATE POLICY "Admin can manage routes"
    ON routes FOR ALL
    TO authenticated
    USING (is_admin())
    WITH CHECK (is_admin());

-- ----------------------------------------------------------------------------
-- RLS Policies: leads
-- ----------------------------------------------------------------------------
-- Allow unauthenticated INSERT for public website form submissions
CREATE POLICY "Public can insert leads"
    ON leads FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Office staff and admin can read leads
CREATE POLICY "Staff can read leads"
    ON leads FOR SELECT
    TO authenticated
    USING (is_staff());

-- Admin can manage all leads
CREATE POLICY "Admin can manage leads"
    ON leads FOR ALL
    TO authenticated
    USING (is_admin())
    WITH CHECK (is_admin());

-- ============================================================================
-- END OF MIGRATION
-- ============================================================================

