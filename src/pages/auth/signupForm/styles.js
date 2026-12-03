import { fieldControl } from "@/common/basic/FormControls";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    width: 85%;
    justify-content: space-between;
    margin-top: 17px;
`;

export const Title = styled.div`
    font: var(--font-heading-2);
    font-weight: 700;
`;

export const Navigate = styled.div`
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
`;

export const SignupForm = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    margin-top: var(--spacing-4);
`;

export const InputArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin-top: 20px;
`;

export const InputImage = styled.img`
    width: 100px;
    height: 100px;
    border-radius: 50px;
    background-color: var(--color-surface);
    object-fit: cover;
    cursor: pointer;
`;

export const InputField = styled.input.attrs((props) => {
    type: props.type
})`
    ${fieldControl}
    width: min(100%, 330px);
    border-bottom: 1px solid #B8B8B8;

    &:focus {
        border-color: var(--color-focus);
    }
`;

export const InputLable = styled.div`
    font-size: 14px;
    color: var(--color-text-secondary);
`;

export const InputProfileLable = styled.div`
    font-size: 10px;
    font-weight: 600;
    margin-top: 15px;
    cursor: pointer;
`;

export const Description = styled.span`
    font-size: 10px;
`;

export const Essential = styled.span`
    color: var(--color-danger-fg);
    font-weight: 600;
    font-size: 14px;
`;

export const FileInput = styled.input`
    display: none;
`;

export const OptionalDataWrapper = styled.div`
    display: flex;
    align-items: flex-start;
    width: 85%;
    gap: 80px;
`;

export const GenderSelectArea = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-top: 15px;
`;

export const GenderButton = styled.button`
    ${buttonDensity}
    width: 50px;
    border: none;
    border-radius: var(--radius-xl);
    font-size: 12px;
    font-weight: 600;
    background-color: #E2E2E2;
`;

export const SubmitButton = styled.button`
    ${buttonDensity}
    width: min(100%, 330px);
    background-color: ${({ disabled }) => (disabled ? "var(--color-surface-secondary)" : "var(--color-primary)")};
    border: none;
    border-radius: var(--radius-xl);
    font-weight: 700;
    color: var(--color-on-primary);
    font-size: 16px;
    margin-top: 20px;
    margin-bottom: 17px;
    cursor: ${({ disabled }) => (disabled ? "" : "pointer")};
`;
