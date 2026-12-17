document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("تم استلام رسالتك بنجاح، شكراً لتواصلك مع BDC Mall.");
    form.reset();
  });
});
