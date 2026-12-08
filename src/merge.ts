export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const n1 = collection_1.length
  const n2 = collection_2.length
  const n3 = collection_3.length
  const result: number[] = new Array(n1 + n2 + n3)

  let i = 0
  let j = 0
  let k = n3 - 1

  for (let r = 0; r < result.length; r++) {
    let pick = -1
    let best = 0

    if (i < n1) {
      pick = 0
      best = collection_1[i]
    }
    if (j < n2 && (pick === -1 || collection_2[j] < best)) {
      pick = 1
      best = collection_2[j]
    }
    if (k >= 0 && (pick === -1 || collection_3[k] < best)) {
      pick = 2
      best = collection_3[k]
    }

    result[r] = best;
    if (pick === 0) i++;
    else if (pick === 1) j++;
    else k--;
  }
  return result;
}
