// Pemisahan logika API/bisnis dari tampilan
const API = {
  getToken() {
    return localStorage.getItem("busgo_token");
  },
  getUser() {
    try {
      return JSON.parse(localStorage.getItem("busgo_user") || "null");
    } catch {
      return null;
    }
  },
  setSession(token, user) {
    localStorage.setItem("busgo_token", token);
    localStorage.setItem("busgo_user", JSON.stringify(user));
  },
  clearSession() {
    localStorage.removeItem("busgo_token");
    localStorage.removeItem("busgo_user");
  },
  formatRupiah(num) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(num || 0);
  },
  async request(path, options = {}) {
    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {})
    };
    const token = this.getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(path, { ...options, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.message || `Request gagal (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }
};
