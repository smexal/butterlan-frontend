export function addToCart(article) {
  let cart = getCart();
  if(cart) {
    // eslint-disable-next-line array-callback-return
    let articleAlreadyInCart = cart.find((o, i) => {
      if(o.id === article.id) {
        let itemInc = cart[i];
        itemInc.amount += 1;
        cart[i] = itemInc;
        return true;
      }
    });
    if(!articleAlreadyInCart) {
      cart.push({
        amount: 1,
        id: article.id,
        article: article.attributes
      })
    }
  } else {
    cart = [
      {
        amount: 1,
        id: article.id,
        article: article.attributes
      }
    ];
  }
  saveCart(cart);
}

export function getCart() {
  let cart = localStorage.getItem('cart');
  if(cart) {
    return JSON.parse(cart);
  }
  return;
}

export function clearCart() {
  localStorage.removeItem('cart');
}

export function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  console.log(cart);
}