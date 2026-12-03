import * as S from "./styles";
import { TextField } from "@/common/basic/FormControls";
import * as A from "@/apis/album";
import { useNavigate } from "react-router-dom";
import { formatDate } from "@/util/dateFormatter";
import { useEffect, useState } from "react";

const ALBUM_FILTERS = [
    { label: "전체", value: "ALL" },
    { label: "정규", value: "FULL_LENGTH" },
    { label: "EP", value: "EP" },
    { label: "싱글", value: "SINGLE" },
    { label: "OST", value: "OST" },
    { label: "컴필레이션", value: "COMPILATION" },
    { label: "미발매", value: "UNRELEASED" },
];

const AlbumList = () => {
    const navigate = useNavigate();
    const [albumData, setAlbumData] = useState([]);
    const [selectedType, setSelectedType] = useState("ALL");
    const [keyword, setKeyword] = useState("");
    const [requestStatus, setRequestStatus] = useState("loading");

    const handleAlbumClick = (albumId) => {
        navigate(`/yureenote/albums/${albumId}`);
    };

    const fetchAlbums = async () => {
        try {
            const response = await A.getAllAlbums();
            setAlbumData(response.data);
            setRequestStatus("ready");
        } catch(error) {
            console.error("앨범 목록 조회 실패", error);
            setAlbumData([]);
            setRequestStatus("error");
        }
    };

    const filteredAlbumData = albumData.filter((album) => {
        const matchesType = selectedType === "ALL" || album.albumType === selectedType;
        const matchesKeyword = album.title.toLowerCase().includes(keyword.trim().toLowerCase());

        return matchesType && matchesKeyword;
    });

    useEffect(() => {
        fetchAlbums();
    }, []);

    return (
        <S.Wrapper aria-labelledby="album-title">
            <S.Header>
                <div>
                    <S.ArchiveName className="typo-label">유리노트</S.ArchiveName>
                    <h1 id="album-title" className="typo-display">앨범</h1>
                    <p className="typo-content-1">최유리의 앨범과 수록곡 정보를 확인해보세요.</p>
                </div>
                <S.SearchLabel>
                    앨범명
                    <TextField type="search" value={keyword} placeholder="앨범명으로 검색" onChange={(event) => setKeyword(event.target.value)} />
                </S.SearchLabel>
            </S.Header>

            <S.FilterArea role="group" aria-label="?? ??">
                {ALBUM_FILTERS.map((filter) => (
                    <S.FilterButton key={filter.value} aria-pressed={selectedType === filter.value} onClick={() => setSelectedType(filter.value)}>
                        {filter.label}
                    </S.FilterButton>
                ))}
            </S.FilterArea>

            {requestStatus === "loading" && <S.State role="status" className="typo-content-2">앨범을 불러오는 중입니다.</S.State>}
            {requestStatus === "error" && <S.State role="status" className="typo-content-2">앨범을 불러오지 못했습니다.</S.State>}
            {requestStatus === "ready" && filteredAlbumData.length === 0 && <S.State role="status" className="typo-content-2">검색 결과가 없습니다.</S.State>}
            {requestStatus === "ready" && filteredAlbumData.length > 0 && (
                <S.AlbumGrid>
                    {filteredAlbumData.map((album, index) => (
                        <li key={album.albumId}>
                            <S.AlbumCard type="button" onClick={() => handleAlbumClick(album.albumId)}>
                                {album.imageUrl ? (
                                    <S.Cover src={album.imageUrl} alt="" width="256" height="256" loading={index > 2 ? "lazy" : undefined} />
                                ) : (
                                    <S.ImagePlaceholder className="typo-label">앨범 이미지</S.ImagePlaceholder>
                                )}
                                <S.AlbumContent>
                                    <S.Metadata className="typo-caption">
                                        <span>{ALBUM_FILTERS.find((filter) => filter.value === album.albumType)?.label ?? album.albumType}</span>
                                        <span>{formatDate(album.releasedAt, 2)}</span>
                                    </S.Metadata>
                                    <span className="typo-title-1" data-album-title>{album.title}</span>
                                    <S.Description className="typo-caption">수록곡 {album.songCnt}곡</S.Description>
                                    <S.Introduction className="typo-content-2">{album.introduction}</S.Introduction>
                                </S.AlbumContent>
                            </S.AlbumCard>
                        </li>
                    ))}
                </S.AlbumGrid>
            )}
        </S.Wrapper>
    );
};

export default AlbumList;
