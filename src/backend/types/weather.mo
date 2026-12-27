module {
  public type WeatherData = {
    location : Text;
    temperature : Float;
    humidity : Float;
    windSpeed : Float;
    condition : Text;
    description : Text;
    alerts : [Text];
    rawJson : Text; // full JSON for frontend parsing
  };
};
