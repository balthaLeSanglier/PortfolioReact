import React from 'react';
import Header from '../components/Header';
import Projects from '../components/Projects';
import Portrait from '../components/Portrait';
import CustomTimeline from '../components/CustomTimeline';
import Skills from '../components/Techs';
import "../styles/Home.css"
import { Grid, Stack } from '@mui/material';
import Assets from '../components/Assets';
import CompetencyRealiserTable from '../components/CompetencyRealiserTable';
import CompetencyOptimiserTable from '../components/CompetencyOptimiserTable';
import CompetencyTables from '../components/CompetencyTables';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div id="outer-container">
      <Header />
      <div className='homeBody' id="page-wrap">
        <Grid direction="row" container justifyContent={'center'} columnSpacing={8} rowSpacing={3} marginY={1}>
          <Grid item xs={11} md={12}>
            <Portrait />
          </Grid>
          <Grid item xs={11} md={12}>
            <CustomTimeline />
          </Grid>
          <Grid item xs={11} md={8}>
            <Assets />
          </Grid>
          <Grid item xs={11} md={8}>
            <Skills />
          </Grid>
          <Grid item xs={11} md={8}>
            <Projects />
          </Grid>
          <Grid item xs={11} md={8}>
            <CompetencyTables />
          </Grid>
          <Grid  item xs={11} md={8}>
            <Contact></Contact>
          </Grid>
        </Grid>
      </div>
      <Footer/>
    </div>
  );
};

export default Home;
