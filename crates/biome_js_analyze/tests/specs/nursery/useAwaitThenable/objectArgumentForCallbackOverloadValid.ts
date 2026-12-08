/* should not generate diagnostics */

interface SubscriptionOptions { ackDeadlineSeconds?: number; }
type SubscriptionCallback = (error: Error | null) => void;

interface Topic {
    createSubscription(name: string, callback: SubscriptionCallback): void;
    createSubscription(name: string, options?: SubscriptionOptions): Promise<string>;
    createSubscription(name: string, options: SubscriptionOptions, callback: SubscriptionCallback): void;
}

declare const topic: Topic;

// The object literal can't be the callback, so the call selects the overload that returns a Promise.
async function awaitOptionsOverload(): Promise<void> {
    await topic.createSubscription("name", { ackDeadlineSeconds: 10 });
}

interface ResourceCallback<Resource> {
    (error: Error | null, resource?: Resource | null): void;
}

interface CallableTopic {
    createSubscription(name: string, callback: ResourceCallback<string>): void;
    createSubscription(name: string, options?: SubscriptionOptions): Promise<string>;
}

declare const callableTopic: CallableTopic;

// The callback is an interface with a call signature, which the object literal doesn't declare.
async function awaitOptionsOverloadWithCallableInterface(): Promise<void> {
    await callableTopic.createSubscription("name", { ackDeadlineSeconds: 10 });
}

// A variable typed by an options interface declares no call signature either.
async function awaitOptionsVariable(): Promise<void> {
    const options: SubscriptionOptions = { ackDeadlineSeconds: 10 };
    await topic.createSubscription("name", options);
    await topic.createSubscription("name", {} as SubscriptionOptions);
}

interface BaseCallback {
    (error: Error | null): void;
}

interface DerivedCallback extends BaseCallback {}

interface InheritingTopic {
    createSubscription(name: string, callback: DerivedCallback): void;
    createSubscription(name: string, options?: SubscriptionOptions): Promise<string>;
}

declare const inheritingTopic: InheritingTopic;

// The callback interface inherits its call signature.
async function awaitOptionsOverloadWithInheritedCallSignature(): Promise<void> {
    await inheritingTopic.createSubscription("name", { ackDeadlineSeconds: 10 });
}
