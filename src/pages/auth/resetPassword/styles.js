import { fieldControl } from "@/common/basic/FormControls";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";
import logo from "@/assets/branding/logo2.svg";

export const Logo = styled.img.attrs({
    src: logo,
    alt: "Logo Image"
})`
    width: 120px;
    margin-top: 17px;
`;

export const Title = styled.div`
    display: flex;
    font: var(--font-heading-2);
    font-weight: 800;
    margin-top: clamp(var(--spacing-6), 8dvh, var(--spacing-16));
    margin-bottom: 10px;
`;

export const GuideText = styled.div`
    display: flex;
    font-size: 14px;
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    margin-top: var(--spacing-4);
    gap: 20px;
    margin-bottom: 10px;
`;

export const InputArea = styled.div`
    display: flex;
    flex-direction: column;
`;

export const InputGuideText = styled.div`
    font-size: 14px;
    color: var(--color-text-secondary);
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

export const LoginNextButton = styled.button`
    ${buttonDensity}
    display: flex;
    justify-content: center;
    align-items: center;
    width: min(100%, 330px);
    background-color: ${({ disabled }) => (disabled ? "var(--color-surface-secondary)" : "var(--color-primary)")};
    border: none;
    border-radius: var(--radius-xl);
    font-weight: 700;
    color: var(--color-on-primary);
    font-size: 16px;
    margin-top: 10px;
    cursor: ${({ disabled }) => (disabled ? "" : "pointer")};
`;

export const SignupArea = styled.div`
    display: flex;
    gap: 14px;
    margin-top: 10px;
`;

export const NavigateText = styled.button`
    color: var(--color-link);
    background: transparent;
    border: 0;
    min-block-size: var(--control-small);
    font-size: 12px;
    text-decoration: underline;
    font-weight: 600;
    cursor: pointer;
`;

export const Essential = styled.span`
    color: var(--color-danger-fg);
    font-weight: 600;
    font-size: 14px;
`;
