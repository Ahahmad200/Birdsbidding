import Common "common";

module {
  public type HealthStatus = {
    #Healthy;
    #Sick;
    #Recovering;
    #Deceased;
  };

  public type Livestock = {
    id : Nat;
    var animalType : Text;
    var breed : Text;
    var age : Float;
    var weight : Float;
    var healthStatus : HealthStatus;
    var notes : Text;
    createdBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  public type LivestockView = {
    id : Nat;
    animalType : Text;
    breed : Text;
    age : Float;
    weight : Float;
    healthStatus : HealthStatus;
    notes : Text;
    createdBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  public type HealthRecord = {
    id : Nat;
    livestockId : Nat;
    eventDate : Common.Timestamp;
    eventType : Text;
    description : Text;
    vetNotes : Text;
    nextVaccinationDate : ?Common.Timestamp;
    createdAt : Common.Timestamp;
  };

  public type AddLivestockInput = {
    animalType : Text;
    breed : Text;
    age : Float;
    weight : Float;
    healthStatus : HealthStatus;
    notes : Text;
  };

  public type UpdateLivestockInput = {
    animalType : Text;
    breed : Text;
    age : Float;
    weight : Float;
    healthStatus : HealthStatus;
    notes : Text;
  };

  public type AddHealthRecordInput = {
    livestockId : Nat;
    eventDate : Common.Timestamp;
    eventType : Text;
    description : Text;
    vetNotes : Text;
    nextVaccinationDate : ?Common.Timestamp;
  };
};
