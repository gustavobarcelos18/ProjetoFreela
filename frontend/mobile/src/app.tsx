import { appName } from '@app/core';
import { SlideUp } from '@app/ui';

export function App() {
  return (
    <main className="mx-auto max-w-page px-5 py-14">
      <SlideUp>
        <h1>{appName}</h1>
        <p className="text-lead text-muted">Aplicativo em construção.</p>
      </SlideUp>
    </main>
  );
}
