CREATE TABLE universal_constructions (
    id INTEGER PRIMARY KEY,
    kind TEXT NOT NULL UNIQUE,
    property_type TEXT NOT NULL DEFAULT 'category'
        CHECK (property_type = 'category'),
    FOREIGN KEY (kind, property_type)
        REFERENCES properties (id, type) ON DELETE RESTRICT
);

CREATE TABLE universal_construction_assignments (
    category_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    description TEXT NOT NULL,
    is_deduced INTEGER NOT NULL DEFAULT FALSE
        CHECK (is_deduced in (TRUE, FALSE)),
    PRIMARY KEY (category_id, kind),
    FOREIGN KEY (kind) REFERENCES universal_constructions (kind) ON DELETE RESTRICT,
    FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE CASCADE
);

CREATE INDEX idx_universal_constructions_by_category ON universal_construction_assignments (category_id);