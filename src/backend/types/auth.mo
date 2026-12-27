import Common "common";

module {
  public type UserProfile = {
    id : Common.UserId;
    var name : Text;
    var email : Text;
    var role : Common.Role;
    var farmLocation : Text;
    createdAt : Common.Timestamp;
  };

  // Shared (immutable) public view
  public type UserProfileView = {
    id : Common.UserId;
    name : Text;
    email : Text;
    role : Common.Role;
    farmLocation : Text;
    createdAt : Common.Timestamp;
  };

  public type RegisterUserInput = {
    name : Text;
    email : Text;
    role : Common.Role;
    farmLocation : Text;
  };

  public type UpdateProfileInput = {
    name : Text;
    email : Text;
    farmLocation : Text;
  };
};
