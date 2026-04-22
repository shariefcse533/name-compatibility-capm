namespace my.app;

entity CompatibilityHistory {
    key ID          : UUID;
    maleName        : String(100);
    femaleName      : String(100);
    maleValue       : Integer;
    femaleValue     : Integer;
    percentage      : Integer;
    verdict         : String(50);
    createdAt       : Timestamp @cds.on.insert : $now;
}