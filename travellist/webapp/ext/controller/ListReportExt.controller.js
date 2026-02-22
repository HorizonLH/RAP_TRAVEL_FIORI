sap.ui.define(['sap/ui/core/mvc/ControllerExtension', 'sap/ui/model/json/JSONModel'], function (ControllerExtension, JSONModel) {
	'use strict';

	return ControllerExtension.extend('sap.fe.demo.travellist.ext.controller.ListReportExt', {
		// this section allows to extend lifecycle hooks or hooks provided by Fiori elements
		override: {
			/**
			 * Called when a controller is instantiated and its View controls (if available) are already created.
			 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
			 * @memberOf sap.fe.demo.travellist.ext.controller.ListReportExt
			 */
			onInit: function () {
				// you can access the Fiori elements extensionAPI via this.base.getExtensionAPI
				var oExtensionAPI = this.base.getExtensionAPI();


				// oFIlterBar.attachSearch(function(oEvent) {

				// });

				var OFilterModel = new JSONModel({
					AgencyID: "70048"
				});

				this.getView().setModel(OFilterModel, "filterModel");
			},

			onBeforeRendering: function () {
				var oCreateBtn = this.getView().byId("fe::table::Travel::LineItem::StandardAction::Create");
				oCreateBtn.setVisible(false);
			},

			onAfterRendering: function () {
				var oFilterBar = this.getView().byId("fe::FilterBar::Travel");
				var oCondition = {
					"AgencyID": [
						{
							operator: "EQ", 
							values: ["70001", "Sunshine Travel"],
							// "payload": {
							// 	"": [
							// 		{
							// 			"AgencyID": "70001",
							// 			"Name": "Sunshine Travel",
							// 			"Street": "134 West Street",
							// 			"PostalCode": "54323",
							// 			"City": "Rochester",
							// 			"CountryCode": "US",
							// 			"PhoneNumber": "+1 901-632-5620",
							// 			"EMailAddress": "info@sunshine-travel.sap",
							// 			"WebAddress": "http://www.sunshine-travel.sap",
							// 			"Attachment": "/sap/opu/odata4/sap/zfe_ui_travel_o4_000247/srvd_f4/dmo/i_agency/0001;ps=%27srvd-zfe_ui_travel_000247-0001%27;va=%27com.sap.gateway.srvd.zfe_ui_travel_000247.v0001.et-zc_fe_travel_000247.agencyid%27/xDMOxI_Agency('70001')/Attachment",
							// 			"MimeType": "",
							// 			"Filename": "",
							// 			"LocalCreatedBy": "",
							// 			"LocalCreatedAt": null,
							// 			"LocalLastChangedBy": "",
							// 			"LocalLastChangedAt": null,
							// 			"LastChangedAt": null
							// 		}
							// 	]
							// }
						}
					]
				}
				if (oFilterBar) {
					oFilterBar.setFilterConditions(oCondition);
					oFilterBar._getConditionModel().setConditions(oCondition);
					// oFilterBar.setFilterConditions({ "AgencyID": [{ operator: "EQ", values: ["70045"] }] });
					// oFilterBar._getConditionModel().setConditions({ "AgencyID": [{ operator: "EQ", values: ["70045"] }] });
				}
			}
		},

		createWithFilter: function(oContext, aSelectedContext) {
			console.log(oContext, aSelectedContext);
		}
	});
});
