export type User = {
  id: number;
  name: string;
  email: string;
  address: {
    city: string | null;
    country: string | null;
  };
  skills: string[];
  avatar: string | null;
};

export type CreateUserInput = {
  name: string;
  email: string;
  address?: {
    city?: string | null;
    country?: string | null;
  };
  skills?: string[];
  avatar?: string | null;
};

let nextId = 1;

export function createUser(input: CreateUserInput): User {
  return {
    id: nextId++,
    name: input.name,
    email: input.email,
    address: {
      city: input.address?.city ?? null,
      country: input.address?.country ?? null,
    },
    skills: [...(input.skills ?? [])],
    avatar: input.avatar ?? null,
  };
}

export function formatUser(
  user: User
): Pick<User, "id" | "name" | "email"> {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export function addSkill(user: User, skill: string): User {
  return {
    ...user,
    skills: [...user.skills, skill],
  };
}

export function findUserByEmail(
  users: User[],
  email: string
): User | null {
  return users.find((u) => u.email === email) ?? null;
}

export function filterUsersByCountry(
  users: User[],
  country: string
): User[] {
  return users.filter((u) => u.address?.country === country);
}