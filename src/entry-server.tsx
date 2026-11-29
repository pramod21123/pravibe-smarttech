import React, { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from './App';

/** Render a page to HTML on the server so agents and crawlers see real content without JavaScript. */
export function renderPage(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </StrictMode>,
  );
}
