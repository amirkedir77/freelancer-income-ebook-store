// The Chapa checkout is intentionally not connected yet.
// Add a secure backend only after the guardian-managed merchant account is approved.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.setAttribute('tabindex', '-1');
  });
});
