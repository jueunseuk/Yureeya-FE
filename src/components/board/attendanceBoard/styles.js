import { Table as SharedTable, TableRow, TableCell } from "@/common/basic/TableStyles";
import { contentSurface } from "@/common/basic/contentStyles";
import { Button, FormRow, IconButton, TextArea } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const Title = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    font: var(--font-heading-2);
    font-weight: 600;
`;

export const Description = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    font-size: 13px;
    margin-top: 10px;
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    padding-top: 20px;
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: ${({$gap}) => $gap || "10px"};
    align-items: center;
`;

export const TextBox = styled.div`
    font-size: 13px;
    font-weight: 700;
    color: var(--color-secondary);
    padding: 7px 13px;
    background-color: var(--color-secondary-subtle);
    border-radius: var(--radius-lg);
    margin-top: 10px;
`;

export const Table = styled(SharedTable)`
    margin-top: 25px;
`;

export const Row = TableRow;

export const Column = styled(TableCell)`
    background: ${({ $isToday }) => $isToday ? "var(--color-primary-subtle)" : "var(--color-surface)"};
    width: calc(100% / 7);
`;

export const TableBox = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    height: 80px;
    padding: 5px;
`;

export const AttendanceArea = styled.div`
    display: grid;
    gap: var(--spacing-2);
    background: var(--color-secondary-subtle);
    inline-size: 100%;
    padding: var(--spacing-3);
    margin-block-start: var(--spacing-5);
    border-radius: var(--radius-sm);
`;

export const Composer = FormRow;

export const ComposerField = styled.div`
    position: relative;
    min-inline-size: 0;
`;

export const InputField = styled(TextArea)`
    display: block;
    min-block-size: 4rem;
    padding-inline-end: calc(var(--control-target) + var(--spacing-2));
`;

export const RefreshButton = styled(IconButton)`
    position: absolute;
    inset-block-start: var(--spacing-1);
    inset-inline-end: var(--spacing-1);
`;

export const AttendanceButton = styled(Button)``;

export const AttendanceBlock = styled.div`
    display: flex;
    width: 100%;
    gap: var(--spacing-3);
    align-items: flex-start;
    margin-top: var(--spacing-4);
`;

export const UserProfile = styled.img`
    width: 50px;
    height: 50px;
    max-height: 50px;
    border-radius: 50px;
    object-fit: cover;
    cursor: pointer;
`;

export const ContentBox = styled.div`
    display: flex;
    position: relative;
    flex-direction: column;
    padding: 13px 15px;
    background-color: var(--color-secondary-subtle);
    flex: 1;
    min-inline-size: 0;
    overflow-wrap: anywhere;
    border-radius: var(--radius-lg);
    gap: 10px;

    &::before {
        content: "";
        position: absolute;
        top: 18px;
        left: -10px;
        width: 0;
        height: 0;
        border-right: 10px solid var(--color-secondary-subtle);
        border-top: 8px solid transparent;
        border-bottom: 8px solid transparent;
    }
`;

export const IconArea = styled.img`
    width: 9px;
    height: 9px;
`;

export const AttendanceTextBox = styled.div`
    width: 100%;
    background-color: var(--color-surface);
    padding: 10px;
    font-size: 12px;
    font-weight: 500;
`;

export const NoAttendanceWrapper = styled.div`
    margin-top: 20px;
    width: 100%;
    padding-block: var(--spacing-6);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-2);
`;
