/* Пасхалка: с шансом 1 из 1000 вместо цитаты появляется приветствие. */
(function () {
  var CHANCE = 0.001; // 0.1%

  if (Math.random() >= CHANCE) return;

  var quote = document.querySelector(".hero__quote");
  if (!quote) return;

  quote.textContent = "Привет, это пасхалка!";
})();
