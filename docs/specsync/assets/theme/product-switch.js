// PROTOTYPE: the product toggle in the header (overrides/partials/product-toggle.html) opens the
// same page in the other product, if that product has it, otherwise its start page.
(function () {
  const products = ["/specsync/jira/", "/specsync/"]; // the more specific first

  function productRoot(path) {
    return products.find(root => path.startsWith(root));
  }

  document.addEventListener("click", async event => {
    const link = event.target.closest && event.target.closest("a[data-ss-product-root]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    const targetRoot = link.getAttribute("data-ss-product-root");
    const currentRoot = productRoot(location.pathname);
    if (!currentRoot || targetRoot === currentRoot) return;

    event.preventDefault();
    event.stopPropagation();
    const samePage = targetRoot + location.pathname.substring(currentRoot.length);
    let target = targetRoot;
    try {
      const response = await fetch(samePage, { method: "HEAD" });
      if (response.ok) target = samePage + location.hash;
    } catch {
      // the start page of the other product
    }
    location.href = target;
  }, true);
})();
