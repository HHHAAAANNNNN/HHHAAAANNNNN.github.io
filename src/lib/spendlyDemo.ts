export const spendlyCommands = [
  "/add makan 10rb qris",
  "/history",
  "/info",
] as const;
export type SpendlyEntry = { category: string; amount: number; method: string };
export type SpendlyState = {
  registered: boolean;
  entries: SpendlyEntry[];
  quota: number;
};
export const initialSpendlyState: SpendlyState = {
  registered: false,
  entries: [],
  quota: 15,
};
export const rupiah = (amount: number) =>
  `Rp ${amount.toLocaleString("id-ID")}`;

const registerReply =
  "Nomor kamu berhasil masuk whitelist bot!\n\nLangkah setup Google Sheet baru (1 menit):\n1. Buat Google Sheet baru & kosong.\n2. Klik Share (Bagikan).\n3. Tambahkan email bot sebagai Editor.\n4. Pada bot asli, kirim link atau ID sheet agar dashboard otomatis disiapkan.\n\nKhusus demo ini, setup sudah disimulasikan. Tidak perlu membuat atau membagikan Google Sheet.";

export function runSpendlyCommand(
  state: SpendlyState,
  command: string,
): { state: SpendlyState; reply: string } {
  const text = command.trim().toLowerCase();
  if (!state.registered && text !== "/register") return { state, reply: "" };
  if (text === "/register") {
    return state.registered
      ? { state, reply: "Nomor kamu sudah terdaftar." }
      : {
          state: { ...state, registered: true, quota: state.quota - 1 },
          reply: registerReply + "\n\nKuota hari ini: 14/15 tersisa",
        };
  }
  if (!spendlyCommands.some((value) => value === text))
    return { state, reply: "" };
  if (state.quota <= 0)
    return {
      state,
      reply:
        "Kuota demo hari ini habis. Refresh halaman untuk memulai ulang simulasi.",
    };
  const next = { ...state, quota: state.quota - 1 };
  const quota = `\n\nKuota hari ini: ${next.quota}/15 tersisa`;
  switch (text) {
    case "/add makan 10rb qris": {
      const entry = { category: "Makan", amount: 10000, method: "QRIS" };
      return {
        state: { ...next, entries: [...next.entries, entry] },
        reply: `Berhasil dicatat: Makan | ${rupiah(entry.amount)} | QRIS\n\nCek dashboard & history di panel sebelah.${quota}`,
      };
    }
    case "/history":
      return {
        state: next,
        reply: next.entries.length
          ? "5 Transaksi Terakhir:\n" +
            next.entries
              .slice(-5)
              .reverse()
              .map(
                (entry, i) =>
                  `${i + 1}. ${entry.category} | ${rupiah(entry.amount)} | ${entry.method}`,
              )
              .join("\n") +
            quota
          : "No recent history." + quota,
      };
    case "/info":
      return {
        state: next,
        reply:
          "SPENDLY — Financial Tracker Bot\nStatus: Terdaftar / Google Sheet terhubung (simulasi)\n\nPerintah:\n/register — Daftarkan nomor\n/add makan 10rb qris — Catat pengeluaran\n/history — Lihat 5 transaksi terakhir\n/info — Informasi bot\n\nBatas 15 permintaan per hari." +
          quota,
      };
    default:
      return { state, reply: "" };
  }
}
