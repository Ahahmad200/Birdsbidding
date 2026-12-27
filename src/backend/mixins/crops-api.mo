import List "mo:core/List";
import Runtime "mo:core/Runtime";
import CropTypes "../types/crops";
import AuthTypes "../types/auth";

mixin (
  crops : List.List<CropTypes.Crop>,
  users : List.List<AuthTypes.UserProfile>,
  nextCropId : Nat,
) {
  public shared ({ caller }) func addCrop(input : CropTypes.AddCropInput) : async CropTypes.CropView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateCrop(id : Nat, input : CropTypes.UpdateCropInput) : async ?CropTypes.CropView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func deleteCrop(id : Nat) : async Bool {
    Runtime.trap("not implemented");
  };

  public shared query func getCrop(id : Nat) : async ?CropTypes.CropView {
    Runtime.trap("not implemented");
  };

  public shared query func listCrops() : async [CropTypes.CropView] {
    Runtime.trap("not implemented");
  };
};
