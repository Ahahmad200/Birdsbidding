import Runtime "mo:core/Runtime";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import WeatherTypes "../types/weather";

mixin () {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared func getWeather(location : Text) : async WeatherTypes.WeatherData {
    Runtime.trap("not implemented");
  };
};
