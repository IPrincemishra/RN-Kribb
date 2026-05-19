import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {

    const router = useRouter()

    const { signOut } = useAuth()

    const onSignOutPress = async () => {
        try {
            await signOut()
            router.replace("/sign-in")
        } catch (err) {
            console.error("Error signing out: ", err);

        }
    }

    return (
        <SafeAreaView>
            <View>
                <Text>Profile</Text>
                <View className="mt-52 justify-center items-center">
                    <TouchableOpacity
                        onPress={onSignOutPress}
                        className="w-full bg-blue-600 py-4 rounded-xl items-center mb-4"
                    >
                        <Text className="text-white font-bold text-base">SignOut</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    )

}
