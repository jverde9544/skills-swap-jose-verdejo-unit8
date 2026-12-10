const { filterSkillsByCategory, calculateTotalCosts, matchSkillsToUser } = require('../skillswap-functions');

const skills = [
  { title: 'Python Tutoring', category: 'Programming', price: 20 },
  { title: 'JavaScript Help', category: 'Programming', price: 25 },
  { title: 'Guitar Lessons', category: 'Music', price: 15 },
  { title: 'Resume Review', category: 'Career', price: 0 }
];

describe('filterSkillsByCategory', () => {
  test('filters skills by category', () => {
    expect(filterSkillsByCategory(skills, 'Programming')).toEqual([skills[0], skills[1]]);
  });

  test('returns every skill for "All"', () => {
    expect(filterSkillsByCategory(skills, 'All')).toEqual(skills);
  });

  test('returns an empty array when nothing matches', () => {
    expect(filterSkillsByCategory(skills, 'Cooking')).toEqual([]);
  });
});

describe('calculateTotalCosts', () => {
  test('multiplies rate by hours', () => {
    expect(calculateTotalCosts(20, 2)).toBe(40);
    expect(calculateTotalCosts(15, 3)).toBe(45);
  });

  test('handles free sessions and zero hours', () => {
    expect(calculateTotalCosts(0, 3)).toBe(0);
    expect(calculateTotalCosts(20, 0)).toBe(0);
  });

  test('handles decimal hours', () => {
    expect(calculateTotalCosts(25, 1.5)).toBe(37.5);
  });
});

describe('matchSkillsToUser', () => {
  test('matches by category and price', () => {
    const needs = { category: 'Programming', maxPrice: 30 };
    expect(matchSkillsToUser(needs, skills)).toEqual([skills[0], skills[1]]);
  });

  test('filters by max price', () => {
    const needs = { category: 'Programming', maxPrice: 20 };
    expect(matchSkillsToUser(needs, skills)).toEqual([skills[0]]);
  });

  test('returns an empty array for no matches', () => {
    const needs = { category: 'Cooking', maxPrice: 100 };
    expect(matchSkillsToUser(needs, skills)).toEqual([]);
  });

  test('includes free skills', () => {
    const needs = { category: 'Career', maxPrice: 0 };
    expect(matchSkillsToUser(needs, skills)).toEqual([skills[3]]);
  });
});