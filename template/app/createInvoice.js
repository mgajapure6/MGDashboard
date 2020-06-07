function openInvoiceModal() {
    var c_gstin = $('#companyGSTINTitle').text().trim();
    var c_state_code = c_gstin.substring(0, 2);

    $('#invFromNameInput').val($('#companyNameTitle').text().trim());
    $('#invFromAddrInput').val($('#companyAddressTitle').text().trim());
    $('#invFromStateSelect').val(c_state_code).trigger('change');
    $('#invFromContactInput').val($('#companyConatactTitle').text().trim());
    $('#invFromGstinInput').val($('#companyGSTINTitle').text().trim());
    $('#invFromInvNoInput').val($('#invoiceDetailDiv').find('.invoice_no').text().trim());
    $('#invFromInvDateInput').val($('#invoiceDetailDiv').find('.invoice_date').text().trim());
    $('#invFromLogoInput').val();
    $('#invFromQRImgInput').val();
    //$('#invFromSubmitBtn').val();
    $('#invoiceModalForm').modal('toggle');
}

function openPartyModal() {
    $('#partyNameInput').val($('#partyDetailDiv').find('.p_name').text().trim());
    $('#partyAddrInput').val($('#partyDetailDiv').find('.p_address').text().trim());
    $('#cityInput').val($('#partyDetailDiv').find('.p_city').text().trim());
    $('#partyGstinInput').val($('#invoiceDetailDiv').find('.p_gstin').text().trim());
    var stateString = $('#invoiceDetailDiv').find('.p_state').text().trim();
    stateString = stateString.substring(stateString.indexOf('(') + 1, stateString.indexOf(')'));
    console.log('stateString', stateString);
    $('#partyStateSelect').val(stateString).trigger('change');
    $('#partyModalForm').modal('toggle');
}

function openItemModal(flg, btn) {
    if (flg == 'E') {
        //{"name":"Item 1","hsn":4353,"qty":2,"uom":"NOS","unit_price":"3000.00","discount":100,
        //"taxable_amt":5900,"cgst_rt":2.5,"cgst_amt":280,"sgst_rt":2.5,"sgst_amt":280,
        //"igst_rt":0,"igst_amt":0,"cess":0,"tot_amt":6460}
        var trIndex = $(btn).closest('tr').index();
        $('#itemEditTrIndex').val(trIndex);
        var obj = JSON.parse($(btn).closest('td').find('.whole-obj').text());
        $('#itemNameInput').val(obj.name);
        $('#itemUOMSelect').val(obj.uom == "" ? 'null' : obj.uom).trigger('change');
        $('#itemQtyInput').val(obj.qty);
        $('#itemUnitPriceInput').val(obj.unit_price);
        $('#saveItemBtn').attr('onclick', "saveItem('E')");
    } else {
        $('#itemEditTrIndex').val('');
        $('#itemNameInput').val('');
        $('#itemUOMSelect').val('null').trigger('change');
        $('#itemQtyInput').val('');
        $('#itemUnitPriceInput').val('');
        $('#saveItemBtn').attr('onclick', "saveItem('N')");
    }

    $('#itemModalForm').modal('toggle');
}

function openTermsModal() {
    $('#term1Input').val($('#term1Title').text().trim());
    $('#term2Input').val($('#term2Title').text().trim());
    $('#term3Input').val($('#term3Title').text().trim());
    $('#term4Input').val($('#term4Title').text().trim());
    $('#term5Input').val($('#term5Title').text().trim());
    $('#termsModalForm').modal('toggle');
}

function saveInvoiceDetail() {

    $('#companyNameTitle').text($('#invFromNameInput').val());
    $('#companyAddressTitle').text($('#invFromAddrInput').val());
    $('#companyConatactTitle').text($('#invFromContactInput').val());
    $('#companyGSTINTitle').text($('#invFromGstinInput').val());
    $('#invoiceDetailDiv').find('.invoice_no').text($('#invFromInvNoInput').val());
    $('#invoiceDetailDiv').find('.invoice_date').text($('#invFromInvDateInput').val());
}

function saveParty(flg) {
    var partyNameInput = $('#partyNameInput').val() == "" ? "--" : $('#partyNameInput').val().trim();
    var partyAddrInput = $('#partyAddrInput').val() == "" ? "--" : $('#partyAddrInput').val().trim();
    var cityInput = $('#cityInput').val() == "" ? "--" : $('#cityInput').val().trim();
    var partyGstinInput = $('#partyGstinInput').val() == "" ? "--" : $('#partyGstinInput').val().trim();
    var partyStateSelect = $('#partyStateSelect').val() == null || $('#partyStateSelect').val() == "null" ? "--" : $('#partyStateSelect').find('option:selected').text().trim();

    $('#partyDetailDiv').find('.p_name').text(partyNameInput);
    $('#partyDetailDiv').find('.p_address').text(partyAddrInput);
    $('#partyDetailDiv').find('.p_city').text(cityInput);
    $('#invoiceDetailDiv').find('.p_gstin').text(partyGstinInput);
    $('#invoiceDetailDiv').find('.p_state').text(partyStateSelect);
}

function saveItem(flg) {
    var trIndex = $('#itemEditTrIndex').val();
    var itm = {
        "name": $('#itemNameInput').val(),
        "qty": $('#itemQtyInput').val() == "" ? 0 : $('#itemQtyInput').val(),
        "uom": $('#itemUOMSelect').val() == "null" ? "" : $('#itemUOMSelect').val(),
        "unit_price": $('#itemUnitPriceInput').val() == "" ? 0 : $('#itemUnitPriceInput').val(),
        "itms_amt": $('#itemAmountTable').find('.itm-itmsAmt').text(),
        "tax_amt": $('#itemAmountTable').find('.itm-taxaAmt').text(),
        "tot_amt": $('#itemAmountTable').find('.itm-totAmt').text()
    }
    if (flg == 'E') {
        updateItemFromInvoiceItemTable(itm, trIndex);
    } else if (flg == 'N') {
        addNewItemToInvoiceItemTable(itm);
    }
}

function saveTerms() {
    $('#term1Title').text($('#term1Input').val() == "" ? "" : $('#term1Input').val());
    $('#term2Title').text($('#term2Input').val() == "" ? "" : $('#term2Input').val());
    $('#term3Title').text($('#term3Input').val() == "" ? "" : $('#term3Input').val());
    $('#term4Title').text($('#term4Input').val() == "" ? "" : $('#term4Input').val());
    $('#term5Title').text($('#term5Input').val() == "" ? "" : $('#term5Input').val());
}



function deleteItemRow(btn) {
    var trIndex = $(btn).closest('tr').index();
    deleteItemFromInvoiceItemTable(trIndex);
    $('#itmTable tbody tr').each(function(i, tr) {
        $(tr).find('.trCount').text(i + 1);
    });

    if ($('#itmTable tbody tr').length == 0) {
        $('#itmTable tbody').append('<tr class="no-item"><td colspan="6" class="text-center">No Items Added.. Please Add Item..</td></tr>')
    }
}




function addNewItemToInvoiceItemTable(itm) {
    if ($('#itmTable tbody tr:eq(0)').hasClass('no-item')) {
        $('#itmTable tbody tr:eq(0)').remove();
    }
    var i = $('#itmTable tbody tr').length;
    console.log('itm', itm)
    var tr = '<tr>' +
        '<td class="text-center trCount">' + (i + 1) + '</td>' +
        '<td>' + itm.name + '</td>' +
        '<td class="text-right">' + itm.qty + ' ' + itm.uom + '</td>' +
        '<td class="text-right">' + parseFloat(itm.unit_price).toFixed(2) + '</td>' +
        '<td class="text-right">' + parseFloat(itm.tot_amt).toFixed(2) + '</td>' +
        '<td class="no-print text-center"><span class="hide whole-obj">' + JSON.stringify(itm) + '</span><a href="#" class="pr-3" onclick=openItemModal("E",this)><i data-feather="edit"></i></a><a href="#" onclick="deleteItemRow(this)"><i data-feather="trash-2"></i></a></td>' +
        '</tr>';
    $('#itmTable tbody').append(tr);
    feather.replace();
    calculateAllTotal();
}

function updateItemFromInvoiceItemTable(itm, trIndex) {
    var oldTr = $('#itmTable tbody').find('tr:eq(' + parseInt(trIndex) + ')');
    var tr = '<td class="center trCount">' + (parseInt(trIndex) + 1) + '</td>' +
        '<td>' + itm.name + '</td>' +
        '<td class="text-right">' + itm.qty + ' ' + itm.uom + '</td>' +
        '<td class="text-right">' + parseFloat(itm.unit_price).toFixed(2) + '</td>' +
        '<td class="text-right">' + parseFloat(itm.tot_amt).toFixed(2) + '</td>' +
        '<td class="no-print text-center"><span class="hide whole-obj">' + JSON.stringify(itm) + '</span><a href="#" class="pr-3" onclick=openItemModal("E",this)><i data-feather="edit"></i></a><a href="#" onclick="deleteItemRow(this)"><i data-feather="trash-2"></i></a></td>' +
        $(oldTr).find('td').remove();
    $(oldTr).append(tr);
    calculateAllTotal();
}

function deleteItemFromInvoiceItemTable(trIndex) {
    $('#itmTable tbody tr:eq(' + trIndex + ')').remove();
    calculateAllTotal();
}


function calculateItemModalTotal() {
    var trIndex = parseInt($('#itemEditTrIndex').val());
    var itmQty = parseFloat($('#itemQtyInput').val() == "" ? 0 : $('#itemQtyInput').val());
    var itmUnitPrice = parseFloat($('#itemUnitPriceInput').val() == "" ? 0 : $('#itemUnitPriceInput').val());
    var itmItmsAmt = itmQty * itmUnitPrice;
    var taxAmt = 0;

    var totAmt = taxAmt + itmItmsAmt;
    $('#itemAmountTable').find('.itm-itmsAmt').text(itmItmsAmt.toFixed(2));
    $('#itemAmountTable').find('.itm-totTaxAmt').text(taxAmt.toFixed(2));
    $('#itemAmountTable').find('.itm-totAmt').text(totAmt.toFixed(2));

}

function calculateAllTotal() {
    var totQty = 0;
    var totUp = 0;
    var totItmsAmt = 0;
    var totTotA = 0;

    $('#itmTable>tbody>tr').each(function(i, tr) {
        var itm = JSON.parse($(tr).find('.whole-obj').text());
        totQty = totQty + parseFloat(itm.qty);
        totUp = totUp + parseFloat(itm.unit_price);
        totItmsAmt = totItmsAmt + parseFloat(itm.itms_amt);
        totTotA = totTotA + parseFloat(itm.tot_amt);
    });

    $('#itmTable tfoot').find('.tftot-qty').text(totQty.toFixed(2));
    $('#itmTable tfoot').find('.tftot-up').text(totUp.toFixed(2));
    $('#itmTable tfoot').find('.tftot-totA').text(totTotA.toFixed(2));

    $('.totTable').find('.tot-disc').text(totD.toFixed(2));
    $('.totTable').find('.tot-taxaAmt').text(totTa.toFixed(2));
    $('.totTable').find('.grand-totAmt').text(totTotA.toFixed(2));
}