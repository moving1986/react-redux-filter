import React from 'react';
import AddWork from './components/AddWork';
import WorkList from './components/WorkList';
import WorkFilter from './components/WorckFilter';

const App = () => {
  return (
    <>
      <WorkFilter />
      <AddWork />
      <WorkList />
    </>
  );
}

export default App;
