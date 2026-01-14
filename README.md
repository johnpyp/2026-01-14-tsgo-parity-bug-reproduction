# tsgo TS4023 "cannot be named" bug

## Reproduce

```bash
bun install
bun run tsc    # passes
bun run tsgo   # fails
```

## tsc vs tsgo

| Compiler | Result | Declaration emit |
|----------|--------|------------------|
| tsc | passes | Preserves `Parameters<typeof doSomething>[1]` |
| tsgo | fails | Expands to `Options`, can't resolve (not exported) |

## Error

```
index.ts(5,14): error TS4023: Exported variable 'wrapper' has or is using name 'Options' from external module "./lib" but cannot be named.
```

## Root cause

`tsgo` expands `Parameters<typeof fn>[1]` during declaration emit. When the underlying type (`Options`) isn't exported from its module, tsgo fails. `tsc` preserves the utility type expression instead.

## Output parity issue

In addition to the error itself, tsgo seems to inline the `Parameters` call in the output dts, whereas tsc preserves the import:

```diff
--- dist-tsgo/index.d.ts  2026-01-14 14:02:14.296499505 -0500
+++ dist-tsc/index.d.ts   2026-01-14 14:01:47.791711360 -0500
@@ -1,1 +1,2 @@
-export declare const wrapper: (input: string, options?: Options) => string;
+import { doSomething } from "./lib";
+export declare const wrapper: (input: string, options?: Parameters<typeof doSomething>[1]) => string;
```
