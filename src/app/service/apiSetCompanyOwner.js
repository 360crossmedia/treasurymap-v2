import axios from "axios";
import { url } from "./url";

// Admin-only: replace a company's primary owner with an existing user.
// The previous owner is detached from the listing. Returns { ok, data } on
// success or { ok:false, message } on failure.
export const apiSetCompanyOwner = async (companyId, userId) => {
  return axios
    .post(`${url}/api/v1/companies/${companyId}/owner`, { userId })
    .then((res) => ({ ok: true, data: res.data }))
    .catch((error) => ({
      ok: false,
      message: error?.response?.data?.message || "Could not change the owner.",
    }));
};
