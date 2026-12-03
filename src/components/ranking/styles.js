import { contentSurface } from "@/common/basic/contentStyles";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 20px;
`;

export const QuoteWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 15px 20px;
    background-color: var(--color-secondary-subtle);
    gap: 5px;
    border-left: 3px solid var(--color-primary);
`;

export { TabList as TabWrapper, Tab as NavigateText } from "@/common/basic/NavigationControls";

export const TopRankItemWrapper = styled.div`
    display: flex;
    justify-content: center;
    gap: clamp(var(--spacing-1), 2vw, var(--spacing-4));
    > * { min-inline-size: 0; }
    align-items: flex-end;
    width: 100%;
    position: relative;
`;

export const RankItemWrapper = styled.div`
    align-self: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    width: min(100%, 36rem);
`;

export const TopRankItem = styled.div`
    width: 180px;
    border-radius: var(--radius-lg);
    transition: background-color var(--transition-fast), color var(--transition-fast);
    gap: 10px;
`;

export const RestRankItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 10px;
    border-radius: var(--radius-md);
    gap: 10px;
`;

export const ProfileImage = styled.img`
    width: ${({$w}) => $w || "100%"};
    height: ${({$h}) => $h || "100%"};
    border-radius: ${({$r}) => $r || "100%"};
    object-fit: cover;
    cursor: pointer;
    border: 3px solid ${({$c}) => $c || "none"};
`;
