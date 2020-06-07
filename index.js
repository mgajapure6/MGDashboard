var express = require('express');
var app = express();
var path = require("path");
const router = express.Router();
const PORT = process.env.PORT || 5000;

router.use('/assets', express.static(__dirname + '/assets'));
//app.use(express.static(__dirname + '/template'));

router.get('/', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/user/login.html'));
});

router.get('/dashboard', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/dashboard/dashboard2.html'));
});

router.get('/app/chat', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/app/chat.html'));
});
router.get('/app/inbox', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/app/inbox.html'));
});

router.get('/app/chat', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/app/chat.html'));
});

router.get('/app/fileManager', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/app/file-manager.html'));
});

router.get('/app/invoice', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/app/invoice.html'));
});

router.get('/app/createInvoce', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/app/createInvoce.html'));
});


router.get('/layout/boxed', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/layout/boxed.html'));
});

router.get('/layout/full', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/layout/full.html'));
});

router.get('/user/login', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/user/login.html'));
});

router.get('/component/alert', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/component/alert.html'));
});

router.get('/component/button', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/component/button.html'));
});

router.get('/component/tab', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/component/tab.html'));
});

router.get('/component/icons', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/component/icons.html'));
});

router.get('/component/datatables', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/component/datatables.html'));
});

router.get('/form/formEle', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/form/form-ele.html'));
});

router.get('/form/advFormEle', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/form/adv-form-ele.html'));
});

router.get('/form/formLayout', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/form/form-layout.html'));
});

router.get('/form/formValidation', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/form/form-validation.html'));
});

router.get('/form/formWizard', function(request, response) {
    response.sendFile(path.join(__dirname + '/template/form/form-wizard.html'));
});


//add the router
app.use('/', router);
app.listen(PORT || 3000);

console.log('Server Running at Port ' + PORT);



//var login = require('./template/user/login.html');