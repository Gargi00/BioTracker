export interface LoginRequestBody {
  username: string;
  password: string;
}

export interface LoginResponseBody {
  token: string;
}

export interface JwtPayload {
  sub: string;
  username: string;
}

