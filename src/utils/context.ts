import {createContext} from "react";
import type {ShmitterContextValue} from "./types";

export const ShmitterContext = createContext<ShmitterContextValue>({
    user: {
        name: 'User',
        avatar: 'url',
    },
    stats: {
        followers: 0,
        following: 0,
    },
    changeAvatar: (url: string | null) => console.log('Avatar changed', url),
    changeUser: (name: string | null) => console.log('User changed', name),
    changeStats: (statsType, sum) => console.log(statsType, sum)
});