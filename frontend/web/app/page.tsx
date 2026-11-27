import { appName } from '@app/core';
import { SlideUp } from '@app/ui';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-page px-5 py-14">
      <SlideUp>
        <h1>{appName}</h1>
        <p className="text-lead text-muted">Em construção.</p>
      </SlideUp>
    </main>
  );
}
