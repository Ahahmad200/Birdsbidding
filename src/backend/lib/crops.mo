import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/crops";
import Common "../types/common";

module {
  public func addCrop(
    crops : List.List<Types.Crop>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.AddCropInput,
  ) : Types.CropView {
    Runtime.trap("not implemented");
  };

  public func updateCrop(
    crops : List.List<Types.Crop>,
    id : Nat,
    caller : Common.UserId,
    input : Types.UpdateCropInput,
  ) : ?Types.CropView {
    Runtime.trap("not implemented");
  };

  public func deleteCrop(
    crops : List.List<Types.Crop>,
    id : Nat,
    caller : Common.UserId,
  ) : Bool {
    Runtime.trap("not implemented");
  };

  public func getCrop(
    crops : List.List<Types.Crop>,
    id : Nat,
  ) : ?Types.CropView {
    Runtime.trap("not implemented");
  };

  public func listCrops(
    crops : List.List<Types.Crop>,
  ) : [Types.CropView] {
    Runtime.trap("not implemented");
  };

  public func toView(crop : Types.Crop) : Types.CropView {
    Runtime.trap("not implemented");
  };
};
