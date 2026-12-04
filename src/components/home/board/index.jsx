import * as S from "./styles";
import * as UBS from "@/apis/userBoardSetting";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { BOARD_GROUPS, SERIAL_BOARDS } from "@/constants/boardGroup";
import useUserInfo from "@/hooks/localStorage";

const Board = () => {
    const user = useUserInfo();
    const currentPath = useLocation().pathname.split("/")[1];
    const [expanded, setExpanded] = useState({path: null, group: null});
    const [favoriteBoards, setFavoriteBoards] = useState([]);

    const fetchUserBoard = async () => {
        if(!user?.userId) {
            setFavoriteBoards([]);
            return;
        }

        try {
            const response = await UBS.getUserBoardList();
            const favoriteBoardIds = new Set((response.data ?? []).map(Number));
            const result = SERIAL_BOARDS.filter((board) => favoriteBoardIds.has(board.id));
            setFavoriteBoards(result);
        } catch(error) {
            setFavoriteBoards([]);
        }
    };

    useEffect(() => {
        fetchUserBoard();
    }, [user?.userId]);

    const renderBoard = (board) => (
        <S.BoardLink key={board.id} to={`/${board.path}`}>
            {board.label}
        </S.BoardLink>
    );

    return (
        <S.Wrapper aria-label="게시판">
            {favoriteBoards.length > 0 && (
                <S.BoardBox>
                    <S.Title>즐겨찾기 게시판</S.Title>
                    <S.SubBoardBox>{favoriteBoards.map(renderBoard)}</S.SubBoardBox>
                </S.BoardBox>
            )}

            {BOARD_GROUPS.map((group) => {
                const hasCurrent = group.boards.some((board) => board.path === currentPath);
                const open = expanded.path === currentPath ? expanded.group === group.key : hasCurrent;
                const groupId = `boards-${group.key}`;
                const label = group.key === "notice" ? "소식과 일정" : group.label;
                if (group.type === "single") return <S.BoardBox key={group.key}>
                    <S.Title>주요 게시판</S.Title>
                    <S.SubBoardBox>{group.boards.map(renderBoard)}</S.SubBoardBox>
                </S.BoardBox>;

                return (
                    <S.BoardBox key={group.key}>
                        <S.DesktopTitle>{label}</S.DesktopTitle>
                        <S.GroupToggle type="button" aria-controls={groupId} aria-expanded={open} data-active={hasCurrent} onClick={() => setExpanded({path: currentPath, group: open ? null : group.key})}>
                            {label}
                            <span aria-hidden="true">{open ? "−" : "+"}</span>
                        </S.GroupToggle>
                        <S.SubBoardBox id={groupId} data-collapsed={!open}>{group.boards.map(renderBoard)}</S.SubBoardBox>
                    </S.BoardBox>
                );
            })}
        </S.Wrapper>
    );
};

export default Board;
