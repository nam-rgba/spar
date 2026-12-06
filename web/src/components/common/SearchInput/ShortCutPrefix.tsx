import { Typography } from "antd";


interface ShortCutPrefixProps {
    shortcut: string;
}

const { Text } = Typography;

export const ShortCutPrefix = ({ shortcut }: ShortCutPrefixProps) => {
    return (
        <Text keyboard>
            {shortcut}
        </Text>
    )
}