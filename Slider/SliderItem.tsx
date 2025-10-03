import { FC, ReactNode } from 'react';
import { FlexDir, Text } from 'app/styled-components/styles';
import { Tab, TabText } from 'app/components/ui/Slider/Slider.styled';

interface FilterChatGroupItemProps {
  title: string;
  value: number;
  onClick: () => void;
  isActive: boolean;
  buttonRef: (ref: HTMLDivElement) => HTMLDivElement;
  tabTextColor?: string;
  tabTextActiveColor?: string;
  icon?: ReactNode;
  iconPosition?: 'RIGHT' | 'LEFT';
}

export const SliderItem: FC<FilterChatGroupItemProps> = ({
  title,
  isActive,
  onClick,
  buttonRef,
  tabTextColor,
  tabTextActiveColor,
  icon,
  iconPosition = 'LEFT',
}) => {
  return (
    // @ts-ignore
    <Tab ref={buttonRef} onClick={onClick}>
      <TabText>
        {iconPosition === 'LEFT' ? <FlexDir mr='5px'>{icon}</FlexDir> : null}
        <Text
          // textTransform='capitalize'
          fontSize='12px'
          fontWeight={500}
          color={isActive ? tabTextActiveColor : tabTextColor}>
          {title.toLowerCase()}
        </Text>

        {iconPosition === 'RIGHT' ? <FlexDir pl='5px'>{icon}</FlexDir> : null}
      </TabText>
    </Tab>
  );
};
