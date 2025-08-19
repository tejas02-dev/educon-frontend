import React, { useState, useEffect } from 'react';

import Hero from '../components/Hero';
import ConferenceHighlights from '../components/ConferenceHighlights';
import About from '../components/About';
import Agenda from '../components/Agenda';
import Themes from '../components/Themes';
import WhyAttend from '../components/WhyAttend';
import Registration from '../components/Registration';
import Location from '../components/Location';
import Speakers from '../components/Speakers';
import Countdown from '../components/Countdown';
import Awards from '../components/Awards';
import '../App.css';

function Home() {
  return (
    <>
      <Hero />
      <Speakers />
      <Countdown />
      <ConferenceHighlights />
      <About />
      <Themes />
      <WhyAttend />
      <Awards />
      <Agenda />
      <Registration />
      <Location />
    </>
  );
}

export default Home; 