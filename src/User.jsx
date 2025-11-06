import React, { use, useState } from 'react';

const User = ({usersPromise}) => {
    const initialUsers = use(usersPromise);
    const [users,setUsers] = useState(initialUsers)
    // console.log(users);
    const handleAddUser = (e)=>{
        e.preventDefault();
        const name = e.target.name.value;
         const email = e.target.email.value;
         const age = e.target.number.value;
         console.log(name,email,age);
         e.target.reset()

         const newUser = {name,email,age};
        //  send data to the server
        //  fetch('http://localhost:3000/users',{
        //     method:'POST',
        //     headers: {
        //         'content-type' : 'application/json'
        //     },
        //     body : JSON.stringify(newUser)
        //  })
        //  .then(res => res.json())
        //  .then(data=>{
        //     console.log('after post',data);
        //  })

        fetch('http://localhost:3000/users',{
            method: 'POST',
            headers : {
                'content-type' : 'application/json'
            },
            body: JSON.stringify(newUser)
        })
        .then(res =>res.json())
        .then(data=>{
            console.log('after send :',data);
            const newUsers = [...users,data];
            setUsers(newUsers);
        })
    }
    return (
        <div>
            <h1 className='text-3xl font-bold'>Shehab & company LTD.</h1>
            <div className='py-10 border-2 w-100 mx-auto bg-green-50 my-5'>
                <form onSubmit={handleAddUser}>
                    <input name='name' type="text" placeholder='Your Name' className='p-2 rounded-lg bg-white mb-5'/>
                    <br />
                    <input type="email" name="email" placeholder='Your Eamil' className='p-2 rounded-lg bg-white mb-5'/>
                    <br />
                    <input name='number' type="text" placeholder='Your Age' className='p-2 rounded-lg bg-white mb-5'/>
                    <br />
                    <button className='p-2 rounded-xl bg-pink-500 text-white'>Add User</button>
                </form>
            </div>

            {
                users.map(user => 
                    <div key={user.id} className="">
                        <h1>Name : {user.name}</h1>
                        <h2>Email : {user.email}</h2>
                        <h3>Age : {user.age}</h3>
                    </div>
                )
            }
        </div>
    );
};

export default User;

/**
 * 1. have too send request object to the server
 * 2. mention method : post
 * 3. mention  header : about json data in the property of content-type: application/json 
 * 4. body : JSON.stringify(newUser)
 * 
 * -------------------
 * on the server side use json as middleware 
 * 5. app.use(express.json())
 */