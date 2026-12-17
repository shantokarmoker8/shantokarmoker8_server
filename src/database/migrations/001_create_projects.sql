
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    title VARCHAR(150) NOT NULL,

    slug VARCHAR(180) UNIQUE NOT NULL,

    short_description VARCHAR(300) NOT NULL,

    description TEXT,

    thumbnail_url TEXT,

    live_url TEXT,

    github_url TEXT,

    tech_stack TEXT[] NOT NULL DEFAULT '{}',

    is_featured BOOLEAN NOT NULL DEFAULT FALSE,

    status VARCHAR(20) NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published')),

    sort_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
