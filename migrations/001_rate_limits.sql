create table if not exists rate_limits (
  bucket text primary key,
  window_started_at timestamptz not null default now(),
  attempts int not null default 0,
  blocked_until timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists rate_limits_updated_at_idx on rate_limits(updated_at);
