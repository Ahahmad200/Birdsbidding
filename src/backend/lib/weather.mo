import Runtime "mo:core/Runtime";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Types "../types/weather";

module {
  public func buildWeatherUrl(location : Text) : Text {
    Runtime.trap("not implemented");
  };

  public func parseWeatherResponse(rawJson : Text, location : Text) : Types.WeatherData {
    Runtime.trap("not implemented");
  };
};
