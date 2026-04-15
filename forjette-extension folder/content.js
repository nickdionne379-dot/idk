function replaceText(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (node.parentNode &&
        ["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT"].includes(node.parentNode.nodeName)) {
      return;
    }

    node.textContent = node.textContent.replace(/\bf\w*/gi, "forjette");
  } else {
    node.childNodes.forEach(replaceText);
  }
}

// Run once initially
replaceText(document.body);

// Watch for changes (THIS is what fixes most issues)
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      replaceText(node);
    });
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});