/* Menu — markup only. Behaviour is attached by the engine through data-k / data-* hooks. */
import { ANDROID_URL, BUY_URL, DISCORD_URL, GAME_URL, INSTAGRAM_URL, REINVEST_URL, TIKTOK_URL, X_URL } from '@/data/links';

export default function Menu() {
  return (
    <>
      <div className="menu-scrim" data-close="" />
      <nav id="hodl-menu" data-k="menu" className="menu" aria-hidden="true" aria-label="Site menu">
        <div className="menu-head">
          <span>Garrison nav</span>
          <span>
            Vault{' '}
            <b>sealed</b>
          </span>
        </div>
        <ul className="menu-list">
          <li>
            <a href="#vault">
              <span>01</span>
              The Vault
            </a>
          </li>
          <li>
            <a href="#mechanics">
              <span>02</span>
              Buybacks &amp; Fees
            </a>
          </li>
          <li>
            <a href="#reinvest">
              <span>03</span>
              Auto-Reinvest
            </a>
          </li>
          <li>
            <a href="#collection">
              <span>04</span>
              The Collection
            </a>
          </li>
          <li>
            <a href="#community">
              <span>05</span>
              Community
            </a>
          </li>
          <li>
            <a href="#verify">
              <span>06</span>
              Verify
            </a>
          </li>
        </ul>
        <div className="menu-ext">
          <a className="chip chip-or" href={BUY_URL} target="_blank" rel="noopener">BUY HODL ↗</a>
          <a className="chip" href={GAME_URL} target="_blank" rel="noopener">PC GAME ↓</a>
          <a className="chip" href={ANDROID_URL} target="_blank" rel="noopener">ANDROID GAME ↓</a>
          <a className="chip" href={REINVEST_URL} target="_blank" rel="noopener">REINVEST ↗</a>
          <a className="chip" href="https://hodluntildeath.myshopify.com/" target="_blank" rel="noopener">STORE ↗</a>
          <a className="chip" href={X_URL} target="_blank" rel="noopener">X ↗</a>
          <a className="chip" href={INSTAGRAM_URL} target="_blank" rel="noopener">INSTAGRAM ↗</a>
          <a className="chip" href={TIKTOK_URL} target="_blank" rel="noopener">TIKTOK ↗</a>
          <a className="chip" href={DISCORD_URL} target="_blank" rel="noopener">DISCORD ↗</a>
        </div>
        <div className="menu-foot">Press Esc to reopen the vault</div>
      </nav>
    </>
  );
}
