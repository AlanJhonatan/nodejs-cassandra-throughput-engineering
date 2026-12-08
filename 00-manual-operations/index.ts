import { CassandraClient } from "./client.js";
// import { createKeyspace, createTable, deleteKeyspace, tableInsert, tableSelectAll } from "./queries.js";

const client = new CassandraClient()

// const create = await client.query(createKeyspace)
// console.log('create:', create)

// const newTable = await client.query(createTable);
// console.log('new table:', newTable)

// const selectBefore = await client.query(tableSelectAll);
// console.log('select BEFORE:', selectBefore)

// const [Q, args] = tableInsert('alan', 'alan@example.com');
// const insertOneQ = await client.query(Q, args)

// console.log('inserted:', insertOneQ)

// const selectAfter = await client.query(tableSelectAll);
// console.log('select AFTER:', selectAfter)

// const drop = await client.query(deleteKeyspace)
// console.log('dropped:', drop)

client.disconnect();