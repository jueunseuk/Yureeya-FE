import * as BC from "@/common/basic/BasicComponent";

const SystemMessage = ({ message }) => (
    <BC.Text
        $size="13px"
        style={{
            backgroundColor: "var(--color-surface-secondary)",
            padding: "4px 10px",
            borderRadius: "20px",
            color: "var(--color-text-secondary)",
            alignSelf: "center",
            margin: "10px 0"
        }}
    >
        {message.content}
    </BC.Text>
);

export default SystemMessage;
