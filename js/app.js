const views = [...document.querySelectorAll('.view')];
    const navButtons = [...document.querySelectorAll('.nav [data-nav]')];
    const screen = document.getElementById('screen');
    const toast = document.getElementById('toast');
    const successModal = document.getElementById('success-modal');
    let successNextView = 'home';
    let activeCategory = 'Food';
    let currentBalance = 2247.80;
    let saved = 840;
    let netflixPlan = { name: 'Premium', price: 17.99 };

    function showView(name) {
      views.forEach(view => view.classList.toggle('active', view.dataset.view === name));
      navButtons.forEach(button => button.classList.toggle('active', button.dataset.nav === name || (name === 'netflix' && button.dataset.nav === 'subscriptions')));
      screen.scrollTop = 0;
    }

    function notify(message) {
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(window.toastTimer);
      window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    function showSuccess(title, message, detail, nextView = 'home', buttonLabel = 'Back to overview') {
      document.getElementById('success-title').textContent = title;
      document.getElementById('success-message').textContent = message;
      document.getElementById('success-detail').textContent = detail;
      document.getElementById('success-close').textContent = buttonLabel;
      successNextView = nextView;
      successModal.classList.add('open');
    }

    document.getElementById('success-close').addEventListener('click', () => {
      successModal.classList.remove('open');
      showView(successNextView);
    });

    document.addEventListener('click', event => {
      const nav = event.target.closest('[data-nav]');
      const open = event.target.closest('[data-open]');
      if (nav) showView(nav.dataset.nav);
      if (open) showView(open.dataset.open);
    });
