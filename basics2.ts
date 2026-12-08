let myName2: "Siva" = "Siva";
const myName3 = "Siva";

// myName2 = "Krishna"; //literal types, not allowed to change;

//===========================================================================
//                              Unions (kind of enums)
//===========================================================================

type User = {
  userName: string;
  age: number;
  gender: "M" | "F";
  role: "guest" | "member" | "admin";
};
type UserRole = "guest" | "member" | "admin";

let userRole: UserRole = "admin";

const users: User[] = [
  { userName: "Siva", age: 40, gender: "M", role: "guest" },

  { userName: "Krishna", age: 30, gender: "M", role: "admin" },
];

const fetchUserDetails = (username: string): User => {
  const user = users.find((user) => user.userName === username);
  if (!user) {
    throw new Error(`user`);
  }
  return user;
};
