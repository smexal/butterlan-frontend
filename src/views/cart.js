import { Article } from "components/cards/article";
import { Message } from "components/cards/message";
import { IconButton } from "components/forms/icon-button";
import { clearCart, useCart } from "lib/cart";
import { useTranslation } from "react-i18next";

const Cart = () =>  {
  const { t } = useTranslation();
  const cart = useCart();

  return (
    <div className="wrapper view profile">
      <div className="header">
        <h1>{t('cart.title')}</h1>
        {cart.length > 0 ? <IconButton onPress={clearCart} icon="trash" label={t('cart.clear')} />: <></>}
      </div>
      {cart.length === 0 ? 
        <Message message={t('cart.empty')} type="info" />
      : 
        <div>
          {cart.map(item => {
            return (
              <Article key={item.id} data={item} type="cart" />
            );
          })}
        </div>
      }
    </div>
  );
}

export default Cart;
