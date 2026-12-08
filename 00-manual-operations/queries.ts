import crypto from 'node:crypto';

export const createKeyspace = `
    CREATE KEYSPACE sample_keyspace
    WITH replication = {
        'class': 'SimpleStrategy',
        'replication_factor': 1
    };
`

export const deleteKeyspace = `DROP KEYSPACE sample_keyspace;`

export const createTable = `
    CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY,
        firstname text,
        email text,
    );
`;

export const tableSelectAll = `
    select * from users;
`;

export function tableInsert(name: string, email: string): [string, string[]] {
    return [`insert into users (id, firstname, email) VALUES (?, ?, ?)`, [crypto.randomUUID(), name, email]]
}