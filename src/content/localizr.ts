// Authored examples for the project page. The live app uses the visitor's model.
export const localizrComparison = {
  title: 'Spanish by region',
  prompt: 'Choose an English phrase to compare sample translations.',
  examples: [
    {
      phrase: 'Can you open the trunk?',
      translations: [
        { region: 'Mexico', lang: 'es-MX', parts: ['¿Puedes abrir ', 'la cajuela', '?'] },
        { region: 'Colombia', lang: 'es-CO', parts: ['¿Puedes abrir ', 'el baúl', '?'] },
        { region: 'Spain', lang: 'es-ES', parts: ['¿Puedes abrir ', 'el maletero', '?'] },
      ],
    },
    {
      phrase: 'Can I borrow a pen?',
      translations: [
        { region: 'Mexico', lang: 'es-MX', parts: ['¿Me prestas ', 'una pluma', '?'] },
        { region: 'Colombia', lang: 'es-CO', parts: ['¿Me prestas ', 'un esfero', '?'] },
        { region: 'Spain', lang: 'es-ES', parts: ['¿Me dejas ', 'un boli', '?'] },
      ],
    },
  ],
} as const;
