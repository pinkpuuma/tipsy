  const form = document.getElementById('tip-form');
  const billInput = document.getElementById('bill');
  const tipInput = document.getElementById('tip');
  const splitInput = document.getElementById('split');
  const resultDiv = document.getElementById('result');
  const tipAmountSpan = document.getElementById('tip-amount');
  const totalAmountSpan = document.getElementById('total-amount');
  const perPersonSpan = document.getElementById('per-person');
  const resetBtn = document.getElementById('reset-btn');
  const errorMsg = document.getElementById('error-msg');
  const tipButtons = document.querySelectorAll('.tip-btn');
  const themeToggle = document.getElementById('theme-toggle');

  // Theme
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  if (localStorage.getItem('theme') === 'light') {
    document.documentElement.classList.remove('dark');
  } else {
    document.documentElement.classList.add('dark');
  }

  // Quick Tip Functionality
  tipButtons.forEach(button => {
    button.addEventListener('click', () => {
      tipButtons.forEach(btn => {
        btn.classList.remove('bg-[#fab387]', 'text-[#11111b]');
        btn.classList.add('bg-[#ccd0da]', 'dark:bg-[#313244]', 'text-[#4c4f69]', 'dark:text-[#cdd6f4]');
      });

      button.classList.remove('bg-[#ccd0da]', 'dark:bg-[#313244]', 'text-[#4c4f69]', 'dark:text-[#cdd6f4]');
      button.classList.add('bg-[#fab387]', 'text-[#11111b]');

      tipInput.value = button.getAttribute('data-percent');
      form.requestSubmit();
    });
  });

  // Manual Input resets buttons
  tipInput.addEventListener('input', () => {
    tipButtons.forEach(btn => {
      btn.classList.remove('bg-[#fab387]', 'text-[#11111b]');
      btn.classList.add('bg-[#ccd0da]', 'dark:bg-[#313244]', 'text-[#4c4f69]', 'dark:text-[#cdd6f4]');
    });
  });

  // Reset Button
  resetBtn.addEventListener('click', () => {
    form.reset();
    resultDiv.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
    resultDiv.classList.remove('opacity-100', 'scale-100');
    errorMsg.classList.add('hidden');
    tipButtons.forEach(btn => {
      btn.classList.remove('bg-[#fab387]', 'text-[#11111b]');
      btn.classList.add('bg-[#ccd0da]', 'dark:bg-[#313244]', 'text-[#4c4f69]', 'dark:text-[#cdd6f4]');
    });
    tipAmountSpan.textContent = '0.00';
    totalAmountSpan.textContent = '0.00';
    perPersonSpan.textContent = '0.00';
  });

  // Calculation
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bill = parseFloat(billInput.value);
    const tip = parseFloat(tipInput.value);
    const split = parseInt(splitInput.value) || 1;

    if (isNaN(bill) || isNaN(tip) || bill <= 0 || split <= 0) {
      errorMsg.classList.remove('hidden');
      resultDiv.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
      return;
    }
    errorMsg.classList.add('hidden');

    const tipAmt = bill * (tip / 100);
    const total = bill + tipAmt;
    const each = total / split;

    tipAmountSpan.textContent = tipAmt.toFixed(2);
    totalAmountSpan.textContent = total.toFixed(2);
    perPersonSpan.textContent = each.toFixed(2);

    resultDiv.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
    resultDiv.classList.add('opacity-100', 'scale-100');
  });
