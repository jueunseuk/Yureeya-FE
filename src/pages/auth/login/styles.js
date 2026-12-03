import styled from "styled-components";
import logo from "@/assets/branding/logo.svg";

export const Logo = styled.img.attrs({
    src: logo,
    alt: "Logo Image"
})`
    width: min(100%, 260px);
    margin-top: clamp(var(--spacing-8), 10dvh, var(--spacing-20));
`;

export const LoginMethod = styled.div`
    width: min(100%, 300px);
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: var(--spacing-4);
`;

export const KakaoLoginButton = styled.button`
    border: 1px solid transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    width: min(100%, 300px);
    height: 42px;
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: bold;
    background-color: #F9E000;
    cursor: pointer;
`;

export const NaverLoginButton = styled.button`
    border: 1px solid transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    width: min(100%, 300px);
    height: 42px;
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: bold;
    color: white;
    background-color: #03CF5D;
    cursor: pointer;
`;

export const GoogleLoginButton = styled.button`
    border: 1px solid transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    width: min(100%, 300px);
    height: 42px;
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: bold;
    background-color: transparent;
    cursor: pointer;
`;

export const EmailLoginButton = styled.button`
    border: 1px solid transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    width: min(100%, 300px);
    height: 42px;
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: bold;
    color: white;
    background-color: var(--color-primary);
    cursor: pointer;
`;

export const SignupArea = styled.div`
    display: flex;
    gap: 26px;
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
