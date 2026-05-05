/* ─────────────────────────────────────────────────────────
   Marketing Product — Shared State Bridge
   Connects Swasth (hospital) ↔ AP Console (internal)
   via localStorage. Same-tab fan-out via CustomEvent.
───────────────────────────────────────────────────────── */
(function () {
  var KEY = 'mktg_v1_requests';
  var EVT = 'mktg-bridge-change';

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
    catch (e) { return []; }
  }
  function write(arr) {
    localStorage.setItem(KEY, JSON.stringify(arr));
    window.dispatchEvent(new CustomEvent(EVT));
  }

  var Bridge = {
    KEY: KEY,
    read: read,
    write: write,
    push: function (req) {
      var all = read();
      // dedupe by id
      var i = all.findIndex(function (r) { return r.id === req.id; });
      if (i >= 0) all[i] = req; else all.unshift(req);
      write(all);
    },
    update: function (id, patch) {
      var all = read();
      var i = all.findIndex(function (r) { return r.id === id; });
      if (i >= 0) { Object.assign(all[i], patch); write(all); }
    },
    remove: function (id) {
      write(read().filter(function (r) { return r.id !== id; }));
    },
    clear: function () { localStorage.removeItem(KEY); window.dispatchEvent(new CustomEvent(EVT)); },
    onChange: function (cb) {
      window.addEventListener('storage', function (e) { if (e.key === KEY) cb(); });
      window.addEventListener(EVT, cb);
    },
    /* ── status mapping ── */
    toSwasthStatus: function (apSt) {
      return ({
        'new': 'submitted',
        'inprogress': 'review',
        'created': 'review',
        'live': 'live',
        'completed': 'completed',
        'paused': 'paused',
        'rejected': 'draft'
      })[apSt] || 'submitted';
    },
    fromSwasthStatus: function (swSt) {
      return ({
        'submitted': 'new',
        'review': 'inprogress',
        'live': 'live',
        'completed': 'completed',
        'paused': 'paused',
        'draft': 'rejected'
      })[swSt] || 'new';
    },
    /* ── helpers ── */
    nowFmt: function () {
      return new Date().toLocaleString('en-GB', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }).replace(',', '');
    },
    dateFmt: function (iso) {
      if (!iso) return 'TBD';
      var d = new Date(iso);
      if (isNaN(d.getTime())) return iso;
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    },
    newReqId: function () {
      var y = new Date().getFullYear();
      var n = String(Date.now()).slice(-4);
      return 'REQ-' + y + '-' + n;
    }
  };

  window.MktgBridge = Bridge;
})();
