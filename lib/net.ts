// Browser-to-browser connections. PeerJS's free public server only introduces the two sides.
import type { PeerOptions } from "peerjs";

// Set NEXT_PUBLIC_PEER_PORT to test against a PeerServer on your own machine.
const port = process.env.NEXT_PUBLIC_PEER_PORT;
export const peerOptions: PeerOptions = port ? { host: "localhost", port: Number(port), path: "/", secure: false } : {};
export const roomId = (code: string) => `bollywood-paglus-${code}`;

export type ToHost =
  | { type: "hello"; name: string; id: string }
  | { type: "ping" } // sent every few seconds so the host knows the phone is still there
  | { type: "buzz"; i: number }
  | { type: "answer"; i: number; choice: string };
export type ToPlayer = { type: "view"; view: import("./game").View } | { type: "taken" };
