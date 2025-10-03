import styled from '@emotion/styled';
import { css } from '@emotion/react';

const variantColors: Record<
  string,
  {
    background: string;
    hoverBackground: string;
    activeBackground: string;
    text: string;
    hoverText: string;
    activeText: string;
    border: string;
    hoverBorder: string;
    activeBorder: string;
    textOutlined: string;
    hoverTextOutlined: string;
    activeTextOutlined: string;
    disabledBg?: string;
    disabledColor?: string;
    outlineDisabledColor?: string;
  }
> = {
  primary: {
    background: '#50528C',
    hoverBackground: '#1E2057',
    activeBackground: '#14164D',
    text: '#fff',
    hoverText: '#fff',
    activeText: '#fff',
    textOutlined: '#50528C',
    hoverTextOutlined: '#1E2057',
    activeTextOutlined: '#14164D',
    border: '#50528C',
    hoverBorder: '#1E2057',
    activeBorder: '#14164D',
    disabledBg: '#C0C0D6',
  },
  secondary: {
    background: '#FD6E08',
    hoverBackground: '#DC5F05',
    activeBackground: '#D2550A',
    text: '#fff',
    hoverText: '#fff',
    activeText: '#fff',
    textOutlined: '#FD6E08',
    hoverTextOutlined: '#DC5F05',
    activeTextOutlined: '#D2550A',
    border: '#FD6E08',
    hoverBorder: '#DC5F05',
    activeBorder: '#D2550A',
    disabledBg: '#FAD8BF',
    disabledColor: '#FFFFFF',
    outlineDisabledColor: '#FAD8BF',
  },
  tertiary: {
    background: '#F1F1F6',
    hoverBackground: '#E0E0E5',
    activeBackground: '#D6D6DB',
    text: '#1E2057',
    hoverText: '#1E2057',
    activeText: '#1E2057',
    textOutlined: '#50528C',
    hoverTextOutlined: '#50528C',
    activeTextOutlined: '#50528C',
    border: '#F1F1F6',
    hoverBorder: '#E0E0E5',
    activeBorder: '#CCCCD1',
    disabledBg: '#F1F1F6',
    disabledColor: '#C0C0D6',
  },
  positive: {
    background: '#E4F2E3',
    hoverBackground: '#E1EFE1',
    activeBackground: '#E0EEE0',
    text: '#46BC44',
    hoverText: '#32A830',
    activeText: '#289E26',
    textOutlined: '#46BC44',
    hoverTextOutlined: '#32A830',
    activeTextOutlined: '#289E26',
    border: '#46BC44',
    hoverBorder: '#32A830',
    activeBorder: '#289E26',
  },
  negative: {
    background: 'rgba(219, 30, 54, 0.12)',
    hoverBackground: '#F3DCDF',
    activeBackground: '#E9D2D5',
    text: '#DB1E36',
    hoverText: '#C70A22',
    activeText: '#BD0018',
    textOutlined: '#DB1E36',
    hoverTextOutlined: '#C70A22',
    activeTextOutlined: '#BD0018',
    border: '#DB1E36',
    hoverBorder: '#C70A22',
    activeBorder: '#BD0018',
  },
  white: {
    background: '#FFFFFF',
    hoverBackground: '#F1F1F6',
    activeBackground: '#EAEAEF',
    text: '#1E2057',
    hoverText: '#1E2057',
    activeText: '#1E2057',
    textOutlined: '#FFFFFF',
    hoverTextOutlined: '#FFFFFF',
    activeTextOutlined: '#FFFFFF',
    border: '#FFFFFF',
    hoverBorder: '#FFFFFF',
    activeBorder: '#FFFFFF',
  },
};

const sizeStyles: Record<
  string,
  {
    desktop: {
      fontSize: string;
      lineHeight: string;
      height: string;
      padding: string;
      paddingIcon: string;
      fontWeight: number;
      borderRadius: string;
    };
    tablet: {
      fontSize: string;
      lineHeight: string;
      height: string;
      padding: string;
      paddingIcon: string;
      fontWeight: number;
      borderRadius: string;
    };
    mobile: {
      fontSize: string;
      lineHeight: string;
      height: string;
      padding: string;
      paddingIcon: string;
      fontWeight: number;
      borderRadius: string;
    };
  }
> = {
  big: {
    desktop: {
      fontSize: '16px',
      lineHeight: '24px',
      height: '60px',
      fontWeight: 500,
      paddingIcon: '10px 24px 10px 10px',
      padding: '18px 32px',
      borderRadius: '16px',
    },
    tablet: {
      fontSize: '16px',
      lineHeight: '24px',
      height: '60px',
      fontWeight: 500,
      paddingIcon: '10px 24px 10px 10px',
      padding: '18px 32px',
      borderRadius: '16px',
    },
    mobile: {
      fontSize: '14px',
      lineHeight: '20px',
      height: '44px',
      fontWeight: 500,
      paddingIcon: '8px 20px 8px 8px',
      padding: '12px 24px',
      borderRadius: '14px',
    },
  },
  medium: {
    desktop: {
      fontSize: '16px',
      lineHeight: '24px',
      height: '40px',
      fontWeight: 500,
      paddingIcon: '8px 24px 8px 8px',
      padding: '8px 24px',
      borderRadius: '14px',
    },
    tablet: {
      fontSize: '16px',
      lineHeight: '24px',
      height: '40px',
      fontWeight: 500,
      paddingIcon: '8px 24px 8px 8px',
      padding: '8px 24px',
      borderRadius: '14px',
    },
    mobile: {
      fontSize: '14px',
      lineHeight: '20px',
      height: '36px',
      fontWeight: 500,
      paddingIcon: '6px 20px 6px 6px',
      padding: '8px 20px',
      borderRadius: '12px',
    },
  },
  small: {
    desktop: {
      fontSize: '12px',
      lineHeight: '16px',
      height: '32px',
      fontWeight: 500,
      paddingIcon: '6px 24px 6px 6px',
      padding: '4px 20px',
      borderRadius: '12px',
    },
    tablet: {
      fontSize: '12px',
      lineHeight: '16px',
      height: '32px',
      fontWeight: 500,
      paddingIcon: '6px 24px 6px 6px',
      padding: '4px 20px',
      borderRadius: '12px',
    },
    mobile: {
      fontSize: '12px',
      lineHeight: '16px',
      height: '28px',
      fontWeight: 500,
      paddingIcon: '4px 16px 4px 4px',
      padding: '4px 16px',
      borderRadius: '10px',
    },
  },
};

export const ButtonWrapper = styled.div<{
  isLoading?: boolean;
  size: string;
  variant: string;
}>`
  ${({ isLoading, variant, size }) => css`
    width: 100%;
    ${isLoading &&
    css`
      background: ${variantColors[variant]?.background};
      border-radius: 16px;
      position: relative;
      height: ${sizeStyles[size].desktop.height};

      @media (max-width: 1023px) {
        border-radius: 16px;
        height: ${sizeStyles[size].tablet.height};
      }

      @media (max-width: 767px) {
        border-radius: 16px;
        height: ${sizeStyles[size].mobile.height};
      }
      overflow: hidden;
      ${size === 'big' &&
      css`
        @media (max-width: 767px) {
          height: 44px;
        }
      `}
      &::before {
        content: '';
        background: ${variant === 'primary'
          ? 'conic-gradient(transparent 270deg, #FD6E08, transparent)'
          : variant === 'secondary'
          ? 'conic-gradient(transparent 270deg, #fff, transparent)'
          : 'initial'};
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        aspect-ratio: 1;
        width: 100%;
        animation: rotate 2s linear infinite;
      }
      &::after {
        content: '';
        background: ${variantColors[variant]?.background};
        border-radius: inherit;
        position: absolute;
        inset: 3px;
      }
    `}
  `}
`;
export const ButtonStyled = styled.button<{
  variant: string;
  size: string;
  disabled?: boolean;
  outlined?: boolean;
  isLoading?: boolean;
  hasIcon?: boolean;
  gap?: string;
}>`
  display: flex;
  width: 100%;
  cursor: pointer;
  justify-content: center;
  align-items: center;
  white-space: nowrap;
  gap: ${({ gap }) => (gap ? gap : '10px')};
  transition:
    background-color 0.3s,
    color 0.3s,
    border-color 0.3s;
  ${({ variant, outlined }) => {
    const colors = variantColors[variant];
    if (!colors) return '';
    const {
      background,
      hoverBackground,
      activeBackground,
      text,
      hoverText,
      activeText,
      textOutlined,
      hoverTextOutlined,
      activeTextOutlined,
      border,
      hoverBorder,
      activeBorder,
      disabledBg,
      disabledColor,
      outlineDisabledColor,
    } = colors;
    return css`
      background-color: ${outlined ? 'transparent' : background};
      color: ${outlined ? textOutlined : text};
      border: ${outlined ? `1px solid ${border}` : 'none'};
      &:hover {
        background-color: ${outlined ? 'transparent' : hoverBackground};
        color: ${outlined ? hoverTextOutlined : hoverText};
        border: ${outlined ? `1px solid ${hoverBorder}` : 'none'};
      }
      &:active {
        background-color: ${outlined ? 'transparent' : activeBackground};
        color: ${outlined ? activeTextOutlined : activeText};
        border: ${outlined ? `1px solid ${activeBorder}` : 'none'};
      }
      &:disabled {
        background-color: ${outlined ? 'transparent' : disabledBg};
        color: ${outlined ? outlineDisabledColor : disabledColor};
        border: ${outlined ? `1px solid ${outlineDisabledColor}` : 'none'};
        pointer-events: none;
      }
    `;
  }};

  ${({ size, hasIcon }) => `
    font-size: ${sizeStyles[size].desktop.fontSize};
    line-height: ${sizeStyles[size].desktop.lineHeight};
    height: ${sizeStyles[size].desktop.height};
    padding: ${hasIcon ? sizeStyles[size].desktop.paddingIcon : sizeStyles[size].desktop.padding};
    font-weight: ${sizeStyles[size].desktop.fontWeight};
    border-radius: 16px;
    
    @media (max-width: 1023px) {
      font-size: ${sizeStyles[size].tablet.fontSize};
      line-height: ${sizeStyles[size].tablet.lineHeight};
      height: ${sizeStyles[size].tablet.height};
      padding: ${hasIcon ? sizeStyles[size].tablet.paddingIcon : sizeStyles[size].tablet.padding};
      border-radius: 16px;
    }
    
    @media (max-width: 767px) {
      font-size: ${sizeStyles[size].mobile.fontSize};
      line-height: ${sizeStyles[size].mobile.lineHeight};
      height: ${sizeStyles[size].mobile.height};
      padding: ${hasIcon ? sizeStyles[size].mobile.paddingIcon : sizeStyles[size].mobile.padding};
      border-radius: 16px;
    }
  `}

  ${({ isLoading }) =>
    isLoading &&
    css`
      background: transparent;
      position: relative;
      overflow: hidden;
      z-index: 10;
    `};
  @keyframes rotate {
    from {
      transform: translate(-50%, -50%) scale(1.4) rotate(0turn);
    }
    to {
      transform: translate(-50%, -50%) scale(1.4) rotate(1turn);
    }
  }
`;
