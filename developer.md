# Developer guide

## Local development

Use Node.js 22+ for JavaScript repositories. Clone the component from the [ecosystem directory](https://github.com/manchesystems) and run `npm test`. No npm dependency installation is needed for these baselines. Package manifests are private and not published to a package registry.

For Core:

```sh
git clone https://github.com/manchesystems/core.git
cd core
npm test
node examples/basic.mjs
```

Graph, Signal, Lab, SDK and Indexer also include `examples/basic.mjs`.

## SDK

Use `createRpcClient({url,fetcher,timeoutMs})` with a caller-supplied RPC URL; `request(method,params)` permits a limited set of read-only JSON-RPC methods. Type declarations are included. The SDK envelope validator checks snapshot metadata but not individual edge types; pass snapshots to Core for full validation. Provider interoperability has not been verified.

## CLI

```sh
git clone https://github.com/manchesystems/cli.git
cd cli
node src/index.mjs inspect examples/snapshot.json
node src/index.mjs impact examples/snapshot.json 0xbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb 2
node src/index.mjs diff examples/snapshot.json examples/snapshot.json
```

Redirect stdout to export JSON reports. The CLI uses a vendored Core revision and never contacts a chain.

## MCP

Clone [mcp](https://github.com/manchesystems/mcp) and configure an MCP client to launch Node with the absolute path to `src/index.mjs`. Supported tools: inspect_snapshot, reverse_impact, diff_snapshots. The implementation uses newline-delimited JSON-RPC stdio, a limited 2025-03-26 protocol implementation and local caller-supplied data. No client interoperability certification.

## Contracts

Install Foundry and run `forge build` and `forge test -vv` inside the contracts repository. Do not deploy without independent review and authorization. No deployed registry is claimed.

## Website

Serve index.html and workspace.html together. Run `python -m http.server 8080` from web. The original website and illustrations remain in place; workspace analyses are illustrative and read-only RPC access is not independently verified.
