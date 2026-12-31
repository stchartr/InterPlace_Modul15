import type { CapacitorConfig } from '@capacitor/cli'
const config: CapacitorConfig = {
  appId: 'com.interplace.app',
  appName: 'InterPlace',
  webDir: 'dist',
  plugins: {
    Camera: { permissions: ['camera', 'photos'] },
    Geolocation: { permissions: ['location'] }
  }
}
export default config