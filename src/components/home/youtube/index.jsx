import * as S from "./styles";
import * as BC from "@/common/basic/BasicComponent";
import information from "@/assets/icon/etc/information.svg";
import { useEffect, useState } from "react";

const YoutubeComponent = () => {
    const [videoId, setVideoId] = useState(null);

    const API_KEY = import.meta.env.VITE_YOUTUBE_CLIENT_SECRET;
    const CHANNEL_ID = "UCyUnjor6wyRA2Xt3fFwnf6w";

    useEffect(() => {
        const fetchYoutubeVideo = async () => {
            try {
                const channelRes = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`);
                const channelData = await channelRes.json();
                const uploadPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;

                const videoRes = await fetch(
                    `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadPlaylistId}&maxResults=1&key=${API_KEY}`
                );
                const videoData = await videoRes.json();

                setVideoId(videoData.items[0].snippet.resourceId.videoId);
            } catch (err) {
            }
        };

        fetchYoutubeVideo();
    }, []);
    
    return (
        <S.Wrapper>
            <S.TitleArea>
                <h2>유튜브 최신 영상</h2>
                <BC.Icon src={information} title="공식 유튜브 채널에서 가장 최신 영상을 가져옵니다."/>
                <S.ChannelLink href={"https://www.youtube.com/channel/" + CHANNEL_ID} target="_blank" rel="noreferrer">공식 채널 <span aria-hidden="true">↗</span></S.ChannelLink>
            </S.TitleArea>
            <BC.HorizontalWrapper>
                {videoId && (
                    <S.Iframe
                        src={`https://www.youtube.com/embed/${videoId}`}
                        allow="clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        title="최유리 유튜브 최신 영상"
                        allowFullScreen
                    />
                )}
                
            </BC.HorizontalWrapper>
        </S.Wrapper>
    );
};

export default YoutubeComponent;