document.getElementById('category-chips').addEventListener('click', event => {
      const chip = event.target.closest('.chip');
      if (!chip) return;
      activeCategory = chip.dataset.category;
      document.querySelectorAll('.chip').forEach(item => item.classList.toggle('selected', item === chip));
    });

    document.getElementById('expense-form').addEventListener('submit', event => {
      event.preventDefault();
      const amount = Number.parseFloat(document.getElementById('expense-amount').value.replace(',', '.'));
      const merchant = document.getElementById('merchant').value.trim() || 'New expense';
      if (!Number.isFinite(amount) || amount <= 0) return notify('Enter a valid amount.');
      currentBalance -= amount;
      document.getElementById('balance').textContent = currentBalance.toLocaleString('en-IE', {style:'currency', currency:'EUR'});
      const item = document.createElement('div');
      item.className = 'transaction';
      item.innerHTML = `<span class="t-icon">${activeCategory === 'Food' ? '🍽' : '•'}</span><span><strong></strong><span>Today · ${activeCategory}</span></span><span class="amount">−€${amount.toFixed(2)}</span>`;
      item.querySelector('strong').textContent = merchant;
      document.getElementById('transactions').prepend(item);
      showSuccess(
        'Cash expense recorded',
        `${merchant} was added manually. This demo does not connect to a real bank.`,
        `−€${amount.toFixed(2)} · ${activeCategory}\nNew available balance: ${currentBalance.toLocaleString('en-IE', {style:'currency', currency:'EUR'})}`,
        'home',
        'View updated balance'
      );
    });
