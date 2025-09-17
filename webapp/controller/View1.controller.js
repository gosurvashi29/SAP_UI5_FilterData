sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "filterdata/model/formatter",
    "sap/ui/model/Filter",
    "sap/ui/export/Spreadsheet"
],
function (Controller,formatter,Filter,Spreadsheet) {
    "use strict";

    return Controller.extend("filterdata.controller.View1", {
        f:formatter,
        onInit: function () {

        },
        onPressValueHelp:function(){
            //load the fragment
            if(!this.oDialog){
                this.oDialog=sap.ui.xmlfragment(this.getView().getId(),"filterdata.view.EmpidF4Help",this);
                this.getView().addDependent(this.oDialog);
            }
           
            
            this.oDialog.open();
        },
        onCloseDialog:function(){
           
            this.oDialog.close();
        },
        onPressRowFromF4HelpTable:function(oEvent){
            var empiid=oEvent.getSource().getBindingContext().getProperty("Empid");
            this.getView().byId("idEmpId").setValue(empiid);
            this.oDialog.close();
        },
        onPressGo:function(){
            var aFilters =[];
            var empId= this.getView().byId("idEmpId").getValue();
            var name= this.getView().byId("Name").getValue();
            var salOpr= this.getView().byId("idSalaryOpr").getSelectedKey();
            var salary= this.getView().byId("Salary").getValue();
            var Doj=this.getView().byId("Doj").getDateValue(); //getDateValue will give date in object format.
            Doj=formatter.formatDateWhileFilter(Doj);
            if(empId!==""){
                aFilters.push(new Filter("Empid", "EQ", empId));
            }
             if(name!==""){
                aFilters.push(new Filter("Name", "EQ", name));
            }
            
              if(salary!==""){
                aFilters.push(new Filter("Salary", salOpr, salary));
            }
              if(Doj!==null){
                aFilters.push(new Filter("Doj", "EQ", Doj));
            }
            
            this.getView().byId('idTable').getBinding("items").filter(aFilters);
        },
        onPressReset: function(){
            this.getView().byId("idEmpId").setValue("")
            this.getView().byId("Name").setValue("")
            this.getView().byId("idSalaryOpr").setSelectedKey("EQ")
            this.getView().byId("Salary").setValue("")
            this.getView().byId("Doj").setDateValue(null)
            this.getView().byId('idTable').getBinding("items").filter([]);
        },
        onPressExportToXL:function(){
            var aCols, oRowBinding, oSettings, oSheet;
            oRowBinding=this.getView().byId('idTable').getBinding('items');
            //place table columns and odata properties
            aCols=[{
                label:'Employee ID',
                property:'Empid'
            },
            {
                label:'Name',
                property:'Name'
            },
            {
                label:'Designation',
                property:'Desig'
            },
            {
                label:'Skill',
                property:'Skill'
            },
            {
                label:'Email',
                property:'Email'
            },
            {
                label:'Phone',
                property:'Phone'
            },
            {
                label:'Salary',
                property:'Salary',
                type:'Number',
                delimiter:'true',
                scale:2
            },
            {
                label:'Date of Joining',
                property:'Doj',
                type:'Date',
                format:'dd-MM-yyyy'
            },
            {
                label:'Rating',
                property:'Rating'
            },
            {
                label:'Status',
                property:'Status'
            }
        
        ],
        oSettings={
            workbook:{
                columns:aCols
            },
            dataSource:oRowBinding,
            fileName: 'Employees.xlsx',
            worker:true
        };

        oSheet=new Spreadsheet(oSettings);
        oSheet.build().finally(function(){
            oSheet.destroy();
        });

        }
    });
});
