import { contentSurface } from "@/common/basic/contentStyles";
import { Button as SharedButton, FormRow, TextArea, buttonDensity } from "@/common/basic/FormControls";
import styled from "styled-components";

export const Wrapper = styled.div`
    ${contentSurface}
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$justify}) => $justify || "flex-start"};
    align-items: ${({$align}) => $align || "center"};
    gap: ${({$gap}) => $gap || "5px"};
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: ${({$justify}) => $justify || "center"};
    align-items: ${({$align}) => $align || "flex-start"};
    gap: ${({$gap}) => $gap};
    width: 100%;
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
    text-align: center;
`;

export const Profile = styled.img`
    width: 35px;
    height: 35px;
    border-radius: 35px;
    cursor: pointer;
    object-fit: cover;
`;

export const Icon = styled.img`
    width: ${({$width}) => $width};
    height: ${({$height}) => $height};
`;

export const Contour = styled.hr`
    width: 100%;
    border: 0;
    background-color: var(--color-surface-secondary);
    height: 1px;
    margin-top: 20px;
`;

export const Content = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 20px;
    width: 100%;
    gap: 20px;
`;

export const DescriptionArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 50%;
    padding: 20px 30px;
    background-color: var(--color-secondary-subtle);
    gap: 20px;
`;

export const ImageArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    width: 100%;
`;

export const ImageItem = styled.img`
    width: 100%;
    object-fit: cover;
`;

export const NavigateButton = styled.button`
    ${buttonDensity}
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background-color: var(--color-surface-secondary);
    border: none;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
`;

export const Button = styled.button`
    ${buttonDensity}
    width: 60px;
    border: none;
    border-radius: var(--radius-lg);
    background-color: ${({$bg}) => $bg || "black"};
    font-weight: 700;
    cursor: pointer;
`;

export const CommentWrapper = styled.div`
    width: 100%;
    background-color: var(--color-secondary-subtle);
    padding: 10px;
    margin-bottom: 50px;
`;

export const CommentInputArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
`;

export const CommentForm = FormRow;

export const InputField = styled(TextArea)`
    min-block-size: 4rem;
`;

export const CommentButton = styled(SharedButton)``;

export const CommentList = styled.div`
    display: flex;
    width: 100%;
    flex-direction: column;
    gap: var(--spacing-3);
    padding-block: var(--spacing-3);
`;

export const CommentItem = styled.div`
    display: flex;
    width: 100%;
    min-inline-size: 0;
    padding: var(--spacing-2);
    border-block-start: 1px solid var(--color-divider);
    overflow-wrap: anywhere;
    justify-content: flex-start;
`;

export const FileInput = styled.input`
    display: none;
`;
