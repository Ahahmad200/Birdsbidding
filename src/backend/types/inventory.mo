import Common "common";

module {
  public type ItemCategory = {
    #Seeds;
    #Fertilizer;
    #Tools;
    #Equipment;
    #Other;
  };

  public type InventoryItem = {
    id : Nat;
    var name : Text;
    var category : ItemCategory;
    var quantity : Float;
    var unit : Text;
    var minimumThreshold : Float;
    var notes : Text;
    var updatedAt : Common.Timestamp;
    createdAt : Common.Timestamp;
  };

  public type InventoryItemView = {
    id : Nat;
    name : Text;
    category : ItemCategory;
    quantity : Float;
    unit : Text;
    minimumThreshold : Float;
    notes : Text;
    updatedAt : Common.Timestamp;
    createdAt : Common.Timestamp;
  };

  public type ChangeType = {
    #Restock;
    #Usage;
  };

  public type InventoryHistory = {
    id : Nat;
    itemId : Nat;
    changeType : ChangeType;
    changeAmount : Float;
    notes : Text;
    recordedAt : Common.Timestamp;
    recordedBy : Common.UserId;
  };

  public type AddInventoryItemInput = {
    name : Text;
    category : ItemCategory;
    quantity : Float;
    unit : Text;
    minimumThreshold : Float;
    notes : Text;
  };

  public type UpdateInventoryItemInput = {
    name : Text;
    category : ItemCategory;
    quantity : Float;
    unit : Text;
    minimumThreshold : Float;
    notes : Text;
  };

  public type RecordInventoryChangeInput = {
    itemId : Nat;
    changeType : ChangeType;
    changeAmount : Float;
    notes : Text;
  };
};
