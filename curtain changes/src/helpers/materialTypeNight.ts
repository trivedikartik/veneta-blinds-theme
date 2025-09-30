import { BaseProduct } from '../types';

type GetMaterialTypeNightFromProducts = (products: BaseProduct[]) => string[];
type ProductHasMaterialNightOption = (product: BaseProduct) => boolean;
type GetVariantOptionKeyForMaterialTypeNight = (
  product: BaseProduct,
) => MaterialKey | null;
type ProductHasVariantWithMaterialTypeNight = (
  materialType: string,
) => (product: BaseProduct) => boolean;

type MaterialKey = 'option1' | 'option2' | 'option3';

export const getMaterialTypeNightFromProducts: GetMaterialTypeNightFromProducts = products => {
  const productsWithOption = products.filter(productHasMaterialNightOption);
  if (productsWithOption.length === 0) return [];

  const materialKey = getVariantOptionKeyForMaterialTypeNight(
    productsWithOption[0],
  );
  if (materialKey === null) return [];

  const materials = productsWithOption
    .map(product => {
      return product.variants.map(variant => variant[materialKey]);
    })
    .flat()
    .filter(material => typeof material === 'string') as string[];

  return Array.from(new Set(materials));
};

export const productHasMaterialNightOption: ProductHasMaterialNightOption = product =>
  product.options.includes('Night Fabric Type');

export const getVariantOptionKeyForMaterialTypeNight: GetVariantOptionKeyForMaterialTypeNight = product => {
  const materialIndex = product.options.findIndex(
    option => option === 'Night Fabric Type',
  );
  if (materialIndex === -1) return null;

  return `option${materialIndex + 1}` as MaterialKey;
};

export const productHasVariantWithMaterialTypeNight: ProductHasVariantWithMaterialTypeNight = materialType => product => {
  const optionKey = getVariantOptionKeyForMaterialTypeNight(product);
  if (optionKey === null) return false;

  return product.variants.some(variant => variant[optionKey] === materialType);
};
