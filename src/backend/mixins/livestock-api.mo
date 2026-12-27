import List "mo:core/List";
import Runtime "mo:core/Runtime";
import LivestockTypes "../types/livestock";
import AuthTypes "../types/auth";

mixin (
  livestock : List.List<LivestockTypes.Livestock>,
  healthRecords : List.List<LivestockTypes.HealthRecord>,
  users : List.List<AuthTypes.UserProfile>,
  nextLivestockId : Nat,
  nextHealthRecordId : Nat,
) {
  public shared ({ caller }) func addLivestock(input : LivestockTypes.AddLivestockInput) : async LivestockTypes.LivestockView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateLivestock(id : Nat, input : LivestockTypes.UpdateLivestockInput) : async ?LivestockTypes.LivestockView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func deleteLivestock(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  public shared query func getLivestock(id : Nat) : async ?LivestockTypes.LivestockView {
    Runtime.trap("not implemented");
  };

  public shared query func listLivestock() : async [LivestockTypes.LivestockView] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func addHealthRecord(input : LivestockTypes.AddHealthRecordInput) : async LivestockTypes.HealthRecord {
    Runtime.trap("not implemented");
  };

  public shared query func listHealthRecords(livestockId : Nat) : async [LivestockTypes.HealthRecord] {
    Runtime.trap("not implemented");
  };
};
