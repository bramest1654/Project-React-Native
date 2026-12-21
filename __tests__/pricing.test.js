import { formatRupiah, calculateTotal } from "../src/utils/pricing";
import { validateBookingForm } from "../src/utils/validation";

it("works", () => {
  expect(1).toBe(1);
});

it("formatRupiah menampilkan format Rupiah", () => {
  expect(formatRupiah(1050000)).toBe("Rp 1.050.000");
});

it("calculateTotal menjumlahkan harga, extra hour, dan luar kota", () => {
  expect(calculateTotal(1050000, "2", "Luar kota")).toBe(1400000);
});

it("validateBookingForm menolak form kosong", () => {
  const result = validateBookingForm({ name: "", phone: "" });
  expect(result.isValid).toBe(false);
});
