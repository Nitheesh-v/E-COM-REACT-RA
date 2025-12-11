//import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom'
import { ShimmerThumbnail } from 'react-shimmer-effects'
import useProductdetails from '../../../hooks/useproductdetails'
import Comment from './../../USESTATE/comment';

// eslint-disable-next-line no-unused-vars
let productwith_HOC = (Component) => {
  let EnachedCompo = props => {
    return (
      <>
        <div className=''> 
          <span>{props.category}</span>
          <Component {...props} />
        </div>
    
      </>
    )
  }
  return EnachedCompo
}

const Productcard = props => {
  return (
    <div className='bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer transform hover:-translate-y-1 hover:scale-105'>
      <img
        src={props.image}
        alt={props.title}
        className='w-full h-48 object-cover rounded-t-lg'
      />
      <div className='p-4 bg-red-300'>
        <h3 className='text-lg font-semibold text-blue-900 truncate'>
          {props.title}
        </h3>
        <p>{props.discription}</p>
        <p className='text-sm text-gray-600 mt-1 truncate'>{props.available}</p>

        <div className='mt-3 flex items-center justify-between'>
          <p>${props.cost}</p>
          <Link to={`products/${props.id}`}>
            <button className='bg-indigo-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-indigo-700 transition'>
              Buy Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

let ProductWith_HOC = productwith_HOC(Productcard)

export const List = () => {
  // const [data, setData] = useState([]);
  // const [loading, setLoading] = useState(true);

  // const fetchdata = async () => {
  //   try {
  //     setLoading(true);
  //     let res = await fetch("https://dummyjson.com/products");
  //     let result = await res.json();
  //     setData(result.products);
  //   } catch (err) {
  //     console.error("Error fetching products:", err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchdata();
  // }, []);

  let { data, loading } = useProductdetails()

  if (loading) {
    return <ShimmerThumbnail height={250} rounded />
  }

  return (
    <div className='2xl:container bg-gray-50 min-h-screen py-10 px-4 max-w-7xl mx-auto'>
      <h1 className='text-3xl font-bold text-center mb-10'>Book Store</h1>
      <div className='mx-auto w-[90%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
        {data.map(item => (
          <ProductWith_HOC
            key={item.id}
            id={item.id}
            image={item.thumbnail}
            title={item.title}
            discription={item.description}
            available={item.availabilityStatus ?? 'In stock'}
            cost={item.price}
            category={item.category}
          />
        ))}
      </div>
    </div>
  )
}
