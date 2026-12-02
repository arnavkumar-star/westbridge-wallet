export const walletConfig = {
  university: {
    name: 'Westbridge University',
    lettermark: './assets/block-i.svg',
  },
  student: {
    name: 'MULLARKEY, MAXWELL',
    givenName: 'Maxwell',
    academicStatus: 'Undergraduate',
    portrait: './assets/alex-morgan.jpg',
    portraitAlt: 'Sample student portrait',
    cards: [
      { label: 'Illini ID', reference: '670010477', expires: '2028-08-31' },
      { label: 'University Library Card', reference: 'DEMO-L00124', expires: '2028-08-31' },
    ],
  },
  copy: {
    walletTitle: 'Wallet',
    closeWallet: 'Close wallet',
    openWallet: 'Open wallet',
    cardSelector: 'Select a wallet card',
    cardUnavailable: 'No card details available.',
    expires: 'Expires',
    disclaimer: 'This ID must be presented to university officials upon request.',
    contact: 'Lost or stolen card?',
    contactUrl: '?view=student-services',
    servicesTitle: 'Student services',
    servicesCode: './assets/student-services-qr.svg',
    servicesCodeAlt: 'QR code for the Westbridge Student Services page',
    servicesDescription: 'This is a sample Student Services page. For a lost or stolen card, contact your university’s card office.',
    dashboardGreeting: 'Welcome,',
  },
}
