const makeIdFunc = () => {
  let count = 0;

  const inner = () => {
    count += 1;
    return count;
  };
  return inner;
};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0;

  const checker = (guess) => {
    if (attempts >= 3) {
      return "Account locked";
    }
    if (guess === correctPassword) {
      return true;
    }
    attempts += 1;

    if (attempts >= 3) {
      return "Account locked";
    }
    return false;
  };
  return checker;

};

const makeMultiplier = (multiplier) => {
  const inner = (numbers) => {
    return numbers.map(num => num * multiplier);
  };
  return inner;

};

const makeFilterByLength = (length) => {
  (strings) => strings.filter(str => str.length <= length);

};

const makeGradeTracker = () => {
  let grade = [];

  const addGrade = (grade) => {
    if (grade >= 0 && grade <= 100)
      Grades.push(grade);
    return true;
  }
  return false;
};
const getAverage = () => {
  if (grades.length === 0) return 0;

  const sum = grades.reduce((total, g) => total + g, 0);
  return sum / grades.length;
};
return {
  addGrade,
  getAverage

};

const makeShoppingList = () => {

};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
