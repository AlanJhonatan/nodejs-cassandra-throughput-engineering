# Node.js Cassandra Throughput Engineering

A hands-on repository exploring Apache Cassandra fundamentals, programmatic access with Node.js/TypeScript (`cassandra-driver`), and observability for throughput engineering.

## Repository Structure

| Module | Description |
| --- | --- |
| [`00-manual-operations/`](./00-manual-operations) | Single-instance Cassandra via Docker Compose and programmatic CQL operations using `cassandra-driver` (`client.ts`, `queries.ts`, `index.ts`). |
| [`01-single-instance-monitoring/`](./01-single-instance-monitoring) | Single-instance Cassandra with an observability layer using **Prometheus**, **Grafana**, and the **JMX Exporter** Java agent. |
| [`02-cassandra-driver-mapper/`](./02-cassandra-driver-mapper) | *(Upcoming)* DataStax `cassandra-driver` Mapper examples. |

## Prerequisites

- [Node.js](https://nodejs.org/) (with `npm`)
- [Docker](https://www.docker.com/) & Docker Compose

Install dependencies at the repository root:

```bash
npm install
```

## Modules

### `00-manual-operations`

Runs a single-node Cassandra instance (`9042`) and demonstrates programmatic connection, schema/query execution, and client usage with `cassandra-driver` in TypeScript.

```bash
cd 00-manual-operations
docker compose up -d
```

Run the TypeScript entrypoint with `tsx`:

```bash
npx tsx 00-manual-operations/index.ts
```

### `01-single-instance-monitoring`

Adds an observability stack on top of a single-node Cassandra instance:
- **JMX Exporter** (`jmx_prometheus_javaagent-1.7.0.jar`) attached via `JVM_EXTRA_OPTS`, exposing metrics on port `7070`
- **Prometheus** scraping Cassandra metrics on port `9090`
- **Grafana** for dashboards and visualization on port `3000` (`admin` / `admin`)

See [01-single-instance-monitoring/setup.md](./01-single-instance-monitoring/setup.md) for full setup instructions, including downloading the JMX Exporter agent and running load tests with `cassandra-stress`.
