var express = require('express');
var router = express.Router();
const {
    logIn,
    redirectBasedOnRole,
    getHome,
    getRegister,
    getLogin,
    getDashboard,
    getProfile,
    registerUser,
    logoutUser,
    isLoggedIn,
    getHistory,
    getCashbook,
    getSettings,
    getReports,
    addCustomer,
    getAllCustomers,
    getAddCustomer,
    getUpdateCustomer,
    getRemoveCustomer,
    updateCustomer,
    getAllUsers,
    getUpdateUser,
    getRemoveUser,
    updateUser,
} = require('../controllers/userController');

/* GET routes*/
/* GET home page. */
router.get('/', getHome);
/* GET register page. */
router.get('/register', getRegister);
/* GET login page. */
router.get('/login', getLogin);
/* GET admin-dashboard page. */
router.get('/dashboard', getDashboard);
/* GET profile page. */
router.get('/profile', isLoggedIn, getProfile);
/* GET history page. */
router.get('/history', getHistory);
/* GET cashbook page. */
router.get('/cashbook', getCashbook);
/* GET settings page. */
router.get('/settings', getSettings);
/* GET reports page. */
router.get('/reports', getReports);
/* GET all-customers table page. */
router.get('/profile/all-customers', getAllCustomers);
/* GET add-customer page. */
router.get('/profile/manipulate-customer/add-customer', getAddCustomer);
/* GET update-customer page. */
router.get('/profile/manipulate-customer/update-customer/:id', getUpdateCustomer);
/* GET delete-customer */
router.get('/profile/manipulate-customer/remove-customer/:id', getRemoveCustomer);
/* GET all-users table page. */
router.get('/dashboard/all-users', getAllUsers);
/* GET update-user page. */
router.get('/dashboard/manipulate-user/update-user/:id', getUpdateUser);
/* GET delete-user. */
router.get('/dashboard/manipulate-user/remove-user/:id', getRemoveUser);
/* Logout the user. */
router.get('/logout', logoutUser);

/*POST routes*/
/* POST register page form. */
router.post('/register', registerUser);
/* POST login page form & redirecting based on the role of the user if admin => dashboard else user => profile. */
router.post('/login', logIn, redirectBasedOnRole, function (req, res) { });
/* POST add-customer page form. */
router.post('/profile/manipulate-customer/add-customer', addCustomer);
/* POST update-customer page form. */
router.post('/profile/manipulate-customer/update-customer/:id', updateCustomer);
/* POST update-user page form. */
router.post('/dashboard/manipulate-user/update-user/:id', updateUser);



module.exports = router;
