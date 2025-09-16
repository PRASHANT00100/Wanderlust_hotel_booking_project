const User = require("../models/User");

module.exports.renderSignupform=(req, res) => {
    res.render('user/Signup.ejs');
}

module.exports.signup=async (req, res) => {
    try {
        let { username, password, email } = req.body;
        const newUser = new User({ username, email });
        const registerUser = await User.register(newUser, password);
        //req.login is used to login directly to the website
        //  but in signup we sign up in website it will not login the page data will be save in the database and 
        // next user require to login for this step avoidance we use this req.login 
        req.login(registerUser,(e)=>{
            if(e){
              return next(e);
            }
            req.flash("success", "Welcome To Wanderlust");
            res.redirect('/listings');
        })
    } catch (e) {
        req.flash("error", e.message)
        res.redirect("/signup");
    }
}

module.exports.renderLoginform=(req, res) => {
    res.render('user/login.ejs');
}

module.exports.login=async (req, res) => {
        req.flash("success", "Welcome to back Wandarlust!");
        let redirectUrl=res.locals.redirectUrl || '/listings';
        res.redirect(redirectUrl);
    };

module.exports.logout=(req , res ,next)=>{
    req.logout( (e)=>{
        if(e){
          return next(e)
        }
         req.flash("success", "You are logged out!");
         res.redirect('/listings');
    });
};    