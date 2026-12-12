import "./kit/iso.css";
import { poolCard } from "./pool.mjs";
import { PoolLive } from "./PoolLive";

/**
 * Server component. Renders the card (figure, title, readout, legend, caption) as markup,
 * so the page is complete before any script runs; PoolLive then makes it move.
 */
export function ConnectionPool() {
  return <PoolLive html={poolCard()} />;
}
