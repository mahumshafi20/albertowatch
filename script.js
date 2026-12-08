
document.addEventListener("DOMContentLoaded", () => {
  // Product category filters
  const filterButtons = document.querySelectorAll(".filter-btn");
  const products = document.querySelectorAll(".product-col");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item =>
        item.classList.remove("active")
      );

      button.classList.add("active");

      const filter = button.dataset.filter;

      products.forEach(product => {
        product.classList.toggle(
          "d-none",
          filter !== "all" &&
          product.dataset.category !== filter
        );
      });
    });
  });

  // Shopping bag counter
  let bagCount = 0;

  const bagCounter = document.getElementById("bagCount");
  const cartMessage = document.getElementById("cartMessage");

  document.querySelectorAll(".quick-add").forEach(button => {
    button.addEventListener("click", () => {
      bagCount++;

      bagCounter.textContent = bagCount;

      cartMessage.textContent =
        `Added Alberto watch ${button.dataset.product} to your bag.`;

      button.innerHTML = '<i class="bi bi-check2"></i>';

      setTimeout(() => {
        button.innerHTML = '<i class="bi bi-plus-lg"></i>';
      }, 1100);
    });
  });
});
