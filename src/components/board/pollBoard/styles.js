import { contentSurface } from "@/common/basic/contentStyles";
import { Button } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const UploadButton = styled(Button).attrs({ $variant: "primary" })`
    margin-block-start: var(--spacing-3);
`;

export const PollSections = styled.div`
    display: grid;
    gap: var(--spacing-5);
    inline-size: 100%;
    margin-block-start: var(--spacing-4);
`;
