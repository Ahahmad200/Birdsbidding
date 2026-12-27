module {
  public type DashboardStats = {
    totalCrops : Nat;
    activeLivestock : Nat;
    pendingTasks : Nat;
    completedTasks : Nat;
    totalInventoryItems : Nat;
    lowStockCount : Nat;
    monthlyIncome : Float;
    monthlyExpenses : Float;
    netProfit : Float;
  };
};
