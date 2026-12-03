import { Outlet } from "react-router-dom";
import styled from "styled-components";

const BackGround = () => {
    return (
        <BackGroundWrapper>
            <Outlet />
        </BackGroundWrapper>
    );
}

export default BackGround;

const BackGroundWrapper = styled.div`
    width: 100%;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: var(--color-background);
`;
