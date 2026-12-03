import { buttonDensity } from "@/common/basic/FormControls";
import { fieldControl } from "@/common/basic/FormControls";
import styled from "styled-components";
import Modal, { ModalPanel } from "@/common/basic/Modal";

export const Wrapper = Modal;

export const Content = styled(ModalPanel)`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    max-width: 100%;
    max-height: 85vh;
    gap: 20px;
    box-sizing: border-box;
    overflow-y: auto;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$jc}) => $jc || "flex-start"};
    align-items: ${({$ai}) => $ai || "flex-start"};
    gap: ${({$gap}) => $gap};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: ${({$jc}) => $jc || "flex-start"};
    align-items: ${({$ai}) => $ai || "flex-start"};
    gap: ${({$gap}) => $gap};
`;

export const Text = styled.span`
    font-size: ${({$size}) => $size || "15px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const ModalHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding-bottom: 15px;
    border-bottom: 1px solid #D7D5C6;
`;

export const CloseButton = styled.button`
    padding: 0;
    border: none;
    background-color: transparent;
    color: var(--color-text-secondary);
    font-size: 28px;
    line-height: 1;
    cursor: pointer;

    &:hover {
        color: var(--color-text-primary);
    }
`;

export const QuestionArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 15px;
    padding: 18px;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    box-sizing: border-box;
`;

export const Status = styled.span`
    padding: 3px 8px;
    border-radius: var(--radius-sm);
    background-color: ${({$bg}) => $bg};
    color: ${({$color}) => $color};
    font-size: 11px;
    font-weight: 700;
`;

export const Sand = styled.span`
    flex-shrink: 0;
    padding: 4px 9px;
    border-radius: var(--radius-sm);
    background-color: #EDE2B8;
    color: #806D2D;
    font-size: 11px;
    font-weight: 700;
`;

export const UserArea = styled.div`
    display: flex;
    align-items: center;
    width: fit-content;
    gap: 8px;
    cursor: pointer;
`;

export const ProfileImage = styled.img`
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background-color: var(--color-surface-secondary);
    object-fit: cover;
`;

export const QuestionContent = styled.div`
    width: 100%;
    min-height: 60px;
    color: #444444;
    font-size: 14px;
    line-height: 1.7;
    white-space: pre-wrap;
    word-break: break-word;
`;

export const AnswerTitleArea = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    gap: 7px;
`;

export const AnswerList = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: 300px;
    min-height: 100px;
    gap: 10px;
    overflow-y: auto;
`;

export const AnswerItem = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 15px;
    gap: 12px;
    border: 1px solid ${({$adopted}) => $adopted ? "#57B97A" : "#D7D5C6"};
    border-left: 5px solid ${({$adopted}) => $adopted ? "#57B97A" : "var(--color-primary)"};
    border-radius: var(--radius-md);
    background-color: ${({$adopted}) => $adopted ? "#F1FAF3" : "var(--color-surface)"};
    box-sizing: border-box;
`;

export const AnswerHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
`;

export const AnswerContent = styled.div`
    width: 100%;
    color: #444444;
    font-size: 13px;
    line-height: 1.7;
    white-space: pre-wrap;
    word-break: break-word;
`;

export const AdoptButton = styled.button`
    ${buttonDensity}
    border: 1px solid #57B97A;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    color: #45A467;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;

    &:hover {
        background-color: #F1FAF3;
    }
`;

export const AdoptedBadge = styled.span`
    padding: 2px 7px;
    border-radius: var(--radius-sm);
    background-color: #57B97A;
    color: white;
    font-size: 10px;
    font-weight: 700;
`;

export const AdoptedDate = styled.span`
    align-self: flex-end;
    color: #57B97A;
    font-size: 10px;
`;

export const EmptyArea = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 90px;
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
`;

export const AnswerUploadArea = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 10px;
    padding-top: 15px;
    border-top: 1px solid #D7D5C6;
`;

export const AnswerInput = styled.textarea`
    ${fieldControl}
    width: 100%;
    height: 100px;
    padding: 12px;
    border-radius: var(--radius-md);
    resize: none;
    font-family: inherit;
    line-height: 1.6;
    box-sizing: border-box;

    &:focus {
        outline: 1px solid var(--color-primary);
    }
`;

export const Button = styled.button`
    ${buttonDensity}
    align-self: center;
    background-color: ${({$bg}) => $bg};
    border: none;
    border-radius: var(--radius-xl);
    font-weight: 700;
    font-size: 16px;
    color: white;
    cursor: ${({disabled}) => disabled ? "not-allowed" : "pointer"};
    opacity: ${({disabled}) => disabled ? "0.5" : "1"};
`;

export const Loading = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: min(100%, 500px);
    height: 200px;
    border-radius: var(--radius-lg);
    background-color: var(--color-secondary-subtle);
`;
