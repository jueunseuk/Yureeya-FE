import * as C from "@/apis/calendar";
import * as S from "./styles";
import { ContentState } from "@/common/basic/contentStyles";
import { formatDate } from "@/util/dateFormatter";
import { useEffect, useState } from "react";
import ScheduleFullScreen from "@/components/modal/scheduleFullScreen";
import { useNavigate } from "react-router-dom";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const CalendarSummary = () => {
    const navigate = useNavigate();
    const [period, setPeriod] = useState("after");
    const [beforeSchedule, setBeforeSchedule] = useState([]);
    const [afterSchedule, setAfterSchedule] = useState([]);
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [selectedSchedule, setSelectedSchedule] = useState({});

    const handlePeriodClick = (value) => {
        setPeriod(value);
    };

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const before = 30;
                const after = 30;
                const responseBefore = await C.getBeforeCalendar({before});
                const responseAfter = await C.getAfterCalendar({after});
                
                setBeforeSchedule(responseBefore.data || []);
                setAfterSchedule(responseAfter.data || []);
            } catch(error) {

            }
        };

        fetchSchedule();
    }, []);

    const getScheduleColor = (type) => {
        switch(type) {
            case "BROADCAST" : return "#F44336"; // red
            case "RADIO" : return "#FF9800"; // orange
            case "CONCERT" : return "#9C27B0"; // purple
            case "UNIV" : return "#3F51B5"; // indigo
            case "FESTIVAL" : return "#2196F3"; // blue
            case "ANNIVERSARY" : return "#4CAF50"; // green
            case "BIRTHDAY" : return "var(--primary-700)"; // signiture
            case "RELEASE" : return "#FF3399"; // pink
            case "SALE" : return "#795548"; // brown
            case "ETC" : return "#999999ff"; // gray
        };
    };

    const getLeft = (dateStr) => {
        const today = new Date();
        const target = new Date(dateStr);
    
        today.setHours(0, 0, 0, 0);
        target.setHours(0, 0, 0, 0);
    
        const diff = (target.getTime() - today.getTime()) / MS_PER_DAY;
    
        if(diff > 0) {
            return `D-${diff}`;
        } else if(diff < 0) {
            return `D+${-diff}`;
        } else {
            return "TODAY";
        }
    };

    const currentSchedule = period === "after" ? afterSchedule : beforeSchedule;

    return (
        <S.Wrapper aria-labelledby="home-calendar">
            {isScheduleModalOpen && <ScheduleFullScreen onClose={() => setIsScheduleModalOpen(false)} selectedSchedule={selectedSchedule} />}
            <S.TitleArea>
                <h2 id="home-calendar">일정</h2>
                <S.More onClick={() => navigate("/calendar")}>캘린더 <span aria-hidden="true">↗</span></S.More>
            </S.TitleArea>
            <S.Period aria-label="일정 기간">
                <S.PeriodButton aria-pressed={period === "after"} onClick={() => handlePeriodClick("after")}>다가오는 일정</S.PeriodButton>
                <S.PeriodButton aria-pressed={period === "before"} onClick={() => handlePeriodClick("before")}>지난 일정</S.PeriodButton>
            </S.Period>
            {currentSchedule.length === 0 ? (
                <ContentState>표시할 일정이 없어요.</ContentState>
            ) : (
                <S.ScheduleList>
                    {currentSchedule.slice(0, 5).map((item) => (
                        <li key={item.calendarId}>
                            <S.ScheduleAction onClick={() => {setSelectedSchedule(item); setIsScheduleModalOpen(true);}}>
                                <S.ScheduleDate>
                                    <time dateTime={item.date}>{formatDate(item.date, 2)}</time>
                                    <span data-today={getLeft(item.date) === "TODAY"}>{getLeft(item.date)}</span>
                                </S.ScheduleDate>
                                <S.ScheduleTitle $accent={getScheduleColor(item.type)} title={item.description}>{item.title}</S.ScheduleTitle>
                            </S.ScheduleAction>
                        </li>
                    ))}
                </S.ScheduleList>
            )}
        </S.Wrapper>
    );
};

export default CalendarSummary;
