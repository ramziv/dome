const items = document.querySelectorAll(".item");

function updateTotal() {
  let total = 0;
  items.forEach((item) => {
    const price = parseFloat(item.querySelector(".price").textContent);
    const quantity = parseInt(item.querySelector(".quantity").textContent);
    total += price * quantity;
  });
  document.getElementById("total").textContent = total + " DA";
}

items.forEach((item) => {
  const plusBtn = item.querySelector(".plus");
  const minusBtn = item.querySelector(".minus");
  const quantitySpan = item.querySelector(".quantity");
  const deleteBtn = item.querySelector(".delete");
  const likeBtn = item.querySelector(".like");

  plusBtn.addEventListener("click", () => {
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotal();
  });

  minusBtn.addEventListener("click", () => {
    let qty = parseInt(quantitySpan.textContent);
    if (qty > 1) {
      quantitySpan.textContent = qty - 1;
      updateTotal();
    }
  });

  deleteBtn.addEventListener("click", () => {
    item.remove();
    updateTotal();
  });

  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
  });
});

updateTotal();
