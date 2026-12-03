import * as S from "./style";
import { Button, SelectField, TextField } from "@/common/basic/FormControls";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Search = () => {
    const [selectType, setSelectType] = useState("nickname");
    const [query, setQuery] = useState("");
    const sort = "createdAt";
    const direction = "DESC";
    const navigate = useNavigate();

    const handleSearchNavigate = () => {
        navigate(`/search?type=${selectType}&keyword=${query}&sort=${sort}&direction=${direction}`);
    };

    const handleSearch = (e) => {
        if (e.key === "Enter") {
            handleSearchNavigate();
        }
    };

    return (
        <S.Wrapper role="search" aria-labelledby="community-search-title">
            <h2 id="community-search-title" className="typo-title-2">커뮤니티 검색</h2>
            <SelectField aria-label="검색 범위" value={selectType} onChange={(event) => setSelectType(event.target.value)}>
                <option value="nickname">닉네임</option>
                <option value="title">제목</option>
                <option value="content">내용</option>
                <option value="comment">댓글</option>
                <option value="gallery">갤러리</option>
            </SelectField>
            <TextField type="search" aria-label="커뮤니티 검색어" placeholder="검색어 입력" onKeyDown={handleSearch} value={query} onChange={(e) => setQuery(e.target.value)} />
            <Button $variant="primary" onClick={handleSearchNavigate}>검색</Button>
        </S.Wrapper>
    );
};

export default Search;
