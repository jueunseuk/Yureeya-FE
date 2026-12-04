import { Toast } from "@/common/basic/Toast";
import * as S from "./styles";
import * as M from "@/apis/manager";
import DeleteModal from "@/components/modal/postDelete";
import GalleryUpdate from "@/components/modal/galleryUpdate";
import more from "@/assets/icon/gallery/more.svg";
import cancel from "@/assets/icon/etc/cancel.svg";
import useUserInfo from "@/hooks/localStorage";
import ComplaintUpload from "../complaintUpload";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CopyToClipboard } from 'react-copy-to-clipboard';

const MoreOption = ({formData, type}) => {
    const user = useUserInfo();
    const navigate = useNavigate();
    const location = useLocation();
    const [isOptionOpen, setIsOptionOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isComplaintModalOpen, setIsComplaintModalOpen] = useState(false);
    const [isCopy, setIsCopy] = useState(false);
    const currentUrl = window.location.href;
    
    const handleOpenOption = () => {
        setIsOptionOpen((prev) => !prev);
    }

    const handleEdit = () => {
        if(type === "event") return "이벤트는 수정할 수 없습니다.";
        
        if (type === "gallery") {
            setIsEditModalOpen(true);
        } else if(type === "announcement") {
            navigate(`/edit/announcement/${formData.announcementId}`);
        } else {
            navigate(`/edit/post/${formData.postId}`);
        }
    };

    const forceDelete = async () => {
        try {
            if(type === "announcement" || type === "event") return;
            
            if(type === "gallery") {
                await M.deleteForce("gallery", formData.galleryId);
            } else {
                await M.deleteForce("post", formData.postId);
            }

            alert("강제 삭제 완료");
            navigate(-1);
        } catch(error) {

        }
    };
    
    const handleDelete = () => {
        setIsDeleteModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsDeleteModalOpen(false);
        setIsEditModalOpen(false);
    }

    const handleShareClick = () => {
        setIsOptionOpen(false);
        setIsCopy(true)
        setTimeout(() => {
            setIsCopy(false)
        }, 2000);
    }

    const getId = (type) => {
        if (type === "gallery") {
            return formData.galleryId;
        } else if(type === "announcement") {
            return formData.announcementId;
        } else if(type === "event") {
            return formData.eventId;
        } else {
            return formData.postId;
        }
    }

    if (!user?.userId) return null;

    return (
        <>
            {isComplaintModalOpen && <ComplaintUpload onClose={() => setIsComplaintModalOpen(false)} resourceUrl={location.pathname} resourceType={type} />}
            {isDeleteModalOpen && <DeleteModal onClose={handleCloseModal} id={getId(type)} type={type}/>}
            {isEditModalOpen && (
                type === "gallery" 
                    ? <GalleryUpdate onClose={handleCloseModal} prevData={formData} /> : null)}
            <S.MoreOptionWrapper>
                <S.MoreIcon $size="small" onClick={handleOpenOption} aria-label="더보기" aria-expanded={isOptionOpen}><img src={isOptionOpen ? cancel : more} alt="" /></S.MoreIcon>
                {isOptionOpen && (
                    <S.OptionBox>
                        {(user.userId === formData.authorId || user.userId === formData.userId) && (
                            <>
                                <S.OptionButton onClick={handleEdit}>수정</S.OptionButton>
                                <S.OptionButton onClick={handleDelete}>삭제</S.OptionButton>
                            </>
                        )}
                        {(user.role === "ADMIN" || user.role === "MANAGER") && (
                            <S.OptionButton onClick={forceDelete}>삭제(관리자용)</S.OptionButton>
                        )}
                        <S.OptionButton onClick={() => setIsComplaintModalOpen(true)}>게시글 신고</S.OptionButton>
                        <CopyToClipboard text={currentUrl} onCopy={handleShareClick}>
                            <S.OptionButton>링크 복사</S.OptionButton>
                        </CopyToClipboard>
                    </S.OptionBox>
                )}
            </S.MoreOptionWrapper>
            {isCopy && <Toast $tone="success">클립보드에 복사 완료!</Toast>}
        </>
    );
}

export default MoreOption;
