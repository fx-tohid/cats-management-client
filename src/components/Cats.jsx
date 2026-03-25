import React, { useState } from 'react';
import { useLoaderData } from 'react-router';

const Cats = () => {


    const initalCats = useLoaderData();
    const [cats, setCats] = useState(initalCats)
    // console.log(catsDatas)



    const handleForm = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const color = e.target.color.value;
        const age = e.target.age.value;
        const cat = { name, color, age };
        console.log(cat);
        // setCats(cat);

        fetch('http://localhost:3423/cats', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
            },
            body: JSON.stringify(cat)
        })
            .then(res => res.json())
            .then(data => {
                console.log('data after post', data);
                const newCats = [...cats, data];
                console.log(newCats);
                setCats(newCats);


                e.target.reset();
            })
    }

    const handleDelete = (id) => {
        // fetch(`http://localhost:3423/cats/${id}`, {
        //     method: 'DELETE'
        // })
        //     .then(res => res.json())
        //     .then(data => {
        //         console.log(data)
        //     })
        // if (!window.confirm('Are you sure you want to delete this cat?')) return;

        // fetch(`http://localhost:3423/cats/${id}`)

        console.log('triggering', id)
        fetch(`http://localhost:3423/cats/${id}`, {
            method: 'DELETE',
        })
            .then(res => res.json())
            .then(data => {
                console.log(data)
                //  const updatedCats = cats.filter(cat => cat.id !== id);
                const updatedCats = cats.filter(cat => cat.id !== id);
                setCats(updatedCats)
            })
    }


    return (
        <div>
            <form onSubmit={handleForm}>
                <input type="text" name="name" id="" placeholder="Enter your cat name" />
                <br />
                <input type="number" name="age" id="" placeholder="Enter your cat age" />
                <br />
                <input type="text" name="color" id="" placeholder='What is the color of your cat' />
                <br />
                <button type='submit'>Submit</button>
            </form>
            this is cats details

            <table >
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Color</th>
                    </tr>
                </thead>
                <tbody>

                    {
                        cats.map(data => <tr key={data.id}>
                            <td>{data.name}</td>
                            <td>{data.age}</td>
                            <td>{data.color}</td>
                            <td style={{ background: 'black', padding: '10px', cursor: 'pointer' }} onClick={() => handleDelete(data.id)}>X</td>
                        </tr>)
                    }

                </tbody>
            </table>


        </div>
    );
};

export default Cats;