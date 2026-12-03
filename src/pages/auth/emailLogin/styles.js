import { fieldControl } from "@/common/basic/FormControls";
import styled from "styled-components";
import logo from "@/assets/branding/logo.svg";

export const Logo = styled.img.attrs({
    src: logo,
    alt: "Logo Image"
})`
    width: min(100%, 260px);
    margin-top: clamp(var(--spacing-8), 10dvh, var(--spacing-20));
    margin-bottom: 40px;
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    margin-bottom: 10px;
`;

export const InputArea = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 10px 0px;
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

export const LoginNextButton = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: min(100%, 330px);
    height: 40px;
    background-color: ${({disabled}) => (disabled ? "var(--color-surface-secondary)" : "var(--color-primary)")};
    border-radius: var(--radius-xl);
    font-weight: 700;
    color: var(--color-on-primary);
    font-size: 16px;
    cursor: ${({ disabled }) => (disabled ? "" : "pointer")};
`;

export const SignupArea = styled.div`
    display: flex;
    gap: 14px;
    margin-top: 10px;
`;

export const GuideText = styled.div`
    font-size: 12px;
`;

export const NavigateText = styled.button`
    color: var(--color-link);
    background: transparent;
    border: 0;
    min-block-size: var(--control-small);
    font-size: 12px;
    font-weight: 600;
    text-decoration: underline;
    cursor: pointer;
`;
