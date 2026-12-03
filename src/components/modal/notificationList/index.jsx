import * as S from "./styles";
import * as BC from "@/common/basic/BasicComponent";
import * as N from "@/apis/notification";
import cancel from "@/assets/icon/etc/cancel.svg";
import { useEffect, useState } from "react";
import { formatDate } from "@/util/dateFormatter";
import { useNavigate } from "react-router-dom";
import useUserInfo from "@/hooks/localStorage";

const NotificationList = ({onClose}) => {
    const user = useUserInfo();
    const navigate = useNavigate();
    const [notificationData, setNotificationData] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchNotificationList = async () => {
        if(!user) return;
        try {
            const response = await N.getAllNotificationList();
            setNotificationData(response.data);
        } catch(error) {

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotificationList();
    }, []);

    const handleNavigate = (type, targetId) => {
        switch(type) {
            case "SYSTEM" : navigate(`/users/${targetId}`); break;
            case "USER" : navigate(`/users/${targetId}`); break;
            case "RANKING" : navigate("/ranking"); break;
            case "POLL" : navigate("/poll"); break;
            case "ANNOUNCEMENT" : navigate(`/announcement/${targetId}`); break;
            case "EVENT" : navigate("/event"); break;
            case "ACHIEVEMENT" : navigate("/user/achievement"); break;
        }
    };

    return (
        <S.Wrapper aria-label="알림 목록">
            <BC.HorizontalWrapper $jc={"space-between"} style={{width: "100%", borderBottom: "1px solid var(--color-divider)", paddingBottom: "5px", marginBottom: "5px"}}>
                <BC.Icon src={cancel} style={{visibility: "hidden"}} />
                <BC.VerticalWrapper>
                    <BC.Text as="span" $size={"15px"} $weight={"600"} style={{alignSelf: "center"}}>알림</BC.Text>
                    <BC.Text as="span" $size={"11px"} $color={"var(--color-text-muted)"}>한 달이 지난 알림은 자동으로 삭제됩니다.</BC.Text>
                </BC.VerticalWrapper>
                <S.Close type="button" onClick={onClose} aria-label="알림 닫기">×</S.Close>
            </BC.HorizontalWrapper>
            <BC.VerticalWrapper $ai={"flex-start"} $jc={"flex-start"} $gap={"6px"}>
                {(loading || notificationData.length === 0) ?
                <BC.EmptyBox $w={"100%"} $h={"100px"} $size={"13px"}>현재 알림이 없어요..</BC.EmptyBox>
                :
                notificationData.map((notification) => (
                    <S.NotificationItem type="button" key={notification.notificationId}
                        onClick={() => handleNavigate(notification.type, notification.targetId)}
                    >
                        <BC.Text as="span" $size={"11px"} $weight={"600"}>{formatDate(notification.createdAt, 7)}</BC.Text>
                        <BC.Text as="span"><BC.Text as="span" $size={"11px"} $weight={"600"} style={{backgroundColor: "var(--color-surface-secondary)", padding: "1px 3px", borderRadius: "3px", display: "inline", marginRight: "5px"}}>{notification.type}</BC.Text>{notification.message}</BC.Text>
                    </S.NotificationItem>
                ))}
            </BC.VerticalWrapper>
        </S.Wrapper>
    )
};

export default NotificationList;