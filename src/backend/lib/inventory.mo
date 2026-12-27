import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/inventory";
import Common "../types/common";

module {
  public func addInventoryItem(
    items : List.List<Types.InventoryItem>,
    nextId : Nat,
    input : Types.AddInventoryItemInput,
  ) : Types.InventoryItemView {
    Runtime.trap("not implemented");
  };

  public func updateInventoryItem(
    items : List.List<Types.InventoryItem>,
    id : Nat,
    input : Types.UpdateInventoryItemInput,
  ) : ?Types.InventoryItemView {
    Runtime.trap("not implemented");
  };

  public func deleteInventoryItem(
    items : List.List<Types.InventoryItem>,
    id : Nat,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func getInventoryItem(
    items : List.List<Types.InventoryItem>,
    id : Nat,
  ) : ?Types.InventoryItemView {
    Runtime.trap("not implemented");
  };

  public func listInventoryItems(
    items : List.List<Types.InventoryItem>,
  ) : [Types.InventoryItemView] {
    Runtime.trap("not implemented");
  };

  public func recordInventoryChange(
    items : List.List<Types.InventoryItem>,
    history : List.List<Types.InventoryHistory>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.RecordInventoryChangeInput,
  ) : Types.InventoryHistory {
    Runtime.trap("not implemented");
  };

  public func listInventoryHistory(
    history : List.List<Types.InventoryHistory>,
    itemId : Nat,
  ) : [Types.InventoryHistory] {
    Runtime.trap("not implemented");
  };

  public func getLowStockItems(
    items : List.List<Types.InventoryItem>,
  ) : [Types.InventoryItemView] {
    Runtime.trap("not implemented");
  };

  public func toView(item : Types.InventoryItem) : Types.InventoryItemView {
    Runtime.trap("not implemented");
  };
};
