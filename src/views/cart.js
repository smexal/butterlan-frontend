import { IconButton } from "components/forms/icon-button";
import { clearCart } from "lib/cart";
import { useTranslation } from "react-i18next";

const Cart = () =>  {
  const { t } = useTranslation();

  return (
    <div className="wrapper view profile">
      <div className="header">
        <h1>{t('cart.title')}</h1>
        <IconButton onPress={clearCart} icon="trash" label={t('cart.clear')} />
      </div>
    </div>
  );
}

export default Cart;
