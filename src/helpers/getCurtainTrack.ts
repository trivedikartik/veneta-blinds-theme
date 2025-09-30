import { ProductBuilderMachineContext } from '../types';

export const getCurtainTrack = (
  option: string,
  pleatType: string,
  fitting: string,
  context: ProductBuilderMachineContext,
) => {
  const {
    ceilingMountPleatedCurtainRail,
    faceMountPleatedCurtainRail,
    ceilingMountWaveFoldCurtainRail,
    faceMountWaveFoldCurtainRail,
    ceilingMountPleatedCurtainDoubleRail,
    faceMountPleatedCurtainDoubleRail,
    ceilingMountWaveFoldCurtainDoubleRail,
    faceMountWaveFoldCurtainDoubleRail,
    custom: { measurements },
  } = context;

  const width = measurements.split('x')[0];
  let trackPrice = 0,
    curtainTrackVariantId = 0;
  if (
    pleatType.includes('Wave Fold') &&
    fitting === 'Ceiling Mount' &&
    option === 'Single Track'
  ) {
    let variantIndex = 0;
    ceilingMountWaveFoldCurtainRail[0].variants.map((variant, index) => {
      const trackWidth = variant.title.split('m')[0];
      if (parseInt(width, 10) < parseInt(trackWidth, 10) && index === 0)
        variantIndex = index;
      if (parseInt(width, 10) > parseInt(trackWidth, 10)) {
        return (variantIndex =
          index !== ceilingMountWaveFoldCurtainRail[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });
    curtainTrackVariantId =
      ceilingMountWaveFoldCurtainRail[0].variants[variantIndex].id;
    trackPrice =
      ceilingMountWaveFoldCurtainRail[0].variants[variantIndex].price;
  } else if (
    (pleatType.includes('Single Pleat') ||
      pleatType.includes('Double Pleat')) &&
    fitting === 'Ceiling Mount' &&
    option === 'Single Track'
  ) {
    let variantIndex = 0;
    ceilingMountPleatedCurtainRail[0].variants.map((variant, index) => {
      const trackWidth = variant.title.split('m')[0];
      if (parseInt(width, 10) < parseInt(trackWidth, 10) && index === 0)
        variantIndex = index;
      if (parseInt(width, 10) > parseInt(trackWidth, 10)) {
        return (variantIndex =
          index !== ceilingMountPleatedCurtainRail[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });
    curtainTrackVariantId =
      ceilingMountPleatedCurtainRail[0].variants[variantIndex].id;
    trackPrice = ceilingMountPleatedCurtainRail[0].variants[variantIndex].price;
  } else if (
    pleatType.includes('Wave Fold') &&
    fitting === 'Face Mount' &&
    option === 'Single Track'
  ) {
    let variantIndex = 0;
    faceMountWaveFoldCurtainRail[0].variants.map((variant, index) => {
      const trackWidth = variant.title.split('m')[0];
      if (parseInt(width, 10) < parseInt(trackWidth, 10) && index === 0)
        variantIndex = index;
      if (parseInt(width, 10) > parseInt(trackWidth, 10)) {
        return (variantIndex =
          index !== faceMountWaveFoldCurtainRail[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });
    curtainTrackVariantId =
      faceMountWaveFoldCurtainRail[0].variants[variantIndex].id;
    trackPrice = faceMountWaveFoldCurtainRail[0].variants[variantIndex].price;
  } else if (
    (pleatType.includes('Single Pleat') ||
      pleatType.includes('Double Pleat')) &&
    fitting === 'Face Mount' &&
    option === 'Single Track'
  ) {
    let variantIndex = 0;
    faceMountPleatedCurtainRail[0].variants.map((variant, index) => {
      const trackWidth = variant.title.split('m')[0];
      if (parseInt(width, 10) < parseInt(trackWidth, 10) && index === 0)
        variantIndex = index;
      if (parseInt(width, 10) > parseInt(trackWidth, 10)) {
        return (variantIndex =
          index !== faceMountPleatedCurtainRail[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });
    curtainTrackVariantId =
      faceMountPleatedCurtainRail[0].variants[variantIndex].id;
    trackPrice = faceMountPleatedCurtainRail[0].variants[variantIndex].price;
  } else if (
    pleatType.includes('Wave Fold') &&
    fitting === 'Ceiling Mount' &&
    option === 'Double Track'
  ) {
    let variantIndex = 0;
    ceilingMountWaveFoldCurtainDoubleRail[0].variants.map((variant, index) => {
      const trackWidth = variant.title.split('m')[0];
      if (parseInt(width, 10) < parseInt(trackWidth, 10) && index === 0)
        variantIndex = index;
      if (parseInt(width, 10) > parseInt(trackWidth, 10)) {
        return (variantIndex =
          index !== ceilingMountWaveFoldCurtainDoubleRail[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });
    curtainTrackVariantId =
      ceilingMountWaveFoldCurtainDoubleRail[0].variants[variantIndex].id;
    trackPrice =
      ceilingMountWaveFoldCurtainDoubleRail[0].variants[variantIndex].price;
  } else if (
    (pleatType.includes('Single Pleat') ||
      pleatType.includes('Double Pleat')) &&
    fitting === 'Ceiling Mount' &&
    option === 'Double Track'
  ) {
    let variantIndex = 0;
    ceilingMountPleatedCurtainDoubleRail[0].variants.map((variant, index) => {
      const trackWidth = variant.title.split('m')[0];
      if (parseInt(width, 10) < parseInt(trackWidth, 10) && index === 0)
        variantIndex = index;
      if (parseInt(width, 10) > parseInt(trackWidth, 10)) {
        return (variantIndex =
          index !== ceilingMountPleatedCurtainDoubleRail[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });
    curtainTrackVariantId =
      ceilingMountPleatedCurtainDoubleRail[0].variants[variantIndex].id;
    trackPrice =
      ceilingMountPleatedCurtainDoubleRail[0].variants[variantIndex].price;
  } else if (
    pleatType.includes('Wave Fold') &&
    fitting === 'Face Mount' &&
    option === 'Double Track'
  ) {
    let variantIndex = 0;
    faceMountWaveFoldCurtainDoubleRail[0].variants.map((variant, index) => {
      const trackWidth = variant.title.split('m')[0];
      if (parseInt(width, 10) < parseInt(trackWidth, 10) && index === 0)
        variantIndex = index;
      if (parseInt(width, 10) > parseInt(trackWidth, 10)) {
        return (variantIndex =
          index !== faceMountWaveFoldCurtainDoubleRail[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });
    curtainTrackVariantId =
      faceMountWaveFoldCurtainDoubleRail[0].variants[variantIndex].id;
    trackPrice =
      faceMountWaveFoldCurtainDoubleRail[0].variants[variantIndex].price;
  } else if (
    (pleatType.includes('Single Pleat') ||
      pleatType.includes('Double Pleat')) &&
    fitting === 'Face Mount' &&
    option === 'Double Track'
  ) {
    let variantIndex = 0;
    faceMountPleatedCurtainDoubleRail[0].variants.map((variant, index) => {
      const trackWidth = variant.title.split('m')[0];
      if (parseInt(width, 10) < parseInt(trackWidth, 10) && index === 0)
        variantIndex = index;
      if (parseInt(width, 10) > parseInt(trackWidth, 10)) {
        return (variantIndex =
          index !== faceMountPleatedCurtainDoubleRail[0].variants.length - 1
            ? variantIndex + 1
            : index);
      }
    });
    curtainTrackVariantId =
      faceMountPleatedCurtainDoubleRail[0].variants[variantIndex].id;
    trackPrice =
      faceMountPleatedCurtainDoubleRail[0].variants[variantIndex].price;
  }

  return {
    price: trackPrice,
    id: curtainTrackVariantId,
  };
};
