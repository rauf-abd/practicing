
export interface UserInfoProps {
    userName:string; role:string; description:string
};



export default function UserInfo({userName, role, description}:UserInfoProps) {
  return (
    <div>
        <h1>{userName}</h1>
        <h4>{role}</h4>
        <p>{description}</p>
    </div>
  )
}
