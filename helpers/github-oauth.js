const crypto = require("crypto");

const GITHUB_AUTHORIZE_URL = "https://github.com/login/oauth/authorize";
const GITHUB_TOKEN_URL = "https://github.com/login/oauth/access_token";
const GITHUB_API_URL = "https://api.github.com";

const createState = () => crypto.randomBytes(32).toString("hex");
const getCallbackUrl = () => {
  const configuredUrl = process.env.GITHUB_CALLBACK_URL;
  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "");
  }

  return `${process.env.BASE_URL.replace(/\/$/, "")}/user/github/callback`;
};

const buildAuthorizeUrl = (state) => {
  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID,
    redirect_uri: getCallbackUrl(),
    scope: "read:user user:email",
    state,
    allow_signup: "true"
  });

  return `${GITHUB_AUTHORIZE_URL}?${params.toString()}`;
};

const exchangeCode = async (code) => {
  const response = await fetch(GITHUB_TOKEN_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: getCallbackUrl()
    })
  });

  const data = await response.json();
  if (!response.ok || data.error || !data.access_token) {
    throw new Error(data.error_description || "GitHub token exchange failed");
  }

  return data.access_token;
};

const githubRequest = async (path, accessToken) => {
  const response = await fetch(`${GITHUB_API_URL}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${accessToken}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "webnc2-sso-demo"
    }
  });

  if (!response.ok) {
    throw new Error(`GitHub API request failed: ${response.status}`);
  }

  return response.json();
};

const getProfile = async (accessToken) => {
  const profile = await githubRequest("/user", accessToken);
  const emails = await githubRequest("/user/emails", accessToken);
  const primaryEmail = emails.find((email) => email.primary && email.verified);

  return {
    id: String(profile.id),
    displayName: profile.name || profile.login,
    email: primaryEmail?.email || profile.email || "",
    avatar: profile.avatar_url || ""
  };
};

module.exports = { buildAuthorizeUrl, createState, exchangeCode, getProfile, getCallbackUrl };
