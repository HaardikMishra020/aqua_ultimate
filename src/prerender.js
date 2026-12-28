// Build-time entry, bundled for Node by scripts/prerender.js. Not shipped to browsers.
import './i18n';
import React from 'react';
import { Writable } from 'stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { PAGES, NOT_FOUND, SITE_URL, renderHeadTags } from './seo';

export const render = (location) => new Promise((resolve, reject) => {
  const chunks = [];
  const sink = new Writable({ write(chunk, encoding, done) { chunks.push(Buffer.from(chunk)); done(); } });
  sink.on('finish', () => resolve(Buffer.concat(chunks).toString('utf8')));
  const { pipe } = renderToPipeableStream(
    <React.StrictMode><StaticRouter location={location}><App /></StaticRouter></React.StrictMode>,
    // Keep page content in place instead of streaming it in through inline scripts.
    { progressiveChunkSize: Infinity, onAllReady: () => pipe(sink), onError: reject },
  );
});
