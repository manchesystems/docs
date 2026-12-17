![Manche Documentation](assets/banner.svg)

# Manche Systems Documentation

Technical reference for the proposed Manche Dependency Protocol. Understand What Connects.

## Start here

- [Architecture and engineering thesis](architecture.md)
- [Data contracts and schemas](schemas.md)
- [Developer guide and tool references](developer.md)
- [Security and provider limitations](security.md)
- [Engineering roadmap](roadmap.md)

## Repository directory

| Repository | Responsibility | Status |
|---|---|---|
| [core](https://github.com/manchesystems/core) | Dependency normalization, diffs, bounded reverse impact | Local baseline |
| [graph](https://github.com/manchesystems/graph) | Directed graph, reverse queries and cycle detection | Local baseline |
| [signal](https://github.com/manchesystems/signal) | Block-pinned bytecode and implementation comparison | Local baseline |
| [lab](https://github.com/manchesystems/lab) | Compatibility invariants over supplied execution results | Local baseline |
| [contracts](https://github.com/manchesystems/contracts) | Authorized Solidity evidence commitments | Uncompiled / not deployed |
| [sdk](https://github.com/manchesystems/sdk) | Read-only RPC client and snapshot envelope | Experimental |
| [cli](https://github.com/manchesystems/cli) | Local JSON snapshot commands and report export | Local baseline |
| [mcp](https://github.com/manchesystems/mcp) | Read-only stdio tools, protocol subset 2025-03-26 | Experimental |
| [indexer](https://github.com/manchesystems/indexer) | Canonical history, checkpoints, retry and known-parent rollback | Local baseline |
| [web](https://github.com/manchesystems/web) | Landing page and illustrative interactive workspace | Preview |
| [docs](https://github.com/manchesystems/docs) | Protocol specification and developer guides | Documentation |

The current ecosystem is an experimental local baseline and website preview. No production chain connectivity or deployed registry is established.

[Website](https://manchesystems.pro) · [X](https://x.com/MancheSystemsHQ) · [GitHub](https://github.com/manchesystems)
