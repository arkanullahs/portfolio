// Start before hydration so a slow first visit has feedback while scripts load.
const startLoader = `(() => {
  const dialog = document.getElementById('portfolio-loading');
  if (!dialog || !dialog.showModal) return;
  let finished = false;
  function finish() {
    finished = true;
    clearTimeout(show);
    clearTimeout(deadline);
    if (dialog.open) dialog.close();
  }
  const show = setTimeout(() => {
    if (!finished && document.activeElement === document.body && !document.querySelector('dialog[open]')) dialog.showModal();
  }, 180);
  const deadline = setTimeout(finish, 4500);
  dialog.addEventListener('close', finish, {once:true});
  async function ready() {
    const portrait = document.querySelector('#top img');
    try { await Promise.all([document.fonts.ready, portrait?.decode()]); }
    finally { finish(); }
  }
  if (document.readyState === 'complete') ready().catch(finish);
  else window.addEventListener('load', () => ready().catch(finish), {once:true});
})();`;

export function PortfolioLoader() {
    return (
        <>
            <dialog id="portfolio-loading" aria-labelledby="loading-name" aria-describedby="loading-status">
                <div className="loader-content">
                    <p id="loading-name">Arkanullah Saad</p>
                    <progress aria-label="Loading portfolio" />
                    <p id="loading-status">Loading portfolio…</p>
                    <form method="dialog"><button type="submit">Continue to portfolio</button></form>
                </div>
            </dialog>
            <script dangerouslySetInnerHTML={{ __html: startLoader }} />
        </>
    );
}
