import List "mo:core/List";
import Runtime "mo:core/Runtime";
import FinanceTypes "../types/finance";
import AuthTypes "../types/auth";

mixin (
  transactions : List.List<FinanceTypes.Transaction>,
  users : List.List<AuthTypes.UserProfile>,
  nextTransactionId : Nat,
) {
  public shared ({ caller }) func addTransaction(input : FinanceTypes.AddTransactionInput) : async FinanceTypes.TransactionView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateTransaction(id : Nat, input : FinanceTypes.UpdateTransactionInput) : async ?FinanceTypes.TransactionView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func deleteTransaction(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  public shared query func getTransaction(id : Nat) : async ?FinanceTypes.TransactionView {
    Runtime.trap("not implemented");
  };

  public shared query func listTransactions() : async [FinanceTypes.TransactionView] {
    Runtime.trap("not implemented");
  };

  public shared query func getFinancialSummary(period : FinanceTypes.PeriodFilter) : async FinanceTypes.FinancialSummary {
    Runtime.trap("not implemented");
  };
};
