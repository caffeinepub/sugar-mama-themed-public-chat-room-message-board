import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    id: bigint;
    content: string;
    sender: Principal;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    clearMessages(withMagicWord: string): Promise<void>;
    getLatestMessages(limit: bigint): Promise<Array<Message>>;
    sendMessage(content: string): Promise<void>;
}
