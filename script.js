"use strict";

document.querySelectorAll("[data-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.dialog);
    if (!(dialog instanceof HTMLDialogElement)) {
      console.error("記事のダイアログが見つかりません。", button.dataset.dialog);
      return;
    }

    dialog.showModal();
  });
});
