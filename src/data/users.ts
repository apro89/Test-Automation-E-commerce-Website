/**
 * Standard Saucedemo users. Password for all: secret_sauce
 * @see https://www.saucedemo.com/
 */
export const PASSWORD = "secret_sauce" as const;

export type Username =
  | "standard_user"
  | "locked_out_user"
  | "problem_user"
  | "performance_glitch_user"
  | "error_user"
  | "visual_user";

export interface UserCredentials {
  username: Username;
  password: string;
}

export const users: Record<Username, UserCredentials> = {
  standard_user: { username: "standard_user", password: PASSWORD },
  locked_out_user: { username: "locked_out_user", password: PASSWORD },
  problem_user: { username: "problem_user", password: PASSWORD },
  performance_glitch_user: {
    username: "performance_glitch_user",
    password: PASSWORD,
  },
  error_user: { username: "error_user", password: PASSWORD },
  visual_user: { username: "visual_user", password: PASSWORD },
};

export const standardUser = users.standard_user;
export const lockedOutUser = users.locked_out_user;
export const problemUser = users.problem_user;
export const performanceGlitchUser = users.performance_glitch_user;
export const errorUser = users.error_user;
export const visualUser = users.visual_user;

/** Invalid credentials for testing login error (not a real Saucedemo user) */
export const invalidCredentials = {
  username: "invalid_user",
  password: "wrong_password",
} as const;

/** Users that can log in successfully (for authenticated flows) */
export const loginableUsernames: Username[] = [
  "standard_user",
  "problem_user",
  "performance_glitch_user",
  "error_user",
  "visual_user",
];
