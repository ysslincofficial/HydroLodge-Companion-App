import AsyncStorage from '@react-native-async-storage/async-storage'
import { _USER_ACCOUNT_ID } from './constants'

/**
 * Gets the _USER_ACCOUNT_ID constant. Returns the value or null if not found
 * @returns Saved data at _USER_ACCOUNT_ID constant
 */
export const getUserAccountID = async () => {
    console.log("getUserAccountID()")
    try {
        const UserAccountID = await AsyncStorage.getItem(_USER_ACCOUNT_ID)
        console.log(_USER_ACCOUNT_ID + ": " + UserAccountID)
        return UserAccountID
    } catch (error) {
        console.log(error)
    }
}