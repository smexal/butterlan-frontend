import { useEffect, useState } from 'react';
import { getBearer } from './authentication';

export function useCart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const _getCart = async () => {
      const _cart = await getCart();
      setCart(_cart);
    };

    window.addEventListener('cartUpdate', () => {
      _getCart();
    });

    _getCart();
  }, []);

  return cart;
}

export function useCartTotalItems() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(getCartTotalItems());

    window.addEventListener('cartUpdate', () => {
      setTotal(getCartTotalItems());
    });
  }, []);

  return total;
}

export function getCartTotal() {
  let cart = getCart();
  let total = 0;
  cart.forEach((value) => {
    total += value.amount * value.attributes.price;
  });
  return total;
}

export function getCartTotalItems() {
  const cart = getCart();
  let amount = 0;
  cart.forEach((value) => {
    amount += value.amount;
  });
  return amount;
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

export function setCartArticleAmount(article, value) {
  let cart = getCart();
  if (cart) {
    // eslint-disable-next-line array-callback-return
    let articleAlreadyInCart = cart.find((o, i) => {
      if (o.id === article.id) {
        let itemInc = cart[i];
        itemInc.amount = value;
        if (parseInt(value, 10) === 0) {
          cart.splice(i, 1);
        } else {
          cart[i] = itemInc;
        }
        return true;
      }
    });
    if (!articleAlreadyInCart && value > 0) {
      cart.push({
        amount: value,
        id: article.id,
        attributes: article.attributes,
      });
    }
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
  window.dispatchEvent(new Event('cartUpdate'));
}

export function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cartUpdate'));
}

export async function createOrder() {
  let cart = getCart();
  let order;
  await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getBearer(),
    },
    body: JSON.stringify({
      data: {
        cart: cart,
      },
    }),
  })
    .then((data) => data.json())
    .then((responseData) => {
      order = responseData;
    });
  return order;
}
