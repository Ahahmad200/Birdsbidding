import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AuthTypes "../types/auth";
import Common "../types/common";
import AuthLib "../lib/auth";

mixin (users : List.List<AuthTypes.UserProfile>) {
  public shared ({ caller }) func registerUser(input : AuthTypes.RegisterUserInput) : async AuthTypes.UserProfileView {
    Runtime.trap("not implemented");
  };

  public shared query ({ caller }) func getMyProfile() : async ?AuthTypes.UserProfileView {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func updateMyProfile(input : AuthTypes.UpdateProfileInput) : async ?AuthTypes.UserProfileView {
    Runtime.trap("not implemented");
  };

  public shared query ({ caller }) func listUsers() : async [AuthTypes.UserProfileView] {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func adminUpdateUserRole(targetId : Common.UserId, newRole : Common.Role) : async ?AuthTypes.UserProfileView {
    Runtime.trap("not implemented");
  };
};
