
export interface UserStatsProps {
    projectCount:number;
    experience:string;
}

export default function UserStats({projectCount,experience}:UserStatsProps) {
  return (
    <div>
        <p>Projects:<span>{projectCount}</span></p> 
        <p>Experience: <span>{experience}</span></p>
    </div>
  )
}
