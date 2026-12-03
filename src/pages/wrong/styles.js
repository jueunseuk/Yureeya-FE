import styled from "styled-components";

export const Wrapper = styled.div`
    display : flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    gap: var(--spacing-4);
    padding: var(--spacing-8) var(--layout-gutter);
    text-align: center;

    img { inline-size: min(100%, 24rem); }
`;
