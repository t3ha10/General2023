function findMaxNumber(array) {
  let max = array[0];

  for (let i = 1; i < array.length; i++) {
    if (max < array[i]) {
      max = array[i]
    }
  }
  return max;
}
function findMinNumber(array) {
  let min = array[0];

  for (let i = 1; i < array.length; i++) {
    if (min > array[i]) {
      min = array[i]
    }
  }
  return min;
}

const list1 = [3, 1, 5, 7]
const list2 = [33, -1, 55, 700000000]
const list3 = [99999, 99999, 99999, 99999]

console.log(findMaxNumber(list1), findMinNumber(list1))
console.log(findMaxNumber(list2), findMinNumber(list2))
console.log(findMaxNumber(list3), findMinNumber(list3))
