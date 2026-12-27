import { formatRupiah } from "./format";

describe("formatRupiah", () => {
  it("memformat angka menjadi Rupiah", () => {
    const result = formatRupiah(185000);

    expect(result).toBe("Rp\u00a0185.000");
  });
});
