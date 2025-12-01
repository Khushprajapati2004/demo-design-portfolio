import React from 'react'
import Hero from '../../sections/hero';
import Content from '../../sections/Content';
import Experience from '../../sections/Experience/index'
import ProjectSection from '../../sections/ProjectSection';
import Techs from '../../sections/Techs';

const Home = () => {
  return (
    <>
      <Hero />
      <Content />
      <Experience />
      <Techs />
      <ProjectSection />
    </>
  )
}

export default Home;
