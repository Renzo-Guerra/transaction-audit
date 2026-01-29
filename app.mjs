import * as data from './data.json' with { type: 'json' };
import {Transaction} from './transaction/Transaction.mjs';
import fs from 'node:fs/promises';

/**
 * Loops through the transactions and calculates total balance, total income and total expenses
 * 
 * Instead of using array.reduce() twice and then adding both to get the totalBalance
 * I chose to use a map and only loop once the transactions
 * @param {Transaction} transactions 
 * @returns {[int]} totalBalance, totalIncome, totalExpenses
 */

const processTransactions = transactions => {
  const MAX_FLAGGED_AMOUNT = process.env.MAX_FLAGGED_AMOUNT || 10000;
  const MIN_FLAGGED_AMOUNT = process.env.MIN_FLAGGED_AMOUNT || -10000;

  const flagged = [];

  const { totalBalance, totalIncome, totalExpenses} = transactions.reduce(
    (accumulator, current) =>{
      const amount = current.getAmount();

      accumulator.totalBalance += amount;

      if(amount > 0){
        accumulator.totalIncome += amount;
      }else if(amount < 0){
        accumulator.totalExpenses += amount;
      }

      // Checking for possible fraud...
      if(current.amount > MAX_FLAGGED_AMOUNT || current.amount < (MIN_FLAGGED_AMOUNT * -1)){
        flagged.push(current);
      }
      
      return accumulator;
    }, {totalBalance: 0, totalIncome: 0, totalExpenses: 0}
  );

  return [totalBalance, totalIncome, totalExpenses, flagged];
}

const getTransactions = async () => {
  try{
    const response = data.default;
    const transactions = response.map(currentResponse => {
      return new Transaction(
        currentResponse.id, 
        currentResponse.description, 
        currentResponse.amount);
    });

    return transactions;
  }catch(err){
    console.error(err);
  }
}

const saveData = (totalBalance, totalIncome, totalExpenses, flagged) => {
  const toSave = `
  Income: $${Number(totalBalance)}
  Expenses: $${Number(totalExpenses)}
  Reveneu: $${Number(totalIncome)}
  ${flagged.length > 0
    ? "Posible fraud: \n" + flagged.join("\n").toString() 
    : ""}
  `;
  try{
    fs.writeFile('report.txt', toSave);
    console.log("Report created successfully!");
  }catch(err){
    console.error(err);
  }
}

const transactions = await getTransactions();
const [totalBalance, totalIncome, totalExpenses, flagged] = processTransactions(transactions);
saveData(totalBalance, totalIncome, totalExpenses, flagged);