import * as A from "@/apis/announcement";
import * as S from "./styles";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { formatDate } from "@/util/dateFormatter";
import { SkeletonItem } from "@/common/skeleton/Skeleton";
import useUserInfo from "@/hooks/localStorage";

const AnnouncementSummary = () => {
    const user = useUserInfo();
    const [announcementData, setAnnouncementData] = useState([]);
    const [recentData, setRecentData] = useState([]);
    const [skeleton, setSkeleton] = useState(true);
    const navigate = useNavigate();

    const handleNavigatePost = (id) => {
        navigate(`/announcement/${id}`);
    }

    const fetchPosts = async () => {
        try {
            setSkeleton(true);
            const response = await A.getFixedAnnouncementList();
            setAnnouncementData(response.data);
        } catch(error) {
            
        } finally {
            setSkeleton(false);
        }
    }

    const fetchRecentAnnouncement = async () => {
        if(!user) return;
        try {
            const form = {
                "page": 0,
                "size": 5,
                "sort": "createdAt",
                "direction": "DESC"
            }
            const response = await A.getAnnouncementList(form);
            setRecentData(response.data.content);
        } catch(error) {
            
        }
    };
    
    useEffect(() => {
        fetchRecentAnnouncement();
        fetchPosts();
    }, []);

    return (
        <>
            <S.Wrapper>
                <S.TitleArea>
                    <S.Text as="h2">공지사항</S.Text>
                    <S.Action type="button" onClick={() => navigate("/announcement")}>더보기</S.Action>
                </S.TitleArea>
                <S.Table data-table-density="compact" data-table-interactive="" aria-label="공지사항" aria-busy={skeleton} role="table">
                    <colgroup>
                        <col style={{ width: "15%" }} />
                        <col style={{ width: "65%" }} />
                        <col style={{ width: "10%" }} />
                        <col style={{ width: "10%" }} />
                    </colgroup>
                    <tbody role="rowgroup">
                        {recentData.map((announcement) => (
                            <S.Row role="row" key={announcement.announcementId}>
                                    <S.FirstColumn role="cell"><S.Text>[ {announcement.name} ]</S.Text></S.FirstColumn>
                                    <S.Column role="cell" $align={"left"}><S.RowAction type="button" onClick={() => handleNavigatePost(announcement.announcementId)}>{announcement.title}</S.RowAction></S.Column>
                                    <S.Column role="cell" $align={"left"}><S.RowAction type="button" onClick={() => navigate(`/users/${announcement.userId}`)}>{announcement.nickname}</S.RowAction></S.Column>
                                    <S.Column role="cell"><S.Text $color={"var(--color-text-secondary)"}>{formatDate(announcement.createdAt, 3)}</S.Text></S.Column>
                                </S.Row>
                        ))}
                        {skeleton ? 
                            Array.from({ length: 5 }).map((_, index) => (
                                <S.Row role="row" key={index}>
                                    <S.FirstColumn role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.FirstColumn>
                                    <S.Column role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.Column>
                                    <S.Column role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.Column>
                                    <S.Column role="cell"><SkeletonItem $width="100%" $height="15px" $radius={"5px"} /></S.Column>
                                </S.Row>
                            ))
                            : announcementData.map((announcement) => (
                                <S.Row role="row" key={announcement.announcementId}>
                                    <S.FirstColumn role="cell"><S.Text>[ {announcement.name} ]</S.Text></S.FirstColumn>
                                    <S.Column role="cell" $align={"left"}><S.RowAction type="button" onClick={() => handleNavigatePost(announcement.announcementId)}>{announcement.title}</S.RowAction></S.Column>
                                    <S.Column role="cell" $align={"left"}><S.RowAction type="button" onClick={() => navigate(`/users/${announcement.userId}`)}>{announcement.nickname}</S.RowAction></S.Column>
                                    <S.Column role="cell"><S.Text $color={"var(--color-text-secondary)"}>{formatDate(announcement.createdAt, 3)}</S.Text></S.Column>
                                </S.Row>
                        ))}
                    </tbody>
                </S.Table>
            </S.Wrapper>
        </>
    );
}

export default AnnouncementSummary;
