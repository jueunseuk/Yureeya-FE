import { TableHeadCell, TableState } from "@/common/basic/TableStyles";
import { buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    width: 100%;
    border: 1px solid var(--color-border);
    padding: clamp(var(--spacing-3), 3vw, var(--spacing-6));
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

export const SongHeader = styled.div`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-3);

    > :first-child { flex: none; max-inline-size: 34%; }
    > :last-child { min-inline-size: 0; }
    padding-bottom: 30px;
    border-bottom: 1px solid var(--color-border);
`;

export const SongImagePlaceholder = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 160px;
    height: 160px;
    flex-shrink: 0;
    border-radius: var(--radius-md);
    background-color: var(--color-secondary-subtle);
    color: var(--color-text-muted);
    font-size: 13px;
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

export const Introduction = styled.div`
    max-width: 650px;
    color: var(--color-text-secondary);
    font-size: 13px;
    line-height: 20px;
    white-space: pre-wrap;
`;

export const MusicLink = styled.a`
    display: inline-flex;
    align-items: center;
    min-height: 30px;
    padding: 0 12px;
    border: 1px solid var(--color-primary);
    border-radius: var(--radius-sm);
    color: var(--color-secondary);
    font-size: 12px;
    text-decoration: none;

    &:hover {
        background-color: var(--color-secondary-subtle);
    }
`;

export const Section = styled.div`
    display: flex;
    flex-direction: column;
    gap: 17px;
    padding: 27px 0;
    border-bottom: 1px solid var(--color-border);
`;

export const CreditRole = styled(TableHeadCell)`
    inline-size: clamp(5rem, 22%, 8rem);
    color: var(--color-text-secondary);
`;

export const CreatorBox = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
    gap: 7px;
`;

export const CreatorName = styled.div`
    padding: 4px 9px;
    border-radius: var(--radius-sm);
    background-color: var(--color-secondary-subtle);
    color: var(--color-secondary);
    font-size: 12px;
`;

export const Lyrics = styled.div`
    padding: 22px;
    border-radius: var(--radius-md);
    background-color: var(--color-surface-secondary);
    color: var(--color-text-secondary);
    font-size: 14px;
    line-height: 28px;
    white-space: pre-wrap;
`;

export const EmptySection = TableState;

export const MessageBox = styled.div`
    width: 100%;
    padding: 80px 0;
    color: var(--color-text-secondary);
    font-size: 14px;
    text-align: center;
`;
