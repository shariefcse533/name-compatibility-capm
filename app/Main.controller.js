sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("app.controller.Main", {

        onCheck: async function () {

            const male = this.byId("maleInput").getValue();
            const female = this.byId("femaleInput").getValue();

            if (!male || !female) {
                MessageToast.show("Enter both names");
                return;
            }

            try {
                const response = await fetch(
    "/odata/v4/NameService/checkCompatibility()",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            maleName: male,
            femaleName: female
        })
    }
);

                const data = await response.json();
                // const result = data.value;
                    const result = data.value || data;
                this.byId("resultText").setText(
                    `Male: ${result.maleValue}, Female: ${result.femaleValue}, Compatibility: ${result.percentage}% (${result.verdict})`
                );

                this.byId("progress").setPercentValue(result.percentage);

                // Color logic
                let state = "Warning";
                if (result.percentage >= 85) state = "Success";
                else if (result.percentage < 65) state = "Error";

                this.byId("progress").setState(state);

                // Refresh history
                this.getView().getModel().refresh();

            } catch (e) {
                MessageToast.show("Error calling service");
            }
        }

    });
});