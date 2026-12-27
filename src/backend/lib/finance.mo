import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/finance";
import Common "../types/common";

module {
  public func addTransaction(
    transactions : List.List<Types.Transaction>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.AddTransactionInput,
  ) : Types.TransactionView {
    Runtime.trap("not implemented");
  };

  public func updateTransaction(
    transactions : List.List<Types.Transaction>,
    id : Nat,
    caller : Common.UserId,
    input : Types.UpdateTransactionInput,
  ) : ?Types.TransactionView {
    Runtime.trap("not implemented");
  };

  public func deleteTransaction(
    transactions : List.List<Types.Transaction>,
    id : Nat,
    caller : Common.UserId,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func getTransaction(
    transactions : List.List<Types.Transaction>,
    id : Nat,
  ) : ?Types.TransactionView {
    Runtime.trap("not implemented");
  };

  public func listTransactions(
    transactions : List.List<Types.Transaction>,
  ) : [Types.TransactionView] {
    Runtime.trap("not implemented");
  };

  public func getFinancialSummary(
    transactions : List.List<Types.Transaction>,
    period : Types.PeriodFilter,
  ) : Types.FinancialSummary {
    Runtime.trap("not implemented");
  };

  public func toView(tx : Types.Transaction) : Types.TransactionView {
    Runtime.trap("not implemented");
  };
};
