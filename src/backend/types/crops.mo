import Common "common";

module {
  public type GrowthStage = {
    #Seedling;
    #Vegetative;
    #Flowering;
    #Fruiting;
    #Mature;
    #Harvested;
  };

  public type Crop = {
    id : Nat;
    var name : Text;
    var cropType : Text;
    var plantDate : Common.Timestamp;
    var expectedHarvestDate : Common.Timestamp;
    var actualHarvestDate : ?Common.Timestamp;
    var growthStage : GrowthStage;
    var quantityPlanted : Float;
    var yieldAmount : ?Float;
    var notes : Text;
    createdBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  public type CropView = {
    id : Nat;
    name : Text;
    cropType : Text;
    plantDate : Common.Timestamp;
    expectedHarvestDate : Common.Timestamp;
    actualHarvestDate : ?Common.Timestamp;
    growthStage : GrowthStage;
    quantityPlanted : Float;
    yieldAmount : ?Float;
    notes : Text;
    createdBy : Common.UserId;
    createdAt : Common.Timestamp;
  };

  public type AddCropInput = {
    name : Text;
    cropType : Text;
    plantDate : Common.Timestamp;
    expectedHarvestDate : Common.Timestamp;
    growthStage : GrowthStage;
    quantityPlanted : Float;
    notes : Text;
  };

  public type UpdateCropInput = {
    name : Text;
    cropType : Text;
    plantDate : Common.Timestamp;
    expectedHarvestDate : Common.Timestamp;
    actualHarvestDate : ?Common.Timestamp;
    growthStage : GrowthStage;
    quantityPlanted : Float;
    yieldAmount : ?Float;
    notes : Text;
  };
};
