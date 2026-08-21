import type { CapacitorConfig } from '@capacitor/cli';

const mobileAppUrl = process.env.MOBILE_APP_URL?.trim() || 'http://10.0.2.2:5173';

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
