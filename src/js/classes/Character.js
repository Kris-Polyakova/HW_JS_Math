export class Character {
  constructor(name, type) {
    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
    this.attack = undefined;
    this.defence = undefined;
    this.stoned = false;
    this.distance = 1;
  }

  set name(value) {
    if (typeof value !== 'string' || value.length < 2 || value.length > 10) {
      throw new Error('Name must be a string with length between 2 and 10 characters');
    }
    this._name = value;
  }
  
  get name() {
    return this._name;
  }
  
  set type(value) {
    const validTypes = ['Magician', 'Daemon'];
    if (!validTypes.includes(value)) {
      throw new Error('The type must be one of: Magician, Daemon');
    }
    this._type = value;
  }
  
  get type() {
    return this._type;
  }

  get attack() {
    let attack = this._attack * (1 - (this.distance - 1) * 0.1);
    if(this.stoned) {
      attack -= Math.log2(this.distance) * 5;
    }
    return attack > 0 ? attack : 0;
  }

  set attack(value) {
    this._attack = value;
  }

  get stoned() {
    return this._stoned;
  }

  set stoned(value) {
    if (typeof value !== 'boolean') {
      throw new Error ('Value must be true or false')
    }
    this._stoned = value;
  }

  levelUp() {
    if(this.health !== 0) {
      this.level += 1;
      this.health = 100;
      this.defence += this.defence / 100 * 20;
      this.attack += this.attack / 100 * 20;
    }
  }

  damage(points) {
    if(this.health > 0) {
      this.health -= points * (1 - this.defence / 100);
    }
  }
}
