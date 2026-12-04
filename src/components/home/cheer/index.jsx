import * as C from "@/apis/cheer";
import * as S from "./styles";
import information from "@/assets/icon/etc/information.svg";
import { useEffect, useState } from "react";
import { useRefreshUserSidebar } from "@/hooks/localStorage";

const Cheer = () => {
    const refreshUserSidebar = useRefreshUserSidebar();
    const [totalCheer, setTotalCheer] = useState("");
    const [animate, setAnimate] = useState(false);

    const handleRequestCheer = async () => {
        try {
            const response = await C.requestCheer();
            setTotalCheer(response.data);

            setAnimate(true);
            refreshUserSidebar({ afterChange: true });
        } catch(error) {

        }
    };

    useEffect(() => {
        if (animate) {
            const timer = setTimeout(() => setAnimate(false), 400);
            return () => clearTimeout(timer);
        }
    }, [animate]);

    useEffect(() => {
        const fetchCheer = async () => {
            try {
                const response = await C.requestCheerCnt();
                setTotalCheer(response.data);
            } catch(error) {
                console.log("응원 집계 현황을 불러오는 데 실패했습니다.");
            }
        }

        fetchCheer();
    }, [totalCheer]);

    return (
        <S.Wrapper aria-labelledby="home-cheer">
            <S.TitleArea>
                <h2 id="home-cheer">응원하기</h2>
                <S.TooltipWrapper>
                    <S.InfoButton aria-label="응원 안내" aria-describedby="home-cheer-help"><img src={information} alt="" /></S.InfoButton>
                    <S.TooltipText id="home-cheer-help" role="tooltip">응원은 1분에 한 번 보낼 수 있어요.</S.TooltipText>
                </S.TooltipWrapper>
            </S.TitleArea>
            <S.Content>
                <S.Count aria-live="polite">
                    <span>응원 합계</span>
                    <S.CountText $animate={animate}>{totalCheer === "" ? "—" : `${totalCheer} 회`}</S.CountText>
                </S.Count>
                <S.CheerButton onClick={handleRequestCheer}>응원 보내기</S.CheerButton>
            </S.Content>
        </S.Wrapper>
    );
};

export default Cheer;
