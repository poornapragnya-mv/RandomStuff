// MakerMargin shared helpers + site-wide behaviour.
const NS = 'mm:';

export const store = {
  get(k) { try { const v = localStorage.getItem(NS + k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch { /* storage full or blocked */ } },
  del(k) { try { localStorage.removeItem(NS + k); } catch { /* ignore */ } },
};

const VALID = /^[A-Z]{3}$/;
export function getCurrency() {
  const c = store.get('currency');
  return typeof c === 'string' && VALID.test(c) ? c : 'USD';
}
export function setCurrency(c) { if (VALID.test(c)) store.set('currency', c); }

export function money(n, cur = getCurrency()) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return '\u2014';
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, currencyDisplay: 'narrowSymbol' }).format(n);
  } catch {
    return `${cur} ${n.toFixed(2)}`;
  }
}

export function toast(scope, msg) {
  const t = scope.querySelector('[data-toast]');
  if (!t) return;
  t.textContent = msg;
  clearTimeout(t._h);
  t._h = setTimeout(() => (t.textContent = ''), 4000);
}

export function getProducts() { const p = store.get('products'); return Array.isArray(p) ? p : []; }
export function saveProduct(p) {
  const list = getProducts();
  list.unshift({ ...p, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), date: new Date().toISOString() });
  store.set('products', list.slice(0, 500));
}

/* ---------------- site-wide init (once) ---------------- */
if (!window.__mmInit) {
  window.__mmInit = true;

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
  });

  const page = document.querySelector('[data-page="products"]');
  if (page) initProducts(page);
}

function esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function initProducts(page) {
  const tbody = page.querySelector('tbody');
  const draw = () => {
    const list = getProducts();
    page.querySelector('[data-empty]').hidden = list.length > 0;
    page.querySelector('[data-table]').hidden = !list.length;
    page.querySelector('[data-actions]').hidden = !list.length;
    tbody.innerHTML = list.map((p) => {
      const m = (v) => (typeof v === 'number' ? money(v, p.currency) : '\u2014');
      const safeUrl = typeof p.url === 'string' && p.url.startsWith('/') && !p.url.startsWith('//') ? p.url : null;
      return `<tr>
        <th scope="row">${safeUrl ? `<a href="${esc(safeUrl)}">${esc(p.name)}</a>` : esc(p.name)}</th>
        <td>${esc(p.tool)}</td><td class="num">${m(p.cost)}</td><td class="num">${m(p.wholesale)}</td><td class="num">${m(p.retail)}</td>
        <td class="num">${m(p.profit)}</td><td class="num">${m(p.hourly)}</td>
        <td>${esc(new Date(p.date).toLocaleDateString())}</td>
        <td><button type="button" class="link-btn" data-del="${esc(p.id)}" aria-label="Delete ${esc(p.name)}">Delete</button></td></tr>`;
    }).join('');
  };
  page.addEventListener('click', (e) => {
    const del = e.target.closest('[data-del]');
    if (del) { store.set('products', getProducts().filter((p) => p.id !== del.dataset.del)); draw(); toast(page, 'Deleted.'); }
    if (e.target.closest('[data-clear]') && confirm('Delete all saved products from this browser?')) { store.del('products'); draw(); }
    if (e.target.closest('[data-export]')) {
      const cols = ['name', 'tool', 'currency', 'cost', 'wholesale', 'retail', 'profit', 'hourly', 'date'];
      const q = (v) => {
        let s = String(v ?? '');
        if (/^[=+\-@\t\r]/.test(s) && typeof v !== 'number') s = "'" + s; // prevent spreadsheet formula injection
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      };
      const csv = [cols.join(','), ...getProducts().map((p) => cols.map((c) => q(p[c])).join(','))].join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
      a.download = 'makermargin-products.csv';
      document.body.appendChild(a); a.click(); a.remove();
      toast(page, 'CSV downloaded.');
    }
  });
  draw();
}
