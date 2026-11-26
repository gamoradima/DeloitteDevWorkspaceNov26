define("dgpInsurance_FormPage", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "Tabs",
				"values": {
					"styleType": "default",
					"mode": "tab",
					"bodyBackgroundColor": "primary-contrast-500",
					"selectedTabTitleColor": "auto",
					"tabTitleColor": "auto",
					"underlineSelectedTabColor": "auto",
					"headerBackgroundColor": "auto",
					"allowToggleClose": true
				}
			},
			{
				"operation": "merge",
				"name": "GeneralInfoTab",
				"values": {
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "Feed",
				"values": {
					"dataSourceName": "PDS",
					"entitySchemaName": "dgpInsurance"
				}
			},
			{
				"operation": "merge",
				"name": "AttachmentList",
				"values": {
					"columns": [
						{
							"id": "667d1059-f5b6-46b8-a1f4-68e9d6fc0ca1",
							"code": "AttachmentListDS_Name",
							"caption": "#ResourceString(AttachmentListDS_Name)#",
							"dataValueType": 28,
							"width": 200
						}
					]
				}
			},
			{
				"operation": "insert",
				"name": "PushMeButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(PushMeButton_caption)#",
					"color": "accent",
					"size": "medium",
					"iconPosition": "left-icon",
					"icon": "copilot-rewrite-friendly-icon",
					"clicked": {
						"request": "usr.PushButtonRequest"
					},
					"clickMode": "default"
				},
				"parentName": "CardToggleContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TestProcessButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(TestProcessButton_caption)#",
					"color": "outline",
					"size": "medium",
					"iconPosition": "left-icon",
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "dgpTestProcess",
							"processRunType": "RegardlessOfThePage",
							"saveAtProcessStart": true,
							"showNotification": true,
							"notificationText": "#ResourceString(TestProcessButton_clicked_params_notificationText)#"
						}
					},
					"clickMode": "default",
					"icon": "process-button-icon"
				},
				"parentName": "CardToggleContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Name",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.dgpName",
					"control": "$dgpName",
					"labelPosition": "auto",
					"multiline": false,
					"placeholder": "#ResourceString(Name_placeholder)#",
					"tooltip": ""
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LicensePlate",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_dgpLicensePlate_xp9810m",
					"control": "$PDS_dgpLicensePlate_xp9810m",
					"placeholder": "",
					"tooltip": "",
					"multiline": false,
					"labelPosition": "auto"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "VIN",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_dgpVIN_vberx7t",
					"control": "$PDS_dgpVIN_vberx7t",
					"placeholder": "",
					"tooltip": "",
					"multiline": false,
					"labelPosition": "auto"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "MyStageProgressBar",
				"values": {
					"type": "crt.EntityStageProgressBar",
					"entityName": "dgpInsurance"
				},
				"parentName": "CardContentContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CarType",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_dgpCarType_ky2eezb",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": false,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_dgpCarType_ky2eezb",
					"placeholder": "",
					"valueDetails": null
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Status",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_dgpStatus_eqsjn2p",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": false,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_dgpStatus_eqsjn2p",
					"placeholder": "",
					"valueDetails": null
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Price",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_dgpPrice_n8cp52k",
					"control": "$PDS_dgpPrice_n8cp52k",
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": ""
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Amount",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_dgpAmount_y6hepz3",
					"control": "$PDS_dgpAmount_y6hepz3",
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": ""
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "DeductibleAmount",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_dgpDeductibleAmount_4vdx586",
					"control": "$PDS_dgpDeductibleAmount_4vdx586",
					"readonly": true,
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": ""
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Customer",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_dgpCustomer_npecwci",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_dgpCustomer_npecwci",
					"placeholder": "",
					"valueDetails": null
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "StartDate",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"label": "$Resources.Strings.PDS_dgpStartDate_8xmq9wc",
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": "",
					"pickerType": "datetime",
					"control": "$PDS_dgpStartDate_8xmq9wc"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Manager",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_dgpManager_1i6hzbv",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_dgpManager_1i6hzbv",
					"placeholder": ""
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "EndDate",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 5,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"label": "$Resources.Strings.PDS_dgpEndDate_mhh8y1m",
					"placeholder": "",
					"labelPosition": "auto",
					"tooltip": "",
					"pickerType": "datetime",
					"control": "$PDS_dgpEndDate_mhh8y1m"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "InsuranceNumber",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 5,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_dgpInsuranceNumber_dra8aom",
					"control": "$PDS_dgpInsuranceNumber_dra8aom",
					"placeholder": "",
					"tooltip": "",
					"readonly": true,
					"multiline": false,
					"labelPosition": "auto"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Comment",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 6,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_dgpComment_yfc3k3q",
					"control": "$PDS_dgpComment_yfc3k3q",
					"placeholder": "",
					"tooltip": "",
					"multiline": false,
					"labelPosition": "auto"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_i5cpobg",
				"values": {
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_i5cpobg_title)#",
					"toggleType": "default",
					"togglePosition": "before",
					"expanded": true,
					"labelColor": "auto",
					"fullWidthHeader": false,
					"titleWidth": 20,
					"padding": {
						"top": "small",
						"bottom": "small",
						"left": "none",
						"right": "none"
					},
					"alignItems": "stretch"
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_qnakt9v",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_i5cpobg",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FlexContainer_srspnjb",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"gap": "none",
					"alignItems": "center",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "GridContainer_qnakt9v",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetailAddBtn_8zozu3z",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailAddBtn_8zozu3z_caption)#",
					"icon": "add-button-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.CreateRecordRequest",
						"params": {
							"entityName": "dgpInsuranceEvent",
							"defaultValues": [
								{
									"attributeName": "dgpParentInsurance",
									"value": "$Id"
								}
							]
						}
					},
					"clickMode": "default"
				},
				"parentName": "FlexContainer_srspnjb",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetailRefreshBtn_a57w8zw",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailRefreshBtn_a57w8zw_caption)#",
					"icon": "reload-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.LoadDataRequest",
						"params": {
							"config": {
								"loadType": "reload"
							},
							"dataSourceName": "GridDetail_bv0w82oDS"
						}
					}
				},
				"parentName": "FlexContainer_srspnjb",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridDetailSettingsBtn_cpcr32r",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(GridDetailSettingsBtn_cpcr32r_caption)#",
					"icon": "actions-button-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clickMode": "menu",
					"menuItems": []
				},
				"parentName": "FlexContainer_srspnjb",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GridDetailExportDataBtn_d4enab1",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(GridDetailExportDataBtn_d4enab1_caption)#",
					"icon": "export-button-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.ExportDataGridToExcelRequest",
						"params": {
							"viewName": "GridDetail_bv0w82o"
						}
					}
				},
				"parentName": "GridDetailSettingsBtn_cpcr32r",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetailImportDataBtn_rtkfdou",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(GridDetailImportDataBtn_rtkfdou_caption)#",
					"icon": "import-button-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.ImportDataRequest",
						"params": {
							"entitySchemaName": "dgpInsuranceEvent"
						}
					}
				},
				"parentName": "GridDetailSettingsBtn_cpcr32r",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridDetailSearchFilter_eefbc4r",
				"values": {
					"type": "crt.SearchFilter",
					"placeholder": "#ResourceString(GridDetailSearchFilter_eefbc4r_placeholder)#",
					"iconOnly": true,
					"_filterOptions": {
						"expose": [
							{
								"attribute": "GridDetailSearchFilter_eefbc4r_GridDetail_bv0w82o",
								"converters": [
									{
										"converter": "crt.SearchFilterAttributeConverter",
										"args": [
											"GridDetail_bv0w82o"
										]
									}
								]
							}
						],
						"from": [
							"GridDetailSearchFilter_eefbc4r_SearchValue",
							"GridDetailSearchFilter_eefbc4r_FilteredColumnsGroups"
						]
					}
				},
				"parentName": "FlexContainer_srspnjb",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "GridContainer_ajiz154",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_i5cpobg",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetail_bv0w82o",
				"values": {
					"type": "crt.DataGrid",
					"layoutConfig": {
						"colSpan": 2,
						"column": 1,
						"row": 1,
						"rowSpan": 6
					},
					"features": {
						"rows": {
							"selection": {
								"enable": true,
								"multiple": true
							}
						}
					},
					"items": "$GridDetail_bv0w82o",
					"primaryColumnName": "GridDetail_bv0w82oDS_Id",
					"columns": [
						{
							"id": "4b8062cf-e831-5996-5303-013af26488e9",
							"code": "GridDetail_bv0w82oDS_dgpEventDate",
							"caption": "#ResourceString(GridDetail_bv0w82oDS_dgpEventDate)#",
							"dataValueType": 7,
							"width": 158
						},
						{
							"id": "89d8d336-7d5e-eddd-d895-0be6664cc1ac",
							"code": "GridDetail_bv0w82oDS_dgpComment",
							"caption": "#ResourceString(GridDetail_bv0w82oDS_dgpComment)#",
							"dataValueType": 28,
							"width": 160
						},
						{
							"id": "cb7f9609-7a7d-8023-11e7-715bdb1c27b8",
							"code": "GridDetail_bv0w82oDS_dgpRecoveryAmount",
							"caption": "#ResourceString(GridDetail_bv0w82oDS_dgpRecoveryAmount)#",
							"dataValueType": 32,
							"width": 214
						},
						{
							"id": "82e1741f-7788-11d7-d875-167aa775d739",
							"code": "GridDetail_bv0w82oDS_dgpSubject",
							"caption": "#ResourceString(GridDetail_bv0w82oDS_dgpSubject)#",
							"dataValueType": 28,
							"width": 169
						}
					],
					"placeholder": false
				},
				"parentName": "GridContainer_ajiz154",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TabContainer_f0dqnpb",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "#ResourceString(TabContainer_f0dqnpb_caption)#",
					"iconPosition": "only-text"
				},
				"parentName": "Tabs",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_smj6b9s",
				"values": {
					"type": "crt.GridContainer",
					"items": [],
					"rows": "minmax(32px, max-content)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					}
				},
				"parentName": "TabContainer_f0dqnpb",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes"
				],
				"values": {
					"dgpName": {
						"modelConfig": {
							"path": "PDS.dgpName"
						}
					},
					"PDS_dgpLicensePlate_xp9810m": {
						"modelConfig": {
							"path": "PDS.dgpLicensePlate"
						}
					},
					"PDS_dgpStatus_eqsjn2p": {
						"modelConfig": {
							"path": "PDS.dgpStatus"
						}
					},
					"PDS_dgpStatus_eqsjn2p_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_dgpVIN_vberx7t": {
						"modelConfig": {
							"path": "PDS.dgpVIN"
						}
					},
					"PDS_dgpCustomer_npecwci": {
						"modelConfig": {
							"path": "PDS.dgpCustomer"
						}
					},
					"PDS_dgpCustomer_npecwci_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_dgpCarType_ky2eezb": {
						"modelConfig": {
							"path": "PDS.dgpCarType"
						}
					},
					"PDS_dgpCarType_ky2eezb_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_dgpInsuranceNumber_dra8aom": {
						"modelConfig": {
							"path": "PDS.dgpInsuranceNumber"
						}
					},
					"PDS_dgpPrice_n8cp52k": {
						"modelConfig": {
							"path": "PDS.dgpPrice"
						}
					},
					"PDS_dgpStartDate_8xmq9wc": {
						"modelConfig": {
							"path": "PDS.dgpStartDate"
						}
					},
					"PDS_dgpEndDate_mhh8y1m": {
						"modelConfig": {
							"path": "PDS.dgpEndDate"
						}
					},
					"PDS_dgpAmount_y6hepz3": {
						"modelConfig": {
							"path": "PDS.dgpAmount"
						}
					},
					"PDS_dgpComment_yfc3k3q": {
						"modelConfig": {
							"path": "PDS.dgpComment"
						}
					},
					"PDS_dgpManager_1i6hzbv": {
						"modelConfig": {
							"path": "PDS.dgpManager"
						}
					},
					"PDS_dgpManager_1i6hzbv_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"GridDetail_bv0w82o": {
						"isCollection": true,
						"modelConfig": {
							"path": "GridDetail_bv0w82oDS",
							"filterAttributes": [
								{
									"name": "GridDetailSearchFilter_eefbc4r_GridDetail_bv0w82o",
									"loadOnChange": true
								}
							],
							"sortingConfig": {
								"default": [
									{
										"direction": "desc",
										"columnName": "dgpEventDate"
									}
								]
							}
						},
						"viewModelConfig": {
							"attributes": {
								"GridDetail_bv0w82oDS_dgpEventDate": {
									"modelConfig": {
										"path": "GridDetail_bv0w82oDS.dgpEventDate"
									}
								},
								"GridDetail_bv0w82oDS_dgpComment": {
									"modelConfig": {
										"path": "GridDetail_bv0w82oDS.dgpComment"
									}
								},
								"GridDetail_bv0w82oDS_dgpRecoveryAmount": {
									"modelConfig": {
										"path": "GridDetail_bv0w82oDS.dgpRecoveryAmount"
									}
								},
								"GridDetail_bv0w82oDS_dgpSubject": {
									"modelConfig": {
										"path": "GridDetail_bv0w82oDS.dgpSubject"
									}
								},
								"GridDetail_bv0w82oDS_Id": {
									"modelConfig": {
										"path": "GridDetail_bv0w82oDS.Id"
									}
								}
							}
						}
					},
					"PDS_dgpDeductibleAmount_4vdx586": {
						"modelConfig": {
							"path": "PDS.dgpDeductibleAmount"
						}
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Id",
					"modelConfig"
				],
				"values": {
					"path": "PDS.Id"
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [],
				"values": {
					"primaryDataSourceName": "PDS",
					"dependencies": {
						"GridDetail_bv0w82oDS": [
							{
								"attributePath": "dgpParentInsurance",
								"relationPath": "PDS.Id"
							}
						]
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"dataSources"
				],
				"values": {
					"PDS": {
						"type": "crt.EntityDataSource",
						"config": {
							"entitySchemaName": "dgpInsurance"
						},
						"scope": "page"
					},
					"GridDetail_bv0w82oDS": {
						"type": "crt.EntityDataSource",
						"scope": "viewElement",
						"config": {
							"entitySchemaName": "dgpInsuranceEvent",
							"attributes": {
								"dgpEventDate": {
									"path": "dgpEventDate"
								},
								"dgpComment": {
									"path": "dgpComment"
								},
								"dgpRecoveryAmount": {
									"path": "dgpRecoveryAmount"
								},
								"dgpSubject": {
									"path": "dgpSubject"
								}
							}
						}
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "usr.PushButtonRequest",
				/* Implementation of the custom query handler. */
				handler: async (request, next) => {
					console.log("Button works...");
					Terrasoft.showInformation("My button was pressed.");
					var price = await request.$context.PDS_dgpPrice_n8cp52k;
					console.log("Price = " + price);
					request.$context.PDS_dgpComment_yfc3k3q = "comment from JS code!";
					/* Call the next handler if it exists and return its result. */
					return next?.handle(request);
				}
			},
			{
				request: "crt.HandleViewModelAttributeChangeRequest",
				/* The custom implementation of the system query handler. */
				handler: async (request, next) => {
      				if (request.attributeName === 'PDS_dgpPrice_n8cp52k') {		        // if price changed
						let price = await request.$context.PDS_dgpPrice_n8cp52k;
						let deductibleAmount = 0;
						if (price) {
							deductibleAmount = price * 3.0;
						}
						request.$context.PDS_dgpDeductibleAmount_4vdx586 = deductibleAmount;
					}
					/* Call the next handler if it exists and return its result. */
					return next?.handle(request);
				}
			}


		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});