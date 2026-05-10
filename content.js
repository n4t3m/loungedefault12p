(function () {
  try {
    const url = new URL(window.location.href);

    if (url.searchParams.has("p")) return;

    url.searchParams.set("p", "12");

    window.location.replace(url.toString());
  } catch (e) {}
})();
