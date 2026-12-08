# Single-Instance Monitoring Setup

This guide explains how to set up and test the Cassandra observability stack using **Prometheus**, **Grafana**, and the **Prometheus JMX Exporter** Java agent.

## 1. Download the JMX Exporter

Download `jmx_prometheus_javaagent-1.7.0.jar` into the `01-single-instance-monitoring/` directory before starting the containers:

```bash
curl -L -o jmx_prometheus_javaagent-1.7.0.jar \
  https://github.com/prometheus/jmx_exporter/releases/download/1.7.0/jmx_prometheus_javaagent-1.7.0.jar
```

## 2. Start the Stack

From `01-single-instance-monitoring/`, run:

```bash
docker compose up -d
```

This starts:
- **Cassandra** (`9042` for CQL, `7070` for JMX Exporter metrics)
- **Prometheus** (`9090`) scraping Cassandra metrics via `prometheus.yml`
- **Grafana** (`3000`, default credentials: `admin` / `admin`)

## 3. Load Testing with `cassandra-stress`

To generate load and observe metrics in Prometheus and Grafana, you can use `cassandra-stress` from the ScyllaDB team:

```bash
docker run --rm -it --network=host scylladb/cassandra-stress \
  write n=50000000 -rate threads=50 -node 127.0.0.1
```

Reference: [scylladb/cassandra-stress](https://github.com/scylladb/cassandra-stress)

### Alternative: NoSQLBench v5 (`nb5`)

[NoSQLBench](https://docs.nosqlbench.io/) (`nb5`) can also be used for benchmarking, though its setup and execution overhead can be heavier for quick local tests compared to `cassandra-stress`.
