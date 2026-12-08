/* should generate diagnostics */

interface SubscriptionOptions { ackDeadlineSeconds?: number; }

interface ResourceCallback<Resource> {
    (error: Error | null, resource?: Resource | null): void;
}

interface Topic {
    createSubscription(name: string, callback: ResourceCallback<string>): void;
    createSubscription(name: string, options?: SubscriptionOptions): Promise<string>;
}

declare const topic: Topic;

// A function argument still selects the callback overload, which doesn't return a Promise.
async function awaitCallbackOverload(): Promise<void> {
    await topic.createSubscription("name", () => {});
}
