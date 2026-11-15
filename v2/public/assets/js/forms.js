// Progressive enhancement for inquiry forms: send with fetch, show the result inline.
(function () {
  var WA = 'https://wa.me/923336875033';
  document.querySelectorAll('form[data-inquiry]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      button.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';
      var name = (form.querySelector('[name="name"]') || {}).value || '';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok && data.ok, data: data }; }); })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            status.className = 'form-status ok';
            status.textContent = 'Thank you. We have received your message and will contact you soon. ';
            var a = document.createElement('a');
            a.href = WA + '?text=' + encodeURIComponent('Hi Meezab Z., I just sent a message on your website. My name is ' + name + '.');
            a.target = '_blank'; a.rel = 'noopener';
            a.textContent = 'Continue on WhatsApp';
            status.appendChild(a);
          } else {
            status.className = 'form-status err';
            status.textContent = (r.data && r.data.error) || 'Something went wrong. Please try again or message us on WhatsApp.';
          }
        })
        .catch(function () {
          status.className = 'form-status err';
          status.textContent = 'Could not send. Please check your connection or message us on WhatsApp.';
        })
        .then(function () { button.disabled = false; });
    });
  });
})();
