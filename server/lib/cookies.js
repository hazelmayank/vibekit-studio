const cookie = require("cookie");

function parseCookies(event) {
  const cookieHeader =
    event.headers.cookie || event.headers.Cookie || "";
  return cookie.parse(cookieHeader || "");
}

function createAuthCookie(token) {
  return cookie.serialize("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

function clearAuthCookie() {
  return cookie.serialize("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(0),
  });
}

module.exports = {
  parseCookies,
  createAuthCookie,
  clearAuthCookie,
};