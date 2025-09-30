import React from 'react';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../../../context/ProductBuilder/machine';
import { getPatternImages } from '../../../../../helpers/getPatternImages';
import { CurtainCeilingDoublePleatCentreOpening } from './CurtainCeilingDoublePleatCentreOpening';
import { CurtainCeilingMountDoublePleatLeftStack } from './CurtainCeilingMountDoublePleatLeftStack';
import { CurtainCeilingMountDoublePleatRightStack } from './CurtainCeilingMountDoublePleatRightStack';
import { CurtainCeilingMountSinglePleatCentreOpening } from './CurtainCeilingMountSinglePleatCentreOpening';
import { CurtainCeilingMountSinglePleatLeftStack } from './CurtainCeilingMountSinglePleatLeftStack';
import { CurtainCeilingMountSinglePleatRightStack } from './CurtainCeilingMountSinglePleatRightStack';
import { CurtainCeilingMountWaveFoldCentreOpening } from './CurtainCeilingMountWaveFoldCentreOpening';
import { CurtainCeilingMountWaveFoldLeftStack } from './CurtainCeilingMountWaveFoldLeftStack';
import { CurtainCeilingMountWaveFoldRightStack } from './CurtainCeilingMountWaveFoldRightStack';
import { CurtainFaceMountDoublePleatCentreOpening } from './CurtainFaceMountDoublePleatCentreOpening';
import { CurtainFaceMountDoublePleatLeftStack } from './CurtainFaceMountDoublePleatLeftStack';
import { CurtainFaceMountDoublePleatRightStack } from './CurtainFaceMountDoublePleatRightStack';
import { CurtainFaceMountSinglePleatCentreOpening } from './CurtainFaceMountSinglePleatCentreOpening';
import { CurtainFaceMountSinglePleatLeftStack } from './CurtainFaceMountSinglePleatLeftStack';
import { CurtainFaceMountSinglePleatRightStack } from './CurtainFaceMountSinglePleatRightStack';
import { CurtainFaceMountWaveFoldLeftStack } from './CurtainFaceMountWaveFoldLeftStack';
import { CurtainFaceMountWaveFoldRightStack } from './CurtainFaceMountWaveFoldRightStack';
import { CurtainWaveFoldFaceMount } from './CurtainWaveFoldFaceMount';

// export const BuilderWindow = React.forwardRef(
//   (props: React.SVGProps<SVGSVGElement>, setRef: React.Ref<SVGSVGElement>) => {
export const Curtains = React.forwardRef(
  (
    props: React.SVGProps<SVGSVGElement>,
    setProductImageRef: React.Ref<SVGSVGElement>,
  ) => {
    const [state] = useService(productBuilderMachine);

    const fitting =
      state.context.custom.fitting === 'Ceiling Mount'
        ? 'Ceiling Mount'
        : 'Face Mount';

    const configuration = state.context.custom.configuration
      ? state.context.custom.configuration
      : 'Centre Opening (2 Curtains)';
    const pleatType = state.context.custom.pleatType
      ? state.context.custom.pleatType
      : 'Wave Fold';

    if (
      fitting !== 'Ceiling Mount' &&
      pleatType === 'Wave Fold' &&
      configuration === 'Centre Opening (2 Curtains)'
    ) {
      return <CurtainWaveFoldFaceMount {...props} ref={setProductImageRef} />;
    } else if (
      pleatType === 'Double Pleat' &&
      fitting !== 'Ceiling Mount' &&
      configuration === 'Centre Opening (2 Curtains)'
    ) {
      return (
        <CurtainFaceMountDoublePleatCentreOpening
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Double Pleat' &&
      fitting === 'Ceiling Mount' &&
      configuration === 'Left Stack (1 Curtain)'
    ) {
      return (
        <CurtainCeilingMountDoublePleatLeftStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Wave Fold' &&
      fitting === 'Ceiling Mount' &&
      configuration === 'Centre Opening (2 Curtains)'
    ) {
      return (
        <CurtainCeilingMountWaveFoldCentreOpening
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Wave Fold' &&
      fitting === 'Ceiling Mount' &&
      configuration === 'Right Stack (1 Curtain)'
    ) {
      return (
        <CurtainCeilingMountWaveFoldRightStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Wave Fold' &&
      fitting === 'Ceiling Mount' &&
      configuration === 'Left Stack (1 Curtain)'
    ) {
      return (
        <CurtainCeilingMountWaveFoldLeftStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Double Pleat' &&
      fitting === 'Ceiling Mount' &&
      configuration === 'Right Stack (1 Curtain)'
    ) {
      return (
        <CurtainCeilingMountDoublePleatRightStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Double Pleat' &&
      fitting === 'Face Mount' &&
      configuration === 'Right Stack (1 Curtain)'
    ) {
      return (
        <CurtainFaceMountDoublePleatRightStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Double Pleat' &&
      fitting === 'Face Mount' &&
      configuration === 'Left Stack (1 Curtain)'
    ) {
      return (
        <CurtainFaceMountDoublePleatLeftStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Wave Fold' &&
      fitting === 'Face Mount' &&
      configuration === 'Left Stack (1 Curtain)'
    ) {
      return (
        <CurtainFaceMountWaveFoldLeftStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Wave Fold' &&
      fitting === 'Face Mount' &&
      configuration === 'Right Stack (1 Curtain)'
    ) {
      return (
        <CurtainFaceMountWaveFoldRightStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Single Pleat' &&
      fitting === 'Face Mount' &&
      configuration === 'Centre Opening (2 Curtains)'
    ) {
      return (
        <CurtainFaceMountSinglePleatCentreOpening
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Single Pleat' &&
      fitting === 'Ceiling Mount' &&
      configuration === 'Centre Opening (2 Curtains)'
    ) {
      return (
        <CurtainCeilingMountSinglePleatCentreOpening
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Single Pleat' &&
      fitting === 'Ceiling Mount' &&
      configuration === 'Left Stack (1 Curtain)'
    ) {
      return (
        <CurtainCeilingMountSinglePleatLeftStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Single Pleat' &&
      fitting === 'Ceiling Mount' &&
      configuration === 'Right Stack (1 Curtain)'
    ) {
      return (
        <CurtainCeilingMountSinglePleatRightStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Single Pleat' &&
      fitting === 'Face Mount' &&
      configuration === 'Left Stack (1 Curtain)'
    ) {
      return (
        <CurtainFaceMountSinglePleatLeftStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Single Pleat' &&
      fitting === 'Face Mount' &&
      configuration === 'Right Stack (1 Curtain)'
    ) {
      return (
        <CurtainFaceMountSinglePleatRightStack
          {...props}
          ref={setProductImageRef}
        />
      );
    } else if (
      pleatType === 'Single Pleat' &&
      fitting === 'Face Mount' &&
      configuration === 'Centre Opening (2 Curtains)'
    ) {
      return (
        <CurtainFaceMountSinglePleatCentreOpening
          {...props}
          ref={setProductImageRef}
        />
      );
    } else {
      return (
        <CurtainCeilingDoublePleatCentreOpening
          {...props}
          ref={setProductImageRef}
        />
      );
    }
  },
);
