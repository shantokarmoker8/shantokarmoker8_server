CREATE TABLE IF NOT EXISTS experiences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    company VARCHAR(150) NOT NULL,
    designation VARCHAR(150) NOT NULL,

    employment_type VARCHAR(30) NOT NULL
        CHECK (
            employment_type IN (
                'full_time',
                'part_time',
                'internship',
                'contract',
                'freelance'
            )
        ),

    location VARCHAR(150),

    start_date DATE NOT NULL,
    end_date DATE,

    is_current BOOLEAN NOT NULL DEFAULT FALSE,

    description TEXT NOT NULL,

    sort_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT valid_experience_dates
        CHECK (
            end_date IS NULL OR end_date >= start_date
        ),

    CONSTRAINT valid_current_experience
        CHECK (
            is_current = FALSE OR end_date IS NULL
        )
);

CREATE INDEX IF NOT EXISTS idx_experiences_sort_order
ON experiences(sort_order);

CREATE INDEX IF NOT EXISTS idx_experiences_start_date
ON experiences(start_date DESC);