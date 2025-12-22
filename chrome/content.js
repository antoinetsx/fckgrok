function removeTargetButtons() {
  const buttons = document.querySelectorAll(
    'button[aria-label="Actions Grok"]'
  );
  buttons.forEach((button) => {
    button.remove();
  });

  const links = document.querySelectorAll(
    'a[href="/i/grok"][role="link"][aria-label="Grok"]'
  );
  links.forEach((link) => {
    link.remove();
  });

  const grokAvatars = document.querySelectorAll(
    '[data-testid="UserAvatar-Container-grok"]'
  );
  grokAvatars.forEach((avatar) => {
    let tweetArticle = avatar.closest("article");
    if (tweetArticle) {
      tweetArticle.remove();
    }
  });

  const grokUserLinks = document.querySelectorAll(
    'a[href="/grok"][role="link"]'
  );
  grokUserLinks.forEach((link) => {
    let tweetArticle = link.closest("article");
    if (tweetArticle) {
      tweetArticle.remove();
    }
  });
}

removeTargetButtons();

const observer = new MutationObserver((mutations) => {
  removeTargetButtons();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
