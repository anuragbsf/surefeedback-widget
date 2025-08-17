import jwt_decode from "jwt-decode";
import {
  getRefreshTokenFromStorage,
  setRefreshTokenInStorage,
} from "./token-functions";

export default {
  url: "",
  method: "GET",
  dataType: "json",
  complete: (xhr) => {
    // get new refresh token
    let token = xhr?.responseJSON?.refresh_token;
    if (!token) return;

    // get saved token
    let saved = getRefreshTokenFromStorage();
    // store new token
    setRefreshTokenInStorage(token);

    // if it's not the same, do hook
    if (saved && saved !== token) {
      ph.hooks.doAction(
        "onAuthRefreshChanged",
        xhr?.responseJSON?.refresh_token
      );
    }

    // update user
    const decoded = jwt_decode(token);

    decoded?.data?.user &&
      ph.hooks.doAction("onAuthStateChanged", decoded?.data?.user);
  },
};
