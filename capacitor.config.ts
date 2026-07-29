import type { CapacitorConfig } from '@capacitor/cli';

const mobileAppUrl = process.env.MOBILE_APP_URL?.trim();

const config: CapacitorConfig = {
  appId: 'be.melomania.app',
  appName: 'Melomania',
  webDir: 'www',
  ...(mobileAppUrl
    ? {
        server: {
          url: mobileAppUrl,
          cleartext: mobileAppUrl.startsWith('http://'),
        },
      }
    : {}),
};

export default config;
