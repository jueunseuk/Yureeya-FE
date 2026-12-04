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

export const Text = styled.div`
    font-size: ${({$size}) => $size};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color};
    overflow-wrap: anywhere;
`;

export const ContentArea = styled.div`
    display:flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 8px;
    min-block-size: var(--spacing-8);
    padding: 5px 5px;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    justify-content: ${({$justify}) => $justify || "flex-start"};
    align-items: ${({$align}) => $align || "center"};
    gap: var(--spacing-2);
    width: 100%;
`;

export const LeftDays = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    border-radius: 25px;
    color: white;
    background-color: ${({$bg}) => $bg};
    flex: 0 0 45px;
    height: 25px;
`;
export const Action = styled.button`
    ${sectionAction}
    font: var(--font-label);
    &[aria-pressed="true"] { font-weight: 700; text-decoration: underline; }
`;
