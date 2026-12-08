import { describe, test, expect } from "bun:test";
import { merge } from "../src/merge";

describe("merge", () => {
  test("merges 3 collections ascending", () => {
    expect(merge([1, 4, 7], [2, 5, 8], [9, 6, 3])).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
  });

  test("all empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("some empty", () => {
    expect(merge([], [1, 2], [])).toEqual([1, 2]);
    expect(merge([1, 2], [], [])).toEqual([1, 2]);
    expect(merge([], [], [3, 2, 1])).toEqual([1, 2, 3]);
  });

  test("duplicates", () => {
    expect(merge([1, 1, 2], [1, 2, 2], [2, 1, 1])).toEqual([
      1, 1, 1, 1, 1, 2, 2, 2, 2,
    ]);
  });

  test("different lengths", () => {
    expect(merge([1], [2, 3, 4, 5], [9, 0])).toEqual([0, 1, 2, 3, 4, 5, 9]);
  });

  test("negative numbers", () => {
    expect(merge([-5, 0, 3], [-10, -1], [4, -3, -8])).toEqual([
      -10, -8, -5, -3, -1, 0, 3, 4,
    ]);
  });

  test("does not mutate inputs", () => {
    const c1 = [1, 4];
    const c2 = [2, 5];
    const c3 = [6, 3];
    merge(c1, c2, c3);
    expect(c1).toEqual([1, 4]);
    expect(c2).toEqual([2, 5]);
    expect(c3).toEqual([6, 3]);
  });

  test("single element each", () => {
    expect(merge([2], [3], [1])).toEqual([1, 2, 3]);
  });

  test("two empty, one non-empty", () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
    expect(merge([], [1, 2, 3], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [3, 2, 1])).toEqual([1, 2, 3]);
  });

  test("one empty, two non-empty", () => {
    expect(merge([], [2, 4], [5, 1])).toEqual([1, 2, 4, 5]);
    expect(merge([2, 4], [], [5, 1])).toEqual([1, 2, 4, 5]);
    expect(merge([2, 4], [1, 5], [])).toEqual([1, 2, 4, 5]);
  });

  test("all values equal", () => {
    expect(merge([5, 5], [5], [5, 5, 5])).toEqual([5, 5, 5, 5, 5, 5]);
  });

  test("non-overlapping ranges: c1 < c2 < c3", () => {
    expect(merge([1, 2], [3, 4], [6, 5])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("non-overlapping ranges: c3 < c2 < c1", () => {
    expect(merge([5, 6], [3, 4], [2, 1])).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("one collection much longer than others", () => {
    expect(merge([5], [1, 2, 3, 4, 6, 7, 8, 9, 10], [0])).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
  });

  test("large random input matches reference", () => {
    const rand = (n: number) =>
      Array.from({ length: n }, () => Math.floor(Math.random() * 2001) - 1000);

    const c1 = rand(500).sort((a, b) => a - b); // ใช้ sort ใน test เพื่อเตรียมข้อมูลได้
    const c2 = rand(300).sort((a, b) => a - b);
    const c3 = rand(700).sort((a, b) => b - a);

    const expected = [...c1, ...c2, ...c3].sort((a, b) => a - b);
    expect(merge(c1, c2, c3)).toEqual(expected);
  });
});
