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

// A spread copies properties only, so the object literal still declares no call signature.
async function awaitSpreadOptions(base: SubscriptionOptions): Promise<void> {
    await topic.createSubscription("name", { ...base, ackDeadlineSeconds: 10 });
}

type PubSubMetadata = { ackDeadlineSeconds?: number };
type PubSubOptions = PubSubMetadata & { flowControl?: { maxMessages?: number } };
interface PubSubResourceCallback<Resource, Response> {
    (error: Error | null, resource?: Resource | null, response?: Response | null): void;
}
type PubSubSubscriptionCallback = PubSubResourceCallback<string, object>;
type PubSubCreateSubscriptionCallback = PubSubSubscriptionCallback;

declare class PubSubTopic {
    createSubscription(name: string, callback: PubSubCreateSubscriptionCallback): void;
    createSubscription(name: string, options?: PubSubOptions): Promise<[string, object]>;
    createSubscription(name: string, options: PubSubOptions, callback: PubSubCreateSubscriptionCallback): void;
}

declare const pubSubTopic: PubSubTopic;

// A class with overloads, an intersection options alias and a callback reached through aliases.
async function awaitClassOverloadWithIntersectionOptions(): Promise<void> {
    await pubSubTopic.createSubscription("name", { ackDeadlineSeconds: 10 });
    const options: PubSubOptions = { flowControl: { maxMessages: 1 } };
    await pubSubTopic.createSubscription("name", options);
}
