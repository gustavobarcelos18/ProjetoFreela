'use client';

import { MotionConfig } from 'motion/react';
import * as motion from 'motion/react-client';
import type { ReactNode } from 'react';
import { motionTokens } from './theme';

// Anima só a posição: o conteúdo fica visível mesmo antes de o JavaScript carregar.
export function SlideUp({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ y: motionTokens.slideDistancePixels }}
        animate={{ y: 0 }}
        transition={{ duration: motionTokens.durationSeconds, ease: motionTokens.easing }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
