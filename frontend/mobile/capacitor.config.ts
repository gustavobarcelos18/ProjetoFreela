import type { CapacitorConfig } from '@capacitor/cli';
import { appName } from '../../shared/core/src/app-info';

// appId provisório: não pode mudar depois de publicado nas lojas.
const config: CapacitorConfig = {
  appId: 'br.com.projetofreelancer.app',
  appName,
  webDir: 'dist',
};

export default config;
