import dns from "dns";

console.log("Node version:", process.version);
console.log("DNS Servers:", dns.getServers());
console.log(dns.getServers());

dns.resolveSrv(
  "_mongodb._tcp.cognifyux-db-cluster.mlgn6eh.mongodb.net",
  console.log
);