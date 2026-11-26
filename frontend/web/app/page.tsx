import { appName } from '@app/core';
import { SlideUp } from '@app/ui';

export default function HomePage() {
  return (
    <main>
      <SlideUp>
        <h1>{appName}</h1>
        <p>Em construção.</p>
      </SlideUp>
    </main>
  );
}
