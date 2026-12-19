import { useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { HeadContent, RouterProvider, useRouter, useRouterState } from '@tanstack/react-router';
import { getRouter } from '../../src/router';
import { Route } from '../../src/routes/__root';
import { installTVNavigation } from '../../src/lib/tv-navigation';
import '../../src/styles.css';
import './tv.css';

declare global {
  interface Window { __primeTVBack?: () => string }
}
function RemoteControls() {
  const router = useRouter();
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => {
    const cleanup = installTVNavigation();
    window.__primeTVBack = () => {
      const dialog = document.querySelector('[role="dialog"]');
      if (dialog) {
        dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      } else if (path !== '/') {
        router.history.back();
      } else {
        return 'exit';
      }
      return 'handled';
    };
    (document.querySelector<HTMLElement>('.nav-link.selected') ?? document.querySelector<HTMLElement>('.brand'))?.focus({ preventScroll: true });
    return () => { cleanup(); delete window.__primeTVBack; };
  }, [path, router]);
  return null;
}
function TVShell({ children }: { children: ReactNode }) {
  return <html lang="en" data-tv="true"><head><HeadContent /></head><body>{children}<RemoteControls /></body></html>;
}
// Reuse the existing root component and every generated route. Only the document shell differs.
Route.update({
  shellComponent: TVShell,
  head: () => ({ meta: [
    { charSet: 'utf-8' },
    { name: 'viewport', content: 'width=1280' },
    { title: 'TV Experience Demo' },
  ] }),
});
async function startTVApp() {
  const router = getRouter();
  await router.load();
  createRoot(document).render(<RouterProvider router={router} />);
}
void startTVApp();
