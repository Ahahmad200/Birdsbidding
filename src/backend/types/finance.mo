import Common "common";

module {
  public type TransactionType = {
    #Income;
    #Expense;
  };

  public type Transaction = {
    id : Nat;
    var transactionType : TransactionType;
    var amount : Float;
    var category : Text;
    var description : Text;
    var transactionDate : Common.Timestamp;
    recordedBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  public type TransactionView = {
    id : Nat;
    transactionType : TransactionType;
    amount : Float;
    category : Text;
    description : Text;
    transactionDate : Common.Timestamp;
    recordedBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  public type AddTransactionInput = {
    transactionType : TransactionType;
    amount : Float;
    category : Text;
    description : Text;
    transactionDate : Common.Timestamp;
  };

  public type UpdateTransactionInput = {
    transactionType : TransactionType;
    amount : Float;
    category : Text;
    description : Text;
    transactionDate : Common.Timestamp;
  };

  public type FinancialSummary = {
    totalIncome : Float;
    totalExpenses : Float;
    netProfit : Float;
  };

  public type PeriodFilter = {
    fromDate : Common.Timestamp;
    toDate : Common.Timestamp;
  };
};
