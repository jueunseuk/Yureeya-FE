import styled from "styled-components";
import { sectionHeading, sectionAction } from "../sectionStyles";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const TitleArea = styled.div`
    ${sectionHeading}
    flex-wrap: wrap;
`;

export const ListArea = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-1);
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color};
`;

export const LinkText = styled.div`
    font-size: 15px;
    font-weight: 600;
    color: ${({$color}) => $color};
`;

export const GradientText = styled.span`
  background: linear-gradient(90deg, #FFD153, #EF4C5E, #C837AB, #5956CA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: ${({$weight}) => $weight || "400"};
  font-size: ${({$size}) => $size};
`;

export const Content = styled.div`
    display: flex;
    gap: var(--spacing-2);
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    min-block-size: 150px;
    padding-block: var(--spacing-2);
`;

export const PresentImage = styled.img`
    flex: 0 0 44px;
    border-radius: var(--radius-sm);
`;

export const LinkList = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    width: 100%;
    height: 100%;
    gap: 5px;
`;

export const ItemArea = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    gap: 3px;

    &: hover {
        scale: 1.05;
    }
`;

export const Icon = styled.img`
    width: 13px;
    height: 13px;
`;

export const Link = styled.a`
    text-decoration: none;
`;
export const Action = styled.button`
    ${sectionAction}
    font: var(--font-label);
    &[aria-pressed="true"] { font-weight: 700; text-decoration: underline; }
`;
