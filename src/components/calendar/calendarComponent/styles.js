import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    padding-top: 20px;
    margin-bottom: 25px;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    gap: ${({$gap}) => $gap};
    align-items: ${({$align}) => $align || "center"};
    justify-content: ${({$justify}) => $justify || "center"};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: ${({$gap}) => $gap || "10px"};
    align-items: ${({$align}) => $align};
    justify-content: ${({$justify}) => $justify};
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const Legend = styled.div`
    display: flex;
    gap: 5px;
    align-items: center;
`;

export const CalendarWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: min(100%, 800px);
`;

export const DayWrapper = styled.div`
    width: 100%;
    display: flex;
    gap: 5px;
    margin-bottom: 5px;
`;

export const DayItem = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 13px;
    font-weight: 700;
    width: 110px;
    border: 2px solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    padding: 8px;
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const DateWrapper = styled.div`
    position: relative;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 5px;
`;

export const DateItem = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 10px;
    width: 110px;
    min-height: 120px;
    border: ${({$border}) => $border} black solid;
    border-radius: var(--radius-sm);
    padding: 8px;
    background-color: ${({$bg}) => $bg || ""};
    transition: transform 0.1s ease, box-shadow 0.2s ease;

    .calendar-text {
        display: none;
    }

    ${({ $hoverable }) =>
        $hoverable &&
        `&:hover {
          transform: translateY(-5px) scale(1.3);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          z-index: 1;
        }

        &:hover .date-content {
            color: var(--color-text-primary);
            flex-direction: column;
            gap: 5px;
        }

        &:hover .calendar-text {
            display: block;
            word-break: keep-all;
        }
    `}
`;

export const ScheduleWrapper = styled.div`
    display: flex;
    gap: 5px;
    align-items: center;
    justify-content: flex-start;
    cursor: pointer;
`;

export const Circle = styled.div`
    width: 6px;
    min-width: 6px;
    height: 12px;
    border-radius: var(--radius-lg);
    background-color: ${({$bg}) => $bg};
`;
