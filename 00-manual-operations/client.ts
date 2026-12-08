import cassandra, { types } from 'cassandra-driver';


export class CassandraClient {
    private client: cassandra.Client;
    
    constructor() {
        this.client = new cassandra.Client({
            contactPoints: ['localhost:9042'],
            localDataCenter: 'datacenter1',
            keyspace: 'sample_keyspace',
        })
    }

    async query(query: string, args: string[] = []): Promise<types.ResultSet> {
        console.log('query', query, args)
        
        return await this.client.execute(query, args)
    }

    disconnect() {
        this.client.shutdown();
    }
}