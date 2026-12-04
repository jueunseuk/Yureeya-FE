import { ContentState } from "@/common/basic/contentStyles";
import { ProfileOverview } from "../information/styles";
import * as S from "./styles";
import * as U from "@/apis/user";
import useUserInfo from "@/hooks/localStorage";
import Information from "../information";
import ParentGraph from "../parentGraph";
import ParentRecord from "../parentRecord";
import refresh from "@/assets/icon/user/refresh.svg";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const MyPage = () => {
    const userInfo = useUserInfo();
    const location = useLocation();
    const [user, setUser] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    
    const getUserProfileData = async () => {
        try {
            const response = await U.getUserProfileData();
            setUser(response.data);
        } catch(error) {

        } finally {
            setIsLoading(false);
        }
    };

    const syncronizeUserActivityCount = async () => {
        try {
            const response = await U.patchUserActivityCntWithSync();
            console.log(response.data)
            alert(`활동이 다음과 같이 갱신되었습니다.
- 작성한 글 : ${response.data.postCnt}
- 작성한 댓글 : ${response.data.commentCnt}
- 공감한 글 : ${response.data.empathyCnt}
- 업로드한 사진 : ${response.data.imageCnt}\n
페이지를 다시 불러옵니다.`);
            window.location.reload();
        } catch(error) {

        }
    };
    
    useEffect(() => {
        if (userInfo?.userId) getUserProfileData();
    }, [location, userInfo?.userId]);

    if (!userInfo?.userId) return <ContentState>로그인 후 이용할 수 있어요.</ContentState>;

    return (
        <S.Wrapper>
            <ProfileOverview>
                <Information isOwner={true} user={user} />
                <ParentRecord user={user} />
            </ProfileOverview>
            <S.HorizontalWrapper $gap={"5px"}>
                <S.Icon src={refresh} alt="" />
                <S.Text $color="var(--color-text-secondary)">
                    <S.LinkText onClick={() => syncronizeUserActivityCount()}>여기서</S.LinkText> 프로필을 강제로 갱신할 수 있습니다.
                </S.Text>
            </S.HorizontalWrapper>
            <ParentGraph userId={userInfo.userId} />
        </S.Wrapper>
    )
};

export default MyPage;
