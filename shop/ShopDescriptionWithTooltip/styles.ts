import styled from '@emotion/styled';
import { FlexDir } from 'app/styled-components/styles';

export const TooltipContainer = styled(FlexDir)`
  position: relative;
  display: inline-block;
`;

export const TooltipContent = styled(FlexDir)<{
  isVisible: boolean;
  top: string;
  left: string;
  width?: string;
  hasScrollShadow?: boolean;
}>`
  z-index: 10;
  position: absolute;
  top: ${({ top }) => top};
  left: ${({ left }) => left};
  background: #ffffff;
  border: 1px solid #eaeaf1;
  border-radius: 16px;
  padding: 12px;
  max-height: 203px;
  width: ${({ width }) => width};
  opacity: ${({ isVisible }) => (isVisible ? 1 : 0)};
  visibility: ${({ isVisible }) => (isVisible ? 'visible' : 'hidden')};
  transition:
    opacity 0.2s ease-in-out,
    visibility 0.2s ease-in-out;
  word-wrap: break-word;
  ${({ hasScrollShadow }) =>
    hasScrollShadow &&
    `&:after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 51px;
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, #FFFFFF 100%);
            pointer-events: none; 
        }
    `}
`;

export const TooltipWrapper = styled(FlexDir)<{
  width?: string;
}>`
  height: 180px;
  width: ${({ width }) => width};
  word-wrap: break-word;
  overflow: hidden;
  overflow-y: auto;
  white-space: wrap;
  padding-right: 2px;
  position: relative;

  ::-webkit-scrollbar {
    width: 2px;
  }
  ::-webkit-scrollbar-thumb {
    background-color: #7f80aa;
    border-radius: 50px;
  }
  ::-webkit-scrollbar-track {
    background-color: #f1f1f6;
    margin: 2px 0;
  }
`;
