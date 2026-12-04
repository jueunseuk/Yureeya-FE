import { ContentState } from "@/common/basic/contentStyles";
import useUserInfo from "@/hooks/localStorage";
import Management from "@/components/manage";

const Manage = () => {
    const user = useUserInfo();

    if (!user) return <ContentState>로그인 후 이용할 수 있어요.</ContentState>;

    return (
        <>
            <Management user={user} />
        </>
    )
};

export default Manage;