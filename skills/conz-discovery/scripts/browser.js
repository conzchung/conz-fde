(() => {
  const script = document.currentScript;
  const revision = script.dataset.revision;
  const key = new URL(script.src).searchParams.get('key');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  document.body.append(status);

  document.addEventListener('click', async event => {
    const option = event.target.closest?.('[data-conz-choice]');
    if (!option) return;
    event.preventDefault();
    try {
      const response = await fetch(`/choice?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ choice: option.dataset.conzChoice, revision }),
      });
      if (response.status === 409) {
        location.reload();
        return;
      }
      status.textContent = response.ok ? 'Selection recorded.' : 'Selection could not be recorded.';
    } catch {
      status.textContent = 'Companion disconnected.';
    }
  });

  async function refresh() {
    try {
      const response = await fetch(`/state?key=${key}`);
      if (response.ok && (await response.json()).revision !== revision) {
        location.reload();
        return;
      }
    } catch {
      status.textContent = 'Companion disconnected.';
    }
    setTimeout(refresh, 1000);
  }
  setTimeout(refresh, 1000);
})();
