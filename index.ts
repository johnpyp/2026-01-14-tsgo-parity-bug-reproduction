import { doSomething } from "./lib";

// Using Parameters<typeof fn>[1] to extract the options type
// Options is NOT exported from lib.ts
export const wrapper = (
  input: string,
  options?: Parameters<typeof doSomething>[1],
) => doSomething(input, options);
