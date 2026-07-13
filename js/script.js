(function () {
  var toggle = document.getElementById('navToggle');
  var panel = document.getElementById('navPanel');
  toggle.addEventListener('click', function () {
    var open = panel.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  panel.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      panel.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }

  var sizeBtns = document.querySelectorAll('.size-btn');
  var qtyValue = document.getElementById('qtyValue');
  var lineTotal = document.getElementById('lineTotal');
  var addBtn = document.getElementById('addBtn');
  var qty = 1;

  function currentPrice() {
    var active = document.querySelector('.size-btn.is-active');
    return parseFloat(active.getAttribute('data-price'));
  }
  function updateTotal() {
    var total = currentPrice() * qty;
    lineTotal.textContent = '$' + total.toFixed(2);
  }
  sizeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      sizeBtns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      updateTotal();
    });
  });
  document.querySelectorAll('.qty-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dir = parseInt(btn.getAttribute('data-dir'), 10);
      qty = Math.min(9, Math.max(1, qty + dir));
      qtyValue.textContent = qty;
      updateTotal();
    });
  });
  addBtn.addEventListener('click', function () {
    addBtn.classList.add('is-added');
    var total = lineTotal.textContent;
    addBtn.innerHTML = 'Added to order — ' + total;
    window.setTimeout(function () {
      addBtn.classList.remove('is-added');
      addBtn.innerHTML = 'Add to order — <span id="lineTotal" class="mono">' + total + '</span>';
      lineTotal = document.getElementById('lineTotal');
    }, 1600);
  });
})();
