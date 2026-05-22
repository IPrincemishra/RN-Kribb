import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import { Text, TouchableOpacity, View } from "react-native";

type IoniconName = ComponentProps<typeof Ionicons>["name"]

type FilterChipProps = {
    value: number | string | null,
    onRemove: () => void,
    iconName?: IoniconName
}

export default function SelectedChip({ value, onRemove, iconName }: FilterChipProps) {

    if (!value) return null

    return (
        <View className="flex-row items-center bg-blue-50 border border-blue-200 rounded-full px-3 py-1 gap-1">
            {iconName && (
                <Ionicons name={iconName} size={12} color="#1D4ED8" />
            )}
            <Text className="text-blue-700 text-xs font-semibold capitalize">
                {value}
            </Text>
            <TouchableOpacity onPress={onRemove}>
                <Ionicons name="close" size={12} color={"#1D4ED8"} />
            </TouchableOpacity>
        </View>
    )
}