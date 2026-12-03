import styled, { css, keyframes } from "styled-components";
import { sectionHeading } from "../sectionStyles";
import cheerBackground from "@/assets/image/cheer_bg.png"

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const TitleArea = styled.div`
    ${sectionHeading}
    flex-wrap: wrap;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color}
`;

export const CountText = styled.div`
    font-size: 16px;
    font-weight: 700;
    color: white;
    
    ${({ $animate }) =>
        $animate &&
        css`
        animation: ${spinAndScale} var(--duration-slower) var(--ease-standard);
        scale: 1.1;
    `}
`;

export const IconArea = styled.img`
    width: 13px;
    height: 13px;
`;

export const ContentArea = styled.div`
    display:flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    height: 175px;
    background-image: url(${cheerBackground});
    background-size: cover;
    background-position: center;
`;

export const Content = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100px;
    margin-left: 30px;
`;

export const CheerButton = styled.button`
    width: 70px;
    min-height: var(--control-target);
    color: var(--color-text-primary);
    font-size: 13px;
    font-weight: 700;
    background-color: var(--color-surface);
    border: none;
    border-radius: 10px;
    margin-top : 30px;
    
    &:hover {
        cursor: pointer;
        background-color: var(--color-surface-hover);
    }
`;

export const TooltipWrapper = styled.div`
    position: relative;
    display: inline-block;

    &:hover span, &:focus-within span {
        visibility: visible;
        opacity: 1;
    }
`;

export const TooltipText = styled.span`
    position: absolute;
    bottom: 120%;
    inset-inline-end: 0;
    background-color: var(--color-surface);
    color: var(--color-text-primary);
    padding: 15px;
    border: 1px solid var(--color-border-strong);
    border-radius: 4px;
    inline-size: min(16rem, 72vw);
    z-index: var(--z-index-tooltip);

    opacity: 0;
    visibility: hidden;
    transition: opacity var(--transition-normal);
`;

const spinAndScale = keyframes`
  0% {
    transform: rotateX(0deg) scale(1);
  }
  50% {
    transform: rotateX(360deg) scale(1.05);
  }
  100% {
    transform: rotateX(720deg) scale(1);
  }
`;
