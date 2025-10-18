const User = require('../models/user')

module.exports.verifyUserByID = async(req, res, next) => {
    const {id} = req.params;

    const user = await User.findOne({_id: id})

    if(!user){
        return res.status(403).json({
            success: false,
            msg: 'Invalid Id'
        })
    }

    req.user = user._id
    next()
}