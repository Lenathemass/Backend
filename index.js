import http from 'http'


console.log(http);

const app=http.createServer()


app.listen(3000,()=>{
    console.log('server running successfully http://localhost:3000');

})