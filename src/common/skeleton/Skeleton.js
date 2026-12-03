import styled, { keyframes } from "styled-components";

const shimmer = keyframes`
    from { background-position: 100% 0; }
    to { background-position: -100% 0; }
`;

export const SkeletonItem = styled.div.attrs({ "aria-hidden": true })`
    width: ${({ $width }) => $width || "200px"};
    max-inline-size: 100%;
    height: ${({ $height }) => $height || "200px"};
    background: linear-gradient(100deg, var(--color-surface-secondary) 25%, var(--color-surface-hover) 50%, var(--color-surface-secondary) 75%);
    background-size: ${({ $size }) => $size || "200%"} 100%;
    animation: ${shimmer} 1.8s linear infinite;
    border-radius: ${({ $radius }) => $radius || "var(--radius-md)"};

    @media (prefers-reduced-motion: reduce) { animation: none; }
`;
