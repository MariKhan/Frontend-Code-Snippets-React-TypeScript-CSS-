import { Dispatch, FC, ReactNode, useEffect, useRef, useState } from 'react';
import { ActiveTabBackground, ButtonWrapper, ContentHeaderWrapper } from './Slider.styled';
import { SliderItem } from './SliderItem';

export type SliderButtons = {
  id: number;
  title: string;
  icon?: ReactNode;
  iconPosition?: 'LEFT' | 'RIGHT';
};

interface SliderComponentProps {
  buttons: SliderButtons[];
  activeTab: number;
  setActiveTab: Dispatch<number>;
  layoutOptions: {
    activeBackgroundColor: string;
    backgroundColor: string;
    tabTextColor: string;
    tabTextActiveColor: string;
    sliderHeight?: number;
  };
}

export const Slider: FC<SliderComponentProps> = ({ buttons, setActiveTab, activeTab, layoutOptions }) => {
  const { sliderHeight, tabTextActiveColor, activeBackgroundColor, backgroundColor, tabTextColor } = layoutOptions;
  const buttonRefs = useRef<HTMLDivElement[]>([]);
  useEffect(() => {
    if (buttonRefs.current[activeTab]) {
      const width = buttonRefs.current[activeTab].offsetWidth;
      const left = buttonRefs.current[activeTab].offsetLeft;
      setActiveTabInfo({ width, left });
    }
  }, [activeTab]);

  const [activeTabInfo, setActiveTabInfo] = useState({ width: 0, left: 0 });

  const handleButtonClick = (index: number) => {
    setActiveTab(index);
    scrollContent(index);
  };

  const scrollContent = (index: number) => {
    if (buttonRefs.current[index]) {
      const buttonWidth = buttonRefs.current[index]?.offsetWidth;
      const containerWidth = buttonRefs.current[index]?.parentElement?.offsetWidth;
      const buttonOffsetLeft = buttonRefs.current[index]?.offsetLeft;

      if (buttonWidth && containerWidth && buttonOffsetLeft !== undefined) {
        const scrollOffset = buttonOffsetLeft - (containerWidth - buttonWidth) / 2;
        buttonRefs.current[index]?.parentElement?.scrollTo({
          left: scrollOffset,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <ContentHeaderWrapper alignItems='center' sliderHeight={sliderHeight}>
      <ButtonWrapper alignItems='center' backgroundColor={backgroundColor}>
        {buttons.map(({ id, title, icon, iconPosition }, index) => (
          <SliderItem
            key={id}
            title={title}
            iconPosition={iconPosition}
            value={id}
            icon={icon}
            isActive={activeTab === index}
            onClick={() => handleButtonClick(index)}
            buttonRef={(ref: HTMLDivElement) => (buttonRefs.current[index] = ref)}
            tabTextColor={tabTextColor}
            tabTextActiveColor={tabTextActiveColor}
          />
        ))}
        <ActiveTabBackground
          width={activeTabInfo.width}
          left={activeTabInfo.left}
          activeBackgroundColor={activeBackgroundColor}
        />
      </ButtonWrapper>
    </ContentHeaderWrapper>
  );
};
