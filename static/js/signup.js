(function () {
  const form = document.getElementById("signup-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    if (!form.checkValidity()) return;

    const activityChecked = form.querySelector('input[name="hoat_dong"]:checked');
    const activityError = document.getElementById("activity-error");
    if (!activityChecked) {
      event.preventDefault();
      if (activityError) activityError.textContent = "Hãy chọn ít nhất một hoạt động.";
      form.querySelector('input[name="hoat_dong"]').focus();
      return;
    }
    if (activityError) activityError.textContent = "";

    event.preventDefault();
    window.location.href = window.location.protocol === "file:" ? "success.html" : "success";
  });
})();
