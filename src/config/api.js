


export const normalizeRole = (role) => {
  if (role == null || role === "") return "";
  return String(role).trim().toUpperCase().replace(/^ROLE_/, "").toLowerCase();
};


export const toBackendRoleEnum = (role) => {
  const map = {
    admin: "ADMIN",
    investor: "INVESTOR",
    advisor: "ADVISOR",
    analyst: "ANALYST",
  };
  return map[normalizeRole(role)] || "INVESTOR";
};


export const riskToBackend = (risk) => {
  const m = { Low: "LOW", Medium: "MODERATE", High: "HIGH" };
  return m[risk] ?? "MODERATE";
};


export const riskFromBackend = (level) => {
  if (level == null || level === "") return "Medium";
  const u = String(level).toUpperCase();
  const m = { LOW: "Low", MODERATE: "Medium", HIGH: "High", VERY_HIGH: "High" };
  return m[u] || String(level);
};




export const mapFundDto = (f) => {
  if (!f || typeof f !== "object") return null;
  const id = f.id != null ? String(f.id) : "";
  const name = f.fundName ?? f.name ?? "";
  const type = f.category ?? f.type ?? "";
  const nav = Number(f.nav ?? f.navPerUnit ?? 0);
  const return1y = Number(f.returns ?? f.return1y ?? f.oneYearReturn ?? 0);
  const risk = riskFromBackend(f.riskLevel ?? f.risk);
  const aum = f.aum != null ? Number(f.aum) : 0;
  if (!id) return null;
  return { id, name, type, nav, aum, return1y, risk };
};


export const toMutualFundRequest = (values) => ({
  fundName: values.name,
  category: values.type,
  riskLevel: riskToBackend(values.risk),
  returns: Number(values.return1y),
  nav: Number(values.nav),
  description: values.description?.trim() || "—",
});





export const parseLoginResponse = (body) => {
  
  const data = unwrapApi(body) ?? body;
  return {
    token: data?.token ?? data?.accessToken ?? data?.jwt,
    
    role: normalizeRole(data?.role ?? data?.authority ?? ""),
    username: data?.email ?? data?.username ?? data?.name ?? "",
    userId: data?.userId ?? null,
  };
};




export const getToken = () => localStorage.getItem("token");
export const getUserId = () => {
  try {
    const u = JSON.parse(localStorage.getItem("user") || "{}");
    return u.userId ?? null;
  } catch {
    return null;
  }
};
export const getRole = () => {
  try {
    const u = JSON.parse(localStorage.getItem("user") || "{}");
    return u.role ?? null;
  } catch {
    return null;
  }
};

export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};


export const setSession = ({ token, username, role, userId }) => {
  if (token) localStorage.setItem("token", token);
  localStorage.setItem(
    "user",
    JSON.stringify({ username, role: normalizeRole(role), userId })
  );
};




export const authHeaders = () => {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

async function handleResponse(res) {
  
  let json = null;
  const text = await res.text();
  try {
    json = text ? JSON.parse(text) : null;
  } catch (_) {
    json = null;
  }
  if (!res.ok) {
    throw new Error(extractErrorMessage(json) || `HTTP ${res.status} ${res.statusText}`);
  }
  return json ? unwrapApi(json) : null;
}


export const get = async (path) => {
  const res = await fetch(`${API_BASE}${path}`, { headers: authHeaders() });
  return handleResponse(res);
};

export const post = async (path, body) => {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(body),
  });
  return handleResponse(res);
};

export const put = async (path, body) => {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(body),
  });
  return handleResponse(res);
};

export const del = async (path) => {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return handleResponse(res);
};









export const loginAPI = async (email, password) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  let json = null;
  const text = await res.text();
  try { json = text ? JSON.parse(text) : null; } catch (_) { json = null; }
  if (!res.ok) throw new Error(extractErrorMessage(json) || `HTTP ${res.status}`);
  return json; 
};


export const registerAPI = async ({ name, email, password, role }) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role: toBackendRoleEnum(role) }),
  });
  let json = null;
  const text = await res.text();
  try { json = text ? JSON.parse(text) : null; } catch (_) { json = null; }
  if (!res.ok) throw new Error(extractErrorMessage(json) || `HTTP ${res.status}`);
  return json;
};






export const getFundsAPI = async () => get("/funds");


export const getFundByIdAPI = async (id) => get(`/funds/${id}`);


export const searchFundsAPI = async (name) =>
  get(`/funds/search?name=${encodeURIComponent(name)}`);


export const getFundsByCategoryAPI = async (category) =>
  get(`/funds/category/${encodeURIComponent(category)}`);


export const getFundsByRiskAPI = async (level) =>
  get(`/funds/risk/${encodeURIComponent(level)}`);


export const createFundAPI = async (body) => post("/funds", body);


export const updateFundAPI = async (id, body) => put(`/funds/${id}`, body);


export const deleteFundAPI = async (id) => del(`/funds/${id}`);






export const getUsersAPI = async () => get("/users");


export const getUserByIdAPI = async (id) => get(`/users/${id}`);


export const getUserByEmailAPI = async (email) =>
  get(`/users/email?email=${encodeURIComponent(email)}`);












export const createInvestmentAPI = async ({ userId, fundId, amount, investmentType = "LUMP_SUM" }) =>
  post("/investments", {
    userId: Number(userId),
    fundId: Number(fundId),
    amount: Number(amount),
    type: investmentType,   
  });


export const getAllInvestmentsAPI = async () => get("/investments");


export const getUserInvestmentsAPI = async (userId) =>
  get(`/investments/user/${userId}`);


export const getActiveUserInvestmentsAPI = async (userId) =>
  get(`/investments/user/${userId}/active`);


export const getTotalInvestmentAPI = async (userId) =>
  get(`/investments/user/${userId}/total`);


export const redeemInvestmentAPI = async (id) => put(`/investments/${id}/redeem`, {});
