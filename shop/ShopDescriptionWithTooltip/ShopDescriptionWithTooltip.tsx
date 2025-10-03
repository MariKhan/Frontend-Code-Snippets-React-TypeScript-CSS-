import React, { useState, useRef, useEffect } from 'react';
import { Text } from 'app/styled-components/styles';
import { useTranslations } from 'next-intl';
import { TooltipContainer, TooltipContent, TooltipWrapper } from './styles';
import { Paragraph } from 'app/components/ui/Typography';

type ShopTooltipProps = {
  description?: string;
  tooltipWidth?: string;
  left?: string;
  top?: string;
  textHeight?: string;
  descStyle?: React.CSSProperties;
};

export const ShopDescriptionWithTooltip = ({
  description,
  tooltipWidth = '340px',
  left,
  top,
  textHeight,
  descStyle,
}: ShopTooltipProps) => {
  const tMain = useTranslations('main');
  const tooltipRef = useRef<HTMLDivElement>(null);
  const tooltipContainerRef = useRef<HTMLDivElement>(null);

  const [tooltipStyles, setTooltipStyles] = useState({ top: '100%', left: '0%' });
  const [hasScrollShadow, setHasScrollShadow] = useState<boolean>(false);
  const [isTooltipVisible, setTooltipVisible] = useState<boolean>(false);

  useEffect(() => {
    if (isTooltipVisible) {
      adjustTooltipPosition();
      updateScrollShadow();
    }
  }, [isTooltipVisible]);

  const handleMouseEnter = () => {
    setTooltipVisible(true);
    if (tooltipRef.current) {
      tooltipRef.current.scrollTop = 0;
    }
  };

  const handleMouseLeave = () => setTooltipVisible(false);
  const adjustTooltipPosition = () => {
    if (tooltipContainerRef.current) {
      const rect = tooltipContainerRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      let newLeft = '80%';
      if (rect.right + 300 > viewportWidth) {
        newLeft = `calc(100% - ${tooltipWidth})`;
      } else if (rect.left < 400 && viewportWidth <= 900) {
        newLeft = '0%';
      }

      setTooltipStyles({ top: '100%', left: newLeft });
    }
  };

  const updateScrollShadow = () => {
    if (tooltipRef.current) {
      const hasOverflow = tooltipRef.current.scrollHeight > tooltipRef.current.clientHeight;
      setHasScrollShadow(hasOverflow);
    }
  };

  const handleScroll = () => {
    if (tooltipRef.current) {
      const scrollTop = tooltipRef.current.scrollTop;
      const scrollHeight = tooltipRef.current.scrollHeight;
      const clientHeight = tooltipRef.current.clientHeight;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;
      setHasScrollShadow(!isAtBottom);
    }
  };
  const textWidth = tooltipWidth === '100%' ? tooltipWidth : `calc(${tooltipWidth} - 30px)`;
  return (
    <TooltipContainer onMouseEnter={handleMouseEnter} ref={tooltipContainerRef} onMouseLeave={handleMouseLeave}>
      <Text
        fontSize={descStyle?.fontSize ? `${descStyle?.fontSize}px` : '14px'}
        fontWeight={500}
        lineHeight='24px'
        color={descStyle?.color || '#7F80AA'}
        style={{
          opacity: !description ? '0.5' : '',
          height: textHeight,
          whiteSpace: textHeight ? 'normal' : 'nowrap',
          overflow: textHeight ? 'hidden' : 'hidden',
          display: '-webkit-box',
          WebkitBoxOrient: 'vertical',
          WebkitLineClamp: textHeight === '48px' ? 2 : undefined,
        }}>
        {!description ? tMain('main_noDescription') : description}
      </Text>
      {description && description.length >= 30 && (
        <TooltipContent
          hasScrollShadow={hasScrollShadow}
          isVisible={isTooltipVisible}
          top={top || tooltipStyles.top}
          width={tooltipWidth}
          left={left || tooltipStyles.left}>
          <TooltipWrapper width={tooltipWidth} onScroll={handleScroll} ref={tooltipRef}>
            <Paragraph variant='middle' color='purple-800' style={{ width: textWidth }}>
              {description}
            </Paragraph>
          </TooltipWrapper>
        </TooltipContent>
      )}
    </TooltipContainer>
  );
};
