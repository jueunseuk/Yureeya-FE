import { TableRow } from "@/common/basic/TableStyles";
import { TableRegion } from "@/common/basic/TableRegion";
import * as C from "@/apis/calendar";
import * as S from "./styles";
import { useEffect, useState } from "react";
import ScheduleFullScreen from "@/components/modal/scheduleFullScreen";

const maxDate = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const CalendarComponent = () => {
    const now = new Date();
    const [year, setYear] = useState(now.getFullYear());
    const [month, setMonth] = useState(now.getMonth()+1);
    const [formatMonth, setFormatMonth] = useState(`${month}`.padStart(2, "0"));
    const [date, setDate] = useState(now.getDate());
    const [day, setDay] = useState(now.getDay());
    const [array, setArray] = useState([]);
    const weeks = Array.from({ length: Math.ceil(array.length / 7) }, (_, row) => Array.from({ length: 7 }, (_, column) => array[row * 7 + column] ?? 0));
    const [scheduleMap, setScheduleMap] = useState({});
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [selectedSchedule, setSelectedSchedule] = useState({});

    const handleCurrentMonthValue = (e) => {
        const temp = month+e;
        if(temp == 0) {
            setYear(year-1);
            setMonth(12);
        } else if(temp == 13) {
            setYear(year+1);
            setMonth(1);
        } else {
            setMonth(temp);
        }
    };

    useEffect(() => {
        const fetchFormatMonth = () => {
            setFormatMonth(`${month}`.padStart(2, "0"));
    
            const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
            let temp;
    
            if (month === 2 && isLeap) {
                temp = Array.from({ length: 29 }, (_, i) => i + 1);
            } else {
                temp = Array.from({ length: maxDate[month - 1] }, (_, i) => i + 1);
            }
    
            const firstDay = new Date(year, month - 1, 1).getDay();
            for (let i = 0; i < firstDay; i++) {
                temp.unshift(0);
            }
    
            setArray(temp);
        };

        fetchFormatMonth();
    }, [month]);

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const {data} = await C.getCalendar(year, month);
                setScheduleMap(data.schedule ?? {});
            } catch(error) {

            }
        };

        fetchSchedule();
    }, [month, year]);

    const getColor = (e) => {
        if(e % 7 === 0) {
            return "var(--color-danger-fg)";
        } else if(e % 7 === 6) {
            return "var(--color-information-fg)";
        } else {
            return "var(--color-text-primary)";
        }
    };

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

    const handleCloseModal = () => {
        setIsProfileModalOpen(false);
    };
    
    return (
        <>
            <S.Wrapper>
                <S.MonthHeader>
                    <S.MonthButton aria-label="이전 달" onClick={() => handleCurrentMonthValue(-1)}>‹</S.MonthButton>
                    <S.MonthLabel aria-live="polite">{year} . {formatMonth}</S.MonthLabel>
                    <S.MonthButton aria-label="다음 달" onClick={() => handleCurrentMonthValue(1)}>›</S.MonthButton>
                </S.MonthHeader>

                <S.HorizontalWrapper $gap={"10px"} $justify={"flex-end"} style={{marginBlock: "var(--spacing-3)", paddingInline: "var(--spacing-2)"}}>
                    <S.Legend>
                        <S.Circle $bg={"#F44336"} />
                        <S.Text $size={"13px"} $weight={"500"}>방송</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"#FF9800"} />
                        <S.Text $size={"13px"} $weight={"500"}>라디오</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"#9C27B0"} />
                        <S.Text $size={"13px"} $weight={"500"}>콘서트</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"#3F51B5"} />
                        <S.Text $size={"13px"} $weight={"500"}>대학 행사</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"#2196F3"} />
                        <S.Text $size={"13px"} $weight={"500"}>페스티벌</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"#4CAF50"} />
                        <S.Text $size={"13px"} $weight={"500"}>기념일</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"var(--color-primary)"} />
                        <S.Text $size={"13px"} $weight={"500"}>생일</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"#FF3399"} />
                        <S.Text $size={"13px"} $weight={"500"}>앨범 발매</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"#795548"} />
                        <S.Text $size={"13px"} $weight={"500"}>판매</S.Text>
                    </S.Legend>
                    <S.Legend>
                        <S.Circle $bg={"#878787"} />
                        <S.Text $size={"13px"} $weight={"500"}>기타</S.Text>
                    </S.Legend>
                </S.HorizontalWrapper>

                {isScheduleModalOpen && <ScheduleFullScreen onClose={() => setIsScheduleModalOpen(false)} selectedSchedule={selectedSchedule} />}
                <TableRegion $minWidth="35rem" aria-label="월간 일정">
                    <S.CalendarTable data-table-density="compact" aria-label={`${year}년 ${month}월 일정`}>
                        <thead>
                            <TableRow>
                                <S.DayItem scope="col" $color="var(--color-danger-fg)">일</S.DayItem>
                                <S.DayItem scope="col">월</S.DayItem>
                                <S.DayItem scope="col">화</S.DayItem>
                                <S.DayItem scope="col">수</S.DayItem>
                                <S.DayItem scope="col">목</S.DayItem>
                                <S.DayItem scope="col">금</S.DayItem>
                                <S.DayItem scope="col" $color="var(--color-information-fg)">토</S.DayItem>
                            </TableRow>
                        </thead>
                        <tbody>
                            {weeks.map((week, row) => (
                                <TableRow key={row}>
                                    {week.map((value, column) => {
                                        const daySchedules = scheduleMap[value] || [];
                                        const isToday = value === now.getDate() && month === now.getMonth() + 1 && year === now.getFullYear();
                                        return (
                                            <S.DateItem key={column} $bg={value === 0 ? "var(--color-surface-secondary)" : isToday ? "var(--color-secondary-subtle)" : "var(--color-surface)"} aria-current={isToday ? "date" : undefined}>
                                                <S.Text $size="13px" $weight="700" $color={getColor(column)}>{value || ""}</S.Text>
                                                <S.DaySchedules>
                                                    {daySchedules.map((s) => (
                                                        <S.ScheduleWrapper key={s.calendarId} onClick={() => {setSelectedSchedule(s); setIsScheduleModalOpen(true);}}>
                                                            <S.Circle $bg={getScheduleColor(s.type)} />
                                                            <span title={s.description}>{s.title}</span>
                                                        </S.ScheduleWrapper>
                                                    ))}
                                                </S.DaySchedules>
                                            </S.DateItem>
                                        );
                                    })}
                                </TableRow>
                            ))}
                        </tbody>
                    </S.CalendarTable>
                </TableRegion>
            </S.Wrapper>
        </>
    )
}

export default CalendarComponent;
