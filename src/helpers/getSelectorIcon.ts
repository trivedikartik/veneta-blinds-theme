import { CustomIconOpsType } from '../types';
type GetStateKey = (
  optionConfig: CustomIconOpsType,
  option: string,
) => { showIcon: boolean; Icon: Function; description: string };

export const getSelectorIcon: GetStateKey = (optionConfig, option) => {
  const showIcon =
    optionConfig[option] && optionConfig[option].icon ? true : false;
  return {
    showIcon,
    Icon: optionConfig[option]?.icon,
    description: optionConfig[option]?.description,
  };
};
