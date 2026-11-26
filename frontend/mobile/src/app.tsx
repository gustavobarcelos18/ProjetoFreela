import { appName } from '@app/core';
import { SlideUp } from '@app/ui';

export function App() {
  return (
    <main>
      <SlideUp>
        <h1>{appName}</h1>
        <p>Aplicativo em construção.</p>
      </SlideUp>
    </main>
  );
}
