import List "mo:core/List";
import Runtime "mo:core/Runtime";
import DashTypes "../types/dashboard";
import CropTypes "../types/crops";
import LivestockTypes "../types/livestock";
import TaskTypes "../types/tasks";
import InventoryTypes "../types/inventory";
import FinanceTypes "../types/finance";

mixin (
  crops : List.List<CropTypes.Crop>,
  livestock : List.List<LivestockTypes.Livestock>,
  tasks : List.List<TaskTypes.Task>,
  inventoryItems : List.List<InventoryTypes.InventoryItem>,
  transactions : List.List<FinanceTypes.Transaction>,
) {
  public shared query func getDashboardStats() : async DashTypes.DashboardStats {
    Runtime.trap("not implemented");
  };
};
