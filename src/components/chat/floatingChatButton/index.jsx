import * as S from "./styles";
import chat from "@/assets/icon/chat/yul_talk.svg";
import { useState } from "react";
import ChatModal from "@/components/chat/chatModal";

const FloatingChatButton = () => {
    const [open, setOpen] = useState(false);

    return open ? <ChatModal onClose={() => setOpen(false)} /> : (
        <S.Trigger type="button" onClick={() => setOpen(true)} aria-label="율톡 열기">
            <img src={chat} alt="" width="52" height="52" />
        </S.Trigger>
    );
};

export default FloatingChatButton;
