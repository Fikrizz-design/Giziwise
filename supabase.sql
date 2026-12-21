create table meals(id bigint generated always as identity primary key,device_id text not null,kalori int,skor int,ringkasan text,created_at timestamptz default now());
create index on meals(device_id);
