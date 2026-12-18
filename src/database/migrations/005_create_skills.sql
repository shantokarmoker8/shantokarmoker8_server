CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,

    proficiency VARCHAR(20) NOT NULL DEFAULT 'intermediate'
        CHECK (
            proficiency IN (
                'beginner',
                'intermediate',
                'advanced'
            )
        ),

    is_featured BOOLEAN NOT NULL DEFAULT FALSE,

    sort_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_skills_category
ON skills(category);

CREATE INDEX IF NOT EXISTS idx_skills_sort_order
ON skills(sort_order);