import { useEffect, useState } from 'react';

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

export function setToCartValue(article, value) {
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
    if (!articleAlreadyInCart) {
      cart.push({
        amount: value,
        id: article.id,
        attributes: article.attributes,
      });
    }
  }
  saveCart(cart);
}

export function removeFromFromCart(article) {
  let cart = getCart();
  if (cart) {
    // eslint-disable-next-line array-callback-return
    let articleAlreadyInCart = cart.find((o, i) => {
      if (o.id === article.id) {
        let itemInc = cart[i];
        itemInc.amount -= 1;
        if (itemInc.amount === 0) {
          cart.splice(i, 1);
        } else {
          cart[i] = itemInc;
        }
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
  window.dispatchEvent(new Event('cartUpdate'));
}
