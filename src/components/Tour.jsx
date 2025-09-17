import React from 'react'
import { useState } from 'react'


const Tour = ({ id, name, info, image, price, removeTours }) => {

    const [data, setData] = useState(false)

    let description = info;

    if (!data) {
        description = description.substring(0, 150) + '...'
    }

    return (
        <article className='single-tour'>
            <img src={image} alt={name} className='img' />
            <span className='tour-price'>${price}</span>
            <div className="tour-info">
                <h4>{name}</h4>
                <p>{description} <span>
                    <button onClick={() => setData((prevState) => !prevState)} className='btn '>{!data ? 'More' : 'Less'}</button>
                </span></p>
                <button onClick={() => removeTours(id)} type='button' className='btn btn-block delete-btn'>Not interested</button>
            </div>
        </article>
    )
}

export default Tour
