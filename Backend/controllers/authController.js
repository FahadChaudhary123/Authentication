import { OAuth2Client } from "google-auth-library";
import axios from "axios";
import qs from "querystring";
import jwt from "jsonwebtoken";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/* -------------------- GOOGLE -------------------- */
export const googleAuth = async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const user = {
      provider: "google",
      providerId: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
    };

    const jwtToken = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ token: jwtToken, user });
  } catch (err) {
    res.status(401).json({ message: "Invalid Google Token" });
  }
};

/* -------------------- GITHUB -------------------- */
export const githubRedirect = (req, res) => {
  const url =
    "https://github.com/login/oauth/authorize?" +
    qs.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      redirect_uri: process.env.GITHUB_REDIRECT_URI,
      scope: "user:email",
    });

  res.redirect(url);
};

export const githubCallback = async (req, res) => {
  const { code } = req.query;

  try {
    const tokenRes = await axios.post(
      "https://github.com/login/oauth/access_token",
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      },
      { headers: { Accept: "application/json" } }
    );

    const accessToken = tokenRes.data.access_token;

    const userRes = await axios.get("https://api.github.com/user", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const user = {
      provider: "github",
      providerId: userRes.data.id,
      name: userRes.data.name,
      email: userRes.data.email,
      picture: userRes.data.avatar_url,
    };

    const jwtToken = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.redirect(`${process.env.FRONTEND_URL}/auth-success?token=${jwtToken}`);
  } catch (err) {
    res.redirect(`${process.env.FRONTEND_URL}/login?error=github`);
  }
};

/* -------------------- FACEBOOK -------------------- */
export const facebookRedirect = (req, res) => {
  const url =
    "https://www.facebook.com/v18.0/dialog/oauth?" +
    qs.stringify({
      client_id: process.env.FACEBOOK_CLIENT_ID,
      redirect_uri: process.env.FACEBOOK_REDIRECT_URI,
      scope: "email,public_profile",
    });

  res.redirect(url);
};

export const facebookCallback = async (req, res) => {
  const { code } = req.query;

  try {
    const tokenRes = await axios.get(
      "https://graph.facebook.com/v18.0/oauth/access_token",
      {
        params: {
          client_id: process.env.FACEBOOK_CLIENT_ID,
          client_secret: process.env.FACEBOOK_CLIENT_SECRET,
          redirect_uri: process.env.FACEBOOK_REDIRECT_URI,
          code,
        },
      }
    );

    const accessToken = tokenRes.data.access_token;

    const userRes = await axios.get(
      "https://graph.facebook.com/me?fields=id,name,email,picture",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );

    const user = {
      provider: "facebook",
      providerId: userRes.data.id,
      name: userRes.data.name,
      email: userRes.data.email,
      picture: userRes.data.picture?.data?.url,
    };

    const jwtToken = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.redirect(`${process.env.FRONTEND_URL}/auth-success?token=${jwtToken}`);
  } catch (err) {
    res.redirect(`${process.env.FRONTEND_URL}/login?error=facebook`);
  }
};

/* -------------------- MICROSOFT -------------------- */
export const microsoftRedirect = (req, res) => {
  const url =
    "https://login.microsoftonline.com/common/oauth2/v2.0/authorize?" +
    qs.stringify({
      client_id: process.env.MICROSOFT_CLIENT_ID,
      response_type: "code",
      redirect_uri: process.env.MICROSOFT_REDIRECT_URI,
      response_mode: "query",
      scope: "openid profile email User.Read",
    });

  res.redirect(url);
};

export const microsoftCallback = async (req, res) => {
  const { code } = req.query;

  try {
    const tokenRes = await axios.post(
      "https://login.microsoftonline.com/common/oauth2/v2.0/token",
      qs.stringify({
        client_id: process.env.MICROSOFT_CLIENT_ID,
        client_secret: process.env.MICROSOFT_CLIENT_SECRET,
        code,
        redirect_uri: process.env.MICROSOFT_REDIRECT_URI,
        grant_type: "authorization_code",
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    const accessToken = tokenRes.data.access_token;

    const userRes = await axios.get("https://graph.microsoft.com/v1.0/me", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const user = {
      provider: "microsoft",
      providerId: userRes.data.id,
      name: userRes.data.displayName,
      email: userRes.data.mail || userRes.data.userPrincipalName,
    };

    const jwtToken = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.redirect(`${process.env.FRONTEND_URL}/auth-success?token=${jwtToken}`);
  } catch (err) {
    res.redirect(`${process.env.FRONTEND_URL}/login?error=microsoft`);
  }
};
