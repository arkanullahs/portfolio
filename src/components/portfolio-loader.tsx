// Run before hydration so the slow path can give feedback while JavaScript loads.
const startLoader = `(() => {
  const dialog = document.getElementById('portfolio-loading');
  if (!dialog || !dialog.showModal) return;
  const meter = dialog.querySelector('[role="progressbar"]');
  let finished = false;
  let completed = 0;

  function finish() {
    finished = true;
    clearTimeout(show);
    clearTimeout(deadline);
    if (dialog.open) dialog.close();
  }
  function markReady() {
    if (finished) return;
    completed++;
    meter.setAttribute('aria-valuenow', String(completed));
    meter.setAttribute('aria-valuetext', completed + ' of 3 loading steps complete');
    if (completed === 3) finish();
  }

  const show = setTimeout(() => {
    if (!finished && document.activeElement === document.body && !document.querySelector('dialog[open]')) {
      dialog.showModal();
      dialog.querySelector('#loading-name').focus({preventScroll:true});
    }
  }, 180);
  const deadline = setTimeout(finish, 4500);
  dialog.addEventListener('close', finish, {once:true});

  function watchAssets() {
    const portrait = document.querySelector('#top img');
    Promise.resolve(document.fonts?.ready).then(markReady, finish);
    Promise.resolve(portrait?.decode()).then(markReady, finish);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchAssets, {once:true});
  else watchAssets();
  if (document.readyState === 'complete') markReady();
  else window.addEventListener('load', markReady, {once:true});
})();`;

export function PortfolioLoader() {
    return (
        <>
            <dialog id="portfolio-loading" aria-labelledby="loading-name" aria-describedby="loading-status" suppressHydrationWarning>
                <div className="loader-content">
                    <p id="loading-name" tabIndex={-1}>Arkanullah Saad</p>
                    <div className="loader-meter" role="progressbar" aria-label="Loading portfolio" aria-valuemin={0} aria-valuemax={3} aria-valuenow={0} suppressHydrationWarning>
                        <div className="loader-runway" aria-hidden="true">
                            <span className="loader-runner"><i className="loader-bot"><b /></i></span>
                        </div>
                        <div className="loader-track" aria-hidden="true"><i /><i /><i /></div>
                    </div>
                    <div className="loader-controls">
                        <p id="loading-status">Loading portfolio…</p>
                        <form method="dialog"><button type="submit">Skip <span aria-hidden="true">→</span></button></form>
                    </div>
                </div>
            </dialog>
            <script dangerouslySetInnerHTML={{ __html: startLoader }} />
        </>
    );
}
