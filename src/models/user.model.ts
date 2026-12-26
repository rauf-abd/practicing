export interface UserData {
  id: number;
  username: string;
  email: string;
  name: UserName;
  age: number;
  role: string;
  active: boolean;
  created: string;
  info: UserInfoProps;
  stats: UserStatsProps;
}

export interface UserName {
  first: string;
  last: string;
}

export interface UserProfileProps {
  info: UserInfoProps;
  stats: UserStatsProps;
}

export interface UserInfoProps {
  userName: string;
  role: string;
  description: string;
}

export interface UserStatsProps {
  projectCount: number;
  experience: string;
}
