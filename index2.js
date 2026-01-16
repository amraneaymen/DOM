// Sélection du total
const totalPrice = document.querySelector(".total");

// Sélection de toutes les cartes produit
const cards = document.querySelectorAll(".card");

// Fonction pour calculer le total
function updateTotal() {
  let total = 0;

  cards.forEach(card => {
    const price = parseInt(card.querySelector(".unit-price").innerText);
    const quantity = parseInt(card.querySelector(".quantity").innerText);
    total += price * quantity;
  });

  totalPrice.innerText = total + " $";
}

// Parcours de chaque produit
cards.forEach(card => {
  const plus = card.querySelector(".fa-plus-circle");
  const minus = card.querySelector(".fa-minus-circle");
  const trash = card.querySelector(".fa-trash-alt");
  const heart = card.querySelector(".fa-heart");
  const quantity = card.querySelector(".quantity");

  // ➕ Augmenter
  plus.addEventListener("click", () => {
    quantity.innerText++;
    updateTotal();
  });

  // ➖ Diminuer
  minus.addEventListener("click", () => {
    if (quantity.innerText > 0) {
      quantity.innerText--;
      updateTotal();
    }
  });

  // 🗑️ Supprimer
  trash.addEventListener("click", () => {
    card.parentElement.remove();
    updateTotal();
  });

  // ❤️ Like
  heart.addEventListener("click", () => {
    heart.classList.toggle("text-danger");
  });
});
