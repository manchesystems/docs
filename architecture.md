# Manche Dependency Protocol — Architecture

MDP is a proposed architecture for reasoning about dependencies between smart contracts. The current repository ecosystem contains local reference implementations; no production chain ingestion, monitoring service, EVM simulation or deployed registry is established.

## Data and trust flow

```mermaid
flowchart LR
    P[Caller configured provider] -. planned integration .-> I[Indexer]
    I -. observed block data .-> G[Graph discovery]
    G -. normalize dependency evidence .-> C[Core snapshot]
    C --> S[Structural comparison]
    C --> A[Reverse impact traversal]
    S -. planned execution inputs .-> L[Lab invariants]
    A -. planned execution inputs .-> L
    L -. future authorized publication .-> R[Evidence registry]
    C --> D[CLI and MCP local tools]
    SDK[Read only SDK] -. provider calls .-> P
```

Solid arrows describe implemented local data relationships or vendored Core functions; dotted arrows describe proposed integration, not connected production services. Graph and Signal currently expose independent local helpers, not a wired service.

## Dependency discovery

A contract address alone cannot establish all dependencies. Discovery should combine observed call traces, bytecode references, proxy slots, logs and ABI information. Separate observed edges from inferred references and record evidence for each observation. The Graph baseline accepts edges supplied by a caller; extraction from live traces is not implemented.

## Temporal snapshots and structural diff

Core normalizes addresses, orders and deduplicates edges, and compares snapshots on the same chain. Each snapshot is pinned to block number and block hash. The baseline detects added, removed and changed evidence; Signal separately compares bytecode and explicit proxy implementation values. Chain ancestry and finality are not independently checked.

## Impact propagation

An edge from A to B means A depends on B. Reverse traversal from B finds potential affected callers. The Core traversal is breadth-first, cycle safe, defaults to observed edges, and limits depth to 32. Truncated results are explicitly marked. Reachability is not proof of exploitability or compatibility.

## Compatibility verification

Lab accepts baseline and target execution results and checks explicit invariants. Missing results are unknown. A failure takes precedence over unknown in the overall result. Actual execution, state forking and replay are planned; do not interpret these comparisons as an EVM test runner.

## Evidence registry

The experimental Solidity registry commits report hashes, publisher identity and source block coordinates. Publication requires owner authorization. Commitments establish integrity of the supplied hash and metadata, not correctness of the analysis. Initial compilation and tests passed in GitHub Actions. Independent audit and deployment are separate milestones.

## Provider integration requirements

Verify chain ID, archive range, block hash pinning, tracing support, limits and reorg behavior before production integration. Do not silently substitute data from another chain. Record provider capabilities and missing coverage. Never request private keys for read-only operations.
