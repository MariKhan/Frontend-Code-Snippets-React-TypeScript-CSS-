import styled from '@emotion/styled';
import { FlexDir } from 'app/styled-components/styles';

export const ContentHeaderWrapper = styled(FlexDir)<{ sliderHeight?: number }>`
  width: 100%;
  height: ${({ sliderHeight }) => (sliderHeight ? `${sliderHeight}px` : '100%')};
  padding: 4px 0;
  justify-content: space-between;
  align-items: center;
`;

export const ButtonWrapper = styled(FlexDir)<{ backgroundColor: string }>`
  position: relative;
  display: flex;
  padding: 4px;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
  background-color: ${({ backgroundColor }) => (backgroundColor ? backgroundColor : '#f1f1f6')};
  border: 1px solid #eaeaef;
  border-radius: 30px;
  overflow: hidden;

  > * {
    flex: 1; /* Растягиваем кнопки на всю доступную ширину */
  }
`;

export const Tab = styled.div`
  flex-shrink: 0;
  text-align: center;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  padding: 0 16px;
  white-space: nowrap;
  transition: color 0.2s ease;
`;

export const ActiveTabBackground = styled.div<{ width: number; left: number; activeBackgroundColor: string }>`
  position: absolute;
  left: ${({ left }) => (left ? `${left}px` : 0)};
  width: ${({ width }) => (width ? `${width}px` : 0)};
  height: 100%;
  background-color: ${({ activeBackgroundColor }) => (activeBackgroundColor ? activeBackgroundColor : '#fff')};
  border-radius: 18px;
  transition:
    left 0.2s ease,
    width 0.2s ease;
`;

export const TabText = styled.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
`;
