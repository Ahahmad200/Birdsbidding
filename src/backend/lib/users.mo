import Runtime "mo:core/Runtime";
import List "mo:core/List";
import Types "../types/users";
import Common "../types/common";

module {
  public func registerUser(
    users : List.List<Types.UserProfile>,
    caller : Common.UserId,
    req : Types.RegisterRequest,
    createdAt : Common.Timestamp,
  ) : Types.UserProfilePublic {
    Runtime.trap("not implemented");
  };

  public func getProfile(
    users : List.List<Types.UserProfile>,
    caller : Common.UserId,
  ) : ?Types.UserProfilePublic {
    Runtime.trap("not implemented");
  };

  public func updateProfile(
    users : List.List<Types.UserProfile>,
    caller : Common.UserId,
    req : Types.UpdateProfileRequest,
  ) : ?Types.UserProfilePublic {
    Runtime.trap("not implemented");
  };

  public func listUsers(
    users : List.List<Types.UserProfile>,
    caller : Common.UserId,
  ) : [Types.UserProfilePublic] {
    Runtime.trap("not implemented");
  };

  public func adminUpdateUserRole(
    users : List.List<Types.UserProfile>,
    caller : Common.UserId,
    targetId : Common.UserId,
    newRole : Common.Role,
  ) : ?Types.UserProfilePublic {
    Runtime.trap("not implemented");
  };

  public func toPublic(u : Types.UserProfile) : Types.UserProfilePublic {
    Runtime.trap("not implemented");
  };

  public func isAdmin(
    users : List.List<Types.UserProfile>,
    caller : Common.UserId,
  ) : Bool {
    Runtime.trap("not implemented");
  };
};
