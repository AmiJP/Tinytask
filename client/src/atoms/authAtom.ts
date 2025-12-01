import { atom } from "jotai";


export const authTokenAtom = atom<string | null>(
  localStorage.getItem("tt_token")
);


export const authUserAtom = atom<any>(
  JSON.parse(localStorage.getItem("tt_user") || "null")
);

export const setAuthTokenAtom = atom(
  null,
  (_, set, newToken: string | null) => {
    if (newToken) {
      localStorage.setItem("tt_token", newToken);
    } else {
      localStorage.removeItem("tt_token");
    }

    set(authTokenAtom, newToken);
  }
);

export const setAuthUserAtom = atom(
  null,
  (_, set, newUser: any) => {
    if (newUser) {
      localStorage.setItem("tt_user", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("tt_user");
    }

    set(authUserAtom, newUser);
  }
);
