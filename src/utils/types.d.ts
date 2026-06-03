export interface User {
    avatar: string;
    name: string;
}

export interface Stats {
    followers: number;
    following: number;
}

export interface ShmitterContextValue {
    user: User;
    stats: Stats;
    changeAvatar: (url: string | null) => void;
    changeUser: (url: string | null) => void;
    changeStats:(statsType: StatsType, sum: number) => void;
}
export type StatsType = 'followers' | 'following';
