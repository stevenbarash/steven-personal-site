export const pult = {
  caption: 'What a tap sends',
  summary: 'Pult sends a button press. The TV decides what happens next.',
  guide: 'What the codes mean',
  explanation: 'Each pair of digits is one byte. The numbers are in hexadecimal (hex), which counts in groups of 16. For these five buttons, only the fifth byte changes.',
  connection: 'Pult encrypts these bytes before sending them. The TV listens for commands on port 6466.',
  keys: { Up: 19, Down: 20, Left: 21, Right: 22, OK: 23 },
};

export type RemoteKey = keyof typeof pult.keys;

// VarintFramer + RemoteMessageCodec.encode(.key(key, .tap)) in PultCore.
// These five Android key codes each fit in one protobuf varint byte.
export function tapFrame(key: RemoteKey) {
  const number = pult.keys[key];
  const hex = number.toString(16);
  const fields = [
    { bytes: ['06'], label: 'Length', meaning: 'Six more bytes follow.' },
    {
      bytes: ['52', '04'], label: 'Key press',
      meaning: '52 identifies a button press (RemoteKeyInject). 04 gives its size in bytes.',
    },
    {
      bytes: ['08', hex], label: key, isButton: true,
      meaning: `08 marks the button number. For ${key}, ${hex} in hex means ${hex[0]} × 16 + ${hex[1]} = ${number}.`,
    },
    {
      bytes: ['10', '03'], label: 'Short tap',
      meaning: '10 marks the type of press. 03 means a short tap.',
    },
  ];

  return { number, hex, fields };
}
