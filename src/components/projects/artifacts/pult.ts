export const pult = {
  caption: 'What a tap sends',
  summary: 'Pult sends a key press over the local network. The TV decides what to do with it.',
  explanation: 'Pult adds a one-byte length prefix to a six-byte protobuf message. Only the Android key code changes between taps.',
  keys: { Up: 19, Down: 20, Left: 21, Right: 22, OK: 23 },
};

export type RemoteKey = keyof typeof pult.keys;

// VarintFramer + RemoteMessageCodec.encode(.key(key, .tap)) in PultCore.
// These five Android key codes each fit in one protobuf varint byte.
export function tapFrame(key: RemoteKey) {
  return ['06', '52', '04', '08', pult.keys[key].toString(16), '10', '03'];
}
