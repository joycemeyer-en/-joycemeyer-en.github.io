/**
 * Interactive Live API Explorer for /api/ (Static JSON API v1).
 */
(function () {
  const BASE_PATH = document.documentElement.dataset.basePath || '';

  function initApiExplorer() {
    const endpointSelect = document.getElementById('api-endpoint-select');
    const runBtn = document.getElementById('api-run-btn');
    const copyUrlBtn = document.getElementById('api-copy-url-btn');
    const copyCurlBtn = document.getElementById('api-copy-curl-btn');
    const copyJsonBtn = document.getElementById('api-copy-json-btn');
    const urlPreview = document.getElementById('api-url-preview');
    const statusBadge = document.getElementById('api-status-badge');
    const metaEl = document.getElementById('api-response-meta');
    const outputEl = document.getElementById('api-response-output');

    if (!endpointSelect || !runBtn || !outputEl) return;

    let lastRawJson = '';

    function buildFullUrl(endpointPath) {
      return `${window.location.origin}${BASE_PATH}${endpointPath}`;
    }

    function updatePreview() {
      const ep = endpointSelect.value;
      if (urlPreview) urlPreview.textContent = buildFullUrl(ep);
    }

    async function executeRequest() {
      const ep = endpointSelect.value;
      const fullUrl = buildFullUrl(ep);
      updatePreview();

      runBtn.disabled = true;
      outputEl.textContent = 'Sending request...';
      if (statusBadge) {
        statusBadge.textContent = 'Loading...';
        statusBadge.className = 'badge badge-neutral';
      }

      const start = performance.now();
      try {
        const res = await fetch(fullUrl, { headers: { Accept: 'application/json' } });
        const elapsed = Math.round(performance.now() - start);
        const text = await res.text();
        const bytes = new Blob([text]).size;

        let formatted = text;
        try {
          formatted = JSON.stringify(JSON.parse(text), null, 2);
        } catch {
          // Keep raw text
        }
        lastRawJson = formatted;

        if (statusBadge) {
          statusBadge.textContent = `HTTP ${res.status} ${res.ok ? 'OK' : 'ERROR'}`;
          statusBadge.className = res.ok ? 'badge' : 'badge badge-accent';
        }
        if (metaEl) {
          const kb = (bytes / 1024).toFixed(1);
          metaEl.textContent = `Response time: ${elapsed} ms · Size: ${kb} KB`;
        }
        outputEl.textContent =
          formatted.length > 28000
            ? `${formatted.slice(0, 28000)}\n\n... [Preview truncated — use "Copy JSON" or the direct URL for the full payload]`
            : formatted;
      } catch (err) {
        if (statusBadge) {
          statusBadge.textContent = 'Connection error';
          statusBadge.className = 'badge badge-accent';
        }
        outputEl.textContent = `Error: ${err?.message || err}`;
      } finally {
        runBtn.disabled = false;
      }
    }

    async function copyText(text, btn, doneLabel) {
      if (!text) return;
      const prev = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = doneLabel;
        window.setTimeout(() => {
          btn.textContent = prev;
        }, 1800);
      } catch {
        // Fallback silently
      }
    }

    endpointSelect.addEventListener('change', () => {
      updatePreview();
      executeRequest();
    });

    runBtn.addEventListener('click', executeRequest);

    document.querySelectorAll('[data-api-quick-endpoint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        endpointSelect.value = btn.dataset.apiQuickEndpoint;
        updatePreview();
        executeRequest();
        outputEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    copyUrlBtn?.addEventListener('click', () =>
      copyText(buildFullUrl(endpointSelect.value), copyUrlBtn, 'Copied ✓')
    );
    copyCurlBtn?.addEventListener('click', () =>
      copyText(`curl -s "${buildFullUrl(endpointSelect.value)}"`, copyCurlBtn, 'Copied ✓')
    );
    copyJsonBtn?.addEventListener('click', () =>
      copyText(lastRawJson, copyJsonBtn, 'Copied ✓')
    );

    updatePreview();
    executeRequest();
  }

  document.addEventListener('DOMContentLoaded', initApiExplorer);
})();
