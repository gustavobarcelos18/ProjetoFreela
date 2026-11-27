import { appName } from '@app/core';
import '@app/ui/theme.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: appName,
  description: 'Encontre profissionais verificados em Minas Gerais.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
