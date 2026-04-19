export const initializeAuthorMessageCollapsible = () => {
  const toggleButton = document.querySelector('#author-message-toggle');
  const content = document.querySelector('#author-message-content');

  if (!toggleButton || !content) {
    return;
  }

  toggleButton.onclick = () => {
    const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';

    toggleButton.setAttribute('aria-expanded', String(!isExpanded));
    content.hidden = isExpanded;
    toggleButton.classList.toggle('is-expanded', !isExpanded);
  };
};
