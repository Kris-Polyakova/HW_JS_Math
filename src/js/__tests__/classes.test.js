import { Daemon } from "../classes/Daemon";
import { Magician } from "../classes/Magician"
import { Character } from "../classes/Character";

test('should set valid name between 2 and 10 characters', () => {
    const validNames = ['Jo', 'John', 'Jonathan'];

    validNames.forEach(name => {
      const character = new Daemon(name);
      expect(character.name).toBe(name);
    });
  });

test('should throw error for invalid name', () => {
  const invalidCases = [
    { value: 'J', expectedError: 'Name must be a string with length between 2 and 10 characters' },
    { value: 'VeryLongName', expectedError: 'Name must be a string with length between 2 and 10 characters' },
    { value: 123, expectedError: 'Name must be a string with length between 2 and 10 characters' },
    { value: '', expectedError: 'Name must be a string with length between 2 and 10 characters' },
    { value: null, expectedError: 'Name must be a string with length between 2 and 10 characters'},
  ];

  invalidCases.forEach(({ value, expectedError }) => {
    expect(() => {
      new Daemon(value);
    }).toThrow(expectedError);
  });
});

test('should set valid type', () => {
  const validTypes = ['Magician', 'Daemon'];
  const expectedError = 'The type must be one of: Magician, Daemon';

  validTypes.forEach((type) => {
    expect(() => {
      new Character('Test', type, 10, 10, 10, 10);
    }).not.toThrow(expectedError);
  });
});

test('should throw error for invalid type', () => {
  const expectedError = 'The type must be one of: Magician, Daemon';

  expect(() => {
    new Character('Test', 'InvalidType', 10, 10, 10, 10);
  }).toThrow(expectedError);
});


test.each([
  [{class: Magician}, 'Magician'],
  [{class: Daemon}, 'Daemon'],
])((
  'сhecking get type'),(unit, expectedValue) => {
      const testClass = new unit.class('Test')
      expect(testClass._type).toBe(expectedValue);
  });

test('levelUp when health > 0', () => {
  const testUnit = new Character('Test', 'Magician');
  const oldUnitLevel = testUnit.level;
  testUnit.levelUp();

  expect(testUnit.level).toBe(oldUnitLevel + 1);
});

test('levelUp when health = 0', () => {
  const testUnit = new Character('Test', 'Magician');
  const oldUnitLevel = testUnit.level;
  testUnit.health = 0;
  testUnit.levelUp();

  expect(testUnit.level).toBe(oldUnitLevel);
});

test('damage when health > 0', () => {
  const testUnit = new Magician('Test', 'Magician');
  testUnit.damage(20);

  expect(testUnit.health).toBe(88);
});

test('damage when health = 0', () => {
  const testUnit = new Magician('Test', 'Magician');
  testUnit.health = 0;
  testUnit.damage(50);

  expect(testUnit.health).toBe(0);
});

test('should return type', () => {
  const type = 'Magician';
  const testUnit = new Character('Test', type);
  expect(testUnit.type).toBe(type);
});

test('attack with stoned', () => {
  const testUnit = new Magician('Test', 'Magician');
  testUnit.stoned = true;
  testUnit.distance = 2;

  expect(testUnit.attack).toBe(4);
});

test('should throw error for invalid stoned', () => {
  const invalidCases = [
    { value: 'J', expectedError: 'Value must be true or false' },
    { value: 'VeryLongName', expectedError: 'Value must be true or false' },
    { value: 123, expectedError: 'Value must be true or false' },
    { value: '', expectedError: 'Value must be true or false' },
    { value: null, expectedError: 'Value must be true or false'},
  ];
  const testUnit = new Magician('Test', 'Magician');
  invalidCases.forEach(({ value, expectedError }) => {
    expect(() => {
      testUnit.stoned = value;
    }).toThrow(expectedError);
  });
});