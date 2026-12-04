import styled from "styled-components";
import { Button } from "@/common/basic/FormControls";

export const Wrapper = styled.section`
    display: grid;
    gap: var(--spacing-2);
    align-items: start;

    p {
        color: var(--color-text-secondary);
        font: var(--font-caption);
    }
`;

export const LoginButton = styled(Button).attrs({ $size: "small" })`
    justify-self: start;
`;
