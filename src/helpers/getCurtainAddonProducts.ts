import { AddToCartItem, ProductBuilderMachineContext } from '../types';

type CurtainAddonProducts = (
  context: ProductBuilderMachineContext,
  upi: string,
  roomName: string,
  parentProductTitle: string,
) => AddToCartItem[];

export const getCurtainAddonProducts: CurtainAddonProducts = (
  {
    measureInsurance: measureInsuranceAddonProducts,
    ceilingMountPleatedCurtainRail: ceilingMountPleatedCurtainRailAddonProducts,
    faceMountPleatedCurtainRail: faceMountPleatedCurtainRailAddonProducts,
    ceilingMountWaveFoldCurtainRail: ceilingMountWaveFoldCurtainRailAddonProducts,
    faceMountWaveFoldCurtainRail: faceMountWaveFoldCurtainRailAddonProducts,
    ceilingMountPleatedCurtainDoubleRail: ceilingMountPleatedCurtainDoubleRailAddonProducts,
    faceMountPleatedCurtainDoubleRail: faceMountPleatedCurtainDoubleRailAddonProducts,
    ceilingMountWaveFoldCurtainDoubleRail: ceilingMountWaveFoldCurtainDoubleRailAddonProducts,
    faceMountWaveFoldCurtainDoubleRail: faceMountWaveFoldCurtainDoubleRailAddonProducts,
    quantity,
    custom: { measureInsurance, track, trackColour },
  },
  upi,
  roomName,
  parentProductTitle,
) => {
  return measureInsuranceAddonProducts
    .concat(ceilingMountPleatedCurtainRailAddonProducts)
    .concat(faceMountPleatedCurtainRailAddonProducts)
    .concat(ceilingMountWaveFoldCurtainRailAddonProducts)
    .concat(faceMountWaveFoldCurtainRailAddonProducts)
    .concat(ceilingMountPleatedCurtainDoubleRailAddonProducts)
    .concat(faceMountPleatedCurtainDoubleRailAddonProducts)
    .concat(ceilingMountWaveFoldCurtainDoubleRailAddonProducts)
    .concat(faceMountWaveFoldCurtainDoubleRailAddonProducts)
    .filter(({ first_available_variant: { id }, variants }) => {
      const isMeasureInsurance = id === measureInsurance;

      let isCurtainRail;
      if (typeof track !== 'undefined') {
        isCurtainRail = variants.find(
          variant => variant.id === Number(track.split(':')[1]),
        );
      }

      return isMeasureInsurance || isCurtainRail;
    })

    .map(({ first_available_variant: { id }, variants }) => {
      const isMeasureInsurance = id === measureInsurance;
      let isCurtainRail;
      if (typeof track !== 'undefined') {
        isCurtainRail = variants.find(
          variant => variant.id === Number(track.split(':')[1]),
        );
      }

      let addonId;
      switch (true) {
        case isCurtainRail !== undefined:
          addonId = Number(track.split(':')[1]);
          break;
        default:
          addonId = id;
          break;
      }
      return {
        quantity: isMeasureInsurance || isCurtainRail ? 1 : quantity,
        id: addonId,
        properties: !isMeasureInsurance
          ? {
              _upi: upi,
              'Product for': `${parentProductTitle} - Room: ${roomName}`,
              'Track colour': trackColour,
            }
          : {
              _upi: '',
              'Product for': `${parentProductTitle} - Room: ${roomName}`,
              'Track colour': trackColour,
            },
      };
    });
};
