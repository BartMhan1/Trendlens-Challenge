const dialog = document.querySelector('#insight-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogBody = document.querySelector('#dialog-body');
const toast = document.querySelector('#toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
}

function openInsight(title, body) {
  dialogTitle.textContent = title;
  dialogBody.textContent = body;
  dialog.showModal();
}

document.querySelector('#analyse-button').addEventListener('click', () => {
  openInsight('Analyse a product', 'In a real embedded app, this would open the TrendLens product analysis workflow.');
});

document.querySelector('#review-button').addEventListener('click', () => {
  openInsight('Portable blender', 'Interest is rising across short-form video, demand is growing, and current competition is moderate.');
});

document.querySelector('#open-radar-button').addEventListener('click', () => {
  showToast('Radar would open here. The outer Shopify Admin frame remains unchanged.');
});

document.querySelector('#products-button').addEventListener('click', () => showToast('Tracked products would open in Radar.'));
document.querySelector('#markets-button').addEventListener('click', () => showToast('Market Heatmap would open in Discover.'));
document.querySelector('#draft-button').addEventListener('click', () => showToast('The Shopify draft review would open here.'));

document.querySelectorAll('[data-signal]').forEach((row) => {
  row.addEventListener('click', () => openInsight('Signal details', row.dataset.signal));
});

dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'confirm') {
    showToast('This is where the next TrendLens action would begin.');
  }
});
