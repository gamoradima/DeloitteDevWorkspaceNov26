define("dgpInsuranceEventFormPage", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "PageTitle",
				"values": {
					"caption": "#MacrosTemplateString(#ResourceString(PageTitle_caption)#)#"
				}
			},
			{
				"operation": "insert",
				"name": "DateTimePicker_gb9qcml",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"label": "$Resources.Strings.dgpInsuranceEventDS_dgpEventDate_ctsbe2n",
					"placeholder": "",
					"labelPosition": "above",
					"tooltip": "",
					"pickerType": "datetime",
					"control": "$dgpInsuranceEventDS_dgpEventDate_ctsbe2n"
				},
				"parentName": "MainContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Input_fn5wh93",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.dgpInsuranceEventDS_dgpSubject_an92uj5",
					"control": "$dgpInsuranceEventDS_dgpSubject_an92uj5",
					"placeholder": "",
					"tooltip": "",
					"multiline": false,
					"labelPosition": "above"
				},
				"parentName": "MainContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NumberInput_jdk1ejd",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.dgpInsuranceEventDS_dgpRecoveryAmount_eba6yrl",
					"control": "$dgpInsuranceEventDS_dgpRecoveryAmount_eba6yrl",
					"placeholder": "",
					"labelPosition": "above",
					"tooltip": ""
				},
				"parentName": "MainContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Input_p0o8biv",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.dgpInsuranceEventDS_dgpComment_7zk47kq",
					"control": "$dgpInsuranceEventDS_dgpComment_7zk47kq",
					"placeholder": "",
					"tooltip": "",
					"multiline": false,
					"labelPosition": "above"
				},
				"parentName": "MainContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ComboBox_mhvolya",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 5,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.dgpInsuranceEventDS_dgpManager_yljtwd4",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "above",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$dgpInsuranceEventDS_dgpManager_yljtwd4"
				},
				"parentName": "MainContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "addRecord_ziby9j2",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_ziby9j2_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "ComboBox_mhvolya",
				"propertyName": "listActions",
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
					"dgpInsuranceEventDS_dgpEventDate_ctsbe2n": {
						"modelConfig": {
							"path": "dgpInsuranceEventDS.dgpEventDate"
						}
					},
					"dgpInsuranceEventDS_dgpSubject_an92uj5": {
						"modelConfig": {
							"path": "dgpInsuranceEventDS.dgpSubject"
						}
					},
					"dgpInsuranceEventDS_dgpRecoveryAmount_eba6yrl": {
						"modelConfig": {
							"path": "dgpInsuranceEventDS.dgpRecoveryAmount"
						}
					},
					"dgpInsuranceEventDS_dgpComment_7zk47kq": {
						"modelConfig": {
							"path": "dgpInsuranceEventDS.dgpComment"
						}
					},
					"dgpInsuranceEventDS_dgpManager_yljtwd4": {
						"modelConfig": {
							"path": "dgpInsuranceEventDS.dgpManager"
						}
					},
					"dgpInsuranceEventDS_dgpManager_yljtwd4_List": {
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
					}
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [],
				"values": {
					"dataSources": {
						"dgpInsuranceEventDS": {
							"type": "crt.EntityDataSource",
							"scope": "page",
							"config": {
								"entitySchemaName": "dgpInsuranceEvent",
								"loadParameters": {
									"options": {
										"pagingConfig": {
											"rowCount": 1,
											"rowsOffset": -1
										},
										"sortingConfig": {
											"columns": []
										}
									}
								},
								"allowCopyingRecords": false
							}
						}
					},
					"primaryDataSourceName": "dgpInsuranceEventDS"
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});