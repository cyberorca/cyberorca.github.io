# Connection pool figure

A patch bay for a database connection pool: ten sockets (the pool), plugs standing out of them (connections lent to requests), pucks (requests) that wait in a lane when all ten are lent.

- `connection-pool.html` / `connection-pool-light.html`: static, standalone previews (open in a browser, no server needed).
- `ConnectionPool.tsx` (server) + `PoolLive.tsx` (client): the React component. Copy this whole folder (incl. `kit/`) into the Next.js app, e.g. `components/figures/connection-pool/`, and render `<ConnectionPool />` in an MDX or page file.
- `pool.mjs`: model (pure, `step`), view maths, geometry, live `mountPool`. `kit/` is the Anatomy kit (`iso-kit.mjs`, `iso.css`).
- `node build.mjs [--light]` rebuilds the previews. `node check.mjs` checks the model (never more than 10 lent, requests wait only when all 10 are out, one request per connection).

Hover or use ← → / Home / End to change the request rate; it tours calm to flood to calm when idle. Reduced motion: one still frame.

Note: the published `index.html` / `light.html` are copies of the generated previews with the head tags (title, description, canonical, Open Graph, robots) and a visually hidden h1 added by hand. `node build.mjs` writes `connection-pool.html` / `connection-pool-light.html` without them; re-apply them if you republish from a rebuild.
