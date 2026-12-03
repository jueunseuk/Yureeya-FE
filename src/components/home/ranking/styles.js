import styled from "styled-components";
import { sectionHeading, sectionAction } from "../sectionStyles";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const TitleArea = styled.div`
    ${sectionHeading}
`;

export const ContentArea = styled.div`
    display:flex;
    justify-content: flex-start;
    gap: 5px;
    width: 100%;
    height: 140px;
    padding: 10px 0;
`;

export const RankItem = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    border-radius: 5px;
    padding: 7px 10px;
`;
export const More = styled.button`
    ${sectionAction}
    font: var(--font-label);
`;
