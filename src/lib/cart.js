import { useEffect, useState } from 'react';

export function useCart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const _getCart = async () => {
      const _cart = await getCart();
      setCart(_cart);
    };
    _getCart();
  }, []);

  return cart;
}

export function addToCart(article) {
  let cart = getCart();
  if (cart) {
    // eslint-disable-next-line array-callback-return
    let articleAlreadyInCart = cart.find((o, i) => {
      if (o.id === article.id) {
        let itemInc = cart[i];
        itemInc.amount += 1;
        cart[i] = itemInc;
        return true;
      }
    });
    if (!articleAlreadyInCart) {
      cart.push({
        amount: 1,
        id: article.id,
        attributes: article.attributes,
      });
    }
  } else {
    cart = [
      {
        amount: 1,
        id: article.id,
        attributes: article.attributes,
      },
    ];
  }
  saveCart(cart);
}

export function getCart() {
  let cart = localStorage.getItem('cart');
  if (cart) {
    return JSON.parse(cart);
  }
  return [];
}

export function clearCart() {
  localStorage.removeItem('cart');
}

export function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}
