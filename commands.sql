CREATE TABLE blogs (
    id SERIAL PRIMARY KEY,
    author TEXT,
    url TEXT NOT NULL,
    title TEXT NOT NULL,
    likes INTEGER DEFAULT 0
);

insert into blogs (author,title,url) values ('user1', 'Relational databases rule the world', 'example.com');
insert into blogs (author,title,url) values ('user2', 'Relational databases rule the world', 'example.com');

