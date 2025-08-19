import React from 'react';
import Slider from './Slider';
import Subscription from './Subscription';
import { useLoaderData } from 'react-router';
import Extra from './Extra';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    const data= useLoaderData();
    return (
        <>
        <Helmet>
            <title>Home</title>
           </Helmet>
        
            <div>
            <Slider></Slider>
            <Subscription data={data} ></Subscription>
            <Extra></Extra>
        </div>

        </>
        
    );
};

export default Home;