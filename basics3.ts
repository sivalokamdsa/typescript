type User = {
  id: number;
  userName: string;
  role: "member" | "contributor" | "admin";
};

// type UpdatedUser = {
//   id?: number;
//   userName?: string;
//   role?: "member" | "contributor" | "admin";
// };

type UpdatedUser = Partial<User>;

let nextUserId = 1;

const users: User[] = [
  { id: nextUserId++, userName: "John Doe", role: "member" },
  { id: nextUserId++, userName: "Jane Smith", role: "contributor" },
  { id: nextUserId++, userName: "Alice Jones", role: "admin" },
  { id: nextUserId++, userName: "Charlie Brown", role: "member" },
];

function updateUser(id: number, updates: UpdatedUser): User | undefined {
  const currentUser = users.find((user) => user.id === id);
  if (!currentUser) {
    throw new Error("user with `currrentUser.id` can not be found");
  }
  Object.assign(currentUser, updates);
  console.log(currentUser);
  return currentUser;
}

updateUser(1, { userName: "John Doe New" });

function addNewUser(newUser: Omit<User, "id">): User {
  const user: User = { id: nextUserId++, ...newUser };
  users.push(user);
  return user;
}

addNewUser({ userName: "Siva", role: "contributor" });
console.log(users);
