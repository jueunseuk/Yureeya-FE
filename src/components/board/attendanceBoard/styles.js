import { contentSurface } from "@/common/basic/contentStyles";
import { fieldControl } from "@/common/basic/FormControls";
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

export const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    margin-top: 25px;
`;

export const Row = styled.tr`
    border: 1px solid var(--color-border-strong);
    width: 100%;
`;

export const Column = styled.td`
    font-size: ${({$size}) => $size || "13px"};
    background-color: ${({$isToday}) => ($isToday ? "var(--color-surface-secondary)" : "var(--color-surface)")};
    width: min(100%, 350px);
    padding: 8px;
    text-align: ${({$align}) => $align || "center"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
    border: 1px solid var(--color-border-strong);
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
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: var(--color-secondary-subtle);
    width: 100%;
    padding: 10px;
    margin-top: 25px;
`;

export const InputField = styled.textarea`
    ${fieldControl}
    width: min(100%, 735px);
    height: 65px;
    min-height: 65px;
    max-height: 130px;
    padding: 10px;
    resize: vertical;
`;

export const AttendanceButton = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 65px;
    height: 65px;
    background-color: ${({disabled}) => (disabled ? "var(--color-surface-secondary)" : "var(--color-primary)")};
    font-weight: 700;
    color: var(--color-on-primary);
    font-size: 13px;
    cursor: ${({ disabled }) => (disabled ? "" : "pointer")};
`;

export const AttendanceBlock = styled.div`
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: flex-start;
    margin-top: 20px;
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
    width: min(100%, 750px);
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
    height: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
`;

export const Icon = styled.img`
    width: ${({$width}) => $width || "15px"};
    height: ${({$height}) => $height || "15px"};
    cursor: pointer;
    position: absolute;
    top: 10px;
    inset-inline-end: var(--spacing-3);
`;
