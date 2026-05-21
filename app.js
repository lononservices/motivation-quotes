function getRandomQuote(quotesArray) {
  let lastIndex = -1;
  try {
    const stored = localStorage.getItem('lastQuoteIndex');
    if (stored !== null) lastIndex = parseInt(stored, 10);
  } catch (e) {}

  let index;
  if (quotesArray.length <= 1) {
    index = 0;
  } else {
    do {
      index = Math.floor(Math.random() * quotesArray.length);
    } while (index === lastIndex);
  }

  try {
    localStorage.setItem('lastQuoteIndex', index);
  } catch (e) {}

  return quotesArray[index];
}

function displayQuote() {
  const textEl = document.getElementById('quote-text');
  const authorEl = document.getElementById('quote-author');

  if (!textEl) { console.error('Element #quote-text not found'); return; }
  if (!authorEl) { console.error('Element #quote-author not found'); return; }

  const quote = getRandomQuote(quotes);
  textEl.textContent = quote.text;
  authorEl.textContent = '— ' + quote.author;
}

function showNewQuote() {
  const block = document.getElementById('quote-block');
  if (!block) { displayQuote(); return; }

  block.classList.remove('visible');
  setTimeout(() => {
    displayQuote();
    block.classList.add('visible');
  }, 350);
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('new-quote-btn');
  if (btn) {
    btn.addEventListener('click', showNewQuote);
  } else {
    console.error('Element #new-quote-btn not found');
  }
  showNewQuote();
});
