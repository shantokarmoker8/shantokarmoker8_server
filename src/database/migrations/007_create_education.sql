CREATE TABLE IF NOT EXISTS education (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    institution VARCHAR(200) NOT NULL,
    degree VARCHAR(150) NOT NULL,
    field_of_study VARCHAR(150) NOT NULL,

    location VARCHAR(150),

    start_date DATE NOT NULL,
    end_date DATE,

    is_current BOOLEAN NOT NULL DEFAULT FALSE,

    grade VARCHAR(50),

    description TEXT,

    sort_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT valid_education_dates
        CHECK (
            end_date IS NULL OR end_date >= start_date
        ),

    CONSTRAINT valid_current_education
        CHECK (
            is_current = FALSE OR end_date IS NULL
        )
);

CREATE INDEX IF NOT EXISTS idx_education_sort_order
ON education(sort_order);

CREATE INDEX IF NOT EXISTS idx_education_start_date
ON education(start_date DESC);