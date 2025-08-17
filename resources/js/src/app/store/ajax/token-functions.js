export function setRefreshTokenInStorage(refresh_token) {
  return localStorage.setItem("ph_authorization", refresh_token);
}

export function setUserRoleInStorage(user_role) {
  return localStorage.setItem("ph_user_role", user_role);
}

export function removeRefreshTokenFromStorage() {
  return localStorage.removeItem("ph_authorization");
}

export function getRefreshTokenFromStorage() {
  return localStorage.getItem("ph_authorization");
}

export default function () {
  return new Promise((resolve, reject) => {
    // maybe get initial refresh token
    const refresh_token = getRefreshTokenFromStorage();

    if (!refresh_token) {
      console.log("SureFeedback: Nobody is logged in.");
      resolve();
      return;
    }

    jQuery.ajax({
      method: "POST",
      url: wpApiSettings.root + "projecthuddle/v2/token",
      data: {
        refresh_token,
      },
      success: (response) => {
        if (response?.refresh_token) {
          setRefreshTokenInStorage(response?.refresh_token);
        }
        if (response?.data?.user_data?.user_role) {
          setUserRoleInStorage(response?.data?.user_data?.user_role);
        }
        response?.data?.user_data &&
          ph.hooks.doAction("onAuthStateChanged", response?.data?.user_data);
        resolve(response?.access_token);
      },
      error: (xhr, ...args) => {
        console.error(xhr?.responseJSON);
        if (
          ["rest_authentication_invalid_refresh_token_reuse"].includes(
            xhr?.responseJSON?.code
          )
        ) {
          ph.hooks.doAction("onAuthStateChanged", {});
          // setRefreshToken(false);
        }
        removeRefreshTokenFromStorage();
        reject(xhr, ...args);
      },
    });
  });
}
