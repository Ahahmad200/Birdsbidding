import Time "mo:core/Time";

module {
  public type UserId = Principal;
  public type Timestamp = Int; // nanoseconds from Time.now()

  public type Role = {
    #Admin;
    #Manager;
    #Worker;
  };
};
