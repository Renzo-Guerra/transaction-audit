export class Transaction {
  constructor(id, description, amount){
    this.setId(id);
    this.setDescription(description);
    this.setAmount(amount);
  }

  getId(){
    return this.id;
  }
  getDescription(){
    return this.description;
  }
  getAmount(){
    return this.amount;
  }

  setId(id){
    this.id = id;
  }
  setDescription(description){
    this.description = description;
  }
  setAmount(amount){
    this.amount = amount;
  }

  toString(){
    return `id: ${this.getId()} | description: ${this.getDescription()} | amount: $${this.getAmount()}`;
  }
}