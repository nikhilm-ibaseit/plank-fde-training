export const schema = [
  `create table if not exists requests (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    details text not null,
    team text not null,
    priority text not null,
    status text not null default 'new',
    created_at timestamptz not null default now()
  )`,
  `create index if not exists requests_created_at_idx on requests(created_at desc)`,
  `create index if not exists requests_team_idx on requests(team)`,
  `create index if not exists requests_status_idx on requests(status)`,
];
