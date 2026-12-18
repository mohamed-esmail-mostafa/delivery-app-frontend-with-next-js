
export type UserRole = "user" | "admin" | "super-admin" | "vendor"

export interface User {
  id: string
  name: string
  email: string
  emailVerified: boolean
  image: string | null
  role: UserRole
  banned: boolean
  createdAt: string
  updatedAt: string
}

// export interface UsersResponse {
//   data: User[]
// }


export interface UsersResponse {
    data: User[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
