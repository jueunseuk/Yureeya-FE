import { Button, FormRow, TextArea } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    gap: ${({$gap}) => $gap};
    align-items: ${({$align}) => $align || "center"};
    justify-content: ${({$justify}) => $justify || "center"};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: ${({$gap}) => $gap || "10px"};
    align-items: ${({$align}) => $align};
    justify-content: ${({$justify}) => $justify};
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const RequestArea = styled.div`
    display: grid;
    gap: var(--spacing-2);
    background: var(--color-secondary-subtle);
    inline-size: 100%;
    padding: var(--spacing-3);
    margin-block-start: var(--spacing-3);
    border-radius: var(--radius-sm);
`;

export const RequestForm = FormRow;

export const InputField = styled(TextArea)`
    min-block-size: 4rem;
`;

export const RequestButton = styled(Button).attrs({ $variant: "primary" })``;

export const RequestBlock = styled.div`
    display: flex;
    width: 100%;
    gap: var(--spacing-3);
    align-items: flex-start;
    margin-top: 20px;
`;

export const UserProfile = styled.img`
    width: 50px;
    heigth: 50px;
    max-height: 50px;
    border-radius: 50px;
    object-fit: cover;
`;

export const ContentBox = styled.div`
    display: flex;
    flex-direction: column;
    padding: 13px 15px;
    background-color: var(--color-secondary-subtle);
    flex: 1;
    min-inline-size: 0;
    overflow-wrap: anywhere;
    border-radius: var(--radius-lg);
    gap: 10px;
`;

export const IconArea = styled.img`
    width: 9px;
    height: 9px;
`;

export const RequestTextBox = styled.div`
    width: 100%;
    background-color: var(--color-surface);
    padding: 10px;
    font-size: 12px;
    font-weight: 500;
`;

export const NoRequestWrapper = styled.div`
    margin-top: 20px;
    width: 100%;
    height: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
`;
