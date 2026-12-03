import { contentSurface } from "@/common/basic/contentStyles";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const UploadButton = styled.button`
    ${buttonDensity}
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 700;
    width: 225px;
    border: 1px solid var(--color-border);
    background-color: var(--color-surface);
    color: var(--color-primary);
    cursor: pointer;
    margin-top: 30px;
`;
