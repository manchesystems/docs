# Data contracts

## Dependency snapshot

```json
{"chainId":1,"blockNumber":10,"blockHash":"0x1111111111111111111111111111111111111111111111111111111111111111","edges":[{"from":"0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","to":"0xbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb","kind":"call","confidence":"observed","evidence":["fixture:1"]}]}
```

This is synthetic data, not Robinhood Chain data. Core validates positive safe integer chain ID, nonnegative block number, 32-byte hash, 20-byte addresses, kinds `call`, `delegatecall`, `proxy`, `reference`, and confidence `observed` or `inferred`. Observed edges require at least one nonempty evidence reference. Evidence references are opaque strings; their authenticity is not verified. Duplicate edges merge evidence; confidence participates in edge identity.

## Impact result

Contains chain ID, block number/hash, target, inclusion of inferred edges, affected addresses with shortest depth, and truncation flag. Do not treat missing edges as proof that no dependency exists.

## Structural state

Signal input: chainId, address, blockNumber, blockHash, bytecode (even-length 0x hex), implementation (address or null). Null means caller supplied no implementation; it is not evidence that a contract is not a proxy.

## Compatibility scenario

A scenario contains cases with unique id and invariant: same-outcome, same-return or must-succeed. Results contain id, ok (boolean) and data (0x hex). Missing matched results are unknown. Lab does not verify source block coordinates or execute transactions.

## Indexer history

Each block contains number, hash, parentHash and receipts array. Maintain separate histories per chain. Append to a known parent; a competing child rolls back the known suffix. Unknown parents require resync. Caller owns persistence and finality policy.

## Registry record

Publisher address, source chain ID, source block number, source block hash, report hash. ID is the keccak256 of Solidity ABI-encoded fields including publisher. No universal report canonicalization has been finalized.
