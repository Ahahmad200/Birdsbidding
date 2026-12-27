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

  public type UserProfilePublic = {
    id : Common.UserId;
    name : Text;
    email : Text;
    role : Common.Role;
    farmLocation : Text;
    createdAt : Common.Timestamp;
  };

  public type RegisterRequest = {
    name : Text;
    email : Text;
    role : Common.Role;
    farmLocation : Text;
  };

  public type UpdateProfileRequest = {
    name : Text;
    email : Text;
    farmLocation : Text;
  };
};
