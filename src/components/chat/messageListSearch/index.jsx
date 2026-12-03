import * as S from "./styls";
import * as BC from "@/common/basic/BasicComponent";
import * as C from "@/apis/chat";
import Chatpage from "../chatPage";
import search from "@/assets/icon/chat/search.svg";
import join from "@/assets/icon/chat/join.svg";
import { useEffect, useState } from "react";
import { formatDate } from "@/util/dateFormatter";

const MessageListSearch = () => {
    const [chatRoomData, setChatRoomData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [selectChatRoom, setSelectChatRoom] = useState({});
    const [openChatPageModal, setOpenChatPageModel] = useState(false);
    const [searchText, setSearchText] = useState("");

    const fetchMessageList = async () => {
        try {
            const response = await C.getOtherChatRoomList();
            setChatRoomData(response.data);
            setFilteredData(response.data);
        } catch(error) {

        }
    };

    useEffect(() => {
        fetchMessageList();
    }, [openChatPageModal]);

    const handleJoinChatRoom = async (chatRoom) => {
        try {
            const response = await C.joinChatRoom(chatRoom.chatRoomId);

            const joinChatRoom = {
                "chatRoomId": chatRoom.chatRoomId,
                "name": chatRoom.name,
                "totalMember": chatRoom.totalMember+1
            };
            
            if(response.data) {
                setSelectChatRoom(joinChatRoom);
                setOpenChatPageModel(true);
            }
            navigate(``);
        } catch(error) {

        }
    };

    const handleSearch = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchText(value);
        const filtered = chatRoomData.filter((room) =>
            room.name.toLowerCase().includes(value)
        );
        setFilteredData(filtered);
    };

    const getMemberCountColor = (totalMember, maxMember) => {
        if(totalMember === maxMember) {
            return "red";
        } else {
            return `${totalMember}/${maxMember}`;
        }
    };

    
    return (
        <S.Wrapper>
            {openChatPageModal && <Chatpage chatRoom={selectChatRoom} onClose={() => {setOpenChatPageModel(false); fetchMessageList()}}/>}
            <BC.HorizontalWrapper $gap={"15px"} style={{width: "100%"}}>
                <BC.Icon src={search}/>
                <BC.Input type="search" $w={"70%"} style={{padding: "5px", border: "none", borderBottom: "1px solid var(--color-border-strong)", background: "linear-gradient(0deg, var(--color-background), var(--color-surface) 30%)"}}
                    placeholder="그룹 이름으로 검색.."
                    onChange={handleSearch}
                />
            </BC.HorizontalWrapper>
            <BC.Text $size={"12px"} style={{textAlign: "center", padding: "10px 0 0 0"}}>총 <BC.Text $weight={"600"} style={{display: "inline"}}>{filteredData.length}</BC.Text>개의 방</BC.Text>
            <BC.VerticalWrapper style={{borderTop: "1px solid var(--color-border)"}}>
                {filteredData.length === 0 ?
                    <BC.Text $size={"13px"} $color={"var(--color-text-secondary)"} style={{padding: "20px"}}>채팅 그룹이 없습니다..</BC.Text>
                :
                    filteredData.map((chatRoom) => (
                        <S.ChatListItem key={chatRoom.chatRoomId} onClick={() => {setSelectChatRoom(chatRoom); setOpenChatPageModel(true);}}>
                            <BC.Text $size={"16px"} $weight={"600"} style={{width: "60%"}}>
                                {chatRoom.name}
                                <BC.Text $weight={"500"} $color={getMemberCountColor(chatRoom.totalMember, chatRoom.maxMember)}>{`${chatRoom.totalMember}/${chatRoom.maxMember}`}</BC.Text>
                            </BC.Text>
                            <BC.Text $color={"var(--color-text-secondary)"} style={{minWidth: "35%"}}>마지막 대화 : {formatDate(chatRoom.lastUpdatedAt, 3)}</BC.Text>
                            <S.ChatPlusIcon src={join} title="그룹 채팅에 참여하기" onClick={() => handleJoinChatRoom(chatRoom)}/>
                        </S.ChatListItem>
                ))}
            </BC.VerticalWrapper>
        </S.Wrapper>
    );
};

export default MessageListSearch;
