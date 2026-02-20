import {createServer} from 'http';
const PORT = process.env.PORT;
const users=[
    {id:1,name:'Tushar'},
    {id:2,name:'Sharma'},
    {id:3,name:'Raj'}
];
// Logger middleware
const logger=(req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();
}
//Route handler for GET /api/users
const getUserHandler=(req,res)=>{
    res.write(JSON.stringify(users));
    res.end();
}
//Route handler for GET /api/users/:id
const userHandlerbyId=(req,res)=>{
    const id=req.url.split('/')[3];
    const user=users.find((user)=>user.id===parseInt(id));
    if(user){
            res.write(JSON.stringify(user));
        }else{
            res.statusCode=404;
            res.write(JSON.stringify({message:'User not found'}));
        }
        res.end();
}
//Not found handler
const notFoundHandler=(req,res)=>{
    res.statusCode=404;
    res.setHeader('Content-Type','text/json');
    res.write(JSON.stringify({message:'Route not found'}));
    res.end();
}
const createUserHandler=(req,res)=>{
    let body='';
    //listen for data event to receive the request body
    req.on('data',(chunk)=>{
        body+=chunk.toString();
    });
    req.on('end',()=>{
        const newUser=JSON.parse(body);
        users.push(newUser);
        res.statusCode=201;
        res.write(JSON.stringify(newUser));
        res.end();
    });
}

const server=createServer((req,res)=>{
    logger(req,res,()=>{
        if(req.url==='/users' && req.method==='GET'){
            getUserHandler(req,res);
    }
    else if(req.url.match(/\/api\/users\/([0-9]+)/) && req.method==='GET'){
        userHandlerbyId(req,res);
    }
    else if(req.url==='/api/users' && req.method==='POST'){
        createUserHandler(req,res);
    }
    else{
        notFoundHandler(req,res);
    }
    });
    
});
server.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})

