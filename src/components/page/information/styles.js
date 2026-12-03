import styled from "styled-components";

export const Wrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
`;

export const HorizontalWrapper = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: ${({$jc}) => $jc || "center"};
    align-items: ${({$ai}) => $ai || "center"};
    gap: ${({$gap}) => $gap};
    width: 100%;
`;

export const VerticalWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: ${({$jc}) => $jc || "center"};
    align-items: ${({$ai}) => $ai || "center"};
    gap: ${({$gap}) => $gap};
    width: 100%;
`;

export const FieldWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 8px 5px;
    
    &:hover {
        scale: 1.01;
    }
`;

export const ColumnFieldWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
    padding: 8px 5px;
    
    &:hover {
        scale: 1.01;
    }
`;

export const Text = styled.div`
    font-size: ${({$size}) => $size || "13px"};
    font-weight: ${({$weight}) => $weight || "400"};
    color: ${({$color}) => $color || "var(--color-text-primary)"};
`;

export const ProfileImage = styled.img.attrs({
    alt: ""
})`
    width: 150px;
    height: 150px;
    border: 3px solid var(--color-primary);
    border-radius: 150px;
    object-fit: cover;

    &: hover {
        cursor: pointer;
    }
`;

export const Icon = styled.img.attrs((props) => {
    src: props.src
    alt: "Icon"
})`
    width: ${({$width}) => $width || "12px"};
    height: ${({$height}) => $height || "12px"};

    &: hover {
        cursor: pointer;
    }
`;

export const DotLine = styled.div`
    flex: 1;
    border-bottom: 1px dotted var(--color-border-strong);
    margin: 0 20px;
    user-select: none;
`;
