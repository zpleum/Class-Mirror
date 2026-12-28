create table rooms(id text primary key, name text not null, phase text not null default 'join');
create table students(id serial primary key, room_id text not null references rooms on delete cascade, seat int not null, name text not null, pin text, device text, fails int not null default 0, done int[] not null default '{}', public boolean not null default false, unique(room_id, device));
create table votes(id uuid primary key default gen_random_uuid(), room_id text not null references rooms on delete cascade, target int not null references students on delete cascade, level int not null, tags text[] not null, note text not null, hidden boolean not null default false);
create table rate_limits(bucket text primary key, window_started_at timestamptz not null default now(), attempts int not null default 0, blocked_until timestamptz, updated_at timestamptz not null default now());
create index rate_limits_updated_at_idx on rate_limits(updated_at);
