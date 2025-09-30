import { ProductBuilderMachineContext } from '../types';

type TrackColourOption = {
  id: string;
  title: string;
  price: number;
  variantId: number;
  width: number;
};

type GetTrackColourOptions = (
  context: ProductBuilderMachineContext,
) => TrackColourOption[];

export const getTrackColourOptions: GetTrackColourOptions = (context) => {
  const { trackblack, trackwhite, custom } = context;
  const measurements = custom.measurements;
  
  if (!measurements) {
    return [];
  }

  // Parse measurements to get width
  const [width] = measurements.split('x').map((value: string) => parseInt(value));
  
  if (!width) {
    return [];
  }

  const options: TrackColourOption[] = [];

  // Add black track option
  if (trackblack && Array.isArray(trackblack) && trackblack.length > 0) {
    const blackProduct = trackblack[0];
    if (blackProduct && blackProduct.variants && Array.isArray(blackProduct.variants)) {
      // Find variant that matches the width
      const matchingVariant = blackProduct.variants.find(variant => {
        // Extract width from variant title (e.g., "400" from "400")
        const variantWidth = parseInt(variant.title);
        return variantWidth >= width; // Find first variant that covers the width
      });

      if (matchingVariant) {
        options.push({
          id: 'black',
          title: `Black - ${matchingVariant.title}mm`,
          price: matchingVariant.price,
          variantId: matchingVariant.id,
          width: parseInt(matchingVariant.title),
        });
      }
    }
  }

  // Add white track option
  if (trackwhite && Array.isArray(trackwhite) && trackwhite.length > 0) {
    const whiteProduct = trackwhite[0];
    if (whiteProduct && whiteProduct.variants && Array.isArray(whiteProduct.variants)) {
      // Find variant that matches the width
      const matchingVariant = whiteProduct.variants.find(variant => {
        // Extract width from variant title (e.g., "400" from "400")
        const variantWidth = parseInt(variant.title);
        return variantWidth >= width; // Find first variant that covers the width
      });

      if (matchingVariant) {
        options.push({
          id: 'white',
          title: `White - ${matchingVariant.title}mm`,
          price: matchingVariant.price,
          variantId: matchingVariant.id,
          width: parseInt(matchingVariant.title),
        });
      }
    }
  }

  return options;
};
