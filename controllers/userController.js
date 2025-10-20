const User = require('../models/usersModel');
const Customer = require('../models/customersModel');
const passport = require('passport');
//in 2 lines ki madad se user login hota hai
const localStrategy = require('passport-local');
passport.use(new localStrategy(User.authenticate()));

const logIn = passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true
});
const redirectBasedOnRole = (req, res, next) => {
    try {
        if (req.isAuthenticated()) {
            if (req.user.isAdmin) {
                res.redirect('/dashboard'); // Redirect admin to the dashboard
            } else {
                res.redirect('/profile'); // Redirect regular user to their profile
            }
        } else {
            next(); // If not authenticated, proceed to the next middleware
        }
    } catch (error) {
        console.log(error);
    }

}
const getHome = (req, res) => {
    try {
        res.render('index', { title: 'ExpenseX' });
    } catch (error) {
        console.log(error);
    }
}
const getRegister = (req, res) => {
    try {
        res.render('register', { title: 'ExpenseX | Register', error: req.flash('error') });
    } catch (error) {
        console.log(error);
    }
}
const getLogin = (req, res) => {
    try {
        res.render('login', { title: 'ExpenseX | Login', error: req.flash('error') });
    } catch (error) {
        console.log(error);
    }
}
const getDashboard = async (req, res) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        });
        const users = await User.find().exec();
        res.render('dashboard', { title: 'ExpenseX | Dashboard', user, users: users });
    } catch (error) {
        console.log(error);
    }
}
const getProfile = async (req, res, next) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        });
        const customers = await Customer.find().exec();
        res.render('profile', { title: 'ExpenseX | Profile', user, customers: customers });
    } catch (error) {
        console.log(error);
    }
}
const registerUser = async (req, res) => {
    try {
        const { username, phone } = req.body;
        const userData = new User({ username, phone });

        await User.register(userData, req.body.password);

        passport.authenticate('local', {
            failureRedirect: "/register",
            failureFlash: true
        })(req, res, function () {
            res.redirect('/profile');
        });
    } catch (error) {
        console.error(error);
        res.redirect('/register');
    }
}
const logoutUser = (req, res, next) => {
    try {
        req.logout(function (err) {
            if (err) { return next(err); }
            res.redirect('/login');
        })
    } catch (error) {
        console.log(error);
    }
}
const isLoggedIn = (req, res, next) => {
    try {
        if (req.isAuthenticated()) return next();
        res.redirect('/login');
    } catch (error) {
        console.log(error);
    }
}
const getHistory = async (req, res) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        });
        res.render('history', { title: 'ExpenseX | History', user });
    } catch (error) {
        console.log(error);
    }
}
const getCashbook = async (req, res) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        });
        res.render('cashbook', { title: 'ExpenseX | Cashbook', user });
    } catch (error) {
        console.log(error);
    }
}
const getSettings = async (req, res) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        });
        res.render('settings', { title: 'ExpenseX | Settings', user });
    } catch (error) {
        console.log(error);
    }
}
const getReports = async (req, res) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        });
        res.render('reports', { title: 'ExpenseX | Reports', user });
    } catch (error) {
        console.log(error);
    }

}
const addCustomer = async (req, res) => {
    try {
        const customer = new Customer({
            customer_name: req.body.customer_name,
            phone: req.body.phone
        });
        await customer.save();
        res.redirect('/profile');
    } catch (error) {
        console.log(error);
    }
}
const getAllCustomers = async (req, res, next) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        })
        const customers = await Customer.find().exec();
        res.render('all-customers', { title: 'ExpenseX | Customers', user, customers: customers });
    } catch (error) {
        console.log(error);
        // Handle the error, redirect or render an error page
        res.status(500).send('Internal Server Error');
    }
}
const getAddCustomer = async (req, res, next) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        })
        res.render('manipulate-customers', { title: 'ExpenseX | Add', user });
    } catch (error) {
        console.log(error);
    }
}
const getUpdateCustomer = async (req, res, next) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        });
        let id = req.params.id;
        const customer = await Customer.findById(id);
        res.render('update-customer', { title: 'ExpenseX | Update', customer, user });
    } catch (error) {
        console.log(error);
        res.render('profile');
    }
}
const getRemoveCustomer = async (req, res, next) => {
    try {
        let id = req.params.id;
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const user = await User.findOne({
            username: req.session.passport.user,
        });
        // Use findOneAndRemove or deleteOne
        const removedCustomer = await Customer.findOneAndDelete({ _id: id });
        // or use
        // const removedCustomer = await Customer.deleteOne({ _id: id });
        if (!removedCustomer) {
            const errorMessage = 'Customer not found.';
            return res.render('error', { message: errorMessage, error: { status: 404, stack: '' } });
        }
        res.redirect('/profile/all-customers');
    } catch (error) {
        console.log(error);
        // Handle other errors
        const errorMessage = 'An error occurred.';
        res.render('error', { message: errorMessage, error });
    }
}
const updateCustomer = async (req, res, next) => {
    try {
        let id = req.params.id;
        const customer = await Customer.findByIdAndUpdate(id, {
            customer_name: req.body.customer_name,
            phone: req.body.phone
        });
        res.redirect('/profile');
    } catch (error) {
        console.log(error);
        res.render('error');
    }
}
const getAllUsers = async (req, res, next) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        const users = await User.find().exec();
        res.render('all-users', { title: 'ExpenseX | Users', users: users });
    } catch (error) {
        console.log(error);
        // Handle the error, redirect or render an error page
        res.status(500).send('Internal Server Error');
    }
}
const getUpdateUser = async (req, res, next) => {
    try {
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        let id = req.params.id;
        const user = await User.findById(id);
        res.render('update-user', { title: 'ExpenseX | Update', user });
    } catch (error) {
        console.log(error);
        res.render('dashboard');
    }
}
const getRemoveUser = async (req, res, next) => {
    try {
        let id = req.params.id;
        if (!req.isAuthenticated()) {
            // Redirect to login page or handle unauthorized access
            return res.redirect('/login');
        }
        // Use findOneAndRemove or deleteOne
        const removedUser = await User.findOneAndDelete({ _id: id });
        // or use
        // const removedUser = await User.deleteOne({ _id: id });
        if (!removedUser) {
            const errorMessage = 'Customer not found.';
            return res.render('error', { message: errorMessage, error: { status: 404, stack: '' } });
        }
        res.redirect('/dashboard/all-users');
    } catch (error) {
        console.log(error);
        // Handle other errors
        const errorMessage = 'An error occurred.';
        res.render('error', { message: errorMessage, error });
    }
}
const updateUser = async (req, res, next) => {
    try {
        let id = req.params.id;
        const user = await User.findByIdAndUpdate(id, {
            username: req.body.username,
            phone: req.body.phone
        });
        res.redirect('/dashboard');
    } catch (error) {
        console.log(error);
        res.render('error');
    }
}


module.exports = {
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
    
}