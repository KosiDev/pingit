const axios = require('axios')


// const start = (new Date).now

const User = require('../models/user')


const watchSite = (url) =>{
    axios.get(url).then(res => {
        console.log(`Pinging now ${url}. Status: ${res.status}. StatusText: ${res.statusText}. Time: ${(new Date().toLocaleTimeString())}`);
    // console.log(res.status)
    // console.log(res.statusText)
}).catch(err => {
    console.log(err.message)
})
}

module.exports.watcher = async()=>{
    const users = await User.find({}, {url:true, _id: false})

    console.log('STARTING PINGER')
    const urls = users.map(user => user.url)
    // console.log(urls)
    for(let url of urls){
        watchSite(url)
    }
    console.log(urls.length)
    console.log("")
    // res.send("working")
}



