import { Outlet } from "react-router-dom";
import styled from "styled-components";

const SignupLayout = () => {
    return (
        <SignupBackGround>
            <Outlet />
        </SignupBackGround>
    );
}

export default SignupLayout;

const SignupBackGround = styled.div`
    width: min(100%, 27rem);
    min-height: 100dvh;
    padding: var(--spacing-4) var(--layout-gutter);
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    background-color: var(--color-surface);
    margin: 0px;
`;
