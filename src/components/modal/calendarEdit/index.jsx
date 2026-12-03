import { IconButton } from "@/common/basic/FormControls";
import * as C from "@/apis/calendar";
import * as S from "./styles";
import cancel from "@/assets/icon/gallery/cancel.svg";
import edit from "@/assets/icon/etc/edit.svg";
import help from "@/assets/icon/gallery/help.svg";
import uploadFile from "@/assets/icon/gallery/upload_file.png";
import { useRef, useState } from "react";

const now = new Date();
const pad = (n) => n.toString().padStart(2, '0');
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

const CalendarEdit = ({onClose, item}) => {
    const fileInputRef = useRef(null);
    const [imagePreview, setImagePreview] = useState(item.imageUrl);
    const [file, setFile] = useState(null);
    const [calendarId, setCalendarId] = useState(item.calendarId);
    const [title, setTitle] = useState(item.title);
    const [description, setDescription] = useState(item?.description);
    const [link1, setLink1] = useState(item.link1 ? item.link1 : null);
    const [link2, setLink2] = useState(item.link2 ? item.link2 : null);
    const [date, setDate] = useState(item.date);
    const [type, setType] = useState(item.type);
    
    const requestCalenarUpdate = async () => {
        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("date", date);
            formData.append("type", type);
            formData.append("calendarId", calendarId);
            if(imagePreview) formData.append("imageUrl", imagePreview);
            if(link1) formData.append("link1", link1);
            if(link2) formData.append("link2", link2);
            if(file) formData.append("file", file);

            await C.editCalendar(calendarId, formData);
            alert("일정 수정 완료!");
            window.location.reload();
        } catch(error) {

        }
    };

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const previewUrl = URL.createObjectURL(file);
        setFile(file);
        setImagePreview(previewUrl);

        event.target.value = "";
    };

    const handleRemoveImage = () => {
        setFile(null);
        setImagePreview("");
    };

    const handleClickFileUpload = () => {
        fileInputRef.current.click();
    };

    return (
        <>
            <S.Wrapper label="일정 수정" onDismiss={onClose}>
                <S.Content>
                    <S.HorizontalWrapper $justify={"space-between"}>
                        <S.TooltipWrapper>
                            <S.Icon src={help} $width={"15px"} $height={"15px"}></S.Icon>
                            <S.TooltipText>
                                <p style={{fontSize: "16px", fontWeight:"700"}}>캘린더 업로드 가이드</p>
                                <br />
                                <p style={{fontSize:"14px"}}>1. 일정 이름은 최대한 간단하게 나타내면 좋아요.</p>
                                <p style={{fontSize:"14px"}}>2. 일정 설명은 자세한 시각, 장소 등을 전부 알려주세요.</p>
                                <p style={{fontSize:"14px"}}>3. 일정 타입은 꼭 일정의 성격에 맞게 분류해주세요.</p>
                            </S.TooltipText>
                        </S.TooltipWrapper>
                        <S.Icon src={edit} $width={"25px"} $height={"25px"}></S.Icon>
                        <IconButton onClick={onClose} aria-label="닫기"><img src={cancel} alt="" /></IconButton>
                    </S.HorizontalWrapper>
                    <S.InputArea>
                        <S.HorizontalWrapper>
                            <S.Text $size={"16px"} $weight={"700"}>일정 이름</S.Text>
                        </S.HorizontalWrapper>
                        <S.InputTitle aria-label="제목" value={title} onChange={(e) => setTitle(e.target.value)}></S.InputTitle>
                    </S.InputArea>
                    <S.InputArea>
                        <S.HorizontalWrapper>
                            <S.Text $size={"16px"} $weight={"700"}>일정 설명</S.Text>
                        </S.HorizontalWrapper>
                        <S.InputDesc aria-label="설명" value={description} onChange={(e) => setDescription(e.target.value)}></S.InputDesc>
                    </S.InputArea>
                    <S.InputArea>
                        <S.HorizontalWrapper>
                            <S.Text $size={"16px"} $weight={"700"}>참고 이미지</S.Text>
                        </S.HorizontalWrapper>
                        <S.FileArea>
                            <S.FileUploadButton $imageUrl={uploadFile} onClick={handleClickFileUpload}></S.FileUploadButton>
                            {imagePreview && (<S.FileItem
                                    src={imagePreview}
                                    alt="preview"
                                    onClick={handleRemoveImage}
                                />
                            )}
                        </S.FileArea>
                        <S.FileInput type="file" accept="image/png, image/jpg, image/jpeg" ref={fileInputRef} onChange={handleImageChange}/>
                    </S.InputArea>
                    <S.InputArea>
                        <S.HorizontalWrapper>
                            <S.Text $size={"16px"} $weight={"700"}>관련 링크 1</S.Text>
                        </S.HorizontalWrapper>
                        <S.InputLink value={link1} onChange={(e) => setLink1(e.target.value)}></S.InputLink>
                    </S.InputArea>
                    <S.InputArea>
                        <S.HorizontalWrapper>
                            <S.Text $size={"16px"} $weight={"700"}>관련 링크 2</S.Text>
                        </S.HorizontalWrapper>
                        <S.InputLink value={link2} onChange={(e) => setLink2(e.target.value)}></S.InputLink>
                    </S.InputArea>
                    <S.InputArea>
                        <S.HorizontalWrapper>
                            <S.Text $size={"16px"} $weight={"700"}>일정 날짜</S.Text>
                        </S.HorizontalWrapper>
                        <S.InputDate aria-label="일정 날짜" value={date} onChange={(e) => setDate(e.target.value)}></S.InputDate>
                    </S.InputArea>
                    <S.InputArea>
                        <S.HorizontalWrapper>
                            <S.Text $size={"16px"} $weight={"700"}>일정 타입</S.Text>
                        </S.HorizontalWrapper>
                        <S.InputType size={1} value={type} onChange={(e) => setType(e.target.value)}>
                            <S.Option value="BROADCAST">방송</S.Option>
                            <S.Option value="RADIO">라디오</S.Option>
                            <S.Option value="CONCERT">콘서트</S.Option>
                            <S.Option value="UNIV">대학 행사</S.Option>
                            <S.Option value="FESTIVAL">페스티벌</S.Option>
                            <S.Option value="ANNIVERSARY">기념일</S.Option>
                            <S.Option value="BIRTHDAY">생일</S.Option>
                            <S.Option value="RELEASE">앨범 발매</S.Option>
                            <S.Option value="SALE">판매</S.Option>
                            <S.Option value="ETC">기타</S.Option>
                        </S.InputType>
                    </S.InputArea>
                    <S.SubmitButton disabled={title.length < 5 ||
                        title.length > 25 ||
                        description.length < 5 ||
                        date.length === 0 ||
                        type.length === 0}
                        onClick={requestCalenarUpdate}
                    >일정 수정하기</S.SubmitButton>
                </S.Content>
            </S.Wrapper>
        </>
    );
}

export default CalendarEdit;
