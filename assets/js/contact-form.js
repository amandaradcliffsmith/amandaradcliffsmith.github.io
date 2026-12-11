// Contact form: sends the message to Google Forms in the background, then
// shows a thank-you note in place of the form. Google doesn't let other sites
// read its reply, so the request uses "no-cors" and the checks below mirror
// the Google Form's required questions. If the request can't be sent at all,
// the form falls back to a normal post, which shows Google's own confirmation.
(function () {
  var form = document.querySelector("[data-contact-form]");
  if (!form || !window.fetch || !window.URLSearchParams || !window.FormData) return;

  var done = form.parentNode.querySelector(".contact-form__done");
  var button = form.querySelector('button[type="submit"]');
  var groups = form.querySelectorAll("[data-required-group]");

  // Checkbox questions that need at least one box ticked.
  Array.prototype.forEach.call(groups, function (group) {
    var boxes = group.querySelectorAll('input[type="checkbox"]');
    Array.prototype.forEach.call(boxes, function (box) {
      box.addEventListener("change", function () {
        boxes[0].setCustomValidity("");
      });
    });
  });

  function missingGroup() {
    for (var i = 0; i < groups.length; i++) {
      if (!groups[i].querySelector('input[type="checkbox"]:checked')) return groups[i];
    }
    return null;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var group = missingGroup();
    if (group) {
      var first = group.querySelector('input[type="checkbox"]');
      first.setCustomValidity("Please choose at least one.");
      form.reportValidity();
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";

    fetch(form.action, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams(new FormData(form))
    })
      .then(function () {
        form.hidden = true;
        if (done) {
          done.hidden = false;
          done.focus();
        }
      })
      .catch(function () {
        form.submit();
      });
  });
})();
