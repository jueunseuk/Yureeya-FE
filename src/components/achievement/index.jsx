import { ContentState } from "@/common/basic/contentStyles";
import { MediaGrid, MediaPreview } from "@/common/basic/MediaGrid";
import * as S from "./styles";
import * as BC from "@/common/basic/BasicComponent";
import * as A from "@/apis/achievement";
import * as U from "@/apis/user";
import sand from "@/assets/icon/user/sand.svg";
import glass from "@/assets/icon/user/glass.svg";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ACHIEVEMENTS } from "@/constants/achievements";
import { formatDate } from "@/util/dateFormatter";

const AchievementComponent = () => {
    const navigate = useNavigate();
    const [achieveData, setAchieveData] = useState([]);
    const [selectedTap, setSelectedTap] = useState(0);

    const [page, setPage] = useState(0);
    const [size, setSize] = useState(100);
    const [sort, setSort] = useState("createdAt");
    const [direction, setDirection] = useState("ASC");
    const [type, setType] = useState(null);

    const fetchAchieveData = async () => {
        try {
            const params = { page, size, sort, direction };

            if (type !== null) {
                params.type = type;
            }

            const response = await A.getAchievementList(params);
            setAchieveData(response.data);
        } catch(error) {
            
        }
    };

    const handleRefreshAchievement = async () => {
        try {
            const response = await U.refreshUserAchievement();
            alert("새로고침 완료!");
            fetchAchieveData();
        } catch(error) {
            
        }
    };

    useEffect(() => {
        fetchAchieveData();
    }, [selectedTap, sort, direction, type]);

    const getRewardIcon = (ar) => {
        switch(ar.rewardType) {
            case "SAND" : return sand;
            case "GLASS" : return glass;
        }
    };

    return (
        <S.Wrapper>
            <BC.Text $size={"20px"} $weight={"600"} style={{textAlign: "center"}}>업적</BC.Text>
            <S.QuoteWrapper>
                <BC.Text $size={"15px"} $weight={"600"}>모든 업적의 해방 조건은 비공개입니다.</BC.Text>
                <BC.Text $size={"14px"}>단, 사용자끼리 업적 조건을 공유하는 것은 자유입니다.</BC.Text>
                <BC.Text $size={"14px"}><span onClick={() => handleRefreshAchievement()} style={{textDecoration: "underline", cursor: "pointer", fontWeight: "500"}}>여기</span>를 눌러 미해금된 업적을 해금할 수 있습니다.</BC.Text>
            </S.QuoteWrapper>
            <BC.VerticalWrapper>
                <S.TabWrapper>
                    {ACHIEVEMENTS.map((r, idx) => (
                        <S.NavigateText
                            key={r.id}
                            aria-pressed={selectedTap === idx}
                            onClick={() => {setSelectedTap(idx); setType(r.type); }}>
                            {r.name}
                        </S.NavigateText>
                    ))}
                </S.TabWrapper>
                <BC.Text style={{textAlign: "left", width: "100%"}}>{ACHIEVEMENTS[selectedTap].description}</BC.Text>
            </BC.VerticalWrapper>
            <BC.VerticalWrapper>
                <BC.Text style={{textAlign: "left", width: "100%"}}>총 <BC.Text $weight={"600"} style={{display: "inline"}}>{achieveData.length}</BC.Text>개의 업적</BC.Text>
                <MediaGrid>
                    {(!achieveData || achieveData.length === 0) ?
                        <ContentState>획득한 업적이 없어요.</ContentState>
                        :
                        <>
                            {achieveData.map((a) => (
                                <S.AchievementItem key={a.achievementLogId}>
                                    <MediaPreview src={a.imageUrl} fit="contain" />
                                    <BC.VerticalWrapper>
                                        <BC.Text $size={"15px"} $weight={"600"}>{a.name}</BC.Text>
                                        <BC.Text $color={"var(--color-text-secondary)"}>{a.description}</BC.Text>
                                    </BC.VerticalWrapper>
                                    <BC.Text $color={"var(--color-text-secondary)"}>{formatDate(a.createdAt, 1)}</BC.Text>
                                    <BC.HorizontalWrapper $gap={"10px"}>
                                        {a.achievementRewards.map((ar) => (
                                            <BC.HorizontalWrapper key={ar.achievementRewardId} $gap={"5px"}>
                                                <BC.Icon src={getRewardIcon(ar)} $w={"15px"} />
                                                <BC.Text>{ar.amount}</BC.Text>
                                            </BC.HorizontalWrapper>
                                        ))}
                                    </BC.HorizontalWrapper>
                                </S.AchievementItem>
                            ))}
                        </>
                    }
                </MediaGrid>
            </BC.VerticalWrapper>
        </S.Wrapper>
    )
};

export default AchievementComponent;
