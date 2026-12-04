import { Checkbox } from "@/common/basic/FormControls";
import { ContentState } from "@/common/basic/contentStyles";
import { MediaPreview, MerchandiseCard, MerchandiseGrid } from "@/common/basic/MediaGrid";
import * as S from "./styles";
import * as SH from "@/apis/shop";
import * as U from "@/apis/user";
import glass from "@/assets/icon/user/glass.svg";
import { SHOPS } from "@/constants/shops";
import { useEffect, useState } from "react";
import ShopBuyModal from "@/components/modal/shopItemBuy";

const Shop = () => {
    const [buyModalOpen, setBuyModalOpen] = useState(false);
    const [selectItem, setSelectItem] = useState({});
    const [selectedTap, setSelectedTap] = useState(0);
    const [userData, setUserData] = useState({
        glass: 0
    });
    const [size, setSize] = useState(100);
    const [page, setPage] = useState(0);
    const [sort, setSort] = useState("shopItemId");
    const [direction, setDirection] = useState("ASC");
    const [includeBoughtItems, setIncludeBoughtItems] = useState(false);
    const [itemData, setItemData] = useState([]);
    
    const fetchUserData = async () => {
        try {
            const response = await U.getUserSidebar();
            setUserData(response.data);
        } catch (error) {

        }
    };

    const fetchShopItemList = async (categoryId) => {
        try {
            const response = await SH.getShopItemList(categoryId, {size, page, sort, direction, includeBoughtItems});
            setItemData(response.data);
        } catch (error) {

        }
    };

    useEffect(() => {
        fetchUserData();
    }, []);

    useEffect(() => {
        fetchShopItemList(selectedTap+1);
    }, [page, size, sort, direction, selectedTap, includeBoughtItems, buyModalOpen]);
    
    const handleCloseModal = () => {
        setBuyModalOpen(false);
        fetchShopItemList(selectedTap + 1);
    };
    
    return (
        <S.Wrapper>
            {buyModalOpen && <ShopBuyModal onClose={handleCloseModal } selectItem={selectItem} />}
            <S.Text $size={"25px"} $weight={"700"} style={{textAlign: "center"}}>유리상점</S.Text>
            <S.HorizontalWrapper $gap={"10px"}>
                <S.Icon src={glass} $width={"20px"}/>
                <S.Text $size={"20px"} $weight={"700"}>{userData.glass}</S.Text>
            </S.HorizontalWrapper>
            <S.QuoteWrapper>
                <S.Text $size={"15px"} $weight={"600"}>공방에서 획득한 유리 조각은 유리 상점에서 사용할 수 있습니다.</S.Text>
                <S.Text $size={"14px"}>상품 클릭 시 구매 가능하고, 구매한 상품은 인벤토리에서 확인 가능합니다.</S.Text>
                <S.Text $size={"14px"}>구매 복원은 불가능하니 신중한 구매 부탁드립니다.</S.Text>
            </S.QuoteWrapper>
            <S.VerticalWrapper>
                <S.TabWrapper>
                    {SHOPS.map((shop, idx) => (
                        <S.NavigateText
                            key={shop.id}
                            aria-pressed={selectedTap === idx}
                            onClick={() => setSelectedTap(idx)}>
                            {shop.name}
                        </S.NavigateText>
                    ))}
                </S.TabWrapper>
                <S.Text style={{margin: "10px 0", textAlign: "left", width: "100%"}}>{SHOPS[selectedTap].description}</S.Text>
                <S.Filters>
                    <S.Text><S.Text $weight="700">{itemData?.length}</S.Text>개의 구매 가능한 상품</S.Text>
                    <S.IncludePurchased>
                        <Checkbox checked={includeBoughtItems} onChange={(event) => setIncludeBoughtItems(event.target.checked)} />
                        구매한 상품 포함
                    </S.IncludePurchased>
                    <S.HorizontalWrapper $jc="flex-start" role="group" aria-label="상품 정렬">
                        <S.SortButton aria-pressed={sort === "shopItemId"} onClick={() => setSort("shopItemId")} title="아이템 등록 순">기본</S.SortButton>
                        <S.SortButton aria-pressed={sort === "saleCnt"} onClick={() => setSort("saleCnt")} title="누적 판매량이 많은 순">인기</S.SortButton>
                        <S.SortButton aria-pressed={sort === "name"} onClick={() => setSort("name")} title="아이템 이름 순">이름</S.SortButton>
                        <S.SortButton aria-pressed={sort === "price"} onClick={() => setSort("price")} title="가격이 낮은 순">가격</S.SortButton>
                    </S.HorizontalWrapper>
                </S.Filters>
                <MerchandiseGrid>
                    {itemData.length ? itemData.map((item) => (
                        <MerchandiseCard key={item.shopItemId} onClick={() => {
                            setBuyModalOpen(true);
                            setSelectItem(item); }}>
                            <S.VerticalWrapper as="span" $ai="start" $gap="var(--spacing-1)">
                                <MediaPreview src={item.imageUrl} fit="contain" />
                                <S.Text $size={"15px"} $weight={"700"} $color={item.shopCategoryId === 3 ? item.description : ""}>{item.name}</S.Text>
                                <S.Text $size={"13px"} $color={"var(--color-text-secondary)"}>{item.description}</S.Text>
                            </S.VerticalWrapper>
                            <S.HorizontalWrapper as="span" $jc="flex-start" $gap="var(--spacing-1)">
                                <S.Icon src={glass} alt="" />
                                <S.Text $weight="700">유리 조각 {item.price}개</S.Text>
                            </S.HorizontalWrapper>
                        </MerchandiseCard>
                    )) : <ContentState>이 분류에 상품이 없어요.</ContentState>}
                </MerchandiseGrid>
            </S.VerticalWrapper>
        </S.Wrapper>
    );
};

export default Shop;
