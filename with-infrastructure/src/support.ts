import './styles.css';

const writeSupportBtn = document.getElementById('write-support-btn');
const feedbackForm = document.getElementById('feedback-form') as HTMLFormElement | null;
const supportAlert = document.getElementById('support-alert');
const supportAlertText = document.getElementById('support-alert-text');
const supportCard = document.querySelector('.support-card');

function showSupportMessage(text: string): void {
  if (!supportAlert || !supportAlertText) {
    return;
  }
  supportAlertText.textContent = text;
  supportAlert.hidden = false;
  supportAlert.scrollIntoView({ behavior: 'smooth' });

  if (supportCard) {
    supportCard.classList.remove('shake');
    window.setTimeout(() => {
      supportCard.classList.add('shake');
    }, 10);
  }
}

writeSupportBtn?.addEventListener('click', () => {
  showSupportMessage('Войдите, чтобы обратиться в поддержку!');
});

feedbackForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  showSupportMessage('Войдите, чтобы оставить отзыв!');
});