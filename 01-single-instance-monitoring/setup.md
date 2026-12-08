download prometheus jmx_exporter here, by using:

```shell
curl -L -O jmx_prometheus_javaagent.jar https://github.com/prometheus/jmx_exporter/releases/download/1.7.0/jmx_prometheus_javaagent-1.7.0.jar > jmx_prometheus_javaagent-1.7.0.jar

```

test the monitoring using `cassandra-stress` from `Scylladb` Team:

docker run --rm -it --network=host scylladb/cassandra-stress write n=50000000 -rate threads=50 -node 127.0.0.1

You can find all infos here:
https://github.com/scylladb/cassandra-stress

We can use NoSQLBench v5 (nb5), but was to straightfoward the benchmark setup and I skipped for a while.

https://docs.nosqlbench.io/

(I hated the tool, too slow... waiting for the scylladb rust-based tool)