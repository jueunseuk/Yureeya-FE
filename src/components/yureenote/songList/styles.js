import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    width: 100%;
    border: 1px solid var(--color-border);
    padding: 30px;
`;

export const BackButton = styled.button`
    ${buttonDensity}
    margin-bottom: 20px;
    border: none;
    background: none;
    color: var(--color-text-secondary);
    font-size: 13px;
    cursor: pointer;

    &:hover {
        color: var(--color-text-primary);
        text-decoration: underline;
    }
`;

export const AlbumHeader = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 20px;
    margin-bottom: 30px;
`;

export const AlbumImagePlaceholder = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 140px;
    height: 140px;
    flex-shrink: 0;
    border-radius: var(--radius-md);
    background-color: var(--color-secondary-subtle);
    color: var(--color-text-muted);
    font-size: 13px;
`;

export const SongBox = styled.div`
    width: 100%;
    border-top: 1px solid var(--color-border);
`;

export const SongRow = styled.div`
    display: grid;
    grid-template-columns: 45px 1fr 100px;
    align-items: center;
    gap: 15px;
    padding: 14px 12px;
    border-bottom: 1px solid var(--color-border);
    cursor: pointer;

    &:hover {
        background-color: var(--color-surface-hover);
    }
`;

export const TitleBadge = styled.div`
    padding: 2px 5px;
    border: 1px solid var(--color-primary);
    border-radius: var(--radius-sm);
    color: var(--color-primary);
    font-size: 9px;
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
`;

export const IntroductionArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    max-width: 700px;
`;

export const AlbumIntroduction = styled.div`
    color: var(--color-text-secondary);
    font-size: 13px;
    line-height: 21px;
    white-space: pre-wrap;
    word-break: keep-all;
    overflow: hidden;

    ${({$expanded}) => !$expanded && `
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
    `}
`;

export const IntroductionButton = styled.button`
    ${buttonDensity}
    border: none;
    background: none;
    color: var(--color-secondary);
    font-size: 12px;
    cursor: pointer;

    &:hover {
        text-decoration: underline;
    }
`;
