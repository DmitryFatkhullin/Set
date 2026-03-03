import Team from '../team.js';

describe('Team', () => {
  let team;
  let character1;
  let character2;
  let character3;

  beforeEach(() => {
    team = new Team();
    character1 = { name: 'Warrior', level: 1 };
    character2 = { name: 'Mage', level: 2 };
    character3 = { name: 'Archer', level: 3 };
  });

  describe('add method', () => {
    test('should add a character to the team', () => {
      team.add(character1);
      expect(team.toArray()).toEqual([character1]);
    });

    test('should throw an error when adding a duplicate character', () => {
      team.add(character1);
      expect(() => team.add(character1)).toThrow('Character already exists in the team');
    });
  });

  describe('addAll method', () => {
    test('should add multiple characters to the team', () => {
      team.addAll(character1, character2, character3);
      expect(team.toArray()).toEqual([character1, character2, character3]);
    });

    test('should skip duplicates when adding multiple characters', () => {
      team.addAll(character1, character2);
      team.addAll(character2, character3);
      expect(team.toArray().length).toBe(3);
      expect(team.toArray()).toEqual(expect.arrayContaining([character1, character2, character3]));
    });

    test('should handle empty arguments', () => {
      team.addAll();
      expect(team.toArray()).toEqual([]);
    });

    test('should add single character with addAll', () => {
      team.addAll(character1);
      expect(team.toArray()).toEqual([character1]);
    });
  });

  describe('toArray method', () => {
    test('should convert Set to array', () => {
      team.add(character1);
      team.add(character2);
      const array = team.toArray();
      expect(array).toEqual([character1, character2]);
      expect(Array.isArray(array)).toBe(true);
    });

    test('should return empty array when team is empty', () => {
      const array = team.toArray();
      expect(array).toEqual([]);
      expect(Array.isArray(array)).toBe(true);
    });
  });
});
