type User = {
  avatar: string;
  email: string;
  name: string;
};

export function createUser(input: User): User {
  return {
    avatar: input.avatar,
    email: input.email,
    name: input.name,
  };
}
