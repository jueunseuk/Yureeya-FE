import { chartTheme } from "../theme";
import { formatDate } from '@/util/dateFormatter';
import { ResponsiveCalendar } from '@nivo/calendar'

const CalendarGraph = ({ data, startOfYear, endOfYear }) => (
    <ResponsiveCalendar
        theme={chartTheme}
        animate={!window.matchMedia("(prefers-reduced-motion: reduce)").matches}
        data={data}
        from={startOfYear}
        to={endOfYear}
        emptyColor="var(--color-surface-secondary)"
        margin={{ top: 0, right: 0, bottom: 0, left: 20 }}
        yearSpacing={40}
        monthBorderColor="var(--color-divider)"
        dayBorderWidth={2}
        dayBorderColor="var(--color-surface)"
        tooltip={({ day }) => (
            <div style={{display: "inline-flex", 
                flexDirection: "column", 
                fontSize: "13px", 
                fontWeight: "700", 
                alignItems: "center", 
                backgroundColor: "var(--color-surface)",
                padding: "7px 10px", 
                whiteSpace: "nowrap", 
                boxShadow: "var(--shadow-md)"}}>
                <span>{formatDate(day, 1)} 출석!</span>
            </div>
        )}
        motionConfig={{ mass: 1, tension: 250, friction: 25, clamp: false, precision: 0.01, velocity: 0 }}
        legends={[
            {
                anchor: 'bottom-right',
                direction: 'row',
                translateY: 36,
                itemCount: 4,
                itemWidth: 42,
                itemHeight: 36,
                itemsSpacing: 14,
                itemDirection: 'right-to-left'
            }
        ]}
    />
);

export default CalendarGraph;
