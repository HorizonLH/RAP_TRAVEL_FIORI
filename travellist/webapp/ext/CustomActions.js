sap.ui.define(["sap/fe/core/helpers/FPMHelper", "sap/fe/core/library", "sap/fe/core/CommonUtils"], function (FPMHelper, FELibrary, CommonUtils) {
    const CreationMode = FELibrary.CreationMode;
    "use strict";
    return {
        createWithFilter: async function (oContext, aSelectedContext) {
            // console.log(oContext, aSelectedContext);
            const mdcTable = FPMHelper.getMdcTable(this._view.byId("fe::table::Travel::LineItem::CustomAction::create"));
            const tableAPI = mdcTable?.getParent();

            // Some checks to be on the safe side
            if (!tableAPI || !mdcTable) {
                return;
            }
            const creationParameters = {
                creationMode: tableAPI.tableDefinition.annotation.create.mode,
                requestAtLeast: Object.keys(tableAPI.tableDefinition.requestAtLeast ?? {}),
                data: {
                    AgencyID: "70001"
                }
            };
            switch (creationParameters.creationMode) {
                case CreationMode.External:
                    creationParameters.outbound = tableAPI.tableDefinition.annotation.create.outbound;
                    break;
                case CreationMode.CreationRow:
                    creationParameters.creationRow = event.getSource();
                    creationParameters.createAtEnd = tableAPI.tableDefinition.control.createAtEnd ?? false;
                    break;
                case CreationMode.NewPage:
                case CreationMode.Inline:
                case CreationMode.CreationDialog:
                    creationParameters.createAtEnd = tableAPI.tableDefinition.control.createAtEnd ?? false;
                    creationParameters.tableId = mdcTable?.getId();
                    creationParameters.selectedContexts = aSelectedContext;
                    break;
                case CreationMode.InlineCreationRows:
                    // Nothing
                    break;
                default:
                    // Other modes are not supported
                    return;
            }
            if (creationParameters.creationMode === CreationMode.CreationDialog) {
                creationParameters.creationDialogFields = tableAPI.tableDefinition.control.creationDialogFields;
                if (!mdcTable.getRowBinding()) {
                    // In creation dialog mode, we force the table data to be loaded before creating the document
                    // (to overcome the case in a ListReport where no data is loaded yet)
                    await mdcTable.rebind();
                }
            }
            const view = CommonUtils.getTargetView(tableAPI);
            if (creationParameters.creationMode === CreationMode.InlineCreationRows) {
                view.getController().editFlow.createEmptyRowsAndFocus(mdcTable).catch(error => {
                    // Log.error(`Failed to create new empty row: ${error}`);
                });
            } else {
                view.getController().editFlow.createDocument(tableAPI, creationParameters).catch(error => {
                    // Log.error(`Failed to create new document: ${error}`);
                });
            }
        }
    };
});