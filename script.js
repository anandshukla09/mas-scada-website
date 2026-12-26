// Floating Help / WhatsApp Chat Box
const chatToggle = document.getElementById('chat-toggle');
const chatBox = document.getElementById('chat-box');
const chatClose = document.getElementById('chat-close');
const chatSend = document.getElementById('chat-send');
const chatMsg = document.getElementById('chat-msg');

if (chatToggle && chatBox) {
  chatToggle.addEventListener('click', () => {
    chatBox.classList.toggle('hidden');
  });
}

if (chatClose && chatBox) {
  chatClose.addEventListener('click', () => {
    chatBox.classList.add('hidden');
  });
}

if (chatSend && chatMsg) {
  chatSend.addEventListener('click', () => {
    const text = chatMsg.value.trim();
    if (!text) return;

    const whatsappNumber = '919026103406';
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    chatMsg.value = '';
  });
}

// Contact Form -> Direct Gmail Compose
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[name="name"]')?.value.trim() || '';
    const email = contactForm.querySelector('input[name="email"]')?.value.trim() || '';
    const message = contactForm.querySelector('textarea[name="message"]')?.value.trim() || '';

    const toEmail = 'anandshukla9939@gmail.com';
    const subject = `MAS SCADA Inquiry from ${name || 'Visitor'}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      'Message:',
      message,
    ].join('\n');

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(toEmail)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  });
}

// Products & Software Search Filter
const searchInput = document.getElementById('catalog-search');
const catalogItems = document.querySelectorAll('.catalog-item');
const noResults = document.getElementById('no-results');

if (searchInput && catalogItems.length > 0) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    catalogItems.forEach((item) => {
      const searchable = `${item.dataset.search || ''} ${item.textContent || ''}`.toLowerCase();
      const isMatch = !query || searchable.includes(query);
      item.classList.toggle('hidden', !isMatch);
      if (isMatch) visibleCount += 1;
    });

    if (noResults) {
      noResults.classList.toggle('hidden', visibleCount > 0);
    }
  });
}