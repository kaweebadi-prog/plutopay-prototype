document.getElementById('saving-choices').addEventListener('click', event => {
      const choice = event.target.closest('[data-saving]');
      if (!choice) return;
      document.querySelectorAll('.amount-choice').forEach(item => item.classList.toggle('selected', item === choice));
      document.getElementById('savings-amount').value = choice.dataset.saving;
    });

    document.getElementById('savings-form').addEventListener('submit', event => {
      event.preventDefault();
      const amount = Number.parseFloat(document.getElementById('savings-amount').value.replace(',', '.'));
      if (!Number.isFinite(amount) || amount <= 0) return notify('Enter a valid amount.');
      const frequency = document.getElementById('saving-frequency').value;
      saved = Math.min(2000, saved + amount);
      document.getElementById('saved-amount').textContent = `€${saved.toFixed(0)}`;
      document.getElementById('goal-progress').style.width = `${saved / 20}%`;
      const percent = Math.round(saved / 20);
      const remaining = Math.max(0, 2000 - saved);
      document.getElementById('saved-percent').textContent = `${percent}% saved`;
      document.getElementById('remaining-amount').textContent = `€${remaining.toLocaleString('en-IE')} to go`;
      const recurringCopy = frequency === 'monthly' ? 'A monthly saving plan was created.' : 'A one-time contribution was added.';
      showSuccess(
        'Savings updated',
        recurringCopy,
        `€${amount.toFixed(2)} for Japan trip · ${percent}% of your €2,000 goal reached`,
        'savings',
        'View savings progress'
      );
    });
