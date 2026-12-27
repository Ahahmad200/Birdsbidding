import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/auth";
import Common "../types/common";

module {
  public func registerUser(
    _users : List.List<Types.UserProfile>,
    _caller : Common.UserId,
    _input : Types.RegisterUserInput,
  ) : Types.UserProfileView {
    Runtime.trap("not implemented");
  };

  public func getProfile(
    _users : List.List<Types.UserProfile>,
    _caller : Common.UserId,
  ) : ?Types.UserProfileView {
    Runtime.trap("not implemented");
  };

  public func updateProfile(
    _users : List.List<Types.UserProfile>,
    _caller : Common.UserId,
    _input : Types.UpdateProfileInput,
  ) : ?Types.UserProfileView {
    Runtime.trap("not implemented");
  };

  public func listUsers(
    _users : List.List<Types.UserProfile>,
    _caller : Common.UserId,
  ) : [Types.UserProfileView] {
    Runtime.trap("not implemented");
  };

  public func adminUpdateUserRole(
    _users : List.List<Types.UserProfile>,
    _caller : Common.UserId,
    _targetId : Common.UserId,
    _newRole : Common.Role,
  ) : ?Types.UserProfileView {
    Runtime.trap("not implemented");
  };

  public func toView(_profile : Types.UserProfile) : Types.UserProfileView {
    Runtime.trap("not implemented");
  };

  public func requireRole(
    _users : List.List<Types.UserProfile>,
    _caller : Common.UserId,
    _role : Common.Role,
  ) {
    Runtime.trap("not implemented");
  };

  public func isRegistered(
    _users : List.List<Types.UserProfile>,
    _caller : Common.UserId,
  ) : Bool {
    Runtime.trap("not implemented");
  };
};
