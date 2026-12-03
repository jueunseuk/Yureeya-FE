import styled from "styled-components";
import { media } from "@/styles/breakpoint";

export const Journal = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(var(--spacing-6), 4vw, var(--spacing-12));
    min-inline-size: 0;
`;

export const Notice = styled.div`
    border-block-start: 2px solid var(--color-primary);
    background: var(--color-surface);
    padding-inline: var(--spacing-3);

    ${media.tablet} { padding-inline: var(--spacing-4); }
`;

export const Feed = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-6);
    align-items: start;

    ${media.tablet} {
        grid-template-columns: minmax(0, 1.9fr) minmax(14rem, 1fr);
        gap: var(--spacing-5);
    }
`;

export const CommunityRail = styled.aside`
    min-inline-size: 0;
    padding: 0 var(--spacing-3) var(--spacing-3);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    gap: var(--spacing-3);
    background: var(--color-secondary-subtle);

    ${media.mobile} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--spacing-4);
    }

    ${media.tablet} {
        grid-template-columns: minmax(0, 1fr);
        padding-inline: var(--spacing-4);
    }
`;

export const Music = styled.section`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-3);
    min-inline-size: 0;
    padding-block-start: var(--spacing-4);
    border-block-start: 2px solid var(--color-primary);
`;

export const MusicSpread = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-4);

    ${media.tablet} { grid-template-columns: minmax(0, 1.6fr) minmax(14rem, 1fr); }
`;

export const ArchiveRail = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--spacing-3);
`;

export const ArchiveLink = styled.a`
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: var(--spacing-3);
    padding: var(--spacing-2);
    background: var(--color-surface-secondary);
    color: var(--color-text-primary);
    text-decoration: none;
    transition: background-color var(--transition-fast);

    &:hover { background: var(--color-surface-hover); }
    img { display: block; object-fit: cover; }
    strong { display: block; font: var(--font-title-1); }
    small { display: block; color: var(--color-text-secondary); font: var(--font-caption); }
`;

export const Conversation = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-5);
    align-items: start;

    ${media.tablet} { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`;

export const Polls = styled.section`
    min-inline-size: 0;
    border-block: 1px solid var(--color-divider);
    padding-block: var(--spacing-3);
`;
