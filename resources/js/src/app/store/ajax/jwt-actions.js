import { removeRefreshTokenFromStorage } from "./token-functions";
import http from "./ph-fetch-jwt";

ph.hooks.addAction("logout", "project-huddle", () => {
  http.post("/users/logout"); // clear any cookies
  removeRefreshTokenFromStorage(); // remove from localstorage
});
