import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Login from './Containers/Login';
import Register from './Containers/Register';

function App(props) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<Login />}/>
        <Route path={'/register'} element={<Register />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;