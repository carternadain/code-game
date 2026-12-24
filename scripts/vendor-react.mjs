/**
 * Bundles React for the lesson previews (React stopped shipping browser-ready files in version 19).
 * The preview runs in a sandboxed iframe, so it needs one plain script that sets React and ReactDOM globals.
 *
 * Run after upgrading React: npm run vendor
 */
import { build } from 'esbuild'

await build({
  stdin: {
    contents: `
      import * as React from 'react'
      import { createRoot } from 'react-dom/client'
      import { createPortal, flushSync, useFormStatus } from 'react-dom'
      window.React = React
      window.ReactDOM = { createRoot, createPortal, flushSync, useFormStatus }
    `,
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: 'iife',
  minifyWhitespace: true,
  legalComments: 'inline',
  // The development build gives learners React's helpful warnings.
  define: { 'process.env.NODE_ENV': '"development"' },
  outfile: 'public/vendor/react.js',
})
