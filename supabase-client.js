const SUPABASE_URL = "https://atgpklcigtgqqljvbpaz.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Yj7C0W3WVFgLwGOlccho3Q_x7AjhpbQ";
const SUPABASE_TABLE = "patterns";

window.supabaseCollector = {
  createId() {
    if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
      return globalThis.crypto.randomUUID();
    }

    const bytes = new Uint8Array(16);
    if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === "function") {
      globalThis.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, value => value.toString(16).padStart(2, "0"));
    return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10).join("")}`;
  },

  normalizePattern(pattern) {
    if (!pattern || !Array.isArray(pattern.grid) || pattern.grid.length !== 48) {
      throw new Error("Grid must contain exactly 48 binary values.");
    }

    const grid = pattern.grid.map(value => Number(value));
    if (grid.some(value => value !== 0 && value !== 1)) {
      throw new Error("Grid values must be 0 or 1.");
    }

    const digit = Number(pattern.digit);
    if (!Number.isInteger(digit) || digit < 0 || digit > 9) {
      throw new Error("Digit must be a denary integer from 0 to 9.");
    }

    const patternText = `${grid.join("")}${digit}`;
    return {
      id: this.createId(),
      pattern: patternText
    };
  },

  async insert(pattern) {
    const normalized = this.normalizePattern(pattern);
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_PUBLISHABLE_KEY,
        "Authorization": `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        "Prefer": "return=minimal"
      },
      body: JSON.stringify(normalized)
    });

    if (!response.ok) {
      let detail = "";
      try {
        const body = await response.json();
        detail = body.message || body.error || body.detail || "";
      } catch (error) {}
      if (response.status === 401 || response.status === 403) {
        throw new Error("Permission denied. Run supabase/setup.sql in the Supabase SQL editor.");
      }
      throw new Error(detail || `Supabase submission failed (${response.status}).`);
    }
  }
};
