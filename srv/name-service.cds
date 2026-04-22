namespace my;
using my from '../db/schema';

service NameService {

    function checkCompatibility(
        maleName : String,
        femaleName : String
    ) returns {
        maleValue    : Integer;
        femaleValue  : Integer;
        percentage   : Integer;
        verdict      : String;
    };

    entity History as projection on my.app.CompatibilityHistory;
}