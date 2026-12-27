create table public.website_fitness_registrations (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  full_name text not null check (char_length(btrim(full_name)) between 2 and 100),
  age integer not null check (age between 18 and 120),
  gender text not null check (gender in ('Woman', 'Man', 'Non-binary', 'Prefer not to say')),
  height_cm numeric(5,2) not null check (height_cm between 30 and 300),
  weight_kg numeric(5,2) not null check (weight_kg between 10 and 750),
  phone text not null check (phone ~ '^\+?[1-9][0-9]{7,14}$'),
  email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  fitness_goal text not null check (fitness_goal in ('Weight loss / Fat loss', 'Muscle building', 'Strength improvement', 'General fitness & wellness')),
  fitness_level text not null check (fitness_level in ('Beginner', 'Intermediate', 'Advanced')),
  food_preference text not null check (food_preference in ('Vegetarian', 'Non-vegetarian', 'Eggetarian', 'Vegan', 'Other')),
  notes text check (char_length(notes) <= 2000),
  consent boolean not null check (consent)
);

alter table public.website_fitness_registrations enable row level security;
revoke all on public.website_fitness_registrations from public, anon, authenticated, service_role;
grant insert on public.website_fitness_registrations to service_role;
