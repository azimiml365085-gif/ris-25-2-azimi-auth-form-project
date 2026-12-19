import './styles.css';

const eggStage = document.getElementById('egg-stage');
const eggBtn = document.getElementById('egg-btn');
const eggHint = document.getElementById('egg-hint');
const resetEggBtn = document.getElementById('reset-egg-btn');

eggBtn?.addEventListener('click', () => {
  eggStage?.classList.add('cracked');
  if (eggHint) eggHint.textContent = 'Бам! Пасхалка открыта.';
  if (resetEggBtn) resetEggBtn.hidden = false;
});

resetEggBtn?.addEventListener('click', () => {
  eggStage?.classList.remove('cracked');
  if (eggHint) eggHint.textContent = 'Нажми на пасхальное яйцо, чтобы разбить его!';
  if (resetEggBtn) resetEggBtn.hidden = true;
});