export const walletConfig = {
  university: {
    name: 'Westbridge University',
    lettermark: './assets/lettermark.svg',
  },
  student: {
    name: 'MORGAN, ALEX',
    givenName: 'Alex',
    academicStatus: 'Undergraduate',
    portrait: './assets/alex-morgan.jpg',
    portraitAlt: 'Fictional portrait of Alex Morgan',
    cards: [
      { label: 'Westbridge ID', reference: 'DEMO-00124', expires: '2028-08-31' },
      { label: 'Westbridge Library Card', reference: 'DEMO-L00124', expires: '2028-08-31' },
    ],
  },
  copy: {
    walletTitle: 'Wallet',
    closeWallet: 'Close wallet',
    openWallet: 'Open wallet',
    cardSelector: 'Select a wallet card',
    expires: 'Expires',
    disclaimer: 'Fictional university wallet prototype. Not valid for identification.',
    contact: 'Lost or stolen card?',
    contactUrl: '?view=student-services',
    servicesTitle: 'Student services',
    servicesCode: './assets/student-services-qr.svg',
    servicesCodeAlt: 'QR code for the Westbridge Student Services page',
    servicesDescription: 'This is a sample Student Services page. For a lost or stolen card, contact your university’s card office.',
    dashboardGreeting: 'Welcome,',
  },
}
