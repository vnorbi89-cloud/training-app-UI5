sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"

], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.training.app.trainingapp.controller.training-app", {
        onInit() {            
            const oModel = new JSONModel({
                items: []
            });

            this.getView().setModel(oModel);
        },
        onAdd: function () {

            console.log("Button pressed ✅");

            const oInput = this.byId("inputName");
            const sValue = oInput.getValue();

            if (!sValue) return;

            const oModel = this.getView().getModel();
            const aItems = oModel.getProperty("/items");

            console.log("Items before:", aItems);


            aItems.push({ name: sValue });
            console.log("Items after:", aItems);


            oModel.setProperty("/items", aItems);
            oInput.setValue("");
        },
        
        onDelete: function (oEvent) {
            const oButton = oEvent.getSource();

            // Get the list item (row)
            const oItem = oButton.getParent().getParent();

            // Get binding context
            const oContext = oItem.getBindingContext();

            // Get index in model
            const sPath = oContext.getPath(); // e.g. "/items/2"
            const iIndex = parseInt(sPath.split("/").pop());

            // Get model data
            const oModel = this.getView().getModel();
            const aItems = oModel.getProperty("/items");

            // Remove item
            aItems.splice(iIndex, 1);

            // Update model
            oModel.setProperty("/items", aItems);

            console.log("Deleted index:", iIndex);
        }


    });
});