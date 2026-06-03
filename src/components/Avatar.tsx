import {useContext} from "react";
import {ShmitterContext} from "../utils/context.ts";

interface AvatarProps {
    size?: 'small';
}

const Avatar = ({size}: AvatarProps) => {
    const {user, changeAvatar, changeUser} = useContext(ShmitterContext);

    return (
        <img
            onClick={() => {
                const url = prompt('Enter avatar url');
                changeAvatar(url);
            }}
            onContextMenu={(e) => {
                e.preventDefault();
                const changeName = prompt('Enter avatar name');
                changeUser(changeName);
            }}
            className={`user-avatar ${size ?? ''}`}
            src={user.avatar}
            alt={user.name}


        />

    )
}

export default Avatar;