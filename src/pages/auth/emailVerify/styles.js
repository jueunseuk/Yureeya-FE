import { fieldControl } from "@/common/basic/FormControls";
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
    gap: 10px;
    margin-bottom: 10px;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
`;

export const InputField = styled.input.attrs((props) => {
    type: props.type || "text"
})`
    ${fieldControl}
    width: ${({ $width }) => $width};
    border-bottom: 1px solid #B8B8B8;

    &:focus {
        border-color: var(--color-focus);
    }
`;

export const EmailSendButton = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 82px;
    height: 34px;
    border-radius: var(--radius-lg);
    font-size: 14px;
    color: white;
    background-color: black;
    cursor: pointer;
`;

export const LoginNextButton = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: min(100%, 330px);
    height: 40px;
    background-color: ${({ disabled }) => (disabled ? "var(--color-surface-secondary)" : "var(--color-primary)")};
    border-radius: var(--radius-xl);
    font-weight: 700;
    color: var(--color-on-primary);
    font-size: 16px;
    margin-top: 10px;
    cursor: ${({ disabled }) => (disabled ? "" : "pointer")};
`;

export const NavigateText = styled.button`
    color: var(--color-link);
    background: transparent;
    border: 0;
    min-block-size: var(--control-small);
    font-size: 12px;
    font-weight: 600;
    text-decoration: underline;
    margin-top: 10px;
    cursor: pointer;
`;
