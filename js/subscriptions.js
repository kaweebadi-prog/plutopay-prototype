const modal = document.getElementById('cancel-modal');
    const planModal = document.getElementById('plan-modal');
    document.getElementById('cancel-sub').addEventListener('click', () => modal.classList.add('open'));
    document.getElementById('keep-sub').addEventListener('click', () => modal.classList.remove('open'));
    document.getElementById('change-plan').addEventListener('click', () => planModal.classList.add('open'));
    document.getElementById('close-plan').addEventListener('click', () => planModal.classList.remove('open'));
    document.getElementById('confirm-plan').addEventListener('click', () => {
      const selected = document.querySelector('input[name="netflix-plan"]:checked');
      netflixPlan = { name: selected.value, price: Number(selected.dataset.price) };
      planModal.classList.remove('open');
      document.getElementById('netflix-list-price').textContent = `€${netflixPlan.price.toFixed(2)}`;
      document.getElementById('netflix-detail-price').textContent = `€${netflixPlan.price.toFixed(2)} / month`;
      document.getElementById('subscription-total').textContent = `€${(25.98 + netflixPlan.price).toFixed(2)}`;
      document.getElementById('netflix-status').textContent = `Active · ${netflixPlan.name}`;
      showSuccess(
        'Plan change prepared',
        `${netflixPlan.name} was selected for Netflix.`,
        `New price: €${netflixPlan.price.toFixed(2)} / month · Final confirmation with Netflix is still required.`,
        'netflix',
        'Review subscription'
      );
    });
    document.getElementById('confirm-cancel').addEventListener('click', () => {
      modal.classList.remove('open');
      document.getElementById('netflix-status').textContent = 'Cancellation requested';
      document.getElementById('next-payment').textContent = 'No further payment';
      document.getElementById('cancel-sub').remove();
      showSuccess(
        'Cancellation simulated',
        'The demo subscription was marked as cancelled. No real provider was contacted.',
        'Demo only: no real subscription or payment was changed.',
        'subscriptions',
        'Back to subscriptions'
      );
    });
