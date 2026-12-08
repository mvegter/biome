---
"@biomejs/biome": patch
---

Fixed [`useAwaitThenable`](https://biomejs.dev/linter/rules/use-await-thenable/) reporting `await` on an overloaded call that passes an options object where the first overload expects a callback, such as `topic.createSubscription(name, options)` from `@google-cloud/pubsub`.
