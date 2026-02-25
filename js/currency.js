// ============================================================
// Rachael Grocery Store Ltd. — Currency Module
// Base currency: NGN (Nigerian Naira)
// All product prices are stored as priceNGN in data.js
// ============================================================

const Currency = (() => {
  const STORAGE_KEY = 'rachael_currency';

  // ── Exchange Rates ────────────────────────────────────────
  // Approximate mid-market rates (Feb 2026).
  // Update ratePerNGN periodically as exchange rates shift.
  const CURRENCIES = {
    NGN: { symbol: '\u20a6',     code: 'NGN', name: 'Nigerian Naira',    flag: '\uD83C\uDDF3\uD83C\uDDEC', ratePerNGN: 1,          decimals: 0 },
    USD: { symbol: '$',          code: 'USD', name: 'US Dollar',          flag: '\uD83C\uDDFA\uD83C\uDDF8', ratePerNGN: 0.000617,   decimals: 2 },
    GBP: { symbol: '\u00a3',     code: 'GBP', name: 'British Pound',      flag: '\uD83C\uDDEC\uD83C\uDDE7', ratePerNGN: 0.000481,   decimals: 2 },
    EUR: { symbol: '\u20ac',     code: 'EUR', name: 'Euro',                flag: '\uD83C\uDDEA\uD83C\uDDFA', ratePerNGN: 0.000571,   decimals: 2 },
    CAD: { symbol: 'CA$',        code: 'CAD', name: 'Canadian Dollar',    flag: '\uD83C\uDDE8\uD83C\uDDE6', ratePerNGN: 0.000847,   decimals: 2 },
    AUD: { symbol: 'A$',         code: 'AUD', name: 'Australian Dollar',  flag: '\uD83C\uDDE6\uD83C\uDDFA', ratePerNGN: 0.000957,   decimals: 2 },
    AED: { symbol: 'AED',        code: 'AED', name: 'UAE Dirham',         flag: '\uD83C\uDDE6\uD83C\uDDEA', ratePerNGN: 0.00227,    decimals: 2 },
    ZAR: { symbol: 'R',          code: 'ZAR', name: 'S. African Rand',    flag: '\uD83C\uDDFF\uD83C\uDDE6', ratePerNGN: 0.01128,    decimals: 2 },
    GHS: { symbol: 'GHS',        code: 'GHS', name: 'Ghanaian Cedi',      flag: '\uD83C\uDDEC\uD83C\uDDED', ratePerNGN: 0.00926,    decimals: 2 },
    KES: { symbol: 'KSh',        code: 'KES', name: 'Kenyan Shilling',    flag: '\uD83C\uDDF0\uD83C\uDDEA', ratePerNGN: 0.0798,     decimals: 0 },
  };

  let _current = (() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return (saved && CURRENCIES[saved]) ? saved : 'NGN';
    } catch (e) { return 'NGN'; }
  })();

  // ── Public API ────────────────────────────────────────────
  const getCurrencies = () => CURRENCIES;
  const getCode      = () => _current;
  const getCurrent   = () => CURRENCIES[_current];

  const convert = (ngnPrice) => {
    const c = CURRENCIES[_current];
    return ngnPrice * c.ratePerNGN;
  };

  const format = (ngnPrice) => {
    if (typeof ngnPrice !== 'number' || isNaN(ngnPrice) || ngnPrice < 0) return '';
    const c = CURRENCIES[_current];
    const amount = ngnPrice * c.ratePerNGN;
    if (c.decimals === 0) {
      return c.symbol + Math.round(amount).toLocaleString();
    }
    return c.symbol + amount.toLocaleString('en-US', {
      minimumFractionDigits: c.decimals,
      maximumFractionDigits: c.decimals
    });
  };

  const set = (code) => {
    if (!CURRENCIES[code]) return;
    _current = code;
    try { localStorage.setItem(STORAGE_KEY, code); } catch(e) {}
    _updateSwitcherUI(code);
    document.dispatchEvent(new CustomEvent('currencyChanged', {
      detail: { code, currency: CURRENCIES[code] }
    }));
  };

  // ── Switcher UI ───────────────────────────────────────────
  const _updateSwitcherUI = (code) => {
    const curr = CURRENCIES[code];
    document.querySelectorAll('.curr-flag').forEach(el => el.textContent = curr.flag);
    document.querySelectorAll('.curr-code').forEach(el => el.textContent = curr.code);
    document.querySelectorAll('.curr-opt').forEach(btn => {
      btn.classList.toggle('curr-opt--active', btn.dataset.currency === code);
    });
    document.querySelectorAll('.currency-dropdown').forEach(d => d.classList.remove('currency-dropdown--open'));
  };

  const injectSwitcher = () => {
    const curr = CURRENCIES[_current];
    const optionsHTML = Object.values(CURRENCIES).map(c =>
      '<button class="curr-opt' + (_current === c.code ? ' curr-opt--active' : '') + '"' +
      ' data-currency="' + c.code + '" role="option" aria-selected="' + (_current === c.code) + '">' +
      '<span class="curr-opt-flag">' + c.flag + '</span>' +
      '<span class="curr-opt-code">' + c.code + '</span>' +
      '<span class="curr-opt-name">' + c.name + '</span>' +
      '</button>'
    ).join('');

    const switcherHTML =
      '<div class="currency-selector" id="currency-selector">' +
        '<button class="currency-btn" aria-label="Select currency" aria-haspopup="listbox" aria-expanded="false">' +
          '<span class="curr-flag">' + curr.flag + '</span>' +
          '<span class="curr-code">' + _current + '</span>' +
          '<svg class="curr-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="11" height="11"><polyline points="6 9 12 15 18 9"/></svg>' +
        '</button>' +
        '<div class="currency-dropdown" role="listbox" aria-label="Currency options">' +
          optionsHTML +
          '<p class="curr-disclaimer">Prices shown in foreign currencies are approximate conversions for reference. Orders are processed in NGN.</p>' +
        '</div>' +
      '</div>';

    document.querySelectorAll('.header__actions').forEach(actions => {
      if (actions.querySelector('.currency-selector')) return;
      const hamburger = actions.querySelector('.hamburger');
      const div = document.createElement('div');
      div.innerHTML = switcherHTML;
      const switcher = div.firstElementChild;
      actions.insertBefore(switcher, hamburger || null);

      const btn = switcher.querySelector('.currency-btn');
      const dropdown = switcher.querySelector('.currency-dropdown');

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.contains('currency-dropdown--open');
        document.querySelectorAll('.currency-dropdown').forEach(d => {
          d.classList.remove('currency-dropdown--open');
          d.previousElementSibling && d.previousElementSibling.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          dropdown.classList.add('currency-dropdown--open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      dropdown.querySelectorAll('.curr-opt').forEach(opt => {
        opt.addEventListener('click', () => set(opt.dataset.currency));
      });
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('.currency-dropdown').forEach(d => {
        d.classList.remove('currency-dropdown--open');
        d.previousElementSibling && d.previousElementSibling.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.currency-dropdown').forEach(d => {
          d.classList.remove('currency-dropdown--open');
          d.previousElementSibling && d.previousElementSibling.setAttribute('aria-expanded', 'false');
        });
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSwitcher);
  } else {
    injectSwitcher();
  }

  return { getCurrencies, getCode, getCurrent, convert, format, set };
})();
