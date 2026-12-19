import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { HeadContent, RouterProvider } from '@tanstack/react-router';
import { getRouter } from '../../src/router';
import { Route } from '../../src/routes/__root';
import '../../src/styles.css';
import './ios.css';

function PhoneShell({ children }: { children: ReactNode }) {
  return <html lang="en" data-ios="true"><head><HeadContent /></head><body>{children}</body></html>;
}
// Reuse the existing root component and every generated route. Only the document shell differs.
Route.update({
  shellComponent: PhoneShell,
  head: () => ({ meta: [
    { charSet: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1' },
    { title: 'TV Experience Demo' },
  ] }),
});
async function startPhoneApp() {
  const router = getRouter();
  await router.load();
  createRoot(document).render(<RouterProvider router={router} />);
}
void startPhoneApp();
