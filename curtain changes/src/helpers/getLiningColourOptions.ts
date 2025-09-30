import { ProductBuilderMachineContext } from '../types';

type LiningColourOption = {
  id: string;
  title: string;
  price: number;
  variantId: number;
  width: number;
};

type GetLiningColourOptions = (
  context: ProductBuilderMachineContext,
) => LiningColourOption[];

export const getLiningColourOptions: GetLiningColourOptions = (context) => {
  const { curtainblock, curtainsemi, custom } = context;
  const measurements = custom.measurements;
  const lining = custom.lining;
  
  console.log('getLiningColourOptions debug:', {
    measurements,
    lining,
    curtainblock: curtainblock ? 'loaded' : 'not loaded',
    curtainsemi: curtainsemi ? 'loaded' : 'not loaded',
    curtainblockLength: curtainblock?.length,
    curtainsemiLength: curtainsemi?.length
  });
  
  if (!measurements || !lining) {
    console.log('Missing measurements or lining:', { measurements, lining });
    return [];
  }

  // Parse measurements to get width
  const [width] = measurements.split('x').map((value: string) => parseInt(value));
  
  if (!width) {
    return [];
  }

  // Determine which lining product to use based on lining selection
  let liningProduct;
  if (lining === 'Blockout' || lining === 'Block-out') {
    liningProduct = curtainblock && Array.isArray(curtainblock) && curtainblock.length > 0 
      ? curtainblock[0] 
      : null;
    console.log('Selected blockout lining product:', liningProduct);
  } else if (lining === 'In-between/Dim Out' || lining === 'Semi-transparent') {
    liningProduct = curtainsemi && Array.isArray(curtainsemi) && curtainsemi.length > 0 
      ? curtainsemi[0] 
      : null;
    console.log('Selected semi-transparent lining product:', liningProduct);
  } else {
    console.log('No matching lining type found:', lining);
    return []; // No lining product for other options
  }

  if (!liningProduct || !liningProduct.variants || !Array.isArray(liningProduct.variants)) {
    console.log('No lining product or variants found:', { liningProduct, variants: liningProduct?.variants });
    return [];
  }

  console.log('Lining product variants:', liningProduct.variants.map(v => ({ title: v.title, id: v.id })));

  // Find variant that matches the width (100mm increments)
  const matchingVariant = liningProduct.variants.find(variant => {
    // Extract width from variant title (e.g., "400mm" from "400mm")
    const variantWidth = parseInt(variant.title.replace('mm', ''));
    return variantWidth >= width; // Find first variant that covers the width
  });

  console.log('Matching variant for width', width, ':', matchingVariant);

  if (!matchingVariant) {
    console.log('No matching variant found for width:', width);
    return [];
  }

  // Return fixed colour options with the same variant and price
  const colourOptions =['White','Beige','Gray','Taupe','Anthracite'];
  
  return colourOptions.map(colour => ({
    id: colour.toLowerCase(),
    title: `${colour} - ${matchingVariant.title}`,
    price: matchingVariant.price,
    variantId: matchingVariant.id,
    width: parseInt(matchingVariant.title.replace('mm', '')),
  }));
};
