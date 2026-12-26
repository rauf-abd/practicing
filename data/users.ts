import { type UserData } from "../src/models/user.model";

export default {
  users: [
    {
      id: 1,
      username: "johndoe",
      email: "john.doe@example.com",
      name: { first: "John", last: "Doe" },
      age: 32,
      role: "admin",
      active: true,
      created: "2023-01-15",
      info: {
        userName: "John Doe",
        role: "Senior Administrator",
        description: "Experienced administrator managing company operations.",
      },
      stats: {
        projectCount: 12,
        experience: "8 years",
      },
    },
    {
      id: 2,
      username: "janesmith",
      email: "jane.smith@example.com",
      name: { first: "Jane", last: "Smith" },
      age: 28,
      role: "editor",
      active: true,
      created: "2023-02-20",
      info: {
        userName: "Jane Smith",
        role: "Content Editor",
        description: "Creative editor specializing in content management.",
      },
      stats: {
        projectCount: 8,
        experience: "5 years",
      },
    },
    {
      id: 3,
      username: "bobwilson",
      email: "bob.wilson@example.com",
      name: { first: "Bob", last: "Wilson" },
      age: 45,
      role: "viewer",
      active: false,
      created: "2023-03-10",
      info: {
        userName: "Bob Wilson",
        role: "Project Viewer",
        description: "Reviews project progress and provides feedback.",
      },
      stats: {
        projectCount: 5,
        experience: "12 years",
      },
    },
  ],
} as {
  users: UserData[];
};
