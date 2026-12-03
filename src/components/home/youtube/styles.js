import styled from "styled-components";
import { sectionHeading } from "../sectionStyles";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const TitleArea = styled.div`
    ${sectionHeading}
    flex-wrap: wrap;
`;

export const Iframe = styled.iframe`
    width: 100%;
    aspect-ratio: 16 / 9;
    height: auto;
`;

export const ChannelLink = styled.a`
    margin-inline-start: auto;
    color: var(--color-link);
    font: var(--font-label);
    white-space: nowrap;
`;
