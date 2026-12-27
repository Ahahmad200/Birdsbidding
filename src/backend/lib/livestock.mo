import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/livestock";
import Common "../types/common";

module {
  public func addLivestock(
    livestock : List.List<Types.Livestock>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.AddLivestockInput,
  ) : Types.LivestockView {
    Runtime.trap("not implemented");
  };

  public func updateLivestock(
    livestock : List.List<Types.Livestock>,
    id : Nat,
    caller : Common.UserId,
    input : Types.UpdateLivestockInput,
  ) : ?Types.LivestockView {
    Runtime.trap("not implemented");
  };

  public func deleteLivestock(
    livestock : List.List<Types.Livestock>,
    id : Nat,
    caller : Common.UserId,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func getLivestock(
    livestock : List.List<Types.Livestock>,
    id : Nat,
  ) : ?Types.LivestockView {
    Runtime.trap("not implemented");
  };

  public func listLivestock(
    livestock : List.List<Types.Livestock>,
  ) : [Types.LivestockView] {
    Runtime.trap("not implemented");
  };

  public func addHealthRecord(
    healthRecords : List.List<Types.HealthRecord>,
    nextId : Nat,
    input : Types.AddHealthRecordInput,
  ) : Types.HealthRecord {
    Runtime.trap("not implemented");
  };

  public func listHealthRecords(
    healthRecords : List.List<Types.HealthRecord>,
    livestockId : Nat,
  ) : [Types.HealthRecord] {
    Runtime.trap("not implemented");
  };

  public func toView(animal : Types.Livestock) : Types.LivestockView {
    Runtime.trap("not implemented");
  };
};
