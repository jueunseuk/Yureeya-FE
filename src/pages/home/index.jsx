import * as S from "./styles";
import { Link } from "react-router-dom";
import portrait from "@/assets/image/cyr.png";
import AnnouncementSummary from "@/components/home/announcement";
import Cheer from "@/components/home/cheer";
import CalendarSummary from "@/components/home/calendar";
import ArtistLinks from "@/components/home/link";
import LatestPost from "@/components/home/latest";
import GallerySummary from "@/components/home/gallery";
import useUserInfo from "@/hooks/localStorage";
import RankingSummary from "@/components/home/ranking";
import InProgressPoll from "@/components/poll/inProgressPoll";
import YoutubeComponent from "@/components/home/youtube";
import LoudSpeakerPost from "@/components/home/loudSpeaker";
import UnresolvedQna from "@/components/home/qna";

const Home = () => {
    const user = useUserInfo();

    return (
        <S.Journal>
            <S.Notice><AnnouncementSummary /></S.Notice>
            <S.Feed>
                <LatestPost />
                <S.CommunityRail aria-label="일정과 응원">
                    <CalendarSummary />
                    <Cheer />
                </S.CommunityRail>
            </S.Feed>

            <GallerySummary />
            <S.Music aria-labelledby="home-music">
                <h2 id="home-music" className="typo-heading-2">유리의 음악</h2>
                <S.MusicSpread>
                    <YoutubeComponent />
                    <S.ArchiveRail>
                        <S.ArchiveLink as={Link} to="/yureenote/albums">
                            <img src={portrait} alt="" width="64" height="64" loading="lazy" />
                            <span><strong>유리노트</strong><small>앨범과 수록곡</small></span>
                            <span aria-hidden="true">↗</span>
                        </S.ArchiveLink>
                        <ArtistLinks />
                    </S.ArchiveRail>
                </S.MusicSpread>
            </S.Music>

            <S.Conversation>
                <LoudSpeakerPost />
                <UnresolvedQna />
            </S.Conversation>
            {(user && user.userId) && <S.Polls><InProgressPoll /></S.Polls>}
            <RankingSummary />
        </S.Journal>
    );
};

export default Home;
