import { getUrl, authHeader, authHeaderMain } from "./env/env";
import { getModule } from "./env/modules";
let authModule = getUrl().AUTHMODULE;
let ssoModule = getModule().ssoModule;
let ssoAuthModule = getUrl().SSOAUTHMODULE;
let ssoAuthModuleAuthorize = getUrl().SSOAUTHMODULEAUTHORIZE;
import axios from "axios";
const AXIOS = axios.create({
  baseURL: getUrl().BASEURL,
});
const SSOAXIOS = axios.create({
  baseURL: getUrl().SSOBASEURL,
});

// Unused Code
function verifyClient(payload: any) {
  return AXIOS.post(`${authModule}/client/verify`, payload, authHeader());
}
// Unused Code end
function validatePassword(payload: any) {
  return AXIOS.post(`${authModule}/pwd/validate`, payload, authHeader());
}
function resendOtp(payload: any) {
  return AXIOS.post(`${authModule}/otp/send`, payload, authHeader());
}
function validateOtp(payload: any) {
  return AXIOS.post(`${authModule}/otp/validate`, payload, authHeader());
}
function unblockAccount(payload: any) {
  return AXIOS.post(`${authModule}/client/unblock`, payload, authHeader());
}
function verifyUnblock(payload: any) {
  return AXIOS.post(`${authModule}/client/unblock/verify`, payload, authHeader());
}
function forgotPassword(payload: any) {
  return AXIOS.post(`${authModule}/pwd/forgot`, payload, authHeader());
}
function verifyForgotPassword(payload: any) {
  return AXIOS.post(`${authModule}/pwd/forgot/verify`, payload, authHeader());
}
function resetPassword(payload: any) {
  return AXIOS.post(`${authModule}/pwd/reset`, payload, authHeader());
}
function logout(payload: any) {
  return AXIOS.post(`${authModule}/client/logout`, payload, authHeaderMain());
}

// TOTP
function validateTotp(payload: any) {
  return AXIOS.post(`${authModule}/topt/verify`, payload, authHeader());
}
function generateTotp(payload: any) {
  return AXIOS.post(`${authModule}/scanner/generate`, payload, authHeader());
}
function getScanner(payload: any) {
  return AXIOS.post(`${authModule}/scanner/get`, payload, authHeader());
}
function enableTotp(payload: any) {
  return AXIOS.post(`${authModule}/topt/enable`, payload, authHeader());
}

function ssologin_3_rd_party(payload: any) {
  return AXIOS.post(`${ssoModule}/sso/getToken`, payload, authHeader());
}

function getAppSso(payload: any) {
  return SSOAXIOS.post(`${ssoAuthModule}sso/vendor/details`, payload);
}

function getInitialCall(payload: any) {
  return AXIOS.post(`${authModule}/get/encKey`, payload, authHeader());
}

function ssoAuthorize(payload: any) {
  return SSOAXIOS.post(`${ssoAuthModuleAuthorize}sso/vendor/authorize`, payload, authHeaderMain());
}

function validToken(payload: any) {
  return AXIOS.post(`${authModule}/check/token`, payload, authHeader());
}

export const loginService = {
  verifyClient,
  validatePassword,
  resendOtp,
  validateOtp,
  unblockAccount,
  verifyUnblock,
  forgotPassword,
  verifyForgotPassword,
  resetPassword,
  logout,
  validateTotp,
  generateTotp,
  getScanner,
  enableTotp,
  ssologin_3_rd_party,
  getAppSso,
  getInitialCall,
  ssoAuthorize,
  validToken
};
