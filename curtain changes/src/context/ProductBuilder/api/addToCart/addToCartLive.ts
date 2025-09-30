import { getAddToCartPayload } from '../../../../helpers/getAddToCartPayload';
import { Cart, ProductBuilderMachineContext } from '../../../../types';

export type AddToCart = (
  context: ProductBuilderMachineContext,
) => Promise<Cart>;

export const addToCartLive: AddToCart = async context => {
  try {
    const payload = getAddToCartPayload(context);
    
    const addToCart = await fetch('/cart/add.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    
    if (!addToCart.ok) {
      const errorText = await addToCart.text();
      throw new Error(`Add to cart failed: ${addToCart.status} - ${errorText}`);
    }
    
    return await addToCart.json();
  } catch (error) {
    throw error;
  }
};
