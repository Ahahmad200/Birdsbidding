import List "mo:core/List";
import Runtime "mo:core/Runtime";
import InventoryTypes "../types/inventory";
import AuthTypes "../types/auth";

mixin (
  inventoryItems : List.List<InventoryTypes.InventoryItem>,
  inventoryHistory : List.List<InventoryTypes.InventoryHistory>,
  users : List.List<AuthTypes.UserProfile>,
  nextItemId : Nat,
  nextHistoryId : Nat,
) {
  public shared ({ caller }) func addInventoryItem(input : InventoryTypes.AddInventoryItemInput) : async InventoryTypes.InventoryItemView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateInventoryItem(id : Nat, input : InventoryTypes.UpdateInventoryItemInput) : async ?InventoryTypes.InventoryItemView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func deleteInventoryItem(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  public shared query func getInventoryItem(id : Nat) : async ?InventoryTypes.InventoryItemView {
    Runtime.trap("not implemented");
  };

  public shared query func listInventoryItems() : async [InventoryTypes.InventoryItemView] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func recordInventoryChange(input : InventoryTypes.RecordInventoryChangeInput) : async InventoryTypes.InventoryHistory {
    Runtime.trap("not implemented");
  };

  public shared query func listInventoryHistory(itemId : Nat) : async [InventoryTypes.InventoryHistory] {
    Runtime.trap("not implemented");
  };

  public shared query func getLowStockItems() : async [InventoryTypes.InventoryItemView] {
    Runtime.trap("not implemented");
  };
};
