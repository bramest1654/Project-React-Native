import { getDriver, postBooking } from "../src/services/api";

beforeEach(() => {
  global.fetch = jest.fn();
});

it("getDriver mengambil data driver dengan GET", async () => {
  global.fetch.mockResolvedValue({
    ok: true,
    json: () => Promise.resolve({ name: "Budi", phone: "0811" }),
  });
  const driver = await getDriver();
  expect(global.fetch).toHaveBeenCalledWith(
    "https://jsonplaceholder.typicode.com/users/1",
  );
  expect(driver).toEqual({ name: "Budi", phone: "0811" });
});

it("postBooking mengirim booking dengan POST", async () => {
  global.fetch.mockResolvedValue({
    ok: true,
    json: () => Promise.resolve({ id: 101 }),
  });
  const result = await postBooking({ code: "ANT-1" });
  const [url, options] = global.fetch.mock.calls[0];
  expect(url).toBe("https://jsonplaceholder.typicode.com/posts");
  expect(options.method).toBe("POST");
  expect(JSON.parse(options.body)).toEqual({ code: "ANT-1" });
  expect(result.id).toBe(101);
});

it("postBooking melempar error kalau server gagal", async () => {
  global.fetch.mockResolvedValue({ ok: false });
  await expect(postBooking({})).rejects.toThrow("Gagal mengirim booking");
});
