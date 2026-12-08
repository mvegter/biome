---
"@biomejs/biome": patch
---

Fixed [`useAwaitThenable`](https://biomejs.dev/linter/rules/use-await-thenable/) reporting `await` on an overloaded call when an options object sits where the first overload expects a callback, such as `topic.createSubscription(name, options)` from `@google-cloud/pubsub`. Overload selection no longer matches an object literal, or a value typed by an interface or object type whose members are all known, to a parameter whose type declares a call signature directly or through `extends`.
