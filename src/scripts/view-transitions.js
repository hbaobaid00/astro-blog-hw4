console.log("💡 View Transition JS Loaded!");
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link) return;

  if (link.href.startsWith(location.origin)) {
    e.preventDefault();

    document.startViewTransition(() => {
      window.location.href = link.href;
    });
  }
});