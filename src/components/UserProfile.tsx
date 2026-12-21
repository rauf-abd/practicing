
import UserInfo, { type UserInfoProps } from './UserInfo'
import UserStats, { type UserStatsProps } from './UserStats'

export interface UserProfileProps {
        info:UserInfoProps;
        stats:UserStatsProps
}

export default function UserProfile(props:UserProfileProps) {
  return (
    <div>
        <UserInfo {...props.info}/>
        <UserStats { ...props.stats}/>
    </div>
  )
}
