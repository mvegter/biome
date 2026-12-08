/* should not generate diagnostics */

interface Callback0 {
    (error: Error | null): void;
}
interface Callback1 extends Callback0 {}
interface Callback2 extends Callback1 {}
interface Callback3 extends Callback2 {}
interface Callback4 extends Callback3 {}
interface Callback5 extends Callback4 {}
interface Callback6 extends Callback5 {}
interface Callback7 extends Callback6 {}
interface Callback8 extends Callback7 {}
interface Callback9 extends Callback8 {}
interface Callback10 extends Callback9 {}
interface Callback11 extends Callback10 {}
interface Callback12 extends Callback11 {}
interface Callback13 extends Callback12 {}
interface Callback14 extends Callback13 {}
interface Callback15 extends Callback14 {}
interface Callback16 extends Callback15 {}
interface Callback17 extends Callback16 {}
interface Callback18 extends Callback17 {}
interface Callback19 extends Callback18 {}
interface Callback20 extends Callback19 {}
interface Callback21 extends Callback20 {}
interface Callback22 extends Callback21 {}
interface Callback23 extends Callback22 {}
interface Callback24 extends Callback23 {}
interface Callback25 extends Callback24 {}
interface Callback26 extends Callback25 {}
interface Callback27 extends Callback26 {}
interface Callback28 extends Callback27 {}
interface Callback29 extends Callback28 {}
interface Callback30 extends Callback29 {}
interface Callback31 extends Callback30 {}
interface Callback32 extends Callback31 {}
interface Callback33 extends Callback32 {}
interface Callback34 extends Callback33 {}
interface Callback35 extends Callback34 {}
interface Callback36 extends Callback35 {}
interface Callback37 extends Callback36 {}
interface Callback38 extends Callback37 {}
interface Callback39 extends Callback38 {}
interface Callback40 extends Callback39 {}
interface Callback41 extends Callback40 {}
interface Callback42 extends Callback41 {}
interface Callback43 extends Callback42 {}
interface Callback44 extends Callback43 {}
interface Callback45 extends Callback44 {}
interface Callback46 extends Callback45 {}
interface Callback47 extends Callback46 {}
interface Callback48 extends Callback47 {}
interface Callback49 extends Callback48 {}
interface Callback50 extends Callback49 {}
interface Callback51 extends Callback50 {}
interface Callback52 extends Callback51 {}
interface Callback53 extends Callback52 {}
interface Callback54 extends Callback53 {}
interface Callback55 extends Callback54 {}
interface Callback56 extends Callback55 {}
interface Callback57 extends Callback56 {}
interface Callback58 extends Callback57 {}
interface Callback59 extends Callback58 {}
interface Callback60 extends Callback59 {}
interface Callback61 extends Callback60 {}
interface Callback62 extends Callback61 {}
interface Callback63 extends Callback62 {}
interface Callback64 extends Callback63 {}

interface Options { ackDeadlineSeconds?: number; }

interface Topic {
    createSubscription(name: string, callback: Callback64): void;
    createSubscription(name: string, options?: Options): Promise<string>;
}

declare const topic: Topic;

// The callback inherits its call signature through 64 interfaces.
async function awaitOptionsOverloadWithDeepInheritance(): Promise<void> {
    await topic.createSubscription("name", { ackDeadlineSeconds: 10 });
}
